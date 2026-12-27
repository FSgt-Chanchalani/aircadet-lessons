"""clsgame.py ID level '<json opts>' : build a classroom review game in the squadron classroom world.
opts: title, ck (8 labels), board (short board heading), menu, search, voice, start, again, unit, names, wrongMsg, doneMsg"""
import sys,json,re,subprocess
ID,level,opt=sys.argv[1],sys.argv[2],json.loads(sys.argv[3])
root='/home/claude/aircadet-lessons/';gp=root+f'lessons/{level}/game.html'
import os
op=f'/tmp/gk/orig_{ID}.html'
if not os.path.exists(op):open(op,'w').write(subprocess.run(['git','-C',root,'show',f'HEAD:lessons/{level}/game.html'],capture_output=True,text=True).stdout)
s=open(op).read()
i=s.find('const sections=[');k=i+len('const sections=');depth=0;instr=None;j=k
while True:
  c=s[j]
  if instr:
    if c=='\\':j+=2;continue
    if c==instr:instr=None
  else:
    if c in "'\"`":instr=c
    elif c=='[':depth+=1
    elif c==']':
      depth-=1
      if depth==0:break
  j+=1
arr=s[i:j+1]+';\n'
import re as _re
ends=[x for x in [s.find('\nconst N=',j),s.find('\nconst STEP',j),s.find('TeamGame.init(',j),s.find('/*ROUNDS*/',j)] if x>0]
raw=s[j+1:min(ends)].lstrip(';\n');keep=False;kl=[]
for l in raw.split('\n'):
  if l.startswith('sections['):keep=True
  elif l and not l[0].isspace() and l[0] not in ']})':keep=False
  if keep:kl.append(l)
extra='\n'.join(kl)+'\n'
def match(t,k):
  open_=t[k];close={'(' :')','{':'}','[':']'}[open_];depth=0;instr=None
  while k<len(t):
    c=t[k]
    if instr:
      if c=='\\':k+=2;continue
      if c==instr:instr=None
    else:
      if c in "'\"`":instr=c
      elif c in '([{':depth+=1
      elif c in ')]}':
        depth-=1
        if depth==0:return k
    k+=1
  return -1
def grab(nm):
  m=_re.search(r'function '+nm+r'\s*\(',s)
  if m:
    p=match(s,m.end()-1);bs=s.index('{',p);be=match(s,bs);return s[m.start():be+1]+'\n'
  m=_re.search(r'(?:const|let) '+nm+r'\s*=',s)
  if not m:return ''
  k=m.end()
  while s[k] in ' \n':k+=1
  mm=_re.match(r'\w+\s*=>\s*',s[k:])
  if mm:
    k2=k+mm.end()
    e=match(s,k2) if s[k2] in '([{' else s.index(';',k2)-1
    return s[m.start():e+1]+';\n'
  if s[k] in '([{':
    e=match(s,k)
    if s[k]=='(' and '=>' in s[e:e+4]:
      k2=s.index('=>',e)+2
      while s[k2] in ' \n':k2+=1
      e=match(s,k2) if s[k2] in '([{' else s.index(';',k2)-1
    return s[m.start():e+1]+';\n'
  return s[m.start():s.index(';',k)+1]+'\n'
base_txt=open('/tmp/gk/base.html').read()+open('/tmp/wl/hclass.js').read()+open('/tmp/wl/kit_ink.js').read()+open('/tmp/wl/kit_helpers.js').read()
def defined_in_base(n):return _re.search(r'(\bfunction\s+'+n+r'\b|\b(const|let)\s+'+n+r'\b|[,{]\s*'+n+r'\s*[=,}])',base_txt) is not None
want=list(opt.get('helpers',[]));seen=set();helpers=''
body_=arr+extra
for _ in range(6):
  names=set(_re.findall(r'\b([a-zA-Z_]\w*)\s*\(',body_+helpers))|set(want)
  new=[n for n in names if n not in seen and not defined_in_base(n) and (_re.search(r'function '+n+r'\s*\(',s) or _re.search(r'(?:const|let) '+n+r'\s*=',s))]
  if not new:break
  for n in sorted(new):
    seen.add(n);t=grab(n)
    if t and t not in helpers:helpers=t+helpers
defs='';done_=set()
for _it in range(5):
 for nm in sorted(set(_re.findall(r'\b([A-Z][A-Z0-9_]{1,})\b',arr+extra+helpers+defs))-{'N','STEP','TAU','PI'}-done_):
  done_.add(nm)
  if True:
   t=grab(nm)
   if not t:
     m=_re.search(r',\s*'+nm+r'\s*=\s*',s)
     if m:
       k=m.end()
       if s[k] in '([{':e=match(s,k);t='const '+nm+'='+s[k:e+1]+';\n'
       else:
         mm=_re.match(r"'[^']*'|\"[^\"]*\"|[\d.]+",s[k:])
         if mm:t='const '+nm+'='+mm.group(0)+';\n'
   defs=t+defs if (t and t not in defs and t not in helpers) else defs
