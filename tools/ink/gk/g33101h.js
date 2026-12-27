const {atan2,hypot}=Math,lg=(x0,y0,x1,y1,...cs)=>{const q=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q};
const W={T:0,SE:99};const sm=v=>{v=clamp(v);return v*v*(3-2*v)};const GRN2='#2fbf4f',PINK='#e0357a';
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
/* ---- the world: a wind tunnel test section, smoke streams and a model aircraft on its sting ---- */
const DARK='#2a2f36',STEEL='#8d97a3',STEEL2='#5f6873',ROOM='#d9dfe5',ROOM2='#c4ccd4',GLASS='#e9f4fb',SMOKE='rgba(255,255,255,.95)',MODEL='#f4f1ea',MRED='#d42a20',MBLU='#1f6fb5',PUSH='#e0357a',LIFT='#2fa24f';
function tunnel(mood,o={}){/* scene units: the glass test section x -4..48, y -15..33; floor 40.6 */const off=mood==='off';
 BX(lg(0,-60,0,40,off?'#3a3f48':ROOM,off?'#2f343b':ROOM2),-60,-60,180,101,0);
 /* ribbed concrete wall and pipes */for(let k=0;k<18;k++)L(off?'rgba(255,255,255,.04)':'rgba(40,50,60,.07)',.5,-60+k*10,-60,-60+k*10,40);L(STEEL2,1.2,-60,-20,120,-20);L('#c98a1a',.9,-60,-22.4,120,-22.4);for(let k=0;k<6;k++)BX(STEEL2,-50+k*26,-23.6,1.4,4.8,.2);
 /* the test section: steel frame, thick glass, a contraction cone on the left and diffuser on the right */
 P(off?'#4a5058':'#9aa3ad',[[-60,-26],[-4,-15],[-4,33],[-60,44]],.5);P(off?'#4a5058':'#9aa3ad',[[48,-15],[120,-24],[120,42],[48,33]],.5);
 RR(off?'#1e2228':'#3a4048',-5.6,-16.6,55.2,51.2,1.6,.6);BX(off?'#2a3340':GLASS,-4,-15,52,48,.4);
 if(!off){/* smoke streams from the rake, carried left to right */for(let r=0;r<10;r++){const y=-12+r*4.8;g.setLineDash([2.6,1.6]);g.lineDashOffset=-W.T*14-r;L(SMOKE,.55,-4,y,48,y);g.setLineDash([]);O('#fff',-3.4,y,.5,.15)}
  for(let k=0;k<10;k++){const q=(W.T*.55+R(k))%1;al(.55*(1-abs(q*2-1)),()=>O('#ffffff',-4+q*52,-13+R(k+9)*44,.35,0))}}
 for(let k=0;k<6;k++)O('#4a5058',-4.8+k*0,-14+k*9,.35,.1);for(let k=0;k<6;k++)O('#4a5058',48.8,-14+k*9,.35,.1);
 L('rgba(255,255,255,.55)',.5,0,-13,6,-7);L('rgba(255,255,255,.4)',.4,2,-13,8,-7);
 /* walkway, railing and floor */BX(off?'#30353c':'#a7afb7',-60,40.6,180,8,0);BX('#6d757e',-60,33,180,1.6,.3);for(let k=0;k<16;k++)L('rgba(0,0,0,.12)',.3,-60+k*10,40.6,-64+k*10.6,48);
 if(o.rail!==false){L(YEL,.6,-60,36.4,120,36.4);for(let k=0;k<12;k++)L(YEL,.5,-58+k*12,36.4,-58+k*12,40.6)}
 /* status light */O(off?'#3a2020':(W.T%1.2<.6?'#ff4a3a':'#a03028'),39.4,-18.6,.8,.25);txt(off?'TUNNEL OFF':'AIR ON',34.4,-18.6,1.3,off?'#888':DARK,'center',700)}
