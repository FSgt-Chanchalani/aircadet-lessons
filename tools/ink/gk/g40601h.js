const {atan2,hypot}=Math,lg=(x0,y0,x1,y1,...cs)=>{const q=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q};
const W={T:0,SE:99};const sm=v=>{v=clamp(v);return v*v*(3-2*v)};const GRN2='#2fbf4f';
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
/* ---- the world: the squadron's indoor air rifle range ---- */
const DARK='#2a2f36',STEEL='#8d97a3',WOOD='#9a6a3a',WOOD2='#7a4f28',BLK='#1b1d22',MAT='#5c6b5a',LINE='#d42a20',WALLR='#e9e4da',WALLR2='#d8d1c4',GLASSB='#7fc4f0';
function rangeRoom(mood,o={}){/* scene units: firing line at x = o.fl (default 21), targets at x 44, floor 40.6 */const fl=o.fl===undefined?21:o.fl,night=mood==='night';
 BX(lg(0,-60,0,40,night?'#3a3848':WALLR,night?'#4a4458':WALLR2),-60,-60,180,101,0);
 /* block wall courses */for(let r=0;r<20;r++){const y=-30+r*3.4;L(night?'rgba(255,255,255,.05)':'rgba(90,80,60,.1)',.25,-60,y,120,y);for(let k=0;k<20;k++)L(night?'rgba(255,255,255,.04)':'rgba(90,80,60,.08)',.25,-60+k*8+(r%2)*4,y,-60+k*8+(r%2)*4,y+3.4)}
 /* ceiling lights */for(let k=0;k<6;k++){const x=-30+k*16;BX('#f5f3e8',x-3,-24,6,1,.3);al(.1,()=>P('#fffbe0',[[x-3,-23],[x+3,-23],[x+8,40],[x-8,40]],0))}
 /* wall details: a clock, a safety-glasses sign, lane numbers */O('#fff',22,-14,2.4,.4);L(K,.3,22,-14,22+cos(W.T*.1)*1.6,-14+sin(W.T*.1)*1.6);L(K,.4,22,-14,22,-15.6);
 BX('#1f6fb5',6,-17,7,7,.35);BX('#7fc4f0',7,-14.6,2.2,1.2,.2);BX('#7fc4f0',9.8,-14.6,2.2,1.2,.2);L('#fff',.3,9.2,-14,9.8,-14);
 if(o.lanes){BX('#f5f7f9',fl-9,-4,5,5,.35);txt('1',fl-6.5,-1.4,3.4,K)}
 /* range light and flag */O(o.cease?'#3a2020':(W.T%1.4<.7?'#ff3a2a':'#9a2a20'),36,-16,1,.3);txt(o.cease?'CEASE FIRE':'RANGE ACTIVE',36,-13.4,1.3,DARK,'center',700);
 /* backstop and target frames */if(!o.close){BX(BLK,44.6,-6,20,46.6,.4);for(let k=0;k<12;k++)L('#2c2f36',.3,45.4+k*1.6,-6,45.4+k*1.6,40.6)}
 if(o.targets!==false&&!o.close){L(STEEL,.4,44,6,44,40.6);target(44,o.ty||10,o.tz||1,o.hits||0)}
 /* floor, lane line, firing line */BX(night?'#4a4650':'#b9b0a0',-60,40.6,180,8,0);L('rgba(255,255,255,.5)',.3,-60,44,120,44);
 if(!o.close){BX(LINE,fl-.5,40.6,1,8,0);txt('FIRING LINE',fl,46.6,1.1,'#fff','center',700)}
 if(o.mat!==false)BX(MAT,fl-26,39.4,26,1.2,.3)}
