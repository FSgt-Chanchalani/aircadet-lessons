const {atan2,hypot}=Math,lg=(x0,y0,x1,y1,...cs)=>{const q=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q};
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

/* the engine the crew builds on its stand, part by part: P parts fitted (0..8), the newest one still being lowered in */
const PARTS=['CRANKCASE','CRANKSHAFT','CONNECTING ROD','PISTON','CYLINDER','VALVES','SPARK PLUGS','CARBURETOR'];
function build(x,y,s,PN,a,run){g.save();g.translate(x,y);g.scale(s,s);const n=floor(PN+.001),f=PN-floor(PN),drop=k=>k<n?0:k===n?(1-sm2(f))*-14:null;const show=k=>k<n||(k===n&&f>.02);
 const r=3.2,Lr=9,pY=-(r*cos(a)+Math.sqrt(Lr*Lr-(r*sin(a))**2)),cx=r*sin(a),cy=-r*cos(a);
 if(show(4)){g.save();g.translate(0,drop(4));for(let k=0;k<9;k++)RR(STEEL,-7.6,-24+k*2.2,15.2,1.2,.4,.3);BX('#e9edf1',-5,-24,10,21,.5);if(run&&((a%TAU)+TAU)%TAU<1.4)al(.7,()=>BX(FIRE,-4.6,-23.6,9.2,pY-2.2+23.6,0));P('#7d8792',[[-7,-24],[7,-24],[6,-28],[-6,-28]],.5);g.restore()}
 if(show(0)){g.save();g.translate(0,drop(0));P('#c3cad2',[[-8,-3],[8,-3],[9,3],[6,7],[-6,7],[-9,3]],.6);g.restore()}
 if(show(3)){g.save();g.translate(0,drop(3));RR('#b8c0c9',-4.7,pY-3,9.4,5,.4,.45);L(DARK,.25,-4.7,pY-2,4.7,pY-2);g.restore()}
 if(show(2)){g.save();g.translate(0,drop(2));limb('#9aa3ad',1.6,0,pY,cx,cy);g.restore()}
 if(show(1)){g.save();g.translate(0,drop(1));g.save();g.rotate(a);P('#69737e',[[-3,1],[3,1],[2.2,4.4],[-2.2,4.4]],.4);g.restore();O('#4d5560',0,0,1.6,.4);g.restore()}
 if(show(5)){g.save();g.translate(0,drop(5));L(GRN,.6,-2.6,-31,-2.6,-24);L('#b5452f',.6,2.6,-31,2.6,-24);O(DARK,-2.6,-31.6,.8,.2);O(DARK,2.6,-31.6,.8,.2);g.restore()}
 if(show(6)){g.save();g.translate(0,drop(6));[-5.4,5.4].forEach(px=>{BX('#f2f2f2',px-.5,-27.6,1,2.6,.25);BX(DARK,px-.6,-28.8,1.2,1.2,.2)});g.restore()}
 if(show(7)){g.save();g.translate(0,drop(7));RR('#c3cad2',-14,-26,7,5,.5,.4);BX(FUEL,-13.4,-23.6,5.8,2.2,0);L(DARK,.6,-7,-24,-5,-24);g.restore()}
 if(run){for(let k=0;k<5;k++){const q=(T*1.5+k/5)%1;O('rgba(120,120,130,'+(.6*(1-q))+')',8+q*8,-30-q*6,1+q*2,0)}g.save();g.translate(0,-10);g.rotate(0);g.restore()}
 g.restore()}
