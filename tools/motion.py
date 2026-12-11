# Usage: python3 tools/motion.py M103.01 M106.02 ...  ->  % of pixels moving per slide with no clicks (0 = static)
import sys,asyncio,re,io
from playwright.async_api import async_playwright
from PIL import Image,ImageChops
import numpy as np
ROOT=__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
async def run(ids):
  async with async_playwright() as p:
    b=await p.chromium.launch()
    pg=await b.new_page(viewport={'width':1280,'height':720})
    for lid in ids:
      import glob;f=glob.glob(f'{ROOT}/lessons/level-*/{lid}/slides.html')[0]
      n=len(re.findall(r'<section class="slide"',open(f).read()))
      res=[]
      for i in range(n):
        await pg.goto('file://'+f+f'#s{i+1}');await pg.wait_for_timeout(1800)
        a=Image.open(io.BytesIO(await pg.screenshot())).convert('L');await pg.wait_for_timeout(1200)
        c=Image.open(io.BytesIO(await pg.screenshot())).convert('L')
        d=np.array(ImageChops.difference(a,c));res.append((d>12).mean()*100)
      print(lid,'avg %.1f%%'%np.mean(res),'still slides:',sum(r<0.5 for r in res),'/',n,' '.join('%.1f'%r for r in res),flush=True)
    await b.close()
asyncio.run(run(sys.argv[1:]))
