<script src="../../../assets/adapt.js"></script>
<script src="../../../assets/deck.js"></script>
<script src="../../../assets/world.js"></script>
<script>
{
/* ================= EO M232.02: a maintenance hangar, a light aircraft with its cowling open, and a cutaway engine on its stand ================= */
const {mix,clamp,lg}=W;const sm=v=>{v=clamp(v);return v*v*(3-2*v)};let g=null,T=0;const TAU=Math.PI*2,PI=Math.PI,{sin,cos,max,min,abs,floor,atan2,hypot}=Math;
const pr=(d=1.2,o=0)=>clamp((W.E-o)/d),stp=(i,sp=2)=>W.ST>i?clamp((W.ST===i+1?W.SE:9)*sp):0;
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
/* ---- the world: a maintenance hangar ---- */
const STEEL='#8d97a3',STEEL2='#5f6873',DARK='#2a2f36',ALU='#c9d0d8',ALU2='#a9b2bc',OIL='#c98a1a',FUEL='#e8b23a',AIRB='#6fb6e8',FIRE='#ff9a2e',CREAM='#f3eee2',PLANE='#f2f0ea',STRIPE='#d42a20';
function hangar(mood){/* scene units, floor at y 40.6: steel trusses, hanging lamps, open doors onto the airfield, tool chests along the wall */
 const dusk=mood==='dusk';
 BX(lg(0,-50,0,40,dusk?'#3a3f52':'#e4e7ea',dusk?'#5a5560':'#cfd4d9'),-60,-60,180,101,0);
 /* corrugated wall */for(let k=0;k<70;k++)L(dusk?'rgba(255,255,255,.04)':'rgba(40,50,60,.07)',.35,-60+k*2.6,-40,-60+k*2.6,39.6);
 /* open hangar doors: the airfield outside */const dx=24,dw=40;BX(lg(0,-14,0,24,dusk?'#f0a46a':'#9fd4f2',dusk?'#ffd9a0':'#dff2fb'),dx-dw/2,-14,dw,38,0);
 for(let i=0;i<3;i++){const cx=dx-dw/2+((T*1.2+i*15)%(dw+10))-5;al(.9,()=>{O('#fff',cx,-8+i*3,2.4,0,1.2);O('#fff',cx+2.2,-8.6+i*3,1.8,0,1)})}
 BX(dusk?'#6f7b5a':'#8fbf6a',dx-dw/2,18,dw,6,0);BX('#9aa0a6',dx-dw/2,21,dw,3,0);for(let k=0;k<8;k++)BX('#fff',dx-dw/2+2+k*5,22.2,2.4,.4,0);
 /* a plane taking off far away */{const q=(T*.06)%1,px=dx-dw/2+q*(dw+8)-4,py=19-max(0,q-.4)*14;g.save();g.translate(px,py);g.rotate(-max(0,q-.4)*.5);BX('#fff',-2,-.3,4,.6,0);BX('#fff',-.4,-.9,.8,1.8,0);g.restore()}
 /* windsock */L(DARK,.3,dx+14,18,dx+14,10);P('#ff7a1a',[[dx+14,10],[dx+18+sin(T*2)*.4,10.6],[dx+18+sin(T*2)*.4,11.6],[dx+14,12]],.2);
 /* door frames and rails */BX(STEEL2,dx-dw/2-3,-16,3,56,.4);BX(STEEL2,dx+dw/2,-16,3,56,.4);BX(STEEL2,-60,-17,180,2,.3);
 for(let k=0;k<6;k++){BX(dusk?'#4a5060':'#b8bfc7',dx-dw/2-17+k*2.4,-14,2.3,54,0)}for(let k=0;k<6;k++){BX(dusk?'#4a5060':'#b8bfc7',dx+dw/2+3+k*2.4,-14,2.3,54,0)}
 /* trusses and hanging lamps */for(let i=0;i<10;i++){const x=-40+i*12;L(STEEL2,.4,x,-30,x+6,-22,x+12,-30);L(STEEL2,.25,x+6,-22,x+6,-30)}L(STEEL2,.5,-60,-22,120,-22);L(STEEL2,.5,-60,-30,120,-30);
 for(let i=0;i<4;i++){const x=-6+i*16,sw=sin(T*.9+i)*.4;L(DARK,.2,x,-22,x+sw,-18);P(DARK,[[x+sw-2,-18],[x+sw+2,-18],[x+sw+1,-17],[x+sw-1,-17]],.2);al(.18,()=>P(dusk?'#ffd28a':'#fffbe8',[[x+sw-1.6,-17],[x+sw+1.6,-17],[x+sw+8,40],[x+sw-8,40]],0))}
 /* tool chest and drum by the wall, left */
 /* pegboard with tools *//* floor: polished concrete with a painted safety line */BX(dusk?'#4b4c52':'#9ea4aa',-60,39.6,180,1,0);BX(lg(0,40,0,60,dusk?'#5a5b61':'#b9bec3',dusk?'#45464c':'#9aa0a6'),-60,40.6,180,30,0);L(YEL,.6,-60,45.5,120,45.5);
 for(let k=0;k<14;k++)O('rgba(255,255,255,.12)',-10+k*5,48+(k%3),2.6,0,.5);O('rgba(60,40,10,.25)',30,44,2.4,0,.6);
 /* dust in the lamp light */for(let i=0;i<40;i++){const x=-20+((R(i)*80+T*(1+R(i+7))*.7)%80),y=-16+((R(i+3)*56+T*.35*(1+R(i+5)))%56);O(dusk?'rgba(255,220,160,.35)':'rgba(255,255,255,.7)',x,y,.15+R(i+11)*.18,0)}}
/* ---- engine parts, inked ---- */
/* one air-cooled cylinder cutaway: crank centre at (x,y), size s; a = crank angle; hi = highlighted part */
function cylinder(x,y,s,a,o={}){g.save();g.translate(x,y);g.scale(s,s);const r=3.2,Lr=9,hi=o.hi||'',H=k=>hi===k;
 const pY=-(r*cos(a)+Math.sqrt(Lr*Lr-(r*sin(a))**2)),cx=r*sin(a),cy=-r*cos(a),burn=((a%TAU)+TAU)%TAU;
 /* crankcase */P(H('crank')?'#ffd6d1':'#c3cad2',[[-8,-3],[8,-3],[9,3],[6,7],[-6,7],[-9,3]],.6);
 /* barrel with cooling fins */for(let k=0;k<9;k++)RR(H('cyl')?'#ff8a7a':STEEL,-7.6,-24+k*2.2,15.2,1.2,.4,.3);BX(H('cyl')?'#ffd6d1':'#e9edf1',-5,-24,10,21,.5);
 /* combustion gas */if(o.burn!==false&&burn<1.7)al(.75*(1-burn/1.7),()=>BX(FIRE,-4.6,-23.6,9.2,pY-2.2+23.6,0));
 /* cylinder head */P(H('head')?'#ff8a7a':'#7d8792',[[-7,-24],[7,-24],[6,-28],[-6,-28]],.5);
 if(o.valves){const open=k=>max(0,sin(a*.5+k)),vi=open(-.3)*1.4,ve=open(1.9)*1.4;
  L(H('intake')?RED:GRN,.6,-2.6,-31,-2.6,-24+vi);BX(H('intake')?RED:GRN,-4.4,-24.4+vi,3.6,.8,.25);L(H('exhaust')?RED:'#b5452f',.6,2.6,-31,2.6,-24+ve);BX(H('exhaust')?RED:'#b5452f',.8,-24.4+ve,3.6,.8,.25);
  O(DARK,-2.6,-31.6,.8,.2);O(DARK,2.6,-31.6,.8,.2)}
 if(o.plugs){[-5.4,5.4].forEach((px,i)=>{BX(H('plug')?RED:'#f2f2f2',px-.5,-27.6,1,2.6,.25);BX(DARK,px-.6,-28.8,1.2,1.2,.2);if(burn>TAU-.25||burn<.12){for(let k=0;k<5;k++){const b=k*1.3;L(YEL,.25,px*.6,-24.6,px*.6+cos(b)*1.3,-24.6+sin(b)*1.2)}}})}
 /* piston, rings, gudgeon pin */RR(H('piston')?'#ff8a7a':'#b8c0c9',-4.7,pY-3,9.4,5,.4,.45);L(DARK,.25,-4.7,pY-2,4.7,pY-2);L(DARK,.25,-4.7,pY-1.1,4.7,pY-1.1);
 /* connecting rod */limb(H('rod')?'#ff8a7a':'#9aa3ad',1.6,0,pY,cx,cy);O(DARK,0,pY,.6,.2);
 /* crankshaft throw and counterweight */g.save();g.rotate(a);P(H('crank')?RED:'#69737e',[[-3,1],[3,1],[2.2,4.4],[-2.2,4.4]],.4);g.restore();O(H('crank')?RED:'#4d5560',0,0,1.6,.4);O(DARK,cx,cy,.8,.25);
 g.restore();return{pY:y+pY*s}}
function plane(x,y,s,o={}){/* a high-wing light aircraft in profile, nose right; o.open shows the engine; o.spin turns the prop */g.save();g.translate(x,y);g.scale(s,s);
 P(PLANE,[[-26,-4],[-6,-6],[12,-6],[18,-4],[19,0],[12,2],[-6,2],[-26,-1.6]],.6);P(PLANE,[[-26,-4],[-28,-13],[-24,-13],[-19,-4.6]],.5);P(STRIPE,[[-26,-2.8],[12,-3.4],[12,-2.2],[-26,-1.8]],0);
 P('#bfe0f2',[[0,-5.6],[6,-5.6],[8,-2],[0,-2]],.4);P(PLANE,[[-6,-6.5],[10,-6.5],[10,-7.8],[-6,-7.8]],.5);L(DARK,.4,2,-6,4,2);
 L(DARK,.6,4,2,3,7);O(DARK,3,7.4,1.6,.3);O('#666',3,7.4,.6,0);L(DARK,.5,-20,-1,-20,3.6);O(DARK,-20,3.9,.8,.25);
 if(o.open){P('#3a4048',[[12,-5.4],[18.4,-4],[18.6,0],[12,1.6]],.4);for(let k=0;k<3;k++)RR('#9aa3ad',12.6+k*1.9,-4.8,1.5,5.6,.3,.2);P(PLANE,[[12,-6],[17,-9],[19,-8],[14.6,-5.4]],.4)}
 const sp=o.spin||0;O(DARK,19.6,-2,1,.3);if(sp>.5){al(.35,()=>O('#7d8792',20,-2,.6,0,7))}else{g.save();g.translate(20,-2);g.rotate(T*sp*20);L(DARK,.8,0,-6.5,0,6.5);g.restore()}
 g.restore()}
function radialEng(x,y,R0,rot,crank,n=7,c=STEEL){/* front view: cylinders in a circle; rot turns the cylinders, crank turns the hub and prop */
 for(let k=0;k<n;k++){g.save();g.translate(x,y);g.rotate(rot+k/n*TAU);for(let f=0;f<5;f++)RR(c,-R0*.18,-R0*(.42+f*.12),R0*.36,R0*.07,.2,.25);BX('#7d8792',-R0*.12,-R0*1.06,R0*.24,R0*.12,.25);g.restore()}
 O('#4d5560',x,y,R0*.4,.5);O(DARK,x,y,R0*.16,.3);g.save();g.translate(x,y);g.rotate(crank);L(DARK,R0*.12,0,-R0*1.4,0,R0*1.4);g.restore()}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function stand(x,y,w){/* a wheeled engine stand */BX('#c43a2c',x-w/2,y,w,1.6,.4);L(DARK,.6,x-w/2+1,y+1.6,x-w/2+1,40);L(DARK,.6,x+w/2-1,y+1.6,x+w/2-1,40);O(DARK,x-w/2+1,40.2,.9,.2);O(DARK,x+w/2-1,40.2,.9,.2);L('#c43a2c',.6,x-w/2+1,36,x+w/2-1,36)}
function sign(s,x,y,w=22,z=3.6){RR('#fff',x-w/2,y-z*1.3,w,z*2.6,.8,.5);txt(s,x,y,z)}

const S={
 title:{d(){plane(18,30,1.5,{open:1,spin:0});pill('MAINTENANCE BAY',36,-9,DARK,'#fff',2)}},
 why:{d(){const q=(W.E*.12)%1;plane(mix(8,30,q),33,1.45,{spin:1});pill('THE ENGINE TURNS THE PROPELLER',22,-8,DARK,'#fff',2)}},
 parts:{d(){const st=W.ST,hi=['','cyl','piston','rod','crank'][min(4,st)];stand(22,30,20);cylinder(22,30,1.3,W.T*(st>=4?3:1.6),{hi,burn:st!==1});
  const L2=[['CYLINDER',4,-6],['PISTON',40,-2],['CONNECTING ROD',41,14],['CRANKSHAFT',40,28]];L2.forEach(([s,x,y],i)=>{if(st>i)al(stp(i),()=>pill(s,x,y,st===i+1?RED:DARK,'#fff',2.1))});
  if(st>=4){al(stp(3),()=>{arrowR(4,8,4,18,BLU,.5);arrowR(4,18,4,8,BLU,.5);txt('UP AND DOWN',4,20.6,1.8,BLU);g.beginPath();g.arc(22,30,9,-.4,1.9);g.strokeStyle=GRN;g.lineWidth=.5;g.stroke();txt('SPINNING',8,32,1.8,GRN)})}}},
 valves:{d(){const st=W.ST,a=W.T*2.4,hi=['','cam','intake','exhaust'][min(3,st)];stand(22,34,20);cylinder(22,34,1.2,a,{valves:1,hi:hi==='cam'?'':hi});
  const ca=a*.5,cy0=-3.8;L(hi==='cam'?RED:DARK,1,10,cy0,34,cy0);[[19.3,0],[24.7,1.9]].forEach(([x,o2])=>{g.save();g.translate(x,cy0);g.rotate(ca+o2);P(hi==='cam'?RED:'#4d5560',[[-1.4,-1.4],[1.4,-1.4],[0,2.8]],.3);g.restore()});
  if(st>=1)al(stp(0),()=>pill('CAMSHAFT',22,-10,st===1?RED:DARK));
  if(st>=2)al(stp(1),()=>{pill('INTAKE: FUEL AND AIR IN',1.8,4,GRN);for(let k=0;k<7;k++){const q=(W.T*.8+k/7)%1;O('rgba(150,210,140,'+(1-q)+')',mix(0,18,q),mix(10,6,q),.7,0)}});
  if(st>=3)al(stp(2),()=>{pill('EXHAUST: GAS OUT',40.5,4,RED);for(let k=0;k<7;k++){const q=(W.T*.7+k/7)%1;O('rgba(110,110,120,'+(.7*(1-q))+')',mix(26,44,q),mix(6,0,q),.8+q*1.4,0)}})}},
 spark:{d(){const st=W.ST,a=W.T*2.4;stand(14,34,18);cylinder(14,34,1.15,a,{plugs:1,valves:1,hi:st===1?'plug':''});
  if(st>=1)al(stp(0),()=>pill('TWO SPARK PLUGS',30,-3,st===1?RED:DARK));
  if(st>=2)al(stp(1),()=>pill('JUST BEFORE THE TOP',36,31,st===2?RED:DARK));
  if(st>=3)al(stp(2),()=>{const cx=37,cy=14;O('#3a4048',cx,cy,6,.5);for(let k=0;k<6;k++){const b=k/6*TAU;O('#e9edf1',cx+cos(b)*4.4,cy+sin(b)*4.4,.8,.2);L(DARK,.3,cx+cos(b)*6,cy+sin(b)*6,cx+cos(b)*9,cy+sin(b)*9-2)}const r=W.T*3;L(YEL,1,cx,cy,cx+cos(r)*4,cy+sin(r)*4);O(DARK,cx,cy,1,.2);L(DARK,.35,cx-6,cy,19,7);pill('DISTRIBUTOR',37,4,st===3?RED:DARK)})}},
 carb:{d(){const k=pr(.8,.2);/* the carburetor: air through the venturi, fuel from the float bowl, mixture to the cylinder */
  P('#c3cad2',[[-2,-2],[44,-2],[44,6],[26,6],[22,3],[18,6],[-2,6]],.6);P('#c3cad2',[[-2,8],[18,8],[22,5],[26,8],[44,8],[44,16],[-2,16]],.6);BX('#e9edf1',-2,6,46,2,0);P('#e9edf1',[[-2,6],[18,6],[22,3],[26,6],[44,6],[44,8],[26,8],[22,5],[18,8],[-2,8]],0);
  for(let i=0;i<20;i++){const q=(W.T*.5+i/20)%1;O('rgba(111,182,232,'+min(1,(1-q)*2)+')',mix(-1,44,q),4+((i*7)%6)*.4+3*(q>.4&&q<.6?0:0),.5,0)}
  for(let i=0;i<16;i++){const q=(W.T*.6+i/16)%1;al(q<.25?q/.25:1-q,()=>O(FUEL,mix(22,44,q)+sin(i)*.6,mix(6,4,q)+((i*5)%4)*.6-1,.32,0))}
  RR('#c3cad2',16,16,12,12,.6,.6);BX(FUEL,16.6,21+sin(W.T)*.3,10.8,6.4,0);RR('#fff',19,20+sin(W.T)*.3,6,2,.6,.3);L(DARK,.5,22,16,22,6.4);
  arrowR(-6,7,-2,7,BLU,.6);txt('AIR',-5,3,2,BLU);txt('FUEL',22,31,2,OIL);arrowR(44,7,48,7,GRN,.6);txt('MIXTURE',42,12,2,GRN);al(k,()=>pill('CARBURETOR',22,-8,RED))}},
 oil:{d(){const st=W.ST;stand(10,34,14);cylinder(10,34,.9,W.T*2);RR('#3a4048',30,6,12,18,1,.6);BX(OIL,30.7,10+sin(W.T)*.3,10.6,13.2,0);txt('OIL TANK',36,8,1.7,'#fff');pill('DRY SUMP: A SEPARATE TANK',36,36,DARK,'#fff',1.7);
  const path=[[36,6],[36,-4],[10,-4],[10,6],[18,31],[30,31],[36,24]];L(OIL,1,...path.flat());const seg=path.length-1;for(let i=0;i<14;i++){const q=((W.T*.12+i/14)%1)*seg,j=floor(q),f=q-j,[x1,y1]=path[j],[x2,y2]=path[j+1];O('#ffcf6a',mix(x1,x2,f),mix(y1,y2,f),.55,.15)}
  [['CLEANS',8,-11,BLU],['COOLS',21,-11,GRN],['SEALS',33,-11,RED]].forEach(([s2,x,y,c],i)=>{if(st>i)al(stp(i),()=>pill(s2,x,y,c))})}},
 label:{d(){const st=W.ST;stand(22,34,20);cylinder(22,34,1.2,W.T*1.6,{valves:1,plugs:1});const L2=[['A',5,-6,'VALVES'],['B',39,-8,'SPARK PLUG'],['C',40,8,'PISTON'],['D',40,26,'CRANKSHAFT'],['E',4,12,'CYLINDER']];
  L2.forEach(([s2,x,y,n])=>{O('#fff',x,y,2.4,.4);txt(s2,x,y+.1,2.6);if(st>=1)al(stp(0),()=>pill(n,x,y+4.8,RED,'#fff',1.8))})}},
 chk1:{d(){stand(14,34,18);cylinder(14,34,1,W.T*2.4,{valves:1});sign('QUICK CHECK',36,-4,20)}},
 radial:{d(){const st=W.ST;if(st<1){radialEng(22,12,13,0,W.T*4)}
  if(st>=1)al(stp(0),()=>{radialEng(8,12,10,0,W.T*4);pill('RADIAL',8,-6,BLU);txt('CYLINDERS STAY STILL',11,28,1.9,DARK);txt('CRANKSHAFT TURNS',11,31,1.9,DARK)});
  if(st>=2)al(stp(1),()=>{radialEng(36,12,10,W.T*3,W.T*3,9,'#b9a688');pill('ROTARY',36,-6,RED);txt('CYLINDERS SPIN',36,28,1.9,DARK);txt('CRANKSHAFT STILL',36,31,1.9,DARK)})}},
 rotarywhy:{d(){/* a WWI biplane in a turn, fighting the spinning weight of its own engine */const b=sin(W.T*1.1)*.18;g.save();g.translate(20,12);g.rotate(b);g.scale(1.2,1.2);
  P('#b9a688',[[-18,-1],[12,-2],[16,0],[12,2],[-18,1.4]],.5);BX('#d8c9a2',-6,-7,22,1.4,.4);BX('#d8c9a2',-6,4,22,1.4,.4);L(DARK,.4,-2,-5.6,-2,4);L(DARK,.4,12,-5.6,12,4);P('#b9a688',[[-18,-1],[-21,-6],[-17,-6],[-14,-1]],.4);O('#6b8a5a',-9,-1.4,1.4,.3);
  radialEng(17,0,3.4,W.T*8,W.T*8,9,'#8a7a5a');g.restore();
  g.beginPath();g.arc(22,12,20,-2.4,-.6);g.strokeStyle=BLU;g.lineWidth=.6;g.setLineDash([1.4,1]);g.stroke();g.setLineDash([]);pill('HEAVY SPINNING CYLINDERS',22,28,RED);pill('FIGHT THE TURN',22,32.6,DARK)}},
 chk2:{d(){radialEng(14,12,12,W.T*1.2,W.T*1.2,9,'#b9a688');sign('QUICK CHECK',38,-4,18)}},
 layout:{d(){const st=W.ST,a=W.T*3;
  if(st>=1)al(stp(0),()=>{/* horizontally opposed, seen from the front: two banks lying flat, opposite each other on one crankshaft */const hx=12,hy=2;
   for(const d of[-1,1]){const x0=hx+d*4.5;BX('#e9edf1',d<0?x0-11:x0,hy-3.4,11,6.8,.5);for(let f=0;f<6;f++)BX(STEEL,(d<0?x0-11:x0)+1+f*1.7,hy-4.6,.9,9.2,.2);BX('#7d8792',d<0?x0-12.6:x0+11,hy-3.4,1.6,6.8,.3);
    const o2=(1+sin(a+(d>0?PI:0)))*2.2;BX('#b8c0c9',d<0?x0-3-o2:x0+o2,hy-2.6,3,5.2,.3);limb('#9aa3ad',.9,hx+(d<0?-1:1)*1.5,hy,d<0?x0-1.5-o2:x0+1.5+o2,hy)}
   RR('#c3cad2',hx-4.5,hy-5,9,10,1,.5);O('#4d5560',hx,hy,2,.4);g.save();g.translate(hx,hy);g.rotate(a);L(DARK,.6,0,-1.6,0,1.6);g.restore();
   pill('HORIZONTALLY OPPOSED',hx,-10,BLU);txt('FLAT: LESS FORM DRAG',hx,10.5,1.9,DARK);for(let k=0;k<3;k++){const q=(W.T+k/3)%1;arrowR(-6+q*30,-6+k*1.2,-3+q*30,-6+k*1.2,'rgba(31,111,181,.6)',.3)}});
  if(st>=2)al(stp(1),()=>{/* in-line: one row from front to back, tops up, crankshaft underneath */P('#c3cad2',[[21,26.5],[45,26.5],[44,32],[22,32]],.5);for(let k=0;k<4;k++){const x=24.5+k*5.6;BX('#e9edf1',x-2,16.6,4,10,.4);for(let f=0;f<4;f++)BX(STEEL,x-2.6,17.6+f*2.3,5.2,.8,.2);BX('#7d8792',x-2.2,15,4.4,1.8,.3)}L(DARK,.8,20,30,47,30);for(let k=0;k<4;k++){const x=24.5+k*5.6;g.save();g.translate(x,30);g.rotate(a+k*PI/2);L(DARK,.5,0,0,0,1.4);g.restore()}
   pill('IN-LINE',33,10,RED);txt('ONE ROW, TOPS UP',33,35.5,1.9,DARK)});
  if(st<1)cylinder(22,30,.9,a)}},
 chk3:{d(){const a=W.T*3;P('#c3cad2',[[3,26.5],[27,26.5],[26,32],[4,32]],.5);for(let k=0;k<4;k++){const x=6.5+k*5.6;BX('#e9edf1',x-2,16.6,4,10,.4);for(let f=0;f<4;f++)BX(STEEL,x-2.6,17.6+f*2.3,5.2,.8,.2);BX('#7d8792',x-2.2,15,4.4,1.8,.3)}L(DARK,.8,2,30,29,30);sign('QUICK CHECK',36,-4,18)}},
 baseball:{d(){/* piston-powered baseball taped out on the hangar floor, seen from up on the mezzanine */const st=W.ST,roll=(W.T*.5)%6,n=floor(roll)+1;
  P(lg(0,14,0,48,'#b9bec3','#9aa0a6'),[[-60,14],[120,14],[120,70],[-60,70]],0);BX('#9ea4aa',-60,13,180,1.2,0);for(let k=0;k<20;k++)L('rgba(60,60,60,.12)',.25,-30+k*6,14,-30+k*6+(k-9)*5,48);L(YEL,.5,-60,18,120,18);
  const B=[[20,44],[36,32],[20,22],[4,32]];P('rgba(255,255,255,.15)',B,0);g.setLineDash([1,.7]);L('#fff',.6,...B.flat(),20,44);g.setLineDash([]);B.forEach(([x,y])=>RR('#fff',x-2,y-1,4,2,.2,.35));
  [[20,44,0],[36,32,1],[4,32,2],[20,22,3]].forEach(([x,y,k],i)=>cad(x,y+.6,.36+(y-22)*.006,{mouth:'smile',ph:i,skin:CSK[k],hair:CHR[k],long:i===2,look:[0,0]}));
  if(st>=1)al(stp(0),()=>{g.save();g.translate(40,4);g.rotate((roll%1)<.4?(roll%1)*14:0);RR('#fff',-3.4,-3.4,6.8,6.8,.8,.5);const P2={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];P2.forEach(([a2,b2])=>O(DARK,a2*1.8,b2*1.8,.6,0));g.restore();
   pill(['1ST BASE','2ND BASE','3RD BASE','HOME RUN','FOUL: NEW QUESTION','OUT'][n-1],40,11,n===6?RED:n===5?'#e08a1a':GRN)});
  if(st>=2)al(stp(1),()=>pill('WRONG ANSWER OR A 6: OUT',14,-8,RED))}},
 end:{d(){plane(22,31,1.3,{spin:1})}}
};
const FIT={};const MOOD={end:'dusk'};
Object.keys(S).forEach(k=>{const d0=S[k].d,[kk,cx,cy]=FIT[k]||[1.38,22,18];S[k].m=MOOD[k]||'bay';S[k].d=function(){g=W.g;T=W.T;g.save();g.translate(12,8);g.scale(kk,kk);g.translate(-cx,-cy);hangar(MOOD[k]);d0.call(this);g.restore()}});
W.init({
 moods:{bay:{sky:['#e4e7ea','#e4e7ea','#cfd4d9'],hill:['#cfd4d9','#cfd4d9'],ground:['#b9bec3','#9aa0a6'],deco:'#e4e7ea'},dusk:{sky:['#3a3f52','#3a3f52','#5a5560'],hill:['#5a5560','#5a5560'],ground:['#5a5b61','#45464c'],deco:'#3a3f52',dk:1}},
 scenes:S,
 deco(s,k,c){},
 traveller(x,y,s,dir,p){}
});
