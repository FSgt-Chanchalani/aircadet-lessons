#!/usr/bin/env python3
"""Screenshot every slide of a lesson into one contact sheet: python3 tools/contact_sheet.py <ID> [phone]
Saves /tmp/check/<ID>/sheet-desktop.png (or sheet-phone.png) to look at with the Read tool."""
import asyncio, json, os, subprocess, sys, time, socket
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lid = sys.argv[1]; phone = len(sys.argv) > 2
W, H = (390, 844) if phone else (1280, 720)
path = next(l["path"] for l in json.load(open(f"{ROOT}/lessons.json"))["lessons"] if l["id"] == lid)
s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "-d", ROOT, "-b", "127.0.0.1"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(.8); out = f"/tmp/check/{lid}"; os.makedirs(out, exist_ok=True)
async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={"width": W, "height": H})
        await pg.goto(f"http://127.0.0.1:{port}/{path}/slides.html"); await pg.wait_for_timeout(800)
        n = await pg.evaluate("document.querySelectorAll('section.slide').length"); shots = []
        for i in range(n):
            await pg.goto(f"http://127.0.0.1:{port}/{path}/slides.html#s{i+1}-9"); await pg.wait_for_timeout(2600)
            f = f"{out}/all-{i+1:02d}.png"; await pg.screenshot(path=f); shots.append(f)
        await b.close(); return shots
try: shots = asyncio.run(main())
finally: srv.terminate()
cols = 4 if not phone else 6; tw = 480 if not phone else 195; th = int(tw * H / W)
sheet = Image.new("RGB", (cols * tw, ((len(shots) + cols - 1) // cols) * th), "white")
for i, f in enumerate(shots): sheet.paste(Image.open(f).resize((tw, th)), ((i % cols) * tw, (i // cols) * th))
dst = f"{out}/sheet-{'phone' if phone else 'desktop'}.png"; sheet.save(dst); print(dst)
