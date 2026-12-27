import sys,subprocess,socket
s=socket.socket()
try: s.connect(('localhost',8765))
except Exception: subprocess.Popen('cd /home/claude/aircadet-lessons && setsid nohup python3 -m http.server 8765 >/dev/null 2>&1 &',shell=True);import time;time.sleep(1.5)
s.close()
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':800});errs=[]
  pg.on('console',lambda m:errs.append(m.text[:160]) if m.type=='error' else 0);pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
  pg.goto('http://localhost:8765/lessons/'+sys.argv[1]+'/'+(sys.argv[2] if len(sys.argv)>2 else 'slides.html'));pg.wait_for_timeout(1200)
  for i in range(70):
    pg.keyboard.press('ArrowRight');pg.wait_for_timeout(100)
  print('ERRORS:',set(errs));b.close()
