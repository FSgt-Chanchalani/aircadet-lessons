const {atan2,hypot}=Math,lg=(x0,y0,x1,y1,...cs)=>{const q=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q};
const W={T:0,SE:99};const sm=v=>{v=clamp(v);return v*v*(3-2*v)};
/* ---- the comic ink kit from the lesson decks (EO M309.03) ---- */
const K='#14161c',RED='#d42a20',YEL='#ffcf24',BLU='#1f6fb5',WH='#ffffff',GRN='#3a9a4a',UNI='#3a68a8',UNI2='#2f5a94',OFF='#2c3340',CSK=['#f0c09a','#b97a50','#e3a57c','#7d4e30','#f3cfae'],CHR=['#3a2418','#15110f','#7a4a1e','#1c1512','#b5793a'];
const ink=(c,lw)=>{if(c){g.fillStyle=c;g.fill()}if(lw){g.strokeStyle=K;g.lineWidth=lw;g.lineJoin='round';g.stroke()}};
const P=(c,p,lw=.8)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();ink(c,lw)};
const BX=(c,x,y,a,b,lw=.8)=>P(c,[[x,y],[x+a,y],[x+a,y+b],[x,y+b]],lw);
const RR=(c,x,y,a,b,r,lw=.8)=>{g.beginPath();g.roundRect(x,y,a,b,r);ink(c,lw)};
const O=(c,x,y,r,lw=.8,ry)=>{g.beginPath();g.ellipse(x,y,max(0,r),max(0,ry===undefined?r:ry),0,0,TAU);ink(c,lw)};
const L=(c,lw,...p)=>{g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const limb=(c,w,...p)=>{L(K,w+1.3,...p);L(c,w,...p)};
const al=(a,f)=>{const o=g.globalAlpha;g.globalAlpha=o*clamp(a);f();g.globalAlpha=o};
const R=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-floor(x)};
const head=(x,y,r,o={})=>{const sk=o.skin||CSK[0],hr=o.hair||CHR[0],lw=max(.5,r*.13),lk=o.look||[0,0];g.save();g.translate(x,y);
 if(o.long)P(hr,[[-r*1.08,-r*.2],[-r*1.2,r*1.25],[-r*.5,r*1.1],[r*.5,r*1.1],[r*1.2,r*1.25],[r*1.08,-r*.2]],lw);
 O(sk,-r*.98,r*.08,r*.24,lw);O(sk,r*.98,r*.08,r*.24,lw);O(sk,0,0,r,lw);
 g.beginPath();g.moveTo(-r*1.02,-r*.05);g.bezierCurveTo(-r*1.1,-r*1.15,r*1.1,-r*1.15,r*1.02,-r*.05);g.bezierCurveTo(r*.7,-r*.62,-r*.2,-r*.7,-r*1.02,-r*.05);ink(hr,lw);
 const blink=(T*.7+(o.ph||0)*.37)%4<.08,ex=lk[0]*r*.12,ey=lk[1]*r*.1;
 for(const s of[-1,1]){if(blink)L(K,lw,s*r*.38-r*.13,r*.02,s*r*.38+r*.13,r*.02);else{O(WH,s*r*.38,r*.02,r*.19,lw*.7,r*.22);O(K,s*r*.38+ex,r*.04+ey,r*.1,0)}
  const by=o.brow==='up'?-r*.36:-r*.28;L(K,lw,s*r*.22,by,s*r*.55,by-(o.brow==='up'?r*.05:0))}
 O('rgba(230,110,110,.35)',-r*.62,r*.36,r*.14,0);O('rgba(230,110,110,.35)',r*.62,r*.36,r*.14,0);
 const m=o.mouth||'smile',my=r*.48;if(m==='smile'){g.beginPath();g.arc(0,my-r*.1,r*.26,.2,PI-.2);g.strokeStyle=K;g.lineWidth=lw;g.stroke()}
 if(m==='grin'){g.beginPath();g.arc(0,my-r*.12,r*.32,0,PI);g.closePath();ink('#7a1c1c',lw)}if(m==='flat')L(K,lw,-r*.2,my,r*.2,my);
 if(m==='o')O('#7a1c1c',0,my,r*.13,lw);if(m==='talk'){const q=abs(sin(T*9+(o.ph||0)));O('#7a1c1c',0,my,r*(.3-.06*q),lw*.8,r*(.06+.2*q))}g.restore()};
