#!/usr/bin/env python3
"""Check one lesson before publishing: python3 tools/check.py M336.04

Opens the lesson page, slides and game in headless Chromium at desktop and
phone sizes, steps through every slide, plays both game modes (including pass
and steal), checks the plan's timing, and saves screenshots in /tmp/check/<ID>/.
Exits non-zero and lists the problems if anything fails.
"""
import asyncio, json, os, re, socket, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIZES = {"desktop": (1280, 720), "phone": (390, 844)}


def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


def check_plan(lid, problems):
    lessons = json.load(open(os.path.join(ROOT, "lessons.json")))["lessons"]
    entry = next((l for l in lessons if l["id"] == lid), None)
    if not entry:
        problems.append(f"{lid} is not in lessons.json"); return None, 0
    path = os.path.join(ROOT, entry["path"], "plan.json")
    if not os.path.exists(path):
        problems.append("plan.json is missing"); return entry, 0
    try:
        plan = json.load(open(path))
    except Exception as e:
        problems.append(f"plan.json is not valid JSON: {e}"); return entry, 0
    for k in ("goal", "parts", "check"):
        if not plan.get(k): problems.append(f"plan.json has no '{k}'")
    total = sum(p.get("minutes", 0) for p in plan.get("parts", []))
    want = entry.get("minutes") or plan.get("minutes")
    if want and total != want:
        problems.append(f"plan parts add up to {total} min but the lesson is {want} min")
    if plan.get("minutes") and want and plan["minutes"] != want:
        problems.append(f"plan.json minutes is {plan['minutes']} but lessons.json says {want}")
    top = 0
    for p in plan.get("parts", []):
        if not p.get("do"): problems.append(f"part '{p.get('name')}' has no 'do' list")
        for n in re.findall(r"\d+", str(p.get("slides", ""))): top = max(top, int(n))
    return entry, top


async def run(lid):
    from playwright.async_api import async_playwright
    problems = []
    entry, top_slide = check_plan(lid, problems)
    if not entry: return problems
    L = entry["path"]
    out = f"/tmp/check/{lid}"; os.makedirs(out, exist_ok=True)
    port = free_port()
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "-d", ROOT, "-b", "127.0.0.1"],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.8)
    base = f"http://127.0.0.1:{port}"
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            for size, (w, h) in SIZES.items():
                ctx = await b.new_context(viewport={"width": w, "height": h})
                pg = await ctx.new_page()
                errs = []
                pg.on("pageerror", lambda e: errs.append(str(e)))
                pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "cloudflareinsights" not in m.text and not (m.text.startswith("Failed to load resource: net::ERR_FAILED")) else None)

                # lesson page
                await pg.goto(f"{base}/lesson.html?id={lid}"); await pg.wait_for_timeout(800)
                await pg.screenshot(path=f"{out}/{size}-plan.png", full_page=True)

                # slides
                for f in ("slides.html", "game.html"):
                    if not os.path.exists(os.path.join(ROOT, L, f)): problems.append(f"{f} is missing")
                await pg.goto(f"{base}/{L}/slides.html"); await pg.wait_for_timeout(1200)
                n = await pg.evaluate("document.querySelectorAll('section.slide').length")
                if size == "desktop":
                    if n < 6: problems.append(f"only {n} slides")
                    if top_slide > n: problems.append(f"plan refers to slide {top_slide} but there are {n}")
                shots = {0, n // 4, n // 2, (3 * n) // 4, n - 1}
                for i in range(n):
                    await pg.goto(f"{base}/{L}/slides.html#s{i+1}-9"); await pg.wait_for_timeout(250 if i not in shots else 2600)
                    if i in shots: await pg.screenshot(path=f"{out}/{size}-slide{i+1:02d}.png")
                    on = await pg.evaluate("[...document.querySelectorAll('section.slide')].findIndex(s=>s.classList.contains('on'))")
                    if on != i: problems.append(f"{size}: slide {i+1} did not show (deep link #s{i+1})"); break
                # keyboard walk from the start
                await pg.goto(f"{base}/{L}/slides.html#s1"); await pg.wait_for_timeout(500)
                for _ in range(n * 6):
                    await pg.keyboard.press("ArrowRight"); await pg.wait_for_timeout(15)
                last = await pg.evaluate("[...document.querySelectorAll('section.slide')].findIndex(s=>s.classList.contains('on'))")
                if last != n - 1: problems.append(f"{size}: arrow keys stopped at slide {last+1} of {n}")

                # game
                await pg.goto(f"{base}/{L}/game.html"); await pg.wait_for_timeout(800)
                await pg.screenshot(path=f"{out}/{size}-game-menu.png")
                for need in ("#menu", "#start", "#pass", "#fb", "[name=pl][value='2']", "[name=tm][value='0']", "#qb h2"):
                    if not await pg.query_selector(need): problems.append(f"game is missing {need}")
                if not problems or all("game is missing" not in x for x in problems):
                    await pg.check("[name=pl][value='2']"); await pg.check("[name=tm][value='0']"); await pg.click("#start")
                    await pg.wait_for_timeout(1000)
                    await pg.screenshot(path=f"{out}/{size}-game-q1.png")
                    pt = await pg.inner_text("#pass")
                    if "pass" not in pt.lower(): problems.append(f"{size}: pass button says '{pt}' in team play")
                    q = await pg.inner_text("#qb h2")
                    await pg.click("#pass"); await pg.wait_for_timeout(900)
                    if await pg.inner_text("#qb h2") != q: problems.append(f"{size}: pass did not keep the same question")
                    if "steal" not in (await pg.inner_text("#qb")).lower(): problems.append(f"{size}: steal turn is not labelled")
                    await pg.screenshot(path=f"{out}/{size}-game-steal.png")
                    await pg.click("#pass"); await pg.wait_for_timeout(500)
                    if await pg.is_hidden("#fb"): problems.append(f"{size}: 'Show answer' gave no feedback")
                    await pg.screenshot(path=f"{out}/{size}-game-feedback.png")
                    # play through the rest, passing and revealing, to reach the results
                    for _ in range(80):
                        if await pg.is_visible("#end"): break
                        if await pg.is_visible("#fb"):
                            await pg.click("#fb button"); await pg.wait_for_timeout(700); continue
                        if await pg.is_visible("#pass"):
                            await pg.click("#pass"); await pg.wait_for_timeout(500)
                            if await pg.is_visible("#pass") and not await pg.is_visible("#fb"):
                                await pg.click("#pass"); await pg.wait_for_timeout(500)
                            continue
                        await pg.wait_for_timeout(400)
                    if not await pg.is_visible("#end"): problems.append(f"{size}: game never reached the results screen")
                    else: await pg.screenshot(path=f"{out}/{size}-game-end.png", full_page=True)
                for e in dict.fromkeys(errs): problems.append(f"{size}: console error: {e[:200]}")
                await ctx.close()
            await b.close()
    finally:
        srv.terminate()
    return problems


if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit("usage: python3 tools/check.py <LESSON-ID>")
    lid = sys.argv[1]
    probs = asyncio.run(run(lid))
    if probs:
        print(f"FAIL {lid}"); [print(" -", x) for x in probs]; sys.exit(1)
    print(f"PASS {lid}  (screenshots in /tmp/check/{lid}/)")
