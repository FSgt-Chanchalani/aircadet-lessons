"""conv.py <lesson dir> : rewrite a hand-built deck's sections into the world-deck format (keeps text, steps and presenter notes)"""
import sys,re,json
d=sys.argv[1];p=d+'/slides.html';s=open(p).read()
ID=d.rstrip('/').split('/')[-1]
L=json.load(open('/home/claude/aircadet-lessons/lessons.json'));L=L if isinstance(L,list) else L['lessons']
les=[l for l in L if l.get('id')==ID][0]
def clean(h):
  h=re.sub(r'<i>\s*</i>','',h);h=re.sub(r'\s(data-n|style)="[^"]*"','',h);return h.strip()
def inner_text(h):
  h=re.sub(r'</b>\s*<br\s*/?>\s*<b>','</b>, <b>',h);h=re.sub(r'<br\s*/?>',' ',h);h=re.sub(r'</b><b>','</b>, <b>',h);h=re.sub(r'</strong>\s*(?=[^\s:<,.])','</strong>: ',h)
  return re.sub(r'<(?!/?b\b|/?strong\b)[^>]+>','',h).strip()
out=[]
for m in re.finditer(r'<section class="slide[^"]*"([^>]*)>(.*?)</section>',s,re.S):
  attrs,body=m.groups();sid=re.search(r'data-id="([^"]+)"',attrs).group(1);st=re.search(r'data-steps="(\d+)"',attrs)
  if sid=='end' or 'class="fin"' in body:out.append(m.group(0));continue
  aside=re.search(r'<aside class="say".*?</aside>',body,re.S);aside=aside.group(0) if aside else '<aside class="say" hidden></aside>'
  vis=body.replace(aside,'')
  k=re.search(r'<p class="(?:fr|eb|k|lab)[^"]*">(.*?)</p>',vis,re.S);k=inner_text(k.group(1)) if k else ''
  if k:vis=vis.replace(re.search(r'<p class="(?:fr|eb|k|lab)[^"]*">(.*?)</p>',vis,re.S).group(0),'',1)
  h2=re.search(r'<h2[^>]*>(.*?)</h2>',vis,re.S) or (re.search(r'<h1>(.*?)</h1>',vis,re.S) if sid!='title' else None)
  if h2:vis=vis.replace(h2.group(0),'',1);h2=inner_text(h2.group(1))
  parts=[]
  if 'class="qc"' not in vis and re.search(r'class="q"',vis):
    qs=re.findall(r'class="q"[^>]*>(.*?)</(?:span|p|div|b)>.*?class="(?:a|ans)"[^>]*data-s="(\d+)"[^>]*>(.*?)</div>',vis,re.S)
    if qs:
      parts.append('<ol class="qc">'+''.join(f'\n<li><span class="q">{inner_text(q)}</span><div class="ans" data-s="{n}"><span>{inner_text(a)}</span></div></li>' for q,n,a in qs)+'</ol>');vis=''
  for tb in re.findall(r'<table[^>]*>.*?</table>',vis,re.S):
    rows=re.findall(r'<tr[^>]*>\s*<t[dh][^>]*>(.*?)</t[dh]>\s*<t[dh][^>]*>(.*?)</t[dh]>',tb,re.S)
    parts.append('<ul class="ls">'+''.join(f'\n<li class="big"><b>{inner_text(a)}</b>: {inner_text(b)}</li>' for a,b in rows)+'</ul>')
  for el in re.finditer(r'<ol class="qc">.*?</ol>|<(ul|ol)[^>]*>(.*?)</\1>|<p class="big"[^>]*>(.*?)</p>|<div class="acts">(.*?)</div></div>',vis,re.S):
    t=el.group(0)
    if t.startswith('<ol class="qc"'):parts.append(clean(t));continue
    if el.group(4) is not None or t.startswith('<div class="acts"'):
      items=re.findall(r'<b class="k">(.*?)</b><span>(.*?)</span>',t,re.S);parts.append('<ul class="ls">'+''.join(f'\n<li class="big"><strong>{a}</strong>: {inner_text(b)}</li>' for a,b in items)+'</ul>');continue
    if el.group(3) is not None:parts.append(f'<p class="big">{inner_text(el.group(3))}</p>');continue
    lis=re.findall(r'<li([^>]*)>(.*?)</li>',el.group(2),re.S);n=sum(1 for a,_ in lis if 'data-s' in a)
    r=f'<ul class="ls"'+(f' data-steps="{n}"' if n else '')+'>'
    for a,b in lis:
      ds=re.search(r'data-s="(\d+)"',a);r+=f'\n<li class="big"'+(f' data-s="{ds.group(1)}"' if ds else '')+f'>{inner_text(clean(b))}</li>'
    parts.append(r+'</ul>')
  if sid=='title':
    sub=''.join(x for x in parts if x.startswith('<p'))
    inner=f'<p class="k">EO {ID} · {les["minutes"]} min</p><h1 class="lt">{les["title"]}</h1>{sub}<p class="s" style="margin-top:auto">Powered by FSgt Chanchalani</p>'
  else:inner=(f'<p class="k">{k}</p>' if k else '')+(f'<h2>{h2}</h2>' if h2 else '')+''.join(parts)
  out.append(f'<section class="slide" data-id="{sid}"'+(f' data-steps="{st.group(1)}"' if st else '')+f'><div class="col">{inner}</div>{aside}</section>')
a=s.index('<section class="slide');b=s.rindex('</section>')+len('</section>')
s=s[:a]+'\n'.join(out)+s[b:]
open(p,'w').write(s);print('sections',len(out))