function target(x,y,s=1,hits=0){/* a card target: rings and a black bull */g.save();g.translate(x,y);g.scale(s,s);BX('#f6f4ee',-.6,-4.4,1.2,8.8,.3);for(let r=4;r>0;r--)O(r<=2?BLK:'#f6f4ee',0,0,r,.12,r*1);for(let k=0;k<hits;k++)O('#e8e0c8',(R(k)-.5)*1.6,(R(k+5)-.5)*1.6,.25,0);g.restore()}
function face(x,y,r,s=1){/* a big target face, seen front-on */g.save();g.translate(x,y);g.scale(s,s);BX('#f6f4ee',-r*1.2,-r*1.2,r*2.4,r*2.4,.4);for(let k=5;k>0;k--){O(k<=3?BLK:'#f6f4ee',0,0,r*k/5,.18);if(k>1)txt(String(6-k+5),r*(k-.5)/5*.0+r*(k-.5)/5,0,r*.07,k<=3?'#fff':K,'center',700)}g.restore()}
/* the cadet air rifle, side view, muzzle right. o: bolt 'rear'|'fwd', catchOn, pump 'closed'|'part'|'open', rod (safety rod in), hi part name */
function rifle(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);const H=c=>o.hi===c;
 /* pump lever, hinged at the front, under the barrel */const pa=o.pump==='open'?.75:o.pump==='part'?.16:0;g.save();g.translate(36,1.5);g.rotate(-pa);P(H('pump')?YEL:WOOD2,[[0,0],[-16,0],[-16,1.3],[0,1.4]],.35);g.restore();
 P(H('stock')?YEL:WOOD,[[0,-1.6],[11,-1],[13,0],[12.4,2.4],[10,2.6],[2,5],[0,5]],.4);BX(BLK,-.6,-1.8,.8,7,.25);
 BX(DARK,12,-1.4,9,2.6,.35);BX(DARK,20,-.7,19.4,1.6,.3);BX(DARK,38,-2.1,1.6,1.6,.2);BX(DARK,15,-2.6,1.6,1.2,.25);O(null,15.8,-2.6,.4,.15);
 /* feed track with the red tip of the safety rod */BX('#555b64',16,-1.2,4,.6,.15);if(o.rod){BX(LINE,17.6,-1.15,1,.5,0);L('#d6d0c4',.5,39.6,0,43,0);L(LINE,.9,43,-1.6,43,1.6)}
 /* bolt */const bx=o.bolt==='rear'?12.6:16.8;BX(H('bolt')?YEL:'#9aa3ad',bx,-1.8,4.4,1,.25);L(K,.35,bx+.6,-1.8,bx-.2,-3.6);O(H('bolt')?YEL:'#c9ced4',bx-.2,-3.8,.7,.2);
 /* trigger guard, trigger and the safety catch just in front of it */g.strokeStyle=K;g.lineWidth=.45;g.beginPath();g.moveTo(12.4,1.2);g.quadraticCurveTo(13.8,4.6,16.4,1.2);g.stroke();L(K,.45,14,1.2,13.6,3.2);
 BX(H('catch')?YEL:'#3a3f47',15.4,1,1.6,.9,.2);if(o.catchOn===false)BX(LINE,15.9,1.05,.6,.8,0);
 g.restore()}
/* a cadet lying prone, side view, facing right; feet left. Rifle shouldered (unless o.noRifle). o.glasses: safety glasses */
function prone(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);const sk=o.skin||CSK[0],hr=o.hair||CHR[0],b=sin(W.T*1.6+x)*.06,RS=.52;
 O('rgba(0,0,0,.15)',-4,.4,16,0,.8);
 /* legs: the left leg straight back, the right knee bent out */limb('#22396a',2.6,-6.4,-1.4,-12.4,-1,-18,-.9);limb('#26406e',2.6,-6.4,-1.8,-11,-2.6,-16.6,-1.6);O(K,-18.8,-1.6,1.1,.2,1.7);O(K,-17.4,-2.4,1.1,.2,1.6);
 /* far arm (right): elbow on the mat, hand on the grip */const gx=1.4+12.8*RS,gy=-5.4+b+1.4*RS;if(!o.noRifle)limb(UNI2,1.6,0,-3.8,.6,-1,gx-.8,gy+.6);
 /* torso, lying almost flat */P(UNI,[[-7.4,-3.6],[1.6,-5.6+b],[3,-3],[-7,-.2]],.45);L(YEL,.5,-1.2,-4.6,-.6,-1.4);
 if(!o.noRifle)rifle(1.2,-5.4+b,RS,o.r||{bolt:'fwd',catchOn:true,pump:'closed'});
 if(!o.noRifle)O(sk,gx-.8,gy+.6,.95,.3);
 head(4.4,-8+b,2.4,{skin:sk,hair:hr,look:[1,0],mouth:o.mouth||'flat',long:o.long,ph:x});if(o.glasses!==false){BX('rgba(127,196,240,.6)',4.6,-8.7,2.8,1.2,.25)}
 /* near arm (left): elbow on the mat under the rifle, hand under the fore-end */if(o.noRifle){limb(UNI,2,2,-3.6,6,-.6,8.6,-.4);O(sk,9,-.6,1,.3)}else{const fx=1.2+22*RS;limb(UNI,1.6,2.2,-3.9,6.6,-1.1,fx,-4.1+b);O(sk,fx+.2,-4.3+b,1,.3)}
 g.restore()}