/* a cadet: feet at (x,y), 40 units tall at s=1. L and R are hand positions; pl4 adds sergeant chevrons; c=OFF is an officer */
const cad=(x,y,s,o={})=>{const c=o.c||UNI,ph=o.walk,sk=o.skin||CSK[0];g.save();g.translate(x,y);g.scale(s,s);const st=ph===undefined?0:sin(ph)*4;
 const bob=ph===undefined?sin(T*2+x)*.25:-abs(cos(ph))*.8,leg=c===OFF?'#232833':'#26406e';
 O('rgba(0,0,0,.18)',0,.2,8,0,1.4);limb(leg,3.6,-2.2,-14,-2.2-st*.5,-7,-2.4-st,-1.4);limb(leg,3.6,2.2,-14,2.2+st*.5,-7,2.4+st,-1.4);O(K,-2.9-st,-.8,2.6,0,1.4);O(K,2.9+st,-.8,2.6,0,1.4);g.translate(0,bob);
 const arm=(sx,h)=>{const ax=sx*5.2,ay=-25.6,d=hypot(h[0]-ax,h[1]-ay),a=atan2(h[1]-ay,h[0]-ax),l=7.4,k=min(1,d/(2*l)),b=Math.acos(k)*(h[1]>-18?-sx:sx),ex=ax+cos(a+b)*l,ey=ay+sin(a+b)*l,hx=d>2*l?ax+cos(a)*2*l:h[0],hy=d>2*l?ay+sin(a)*2*l:h[1];limb(c,3.2,ax,ay,ex,ey,hx,hy);
  if(o.pl4&&sx<0){g.save();g.translate((ax+ex)/2,(ay+ey)/2);g.rotate(atan2(ey-ay,ex-ax));for(let i=0;i<3;i++)L(YEL,.55,-1.2+i*.9,-1.3,-.4+i*.9,0,-1.2+i*.9,1.3);g.restore()}O(sk,hx,hy,1.9,.6)};
 const Lh=o.L||[-6.4,-11.6],Rh=o.R||[6.4,-11.6];
 P(c,[[-6,-27.4],[6,-27.4],[5.6,-13],[-5.6,-13]],.9);P('#cfe2f5',[[-2.6,-27.6],[2.6,-27.6],[0,-22]],.5);P(K,[[-.7,-27],[.7,-27],[.9,-23.4],[0,-22.2],[-.9,-23.4]],0);L(K,.5,0,-22,0,-13.2);for(let i=0;i<3;i++)O(c===OFF?'#d9c27a':YEL,-1.1,-20.6+i*2.5,.55,.25);BX(c===OFF?'#1b1f27':'#26406e',-5.8,-16.2,11.6,1.8,.5);O(YEL,0,-15.3,1,.35);
 arm(-1,Lh);arm(1,Rh);if(o.hold)o.hold();
 head(0,-33.4,5.6,{...o,skin:sk});g.restore()};

