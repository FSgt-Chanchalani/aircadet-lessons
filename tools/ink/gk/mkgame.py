"""mkgame.py <out game.html> <spec.json> <data.js> <draw.js>
spec: id,title,search,voice,menu,start,again,colors(js line),bg"""
import sys,json,re
out,spec,data,draw=sys.argv[1:5]
S=json.load(open(spec));s=open('/tmp/gk/base.html').read()
a=s.index('const sections=[');b=s.index("TeamGame.init(");b=s.index('\n',b)+1
D=open(data).read().rstrip('\n').replace('const N=8,STEP=100;','window.ACL_SECTIONS=sections;\nconst N=8,STEP=100;',1)
s=s[:a]+D+'\n'+s[b:]
a=s.index('const STARS=');b=s.index('requestAnimationFrame(frame);\n}')+len('requestAnimationFrame(frame);\n')
s=s[:a]+open(draw).read().rstrip('\n')+'\n'+s[b:]
s=re.sub(r'<title>.*?</title>',f"<title>EO {S['id']} Review Game: {S['title']}</title>",s)
s=re.sub(r'<meta name="claude:search"[^>]*>',f'<meta name="claude:search" content="{S["search"]}">',s)
s=re.sub(r'/\* VOICE:.*?\*/',S['voice'].strip(),s,flags=re.S)
s=s.replace('<p class="lab">EO M307.01 · Review game</p>',f'<p class="lab">EO {S["id"]} · Review game</p>').replace('<h1>Identify Proficiency Level Three Training Opportunities</h1>',f'<h1>{S["title"]}</h1>')
s=re.sub(r'<p>Your team builds its own space station.*?</p>',f'<p>{S["menu"]}</p>',s,flags=re.S)
s=s.replace('>Start docking<',f'>{S["start"]}<').replace('>New station<',f'>{S["again"]}<')
s=s.replace("const NAVY='#0e1a33',ORA='#ff8a3a',TEAL='#2ab0b0',RED='#e2483a',YEL='#ffd23a',INK='#0e1a33';",S['colors'])
s=s.replace('--bg:#060c22',f'--bg:{S["bg"]}')
for k in['M307.01','space station','Station','docking']:
  if k in s:print('LEFTOVER',k)
open(out,'w').write(s)
print('ok',len(s))