function rso(x,s,o={}){cad(x,40.4,s,{c:OFF,mouth:o.mouth||'talk',look:[1,-.2],R:o.R,L:o.L,ph:7,skin:CSK[3],hair:CHR[1]})}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function board(s,x,y,w=20,z=3){BX('#f5f7f9',x-w/2,y-z*1.4,w,z*2.8,.45);txt(s,x,y,z,K)}
function badge(n,x,y,c=LINE){O(c,x,y,1.3,.3);txt(String(n),x,y+.1,1.5,'#fff')}
const se=()=>W.SE||0,GOOD='#2fa24f',MBLU2='#1f6fb5',PINK='#e0357a',ORNG='#ff8a1a';
function lane(o={}){rangeRoom('day',{fl:31,...o})}
function crowd(xs,s=.66,o={}){xs.forEach((x,i)=>cad(x,40.4,s,{mouth:'smile',ph:i,skin:CSK[(i+1)%5],hair:CHR[(i+3)%5],long:i%2===1,look:[1,-.3],...o}))}
function tcard(x,y,w,h,f,lab,on=1,hi){/* an activity target pinned to the board */al(on?1:.4,()=>{BX('#f6f4ee',x-w/2,y-h/2,w,h,.45);if(hi){g.strokeStyle=LINE;g.lineWidth=.7;g.strokeRect(x-w/2-.8,y-h/2-.8,w+1.6,h+1.6)}g.save();g.translate(x,y);f(w,h);g.restore();if(lab)txt(lab,x,y+h/2+1.8,1.4,hi?LINE:DARK,'center',700)})}
function hit(x,y){O('#e8e0c8',x,y,.32,.12);O(K,x,y,.12,0)}
function hits(list,n){list.slice(0,n).forEach(([x,y])=>hit(x,y))}
const PYR=(w,h,n=3)=>{P(null,[[0,-h*.32],[w*.32,h*.28],[-w*.32,h*.28]],.4);const C=[[0,-h*.32],[w*.32,h*.28],[-w*.32,h*.28]];C.forEach(([x,y])=>O(BLK,x,y,.9,0));hits(C,n)};
const STAR=(w,h,n=5)=>{const C=[];g.beginPath();for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,r=k%2?w*.15:w*.36;g.lineTo(cos(a)*r,sin(a)*r);if(!(k%2))C.push([cos(a)*r,sin(a)*r])}g.closePath();g.strokeStyle=K;g.lineWidth=.4;g.stroke();C.forEach(([x,y])=>O(BLK,x,y,.7,0));hits(C,n)};
const BALL=(w,h,n=10)=>{O('#f2b81c',0,0,w*.38,.4);for(let k=0;k<6;k++){g.beginPath();g.moveTo(0,0);g.arc(0,0,w*.38,k*PI/3,k*PI/3+PI/6);g.closePath();ink(['#d42a20','#1f6fb5','#2fa24f'][k%3],0)}O(BLK,0,0,w*.12,0);const C=[];for(let k=0;k<10;k++)C.push([(R(k)-.5)*w*.14,(R(k+4)-.5)*w*.14]);hits(C,n)};
const BALLOONS=(w,h,n=5)=>{const C=[];for(let k=0;k<5;k++){const x=(k-2)*w*.17,y=(k%2?-1:1)*h*.12-h*.05;L('#888',.15,x,y+1.4,x,h*.42);O(['#d42a20','#2fa24f','#1f6fb5','#f2b81c','#e0357a'][k],x,y,1.3,.3,1.6);C.push([x,y])}hits(C,n)};
const DOTS=(w,h,n=8)=>{const C=[];for(let k=0;k<8;k++){const a=-PI/2+k*TAU/8;C.push([cos(a)*w*.32,sin(a)*h*.32]);O(BLK,cos(a)*w*.32,sin(a)*h*.32,.75,0);txt(String(k+1),cos(a)*w*.44,sin(a)*h*.44,.9,DARK)}hits(C,n);if(n<8){const a=-PI/2+n*TAU/8;al(.5+.5*sin(W.T*6),()=>O(null,cos(a)*w*.32,sin(a)*h*.32,1.3,.3))}};
const GRID=(w,h,n=15)=>{const C=[];for(let r=0;r<3;r++)for(let c=0;c<5;c++){const x=(c-2)*w*.17,y=(r-1)*h*.22;BX(null,x-.9,y-.9,1.8,1.8,.25);O(BLK,x,y,.5,0);C.push([x,y])}hits(C,n)};
const CLOCK=(w,h,n=6)=>{O(null,0,0,w*.38,.4);const C=[];for(let k=0;k<12;k++){const a=-PI/2+k*TAU/12;txt(String(k?k:12),cos(a)*w*.3,sin(a)*h*.3,1,DARK);O(BLK,cos(a)*w*.3,sin(a)*h*.3,.55,0)}[3,7,11,2,9,5].forEach(k=>{const a=-PI/2+k*TAU/12;C.push([cos(a)*w*.3,sin(a)*h*.3])});hits(C,n);const a=W.T*.6;L(LINE,.3,0,0,cos(a)*w*.25,sin(a)*w*.25)};
const RINGS=(w,h)=>{for(let k=4;k>0;k--)O(k<=2?BLK:'#f6f4ee',0,0,w*.1*k,.15)};
function boardWall(){BX('#7a5a3a',1,-17,41,30,.45);BX('#c9a26e',2,-16,39,28,0);for(let k=0;k<20;k++)O('rgba(120,80,40,.25)',2.6+R(k)*38,-15+R(k+5)*26,.25,0)}