function pill(s,x,y,c=K,fg='#fff',z=2.2){g.font=`700 ${z}px "Barlow Condensed",sans-serif`;const w=g.measureText(s).width+z*1.4;RR(c,x-w/2,y-z*.95,w,z*1.6,z*.8,.35);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y-z*.12)}
function card(s,x,y,w,c=WH,fg=K,z=1.9){RR(c,x-w/2,y-z*1.2,w,z*2.4,.6,.45);g.font=`700 ${z}px "Barlow Condensed",sans-serif`;g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)}
function tick(x,y,s=1,c=GRN){O(c,x,y,1.4*s,.4);L('#fff',.5*s,x-.6*s,y,x-.1*s,y+.5*s,x+.7*s,y-.5*s)}
function star(x,y,r,c=YEL){g.beginPath();for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,rr=k%2?r*.45:r;g.lineTo(x+cos(a)*rr,y+sin(a)*rr)}g.closePath();ink(c,.4)}
function bubble(s,x,y,z=1.7){g.font=`700 ${z}px "Barlow Condensed",sans-serif`;const w=g.measureText(s).width+z*1.6;RR(WH,x-w/2,y-z*1.1,w,z*2.2,z*.7,.45);P(WH,[[x-1,y+z*1.05],[x+1,y+z*1.05],[x-.6,y+z*2]],.45);g.fillStyle=K;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)}
function txt(s,x,y,z,c=K,a='center',w=800){g.fillStyle=c;g.font=`${w} ${z}px "Barlow Condensed",sans-serif`;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)}
/* ---- the world: the cockpit of a light aircraft at the run-up area, engine running ---- */
const DARK='#2a2f36',STEEL='#8d97a3';const PANEL='#2b2f36',PANEL2='#23262c',GLARE='#17191d',DIAL='#111317',GRN2='#2fbf4f',AMB='#f2b81c',RD='#e2342a',CRM='#f3f1ea',SKY1='#7fc0ec',SKY2='#d8eefa';
const GA={tach:[8,24,8.5],mp:[27,24,8.5],op:[41,13,4.3],ot:[41,24,4.3],cht:[41,35,4.3]};
const ARCS={tach:[[.18,.7,GRN2],[.7,.78,AMB],[.78,.8,RD]],mp:[[.21,.55,GRN2],[.575,.59,RD]],op:[[.35,.7,GRN2],[.2,.35,AMB],[.7,.85,AMB],[.85,.9,RD],[.15,.2,RD]],ot:[[.35,.7,GRN2],[.7,.85,AMB],[.85,.9,RD]],cht:[[.3,.68,GRN2],[.68,.82,AMB],[.82,.86,RD]]};
const NAME={tach:'RPM x100',mp:'MAN PRESS',op:'OIL PRESS',ot:'OIL TEMP',cht:'CHT'};
const ga=v=>-PI*1.25+clamp(v)*PI*1.5;
function gauge(k,v,o={}){const [x,y,r]=GA[k],hi=o.hi;g.save();
 if(hi)al(.5+.3*sin(W.T*4),()=>O('rgba(255,210,80,.0)',x,y,r+1.2,0));
 O('#3a3f47',x,y,r+.9,.5);O(DIAL,x,y,r,.35);if(hi){g.strokeStyle=YEL;g.lineWidth=.55;g.beginPath();g.arc(x,y,r+1.25,0,TAU);g.stroke()}
 (ARCS[k]||[]).forEach(([a0,a1,c])=>{g.strokeStyle=c;g.lineWidth=r*.13;g.beginPath();g.arc(x,y,r*.82,ga(a0),ga(a1));g.stroke()});
 const nt=k==='tach'||k==='mp'?8:5;for(let i=0;i<=nt;i++){const a=ga(i/nt);L(CRM,r*.04+.05,x+cos(a)*r*.62,y+sin(a)*r*.62,x+cos(a)*r*.72,y+sin(a)*r*.72);
  if(k==='tach')txt(String(i*5),x+cos(a)*r*.5,y+sin(a)*r*.5,r*.13,CRM,'center',700);if(k==='mp')txt(String(10+i*3),x+cos(a)*r*.5,y+sin(a)*r*.5,r*.12,CRM,'center',700)}
 txt(NAME[k],x,y+r*.42,r*(k==='tach'||k==='mp'?.12:.17),CRM,'center',700);if(k==='tach'){RR('#000',x-r*.22,y+r*.58,r*.44,r*.16,.1,.1);txt(String(1240+floor(W.T/60)).padStart(5,'0'),x,y+r*.66,r*.11,CRM,'center',700)}
 const a=ga(v)+sin(W.T*7+x)*.008*(o.off?0:1);L('#f4f4f4',r*.06+.1,x-cos(a)*r*.12,y-sin(a)*r*.12,x+cos(a)*r*.78,y+sin(a)*r*.78);O('#555b64',x,y,r*.1,.2);
 g.restore()}
