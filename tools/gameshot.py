# Usage: python3 tools/gameshot.py level-2/M203.03 300 800  ->  /tmp/gm.png (menu, desktop and phone, after one pick)
import asyncio,subprocess,sys,time
from PIL import Image
lesson,s1,s2=sys.argv[1],sys.argv[2],sys.argv[3]
srv=subprocess.Popen([sys.executable,'-m','http.server','8783','-d',__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__))),'-b','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
async def m():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for nm,vp in [('d',{'width':1280,'height':720}),('p',{'width':390,'height':844})]:
            pg=await b.new_page(viewport=vp);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.goto(f'http://127.0.0.1:8783/lessons/{lesson}/game.html');await pg.wait_for_timeout(500)
            if nm=='d':await pg.screenshot(path='/tmp/gm_menu.png')
            await pg.check('input[name=pl][value="2"]');await pg.click('#start');await pg.wait_for_timeout(400)
            await pg.evaluate(f'TeamGame.teams[0].score={s1};TeamGame.teams[1].score={s2}');await pg.wait_for_timeout(600);await pg.locator('#opts .opt').nth(1).click();await pg.wait_for_timeout(1400)
            await pg.screenshot(path=f'/tmp/gm_{nm}.png');print(errs)
        await b.close()
asyncio.run(m());srv.terminate()
a=Image.open('/tmp/gm_d.png').resize((960,540));m_=Image.open('/tmp/gm_menu.png').resize((960,540));c=Image.open('/tmp/gm_p.png').resize((300,650))
W=Image.new('RGB',(1260,1080),'white');W.paste(m_,(0,0));W.paste(a,(0,540));W.paste(c,(960,0));W.save('/tmp/gm.png')
