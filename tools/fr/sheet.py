#!/usr/bin/env python3
"""One picture of every slide (last step) of a French deck, plus the game menu and first question.
   python3 tools/fr/sheet.py M103.01 [out.jpg]   (needs a local server: python3 -m http.server 8765)"""
import asyncio, sys, json, os
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))

async def main(id_, out):
    L = json.load(open(os.path.join(ROOT, 'lessons.json'))); L = L['lessons'] if isinstance(L, dict) else L
    l = next(x for x in L if x['id'] == id_)
    base = f"http://localhost:8765/{l['path']}/"
    shots, errs = [], []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1280, 'height': 720})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(base + 'slides.fr.html?lang=fr'); await pg.wait_for_timeout(1500)
        n = await pg.evaluate('Deck.n')
        for i in range(n):
            st = await pg.evaluate(f'Deck.steps({i})')
            await pg.evaluate(f'Deck.go({i},{st})'); await pg.wait_for_timeout(2600 if i == n - 1 else 1700)
            f = f'/tmp/fr/sh_{i}.jpg'; await pg.screenshot(path=f, type='jpeg', quality=70); shots.append(f)
        g = await b.new_page(viewport={'width': 1280, 'height': 720})
        g.on('pageerror', lambda e: errs.append('game: ' + str(e)))
        await g.goto(base + 'game.fr.html?lang=fr'); await g.wait_for_timeout(1200)
        await g.screenshot(path='/tmp/fr/sh_g0.jpg', type='jpeg', quality=70); shots.append('/tmp/fr/sh_g0.jpg')
        try:
            await g.click('#start'); await g.wait_for_timeout(1200)
            await g.screenshot(path='/tmp/fr/sh_g1.jpg', type='jpeg', quality=70); shots.append('/tmp/fr/sh_g1.jpg')
            await g.click('#opts button'); await g.wait_for_timeout(1000)
            await g.screenshot(path='/tmp/fr/sh_g2.jpg', type='jpeg', quality=70); shots.append('/tmp/fr/sh_g2.jpg')
        except Exception as e: errs.append('game click: ' + str(e)[:80])
        await b.close()
    W, H, C = 640, 360, 4
    R = (len(shots) + C - 1) // C
    sheet = Image.new('RGB', (W * C, H * R), 'white')
    for k, f in enumerate(shots):
        sheet.paste(Image.open(f).resize((W, H)), ((k % C) * W, (k // C) * H))
    sheet.save(out, quality=80)
    print(id_, n, 'slides', 'errors:', errs[:5])

asyncio.run(main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else f'/tmp/fr/{sys.argv[1]}.jpg'))
