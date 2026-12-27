"""gen_cls.py ID level special.js out.js : board-driven classroom scenes for every slide, with special scenes overriding by id"""
import sys,re,json
ID,level,spec,out=sys.argv[1:5]
s=open(f'/home/claude/aircadet-lessons/lessons/{level}/slides.html').read()
def clean(t):t=re.sub(r'<[^>]+>','',t);t=re.sub(r'\s+',' ',t).strip();return t.replace('&amp;','&').replace('&gt;','>').replace('&lt;','<').replace('&#39;',"'")
def short(t,n=30):
  t=clean(t).upper()
  if len(t)<=n:return t
  cut=t[:n].rsplit(' ',1)[0];return cut.rstrip(',:;·')+'…'
D={}
for m in re.finditer(r'<section class="slide"([^>]*)>(.*?)</section>',s,re.S):
  attrs,body=m.groups();sid=re.search(r'data-id="([^"]+)"',attrs).group(1)
  vis=re.sub(r'<aside.*?</aside>','',body,flags=re.S)
  h2=re.search(r'<h2>(.*?)</h2>',vis,re.S);h2=short(h2.group(1),24) if h2 else ''
  qc='class="qc"' in vis
  lis=[]
  for li in re.findall(r'<li[^>]*>(.*?)</li>',vis,re.S):
    st=re.search(r'<strong>(.*?)</strong>',li)
    lis.append(short(st.group(1),26) if st else short(li,30))
  if not lis:lis=[short(x,30) for x in re.findall(r'<p class="big"[^>]*>(.*?)</p>',vis,re.S)]
  stp=re.search(r'data-steps="(\d+)"',attrs);D[sid]={'h':h2,'l':lis[:6],'qc':qc,'s':int(stp.group(1)) if stp else 0}
js="const DECK="+json.dumps(D)+";\n"+r"""
function gen(id){const d=DECK[id]||{h:'',l:[]},st=W.ST;const B=()=>{if(d.qc){btxt('QUICK CHECK',24,-2,4.2,MK[3]);return}btxt(d.h,24,-11,2.8,MK[1]);const n=d.l.length,z=n>4?1.8:2.2,gap=n>4?3.4:4.2;d.l.forEach((t,i)=>{if(d.s&&i>=st)return;tickB(11,-5+i*gap,MK[i%3]);btxt(t,13.6,-5+i*gap,z,i===st-1?MK[1]:MK[3],'left')})};
 if(typeof LIFE!=='undefined'){hall(LIFE.mood||'day');wb(B,10,44);lead(3,.8,{R:[10,-26]});backs([[14,1,{hand:(st%2)?1:0}],[26],[38,1,{hand:st>1&&st%2===0?-1:0}]]);return}
 room('day',{board:B});teacher(4,.76,{R:[9,-24],mouth:'talk'});desks([[14,1,{hand:(st%2)?1:0}],[24],[34,1,{hand:st>1&&st%2===0?-1:0}],[44]])}
"""
sp=open(spec).read()
js+=sp
js+="\nObject.keys(DECK).forEach(k=>{if(k!=='end'&&!S[k])S[k]={d(){gen(k)}}});if(!S.end)S.end={d(){if(typeof LIFE!=='undefined'){hall('eve');crew([10,18,26,34,42],.7,{mouth:'grin'});return}room('evening',{board(){btxt('THANK YOU',24,-4,5,MK[0])}});desks([])}};\n"
js+="\nconst FIT={};const MOOD={end:'evening'};\n" if 'const FIT' not in sp else '';open(out,'w').write(js);print('slides',len(D))