function screws(x,y,w,h){for(const [a,b] of[[x+.8,y+.8],[x+w-.8,y+.8],[x+.8,y+h-.8],[x+w-.8,y+h-.8]])O('#4a4f58',a,b,.35,.12)}
function cockpit(mood,o={}){/* scene units: windshield y<6, glareshield 6–8.4, panel below; throttle quadrant bottom middle */
 const dusk=mood==='dusk',off=o.off;
 /* outside: the run-up area at the end of the runway */BX(lg(0,-40,0,6,dusk?'#3a3456':SKY1,dusk?'#f2a25e':SKY2),-60,-40,180,46,0);
 for(let i=0;i<4;i++){const cx=-40+((W.T*1.1+i*30)%120);al(dusk?.5:.9,()=>{O('#fff',cx,-14+i*2.6,3.2,0,1.3);O('#fff',cx+2.6,-14.8+i*2.6,2.4,0,1.1)})}
 BX(dusk?'#5e6a4a':'#8fbf6a',-60,-2,180,8,0);P(dusk?'#6b6f76':'#9aa0a6',[[8,6],[36,6],[26,-2],[18,-2]],0);for(let k=0;k<5;k++)BX('#fff',21.6,-1.4+k*1.6,.8,.9,0);
 L(YEL,.35,15,2.4,29,2.4);L(YEL,.35,15,3.2,29,3.2);
 {const q=(W.T*.05)%1,px=-20+q*90;g.save();g.translate(px,-3.4-max(0,q-.5)*12);BX('#fff',-2,-.3,4,.6,0);BX('#fff',-.4,-.9,.8,1.8,0);g.restore()}
 /* windsock */L('#666',.25,42,-2,42,-7);P('#ff7a1a',[[42,-7],[45.2+sin(W.T*2)*.3,-6.5],[45.2+sin(W.T*2)*.3,-5.7],[42,-5.4]],.15);
 /* the cowling and the propeller */P('#e9e6dd',[[4,8],[40,8],[34,3.4],[10,3.4]],.45);L('#d42a20',.6,9,5.4,35,5.4);
 if(!off){al(.16,()=>O('#6a6f78',22,-4,11,0,10));const a=W.T*40;L('rgba(40,40,45,.6)',1,22-cos(a)*11,-4-sin(a)*.6,22+cos(a)*11,-4+sin(a)*.6)}else{L(DARK,1.1,22-2,-12,22+2,4);O(DARK,22,-4,.9,.3)}O('#d9d9d9',22,-4,1.4,.4);
 /* window frame */L('#1a1c20',1.4,-6,-40,0,8);L('#1a1c20',1.4,50,-40,44,8);
 /* glareshield and panel */BX(GLARE,-60,6,180,2.6,.4);BX(PANEL,-60,8.4,180,40,0);for(let k=0;k<8;k++)L('rgba(255,255,255,.03)',.3,-60,10+k*4,120,10+k*4);
 BX(PANEL2,0,13,35,22.4,.3);screws(0,13,35,22.4);BX(PANEL2,36.2,7.8,9.6,32.6,.3);screws(36.2,7.8,9.6,32.6);
 /* a row of switches along the bottom */for(let k=0;k<5;k++){BX('#3a3f47',-1+k*2.4,37.2,1.4,2,.15);L('#ccc',.35,-.3+k*2.4,38.2,-.3+k*2.4,36.6)}
 /* throttle quadrant: throttle (black), propeller (blue), mixture (red) */const lv=o.lev||{};BX('#1e2126',13.4,36.6,13,8,.35);
 [['thr','#111',16],['prop','#2c62b5',20],['mix','#d42a20',24]].forEach(([n,c,x])=>{const p=lv[n]===undefined?.75:lv[n],ty=42-p*5;BX('#555',x-.25,ty,.5,44-ty,0);O(c,x,ty,1.15,.3);if(o.lab)txt(n==='thr'?'THROTTLE':n==='prop'?'PROP':'MIXTURE',x,45.4,.8,CRM,'center',700)});
 if(o.hand!==false){/* the cadet pilot's hand on the throttle, blue sleeve with the cuff */const p=lv.thr===undefined?.75:lv.thr,ty=42-p*5;P('#3a68a8',[[0,48],[7,48],[14.6,ty+2.2],[13.2,ty-.6]],.4);P('#2f5a94',[[12,ty+2.6],[14.8,ty+1.6],[14.2,ty-1.2],[11.6,ty-.2]],.3);O(CSK[0],16,ty,1.5,.35)}
 /* gauges */const V=o.v||{};Object.keys(GA).forEach(k=>{const dim=o.dim&&o.dim.includes(k);al(dim?.35:1,()=>gauge(k,V[k]===undefined?{tach:off?0:.42,mp:off?.66:.5,op:off?0:.55,ot:off?.15:.5,cht:off?.12:.48}[k]:V[k],{hi:o.hi===k||(o.hi&&o.hi.includes&&o.hi.includes(k)),off}))});
 /* annunciator lights */const wl=o.warn;O(wl&&W.T%1<.5?RD:'#4a2020',38,9.8,.6,.2);O('#1f3a22',40,9.8,.6,.2);O('#3a3420',42,9.8,.6,.2)}