function cgMark(x,y,r=1.1){O('#fff',x,y,r,.3);g.beginPath();g.moveTo(x,y);g.arc(x,y,r,-PI/2,0);g.closePath();ink(K,0);g.beginPath();g.moveTo(x,y);g.arc(x,y,r,PI/2,PI);g.closePath();ink(K,0);O(null,x,y,r,.3)}
function sting(x,y){BX(STEEL2,x-.5,y,1,33-y,.25);BX('#4a5058',x-3,32,6,1.4,.3)}
/* side view, nose left, pivot at the centre of gravity (x,y); a = pitch (+ nose up); o.hi: 'stab' | 'wing' | 'fin' */
function side(x,y,s,a,o={}){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-a);g.translate(1,0);
 const H=c=>o.hi===c?YEL:null;
 P(H('fin')||MRED,[[9,-1.4],[13.6,-1.4],[14.6,-7.6],[12.2,-7.6]],.35);
 P(MODEL,[[-14,0],[-12,-2.2],[-6,-2.8],[4,-2.2],[14,-.8],[14.4,.4],[4,1.8],[-8,2.2],[-13,1.4]],.45);
 RR('#a9d3ec',-9,-2.6,4.6,1.6,.6,.25);L(MRED,.5,-12,.2,14,.2);
 P(H('wing')||'#e6e1d6',[[-6,.2],[-4.6,-.6],[1,-.2],[1.6,.2],[-4.6,.8]],.35);
 P(H('stab')||'#e6e1d6',[[10,-.6],[11,-1.1],[15,-.9],[15.2,-.5],[11,-.2]],.35);
 BX(DARK,-15,-1.1,1,2.2,.25);if(!o.still){const pa=W.T*30;L('rgba(40,40,45,.7)',.7,-15.4,-5*cos(pa),-15.4,5*cos(pa));al(.12,()=>O(DARK,-15.4,0,.5,0,5))}
 g.restore();if(o.cg!==false)cgMark(x,y,1*s)}
/* front view (the nose toward you), pivot at the centre of gravity; a = roll (+ right wing down); d = dihedral angle; o.high: high wing */
function front(x,y,s,a,d=.08,o={}){g.save();g.translate(x,y);g.scale(s,s);g.rotate(a);const wy=o.high?-2.4:o.low?2:0;
 P(MRED,[[-.5,-2],[.5,-2],[.4,-8.4],[-.4,-8.4]],.3);L('#cfcabe',.8,-6,-1.4,6,-1.4);
 for(const sd of[-1,1]){const ex=sd*16*cos(d),ey=wy-16*sin(d);P(o.hi==='wing'?YEL:'#e6e1d6',[[sd*2,wy-.5],[ex,ey-.45],[ex,ey+.45],[sd*2,wy+.5]],.35);O(MRED,ex,ey,.5,.15)}
 O(MODEL,0,0,2.6,.45);O('#a9d3ec',0,-.6,1.2,.2,.8);if(!o.still){al(.18,()=>O(DARK,0,0,5.6,0));const pa=W.T*30;L('rgba(40,40,45,.6)',.6,-5.4*cos(pa),-5.4*sin(pa),5.4*cos(pa),5.4*sin(pa))}O(DARK,0,0,.6,.2);
 if(o.leg!==false){L(DARK,.4,-1.4,2.2,-3,5);L(DARK,.4,1.4,2.2,3,5);O(DARK,-3,5.4,.8,.25);O(DARK,3,5.4,.8,.25)}
 g.restore();if(o.cg)cgMark(x,y+(o.high?1.4:0)*s*0,.9*s)}
/* top view, nose left, pivot at the centre of gravity; a = yaw (+ nose turns up the page); sw = sweepback of the wing tips */
function top(x,y,s,a,o={}){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-a);g.translate(1,0);const sw=o.sw||0;
 P(o.hi==='wing'?YEL:'#e6e1d6',[[-4.6,0],[-4.6-sw*0+sw,-16],[-1.6+sw,-16],[2,0],[-1.6+sw,16],[-4.6+sw,16]],.4);
 P(o.hi==='stab'?YEL:'#e6e1d6',[[10.6,0],[11.4,-6],[13.6,-6],[14,0],[13.6,6],[11.4,6]],.35);
 P(MODEL,[[-14,0],[-12,-1.6],[-4,-2],[8,-1.2],[14.4,-.5],[14.4,.5],[8,1.2],[-4,2],[-12,1.6]],.45);
 if(o.side){al(.45,()=>P(PUSH,[[1,-1.6],[14.4,-.6],[14.4,.6],[1,1.6]],0))}
 L(o.hi==='fin'?YEL:MRED,1.1,10,0,15,0);RR('#a9d3ec',-9,-1.1,4,2.2,.6,.25);
 if(!o.still){const pa=W.T*30;L('rgba(40,40,45,.7)',.7,-15,-5*cos(pa),-15,5*cos(pa))}BX(DARK,-15,-.6,1,1.2,.2);g.restore();if(o.cg!==false)cgMark(x,y,1*s)}