const sm2=v=>{v=clamp(v);return v*v*(3-2*v)};
function bgHall(){const sc=h*.86/59.6;g.save();g.scale(sc,sc);g.translate(w/sc*.5-24,19);hangar('day');g.restore()}
function frame(ms){const now=ms/1000,dt=min(.05,lt?now-lt:.016);lt=now;T=now;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#e4e7ea';g.fillRect(0,0,w,h);bgHall();
 const G=TeamGame;if(G.phase&&G.phase!=='menu'&&G.teams.length){const qh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--qh'))||170;
  let ax,ay,aw,ah;if(wide){ax=w*.5;aw=w*.47;ay=h*.07;ah=h*.86}else{ax=w*.03;aw=w*.94;ay=h*.02+qh+10;const ob=document.getElementById('opts').offsetHeight||document.getElementById('task').offsetHeight||200;ah=max(120,h-h*.03-ob-10-ay)}
  const n=G.teams.length,rh=ah/n;
  G.teams.forEach((t,i)=>{const sc2=t.score||0,tgt=min(N,max(0,sc2/STEP));pos[i]+=(tgt-pos[i])*(1-exp(-dt*1.8));const act=n===2&&G.cur===i&&G.phase==='q',Pp=pos[i],f=fx.filter(e=>e.team===i).pop(),age=f?T-f.t:9,bad=f&&!f.ok&&age<1.6,done=floor(tgt+.001)>=N,col=i===0?RED:BLU;
   const x0=ax+6,y0=ay+rh*i+6,Wd=aw-12,Hd=rh-12;g.save();g.beginPath();g.roundRect(x0,y0,Wd,Hd,10);g.clip();g.fillStyle='rgba(244,246,248,.9)';g.fillRect(x0,y0,Wd,Hd);
   const u=min(Wd/58,(Hd-44)/50);g.save();g.translate(x0+Wd*.42,y0+Hd-8-u*3.5);g.scale(u,u);
   BX('#b9bec3',-60,0,140,20,0);L(YEL,.5,-60,3,80,3);
   /* the stand and the engine being built */const a=done?T*9:T*.6;BX('#c43a2c',-10,-8,20,1.6,.4);L(DARK,.6,-9,-6.4,-9,0);L(DARK,.6,9,-6.4,9,0);O(DARK,-9,.2,.9,.2);O(DARK,9,.2,.9,.2);
   al(.13,()=>build(0,-15,.95,8,0,0));g.save();if(bad){g.translate(sin(age*30)*.6*(1.6-age),0)}build(0,-15,.95,Pp,a,done);g.restore();
   /* the crew mechanic beside the stand */cad(-20,0,.78,{mouth:done?'smile':bad?'o':'smile',brow:bad?'worry':0,look:[1,0],skin:CSK[i%CSK.length],hair:CHR[(i+2)%CHR.length],long:i===1,R:done?'up':0});
   /* the parts list on the trolley */BX('#5f6873',10.5,-41,21,40,.4);L(DARK,.5,12,-1,12,0);L(DARK,.5,30,-1,30,0);for(let k=0;k<N;k++){const yy=-37.6+k*4.6,on=k<floor(Pp+.001);RR(on?'#e7f4e8':'#fff',11.5,yy-1.8,19,3.8,.4,.25);txt(PARTS[k],22.4,yy+.1,1.75,on?GRN:'#7a7468','center',700);if(on)L(GRN,.5,13,yy,14,yy+1,16,yy-1.2)}
   
   g.restore();
   if(bad){const fz=max(14,min(Hd*.09,Wd*.035)),s2='DOESN\u2019T FIT';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.globalAlpha=min(1,(1.6-age)*2);g.fillStyle=K;g.fillRect(x0+Wd*.16-tw/2-12,y0+Hd*.3-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.16,y0+Hd*.3);g.globalAlpha=1}
   if(done){const fz=max(14,min(Hd*.09,Wd*.035)),s2='RUNNING';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.fillStyle=col;g.fillRect(x0+Wd*.16-tw/2-12,y0+Hd*.3-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.16,y0+Hd*.3)}
   g.restore();g.strokeStyle=act?col:'rgba(20,22,28,.35)';g.lineWidth=act?3:1.5;g.beginPath();g.roundRect(x0+.5,y0+.5,Wd-1,Hd-1,10);g.stroke();
   const fs=max(12,min(17,Hd*.07));g.font=`700 ${fs}px "Barlow Condensed",sans-serif`;g.textBaseline='top';const lab=(n===2?t.name:'Your crew').toUpperCase()+(act?'  ·  YOUR CALL':''),r2=min(N,floor(tgt+.001))+' / '+N+' PARTS';
   g.textAlign='left';const lw=g.measureText(lab).width;g.fillStyle=act?col:K;g.fillRect(x0+8,y0+8,lw+12,fs*1.4);g.fillStyle='#fff';g.fillText(lab,x0+14,y0+8+fs*.2);
   g.textAlign='right';const rw=g.measureText(r2).width;g.fillStyle=K;g.fillRect(x0+Wd-rw-20,y0+8,rw+12,fs*1.4);g.fillStyle=YEL;g.fillText(r2,x0+Wd-14,y0+8+fs*.2)});}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