for nm in opt.get('dropconst',[]):
  defs=_re.sub(r"const "+nm+r"=('[^']*'|\"[^\"]*\"|[\d.]+);\n","",defs)
  defs=_re.sub(r",\s*"+nm+r"=('[^']*'|\"[^\"]*\"|[\d.]+)","",defs)
  defs=_re.sub(r"const "+nm+r"=('[^']*'|\"[^\"]*\"|[\d.]+),","const ",defs)
q=defs+helpers+arr+extra
for a_,b_ in opt.get('resubs',[]):
  q=_re.sub(a_,b_,q)
for a_,b_ in opt.get('subs',[]):
  assert a_ in q,a_
  q=q.replace(a_,b_)
for name in opt.get('drop',[]):q=re.sub(r",?\s*\{type:'custom',make:"+name+r"\}","",q)
q=q.replace('const sections',opt.get('prelude','')+'const sections',1) if 'const sections' in q else opt.get('prelude','')+q
init=open('/tmp/gk/d23202.js').read();kk=init.index('const N=8,STEP=100;')
tail=init[kk:].replace("+' parts',scoreName:'Parts',teamNames:['Red crew','Blue crew'],",f"+' {opt.get('unit','steps')}',scoreName:'{opt.get('unit','steps').title()}',teamNames:{json.dumps(opt.get('names',['Red team','Blue team']))},")
if opt.get('range'):tail=tail.replace("show(){fit()}","show(item){CUR=(item&&item.q&&typeof item.q[3]==='string')?item.q[3]:'';fit()}");q="let CUR='';\n"+q
_seen=set();_out=[]
for _l in q.split('\n'):
  if _l.startswith('const ') and _l in _seen: continue
  _seen.add(_l);_out.append(_l)