function kneeboard(s,x,y,w=14,h=9){/* a cadet's kneeboard card clipped to the glareshield */RR('#f5f1e6',x-w/2,y-h/2,w,h,.4,.4);BX('#8d97a3',x-2,y-h/2-.8,4,1.6,.3);for(let k=0;k<3;k++)L('rgba(0,0,0,.2)',.25,x-w/2+1.4,y+1+k*1.4,x+w/2-1.4,y+1+k*1.4);txt(s,x,y-1.8,w>13?2.6:2.2,K)}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function inset(x,y,w,h,f){/* a small round-cornered picture card */RR('#fff',x-w/2,y-h/2,w,h,.5,.3);g.save();g.beginPath();g.rect(x-w/2+.4,y-h/2+.4,w-.8,h-.8);g.clip();f();g.restore()}
function cyl(x,y,s,o={}){/* a tiny cylinder cutaway for the insets */g.save();g.translate(x,y);g.scale(s,s);BX('#c3cad2',-3,-4,6,8,.3);BX('#7d8792',-2.6,o.py||1,5.2,2,.25);if(o.fire)al(.7+.3*sin(W.T*20),()=>BX(o.fire,-2.6,-3.6,5.2,(o.py||1)+3.4,0));if(o.glow)for(let k=0;k<3;k++)al(.5+.5*sin(W.T*6+k),()=>O('#ffb030',-1.6+k*1.6,-3,.45,0));BX(DARK,-3.4,-5,6.8,1.1,.25);g.restore()}

const CK=['ENGINE START','OIL PRESSURE','OIL TEMP','CYL HEAD TEMP','TACHOMETER','MANIFOLD PRESS','POWER CHECK','READY TO GO'];
function runup(P,bad,done){/* needles and levers follow the run-up checklist */const n=floor(P+.001),f=P-n,on=n>=1;
 const V={op:n<1?0:n<2?.8:.55,ot:n<3?.18+.1*min(1,n):.5,cht:n<4?.2:.48,tach:n<1?0:n<7?.42:.62,mp:n<1?.83:n<6?.5:n<7?.4:.52};
 cockpit('day',{off:!on,v:V,warn:bad,lev:{thr:n>=7?.95:.6,prop:n>=7?1:.6,mix:1},hi:['','op','ot','cht','tach','mp','tach mp',''][min(7,n)]||''})}