/* a push, then the model's answer: kind 'pos' returns, 'neu' stays, 'neg' runs away. Returns the angle */
function osc(kind,A=.32,per=7,ph=0){const t=(W.T+ph)%per,u=t-1;if(u<0)return 0;if(kind==='neu')return A*min(1,u*3);if(kind==='neg')return min(A*4,A*min(1,u*3)*exp(.5*u));return A*exp(-.75*u)*cos(2.6*u)}
function gust(x,y,ang,per=7,ph=0,len=8){/* a pink push arrow that arrives just before the model is disturbed */const t=(W.T+ph)%per;if(t>1.3)return;const q=clamp(t/1);al(min(1,(1.3-t)*3),()=>{g.save();g.translate(x,y);g.rotate(ang);arrowR(-len-6+q*6,0,-1.6+q*1.2,0,PUSH,.9);g.restore()})}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function arc(x,y,r,a0,a1,c,w=.6){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke();const ex=x+cos(a1)*r,ey=y+sin(a1)*r,ta=a1+(a1>a0?PI/2:-PI/2);P(c,[[ex+cos(ta)*w*2.4,ey+sin(ta)*w*2.4],[ex+cos(ta+2.3)*w*2.4,ey+sin(ta+2.3)*w*2.4],[ex+cos(ta-2.3)*w*2.4,ey+sin(ta-2.3)*w*2.4]],0)}
function monitor(x,y,w,h,f,lab){/* a data screen on a stand in front of the glass */BX(DARK,x-.6,y+h/2,1.2,40.6-y-h/2,.2);RR('#1b1f25',x-w/2-.8,y-h/2-.8,w+1.6,h+1.6,.8,.4);BX('#0f1a14',x-w/2,y-h/2,w,h,.2);g.save();g.beginPath();g.rect(x-w/2,y-h/2,w,h);g.clip();
 for(let k=1;k<6;k++)L('rgba(80,200,120,.12)',.2,x-w/2+k*w/6,y-h/2,x-w/2+k*w/6,y+h/2);L('rgba(80,200,120,.35)',.25,x-w/2,y,x+w/2,y);f();g.restore();if(lab)txt(lab,x-w/2+.6,y-h/2+1.2,1.2,'#7fe0a0','left',700)}
function trace(x0,y0,w,amp,fn,col='#5ff08f',t1=1){/* plot fn(t) for t in 0..1 */g.strokeStyle=col;g.lineWidth=.4;g.beginPath();for(let i=0;i<=80*t1;i++){const t=i/80;const v=fn(t);i?g.lineTo(x0+t*w,y0-v*amp):g.moveTo(x0+t*w,y0-v*amp)}g.stroke()}
function console_(x){/* the control console along the bottom: desk, screens, a QUICK CHECK screen */BX('#4a5058',x-26,33.6,52,7,.4);BX('#5f6873',x-27,32.6,54,1.4,.35);for(let k=0;k<8;k++){O(['#2fa24f','#e0a020','#d42a20','#1f6fb5'][k%4],x-22+k*2.2,36.4,.5,.15)}
 RR('#1b1f25',x-3,14,28,15,.8,.45);BX('#f5f7f9',x-2,15,26,13,.2);txt('QUICK CHECK',x+11,21.4,3.4,K);BX(DARK,x+10,29,2,3.6,.2)}
function sticker(s,x,y,c=K,z=2){pill(s,x,y,c,'#fff',z)}

const CK=['PITCH TEST','ROLL TEST','YAW TEST','STABILIZER','CENTRE OF GRAVITY','DIHEDRAL','SWEEPBACK','FIN'];
function bay(P,bad,done,age){/* the team's model in the tunnel: the more tests passed, the faster it settles */tunnel('day',{rail:false});const n=floor(P+.001),amp=bad?.45*max(0,1.6-age)/1.6:.26*(1-n/8)+.015;
 const a=amp*sin(W.T*(bad?9:2.6));sting(22,9);side(22,8,1.3,a,{hi:['','','','stab','','wing','wing','fin'][min(7,n)]||''});if(bad)gust(4,18,-.7,1.6,age%1.6)}
