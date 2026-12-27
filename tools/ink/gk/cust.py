import asyncio,sys
from playwright.async_api import async_playwright
path,sec=sys.argv[1],int(sys.argv[2])
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1366,'height':768});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://127.0.0.1:8765/'+path+'/game.html');await pg.wait_for_timeout(800)
    await pg.evaluate("""(sec)=>{const box=document.createElement('div');box.id='tt';box.style.cssText='position:fixed;left:20px;top:20px;width:460px;display:grid;gap:8px;background:#fff;padding:10px;z-index:99';document.body.appendChild(box);
      const r=window.ACL_SECTIONS[sec].rounds.find(x=>x.type==='custom').make();r.mount(box,(ok,s,msg)=>{box.dataset.done=String(ok)+' '+msg});const q=document.createElement('p');q.textContent=r.q+' | '+r.answer;box.prepend(q)}""",sec)
    await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/cust.png');await pg.wait_for_timeout(5500)
    print('done:',await pg.evaluate("document.getElementById('tt').dataset.done"),errs)
    await b.close()
asyncio.run(m())