function bgHall(){}
function frame(ms){const now=ms/1000,dt=min(.05,lt?now-lt:.016);lt=now;T=now;W.T=now;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#23262c';g.fillRect(0,0,w,h);{const sc=max(w/96,h/62);g.save();g.translate(w*.5,h*.62);g.scale(sc,sc);g.translate(-22,-14);cockpit('day',{hand:false});g.restore();g.fillStyle='rgba(20,22,26,.55)';g.fillRect(0,0,w,h)}bgHall();
 const G=TeamGame;if(G.phase&&G.phase!=='menu'&&G.teams.length){const qh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--qh'))||170;
  let ax,ay,aw,ah;if(wide){ax=w*.5;aw=w*.47;ay=h*.07;ah=h*.86}else{ax=w*.03;aw=w*.94;ay=h*.02+qh+10;const ob=document.getElementById('opts').offsetHeight||document.getElementById('task').offsetHeight||200;ah=max(120,h-h*.03-ob-10-ay)}
  const n=G.teams.length,rh=ah/n;
  G.teams.forEach((t,i)=>{const sc2=t.score||0,tgt=min(N,max(0,sc2/STEP));pos[i]+=(tgt-pos[i])*(1-exp(-dt*1.8));const act=n===2&&G.cur===i&&G.phase==='q',Pp=pos[i],f=fx.filter(e=>e.team===i).pop(),age=f?T-f.t:9,bad=f&&!f.ok&&age<1.6,done=floor(tgt+.001)>=N,col=i===0?RED:BLU;
   const x0=ax+6,y0=ay+rh*i+6,Wd=aw-12,Hd=rh-12;g.save();g.beginPath();g.roundRect(x0,y0,Wd,Hd,10);g.clip();
   g.fillStyle='#1d2026';g.fillRect(x0,y0,Wd,Hd);
   const cw=Wd*.64,u=min(cw/50,Hd/52);g.save();g.beginPath();g.rect(x0,y0,cw,Hd);g.clip();g.translate(x0+cw/2,y0+Hd/2);g.scale(u,u);g.translate(-22,-18);runup(Pp,bad,done);g.restore();
   /* the checklist on the team's kneeboard */const kx=x0+cw+Wd*.02,kw=Wd*.32,ky=y0+Hd*.16,kh=Hd*.8;g.fillStyle='#f5f1e6';g.beginPath();g.roundRect(kx,ky,kw,kh,6);g.fill();g.fillStyle='#8d97a3';g.fillRect(kx+kw/2-14,ky-5,28,9);
   const lh=kh/(N+.6),fs2=max(9,min(15,lh*.52));g.font=`700 ${fs2}px "Barlow Condensed",sans-serif`;g.textBaseline='middle';g.textAlign='left';
   for(let k=0;k<N;k++){const yy=ky+lh*(k+.8),on=k<floor(Pp+.001);g.strokeStyle=on?GRN2:'#8a8070';g.lineWidth=1.6;g.beginPath();g.arc(kx+12,yy,fs2*.45,0,TAU);g.stroke();if(on){g.beginPath();g.moveTo(kx+12-fs2*.25,yy);g.lineTo(kx+12-fs2*.05,yy+fs2*.22);g.lineTo(kx+12+fs2*.3,yy-fs2*.25);g.stroke()}g.fillStyle=on?'#1f6b2f':'#5a5448';g.fillText(CK[k],kx+12+fs2*.9,yy)}
   if(bad){const fz=max(14,min(Hd*.09,Wd*.035)),s2='CHECK AGAIN';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.globalAlpha=min(1,(1.6-age)*2);g.fillStyle=K;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.3-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.3);g.globalAlpha=1}
   if(done){const fz=max(14,min(Hd*.09,Wd*.035)),s2='RUN-UP COMPLETE';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.fillStyle=col;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.3-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.3)}
   g.restore();g.strokeStyle=act?col:'rgba(20,22,28,.35)';g.lineWidth=act?3:1.5;g.beginPath();g.roundRect(x0+.5,y0+.5,Wd-1,Hd-1,10);g.stroke();
   const fs=max(12,min(17,Hd*.07));g.font=`700 ${fs}px "Barlow Condensed",sans-serif`;g.textBaseline='top';const lab=(n===2?t.name:'Your crew').toUpperCase()+(act?'  ·  YOUR CALL':''),r2=min(N,floor(tgt+.001))+' / '+N+' CHECKS';
   g.textAlign='left';const lw=g.measureText(lab).width;g.fillStyle=act?col:K;g.fillRect(x0+8,y0+8,lw+12,fs*1.4);g.fillStyle='#fff';g.fillText(lab,x0+14,y0+8+fs*.2);
   g.textAlign='right';const rw=g.measureText(r2).width;g.fillStyle=K;g.fillRect(x0+Wd-rw-20,y0+8,rw+12,fs*1.4);g.fillStyle=YEL;g.fillText(r2,x0+Wd-14,y0+8+fs*.2)});}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