function bgHall(){}
function frame(ms){const now=ms/1000,dt=min(.05,lt?now-lt:.016);lt=now;T=now;W.T=now;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#d9dfe5';g.fillRect(0,0,w,h);{const sc=max(w/96,h/62);g.save();g.translate(w*.5,h*.6);g.scale(sc,sc);g.translate(-22,-10);tunnel('day');sting(22,9);side(22,8,1.3,sin(W.T*1.3)*.05);g.restore();g.fillStyle='rgba(30,36,44,.45)';g.fillRect(0,0,w,h)}bgHall();
 const G=TeamGame;if(G.phase&&G.phase!=='menu'&&G.teams.length){const qh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--qh'))||170;
  let ax,ay,aw,ah;if(wide){ax=w*.5;aw=w*.47;ay=h*.07;ah=h*.86}else{ax=w*.03;aw=w*.94;ay=h*.02+qh+10;const ob=document.getElementById('opts').offsetHeight||document.getElementById('task').offsetHeight||200;ah=max(120,h-h*.03-ob-10-ay)}
  const n=G.teams.length,rh=ah/n;
  G.teams.forEach((t,i)=>{const sc2=t.score||0,tgt=min(N,max(0,sc2/STEP));pos[i]+=(tgt-pos[i])*(1-exp(-dt*1.8));const act=n===2&&G.cur===i&&G.phase==='q',Pp=pos[i],f=fx.filter(e=>e.team===i).pop(),age=f?T-f.t:9,bad=f&&!f.ok&&age<1.6,done=floor(tgt+.001)>=N,col=i===0?RED:BLU;
   const x0=ax+6,y0=ay+rh*i+6,Wd=aw-12,Hd=rh-12;g.save();g.beginPath();g.roundRect(x0,y0,Wd,Hd,10);g.clip();
   g.fillStyle='#1d2026';g.fillRect(x0,y0,Wd,Hd);
   const cw=Wd*.64,u=min(cw/54,Hd/50);g.save();g.beginPath();g.rect(x0,y0,cw,Hd);g.clip();g.translate(x0+cw/2,y0+Hd/2);g.scale(u,u);g.translate(-22,-9);bay(Pp,bad,done,age);g.restore();
   /* the checklist on the team's kneeboard */const kx=x0+cw+Wd*.02,kw=Wd*.32,ky=y0+Hd*.16,kh=Hd*.8;g.fillStyle='#f5f1e6';g.beginPath();g.roundRect(kx,ky,kw,kh,6);g.fill();g.fillStyle='#8d97a3';g.fillRect(kx+kw/2-14,ky-5,28,9);
   const lh=kh/(N+.6),fs2=max(9,min(15,lh*.52));g.font=`700 ${fs2}px "Barlow Condensed",sans-serif`;g.textBaseline='middle';g.textAlign='left';
   for(let k=0;k<N;k++){const yy=ky+lh*(k+.8),on=k<floor(Pp+.001);g.strokeStyle=on?GRN2:'#8a8070';g.lineWidth=1.6;g.beginPath();g.arc(kx+12,yy,fs2*.45,0,TAU);g.stroke();if(on){g.beginPath();g.moveTo(kx+12-fs2*.25,yy);g.lineTo(kx+12-fs2*.05,yy+fs2*.22);g.lineTo(kx+12+fs2*.3,yy-fs2*.25);g.stroke()}g.fillStyle=on?'#1f6b2f':'#5a5448';g.fillText(CK[k],kx+12+fs2*.9,yy)}
   if(bad){const fz=max(14,min(Hd*.09,Wd*.035)),s2='UNSTABLE';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.globalAlpha=min(1,(1.6-age)*2);g.fillStyle=K;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84);g.globalAlpha=1}
   if(done){const fz=max(14,min(Hd*.09,Wd*.035)),s2='STABLE IN ALL AXES';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.fillStyle=col;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84)}
   g.restore();g.strokeStyle=act?col:'rgba(20,22,28,.35)';g.lineWidth=act?3:1.5;g.beginPath();g.roundRect(x0+.5,y0+.5,Wd-1,Hd-1,10);g.stroke();
   const fs=max(12,min(17,Hd*.07));g.font=`700 ${fs}px "Barlow Condensed",sans-serif`;g.textBaseline='top';const lab=(n===2?t.name:'Your team').toUpperCase()+(act?'  ·  YOUR CALL':''),r2=min(N,floor(tgt+.001))+' / '+N+' TESTS';
   g.textAlign='left';const lw=g.measureText(lab).width;g.fillStyle=act?col:K;g.fillRect(x0+8,y0+8,lw+12,fs*1.4);g.fillStyle='#fff';g.fillText(lab,x0+14,y0+8+fs*.2);
   g.textAlign='right';const rw=g.measureText(r2).width;g.fillStyle=K;g.fillRect(x0+Wd-rw-20,y0+8,rw+12,fs*1.4);g.fillStyle=YEL;g.fillText(r2,x0+Wd-14,y0+8+fs*.2)});}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