const CK=['COVER OFF','EQUIPMENT DOWN','PRONE POSITION','TYPE OF FIRING','RELAY, LOAD','RELAY, FIRE','DOTS CHASED','LAY DOWN THE RIFLE'];
function bay(P,bad,done,age){/* the team's chase-the-dots card: every right answer hits the next dot, clockwise */const n=floor(P+.001);rangeRoom('day',{fl:38,targets:false,mat:false,cease:bad,close:true});boardWall();
 tcard(21.5,10,22,26,(w,h)=>{DOTS(w,h,n);if(bad){const a=-PI/2+n*TAU/8;O('#e8e0c8',cos(a)*w*.32+3,sin(a)*h*.32+2.4,.4,.15)}},'CHASE THE DOTS');if(done)for(let k=0;k<5;k++){const q=(W.T*.8+k/5)%1;al(1-q,()=>star(8+k*7,-12+q*-3,1.2))}}
function bgHall(){}
function frame(ms){const now=ms/1000,dt=min(.05,lt?now-lt:.016);lt=now;T=now;W.T=now;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#e9e4da';g.fillRect(0,0,w,h);{const sc=max(w/96,h/62);g.save();g.translate(w*.5,h*.6);g.scale(sc,sc);g.translate(-22,-10);rangeRoom('day',{fl:31,lanes:1});g.restore();g.fillStyle='rgba(30,36,44,.45)';g.fillRect(0,0,w,h)}bgHall();
 const G=TeamGame;if(G.phase&&G.phase!=='menu'&&G.teams.length){const qh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--qh'))||170;
  let ax,ay,aw,ah;if(wide){ax=w*.5;aw=w*.47;ay=h*.07;ah=h*.86}else{ax=w*.03;aw=w*.94;ay=h*.02+qh+10;const ob=document.getElementById('opts').offsetHeight||document.getElementById('task').offsetHeight||200;ah=max(120,h-h*.03-ob-10-ay)}
  const n=G.teams.length,rh=ah/n;
  G.teams.forEach((t,i)=>{const sc2=t.score||0,tgt=min(N,max(0,sc2/STEP));pos[i]+=(tgt-pos[i])*(1-exp(-dt*1.8));const act=n===2&&G.cur===i&&G.phase==='q',Pp=pos[i],f=fx.filter(e=>e.team===i).pop(),age=f?T-f.t:9,bad=f&&!f.ok&&age<1.6,done=floor(tgt+.001)>=N,col=i===0?RED:BLU;
   const x0=ax+6,y0=ay+rh*i+6,Wd=aw-12,Hd=rh-12;g.save();g.beginPath();g.roundRect(x0,y0,Wd,Hd,10);g.clip();
   g.fillStyle='#1d2026';g.fillRect(x0,y0,Wd,Hd);
   const cw=Wd*.64,u=min(cw/46,Hd/34);g.save();g.beginPath();g.rect(x0,y0,cw,Hd);g.clip();g.translate(x0+cw/2,y0+Hd/2);g.scale(u,u);g.translate(-22,-12);bay(Pp,bad,done,age);g.restore();
   /* the checklist on the team's kneeboard */const kx=x0+cw+Wd*.02,kw=Wd*.32,ky=y0+Hd*.16,kh=Hd*.8;g.fillStyle='#f5f1e6';g.beginPath();g.roundRect(kx,ky,kw,kh,6);g.fill();g.fillStyle='#8d97a3';g.fillRect(kx+kw/2-14,ky-5,28,9);
   const lh=kh/(N+.6),fs2=max(9,min(15,lh*.52));g.font=`700 ${fs2}px "Barlow Condensed",sans-serif`;g.textBaseline='middle';g.textAlign='left';
   for(let k=0;k<N;k++){const yy=ky+lh*(k+.8),on=k<floor(Pp+.001);g.strokeStyle=on?GRN2:'#8a8070';g.lineWidth=1.6;g.beginPath();g.arc(kx+12,yy,fs2*.45,0,TAU);g.stroke();if(on){g.beginPath();g.moveTo(kx+12-fs2*.25,yy);g.lineTo(kx+12-fs2*.05,yy+fs2*.22);g.lineTo(kx+12+fs2*.3,yy-fs2*.25);g.stroke()}g.fillStyle=on?'#1f6b2f':'#5a5448';g.fillText(CK[k],kx+12+fs2*.9,yy)}
   if(bad){const fz=max(14,min(Hd*.09,Wd*.035)),s2='MISSED THE DOT';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.globalAlpha=min(1,(1.6-age)*2);g.fillStyle=K;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84);g.globalAlpha=1}
   if(done){const fz=max(14,min(Hd*.09,Wd*.035)),s2='ALL EIGHT DOTS';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.fillStyle=col;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84)}
   g.restore();g.strokeStyle=act?col:'rgba(20,22,28,.35)';g.lineWidth=act?3:1.5;g.beginPath();g.roundRect(x0+.5,y0+.5,Wd-1,Hd-1,10);g.stroke();
   const fs=max(12,min(17,Hd*.07));g.font=`700 ${fs}px "Barlow Condensed",sans-serif`;g.textBaseline='top';const lab=(n===2?t.name:'Your team').toUpperCase()+(act?'  ·  YOUR CALL':''),r2=min(N,floor(tgt+.001))+' / '+N+' DOTS';
   g.textAlign='left';const lw=g.measureText(lab).width;g.fillStyle=act?col:K;g.fillRect(x0+8,y0+8,lw+12,fs*1.4);g.fillStyle='#fff';g.fillText(lab,x0+14,y0+8+fs*.2);
   g.textAlign='right';const rw=g.measureText(r2).width;g.fillStyle=K;g.fillRect(x0+Wd-rw-20,y0+8,rw+12,fs*1.4);g.fillStyle=YEL;g.fillText(r2,x0+Wd-14,y0+8+fs*.2)});}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
