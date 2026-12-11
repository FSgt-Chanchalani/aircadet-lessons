# Usage: python3 tools/shots.py level-2/M203.01 s1,s4-2 [1280x720]  ->  /tmp/sh.png (slide close-ups; s4-2 = slide 4, step 2)
import asyncio,subprocess,sys,time
from PIL import Image
lesson,hashes=sys.argv[1],sys.argv[2].split(',')
vw,vh=(int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '1280x720').split('x'))
srv=subprocess.Popen([sys.executable,'-m','http.server','8775','-d',__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__))),'-b','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
async def m():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':vw,'height':vh})
        for i,hs in enumerate(hashes):
            await pg.goto(f'http://127.0.0.1:8775/lessons/{lesson}/slides.html#'+hs);await pg.reload();await pg.wait_for_timeout(1800);await pg.screenshot(path=f'/tmp/sh_{i}.png')
        await b.close()
asyncio.run(m());srv.terminate()
n=len(hashes);cols=2;tw=800 if vw>vh else 300;th=int(tw*vh/vw)
W=Image.new('RGB',(tw*cols,th*((n+1)//cols)),'white')
for i in range(n):W.paste(Image.open(f'/tmp/sh_{i}.png').resize((tw,th)),((i%cols)*tw,(i//cols)*th))
W.save('/tmp/sh.png')