q='\n'.join(_out)  # _dedupe
open(f'/tmp/gk/d{ID}.js','w').write(q+tail)
kit=open('/tmp/wl/kit_ink.js').read()+open('/tmp/wl/kit_helpers.js').read()
h=open(opt['world']).read().replace('const exp=Math.exp,','const ') if opt.get('world') else open('/tmp/wl/hrange.js' if opt.get('range') else '/tmp/wl/hlife.js' if opt.get('life') else '/tmp/wl/hclass.js').read().replace("const exp=Math.exp,","const ")
f=open('/tmp/gk/g10602h.js').read();frame=f[f.index("function bgHall()"):]
pre="""const {atan2,hypot}=Math,lg=(x0,y0,x1,y1,...cs)=>{const q=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q};
const W={T:0,SE:99};const sm=v=>{v=clamp(v);return v*v*(3-2*v)};const GRN2='#2fbf4f';
"""
LIFEBAY=r"""
function bay(PN,bad,done,age){/* the team's squad in the drill hall: each right answer brings one more cadet into the line */const n=floor(PN+.001);hall('day');
 wb(()=>{btxt(BOARD,24,-10,3,MK[0]);for(let i=0;i<8;i++){const x=10.4+i*3.6,y=-2;BX(null,x-1.3,y-1.3,2.6,2.6,.25);if(i<n)tickB(x,y)}},14,40);lead(4,.72,{mouth:bad?'o':done?'grin':'talk',R:[9,-24]});
 for(let i=0;i<8;i++){const on=i<n,x=12+i*4.4;al(on?1:.25,()=>cad(x,46,.52,{mouth:on?(done?'grin':'smile'):'flat',look:[0,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i}))}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,26-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(14+k*8,20+sin(W.T*3+k),1.4)}
"""
ex="const CK="+json.dumps(opt['ck'])+";const BOARD="+json.dumps(opt['board'])+r""";
function bay(PN,bad,done,age){/* the team's classroom: each right answer brings one more cadet into the lesson */const n=floor(PN+.001);
 room('day',{bulletin:false,board(){btxt(BOARD,24,-10,3,MK[0]);for(let i=0;i<8;i++){const x=11+i*3.8,y=-2;BX(null,x-1.4,y-1.4,2.8,2.8,.25);if(i<n)tickB(x,y)}}});
 teacher(4,.72,{mouth:bad?'o':done?'grin':'talk',R:[9,-24]});
 const P8=[[16,0],[26,1],[36,0],[46,1],[11,0],[21,1],[31,0],[41,1]];P8.forEach(([x,r],i)=>{const on=i<n,y=r?44:44;back(x-(r?0:0),i<4?40:47,.82,{hair:CHR[i%5],skin:CSK[(i+2)%5],long:i%2===1,hand:on&&((floor(W.T*.7)+i)%3===0)?(i%2?1:-1):0})});BX('#b48a5a',-60,44.4,180,2.4,.4);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('z',30+k*2,30-q*6,2+k*.4,DARK))}if(done)for(let k=0;k<4;k++)star(14+k*8,24+sin(W.T*3+k),1.4)}
"""
RANGEBAY=r'''
function bay(PN,bad,done,age){/* the team's place at the safety table on the range: each right answer ticks the next point */const n=floor(PN+.001);rangeRoom('day',{fl:38,targets:true,ty:8,mat:false});
 BX('#f5f7f9',6,-15,36,10,.45);txt(BOARD,24,-12.4,2.2,K);for(let i=0;i<8;i++){const x=10.4+i*3.9,y=-8;BX('#fff',x-1.3,y-1.3,2.6,2.6,.25);if(i<n){O('#2fa24f',x,y,1.1,.25);L('#fff',.4,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 BX('#7a6a54',-6,26,52,2,.4);L(DARK,.8,-2,28,-2,40.4);L(DARK,.8,42,28,42,40.4);rifle(-1,20.4,.9,{catchOn:true,bolt:done?'rear':'fwd',pump:'closed'});
 {const PT={safety:[16.2,1.45],bolt:[14.8,-1.3],grip:[11.2,2.2],pump:[28,2.2],feed:[18,-.9],butt:[-.2,1.6],trigger:[13.9,2.8],stock:[5,1.4],barrel:[29,0],muzzle:[39.5,0],chamber:[20.6,-.1],front:[38.8,-2.8],rear:[15.8,-3]};const t=PT[CUR];if(t&&!done){const x=-1+t[0]*.9,y=20.4+t[1]*.9,r=2+.3*sin(W.T*4);g.strokeStyle='#ffcf24';g.lineWidth=.7;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.strokeStyle='#14161c';g.lineWidth=.25;g.beginPath();g.arc(x,y,r+.45,0,TAU);g.stroke()}}
 rso(46,.72,{mouth:bad?'o':done?'grin':'talk',L:[-7,-22]});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(14+k*8,10+sin(W.T*3+k),1.4)}
'''
ex=(ex[:ex.index('function bay(')]+open(opt['bay']).read()) if opt.get('bay') else (ex[:ex.index('function bay(')]+RANGEBAY) if opt.get('range') else (ex[:ex.index('function bay(')]+LIFEBAY) if opt.get('life') else ex
frame=frame.replace("rangeRoom('day',{fl:31,lanes:1});",opt.get('bgcall','')) if opt.get('bay') else frame.replace("show(){fit()}","show(item){CUR=(item&&item.q&&typeof item.q[3]==='string')?item.q[3]:'';fit()}") if opt.get('range') else frame.replace("rangeRoom('day',{fl:31,lanes:1});","hall('day');" if opt.get('life') else "room('day',{});")
frame=frame.replace("g.fillStyle='#e9e4da';g.fillRect(0,0,w,h);","g.fillStyle='#ece4d3';g.fillRect(0,0,w,h);")
frame=frame.replace("s2='CHECK AGAIN'","s2="+json.dumps(opt.get('wrongMsg','NOT QUITE'))).replace("s2='PROVED SAFE'","s2="+json.dumps(opt.get('doneMsg','LESSON COMPLETE'))).replace("+' CHECKS'","+' "+opt.get('unit','steps').upper()+"'")
frame=frame.replace("g.translate(-22,-21);bay(Pp,bad,done,age);","g.translate(-24,-14);bay(Pp,bad,done,age);").replace("const cw=Wd*.64,u=min(cw/50,Hd/30);","const cw=Wd*.64,u=min(cw/52,Hd/56);")
frame=frame.replace("if(done)for(let k=0;k<4;k++)tick(14+k*4,5)","")
open(f'/tmp/gk/g{ID}c.js','w').write(pre+kit+h+ex+frame)
dd=json.load(open('/tmp/gk/s10602h.json'))
dd.update(id=opt['id'],title=opt['title'],search=opt['search'],voice=opt['voice'],menu=opt['menu'],start=opt.get('start','Start the lesson'),again=opt.get('again','New class'),bg='#e8e2d4')
json.dump(dd,open(f'/tmp/gk/s{ID}c.json','w'))
print(subprocess.run(['python3','/tmp/gk/mkgame.py',gp,f'/tmp/gk/s{ID}c.json',f'/tmp/gk/d{ID}.js',f'/tmp/gk/g{ID}c.js'],capture_output=True,text=True).stdout.strip())
if opt.get('range'):
  _s=open(gp).read();_s=_s.replace("show(){fit()}","show(item){CUR=(item&&item.q&&typeof item.q[3]==='string')?item.q[3]:'';fit()}");open(gp,'w').write(_s)
_s=open(gp).read();_s=_s.replace("wrong:-40,taskPts:150,unit:n=>min(N","wrong:0,taskPts:150,unit:n=>min(N");open(gp,'w').write(_s)
