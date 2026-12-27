"""gen_world.py ID level special.js out.js : every slide gets a view of the lesson's world (no whiteboard).
special.js defines: const VIEWS={name:(d,st)=>anchors}, const ROUTE=[[regex,'name'],...], const ORDER=['name',...]; optional S overrides.
A view draws the world and returns anchor points [[x,y],...] where the slide's key words appear as pill tags, one per step."""
import sys,re,json
ID,level,spec,out=sys.argv[1:5]
s=open(f'/home/claude/aircadet-lessons/lessons/{level}/slides.html').read()
def clean(t):t=re.sub(r'<[^>]+>','',t);t=re.sub(r'\s+',' ',t).strip();return t.replace('&amp;','&').replace('&gt;','>').replace('&lt;','<').replace('&#39;',"'")
def short(t,n=26):
  t=clean(t).upper()
  if len(t)<=n:return t
  cut=t[:n].rsplit(' ',1)[0];return cut.rstrip(',:;·')+'…'
D={};order=[]
for m in re.finditer(r'<section class="slide"([^>]*)>(.*?)</section>',s,re.S):
  attrs,body=m.groups();sid=re.search(r'data-id="([^"]+)"',attrs).group(1);order.append(sid)
  vis=re.sub(r'<aside.*?</aside>','',body,flags=re.S)
  h2=re.search(r'<h[12][^>]*>(.*?)</h[12]>',vis,re.S);k=re.search(r'class="k">(.*?)</p>',vis,re.S)
  qc='class="qc"' in vis
  lis=[]
  for li in re.findall(r'<li[^>]*>(.*?)</li>',vis,re.S):
    st=re.search(r'<(?:strong|b)>(.*?)</(?:strong|b)>',li)
    lis.append(short(st.group(1)) if st else short(li))
  if not lis:lis=[short(x) for x in re.findall(r'<p class="big"[^>]*>(.*?)</p>',vis,re.S)]
  stp=re.search(r'data-steps="(\d+)"',attrs)
  D[sid]={'h':clean(h2.group(1)) if h2 else '','k':clean(k.group(1)) if k else '','t':(clean(h2.group(1)) if h2 else '')+' '+(clean(k.group(1)) if k else '')+' '+' '.join(lis),'l':lis[:5],'qc':qc,'s':int(stp.group(1)) if stp else 0,'i':len(order)-1}
js="const DECK="+json.dumps(D)+";\n"+r"""
function tags(d,st,A){if(!A||d.qc)return;if(typeof TAGCOL!=='undefined')A=d.l.map((_,i)=>[TAGCOL[0],TAGCOL[1]+i*TAGCOL[2]]);const n=d.s?min(st,d.l.length):d.l.length;for(let i=0;i<n&&i<A.length;i++){const [x,y,px,py]=A[i];if(px!==undefined){g.setLineDash([.8,.6]);L('rgba(20,22,28,.6)',.25,x,y,px,py);g.setLineDash([])}pill(d.l[i],x,y,i===n-1&&d.s?'#d42a20':'#14161c','#fff',1.7)}}
function pickView(id){const d=DECK[id];for(const [re,v] of ROUTE)if(new RegExp(re,'i').test(d.t))return v;return ORDER[d.i%ORDER.length]}
function gen(id){const d=DECK[id],st=W.ST;const v=pickView(id);const A=VIEWS[v](d,st);tags(d,st,A)}
"""
sp=open(spec).read();js+=sp
if 'const FIT' not in sp:js+="const FIT={};const MOOD={end:'evening'};\n"
js+="\nObject.keys(DECK).forEach(k=>{if(!S[k])S[k]={d(){gen(k)}};if(typeof DEFFIT!=='undefined'&&!FIT[k]&&k!=='end')FIT[k]=DEFFIT});\n"
open(out,'w').write(js);print('slides',len(D))
