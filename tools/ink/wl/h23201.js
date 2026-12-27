/* ---- the world: the engine hall of an aviation museum, on a cadet squadron visit ---- */
const STEEL='#8d97a3',STEEL2='#5f6873',DARK='#2a2f36',ALU='#c9d0d8',FIRE='#ff9a2e',FLAME='#ffd24a',AIRB='#6fb6e8',OXY='#3a9fd8',FUEL='#e8b23a',WALL='#e8e1d3',WALL2='#d6cdbb',PLINTH='#3b3f48',CASE='rgba(200,230,245,.25)',BRASS='#c9a548';
function hall(mood,o={}){/* scene units, floor at y 40.6: tall windows with light shafts, steel roof beams, a trainer hanging from the roof, a polished floor with reflections, rope barriers */
 const dusk=mood==='dusk';
 BX(lg(0,-60,0,40,dusk?'#3d3a4a':WALL,dusk?'#5b5160':WALL2),-60,-60,180,101,0);
 /* wall panels */for(let k=0;k<12;k++)L(dusk?'rgba(255,255,255,.05)':'rgba(90,70,40,.08)',.4,-60+k*15,-30,-60+k*15,36);L(dusk?'rgba(255,255,255,.06)':'rgba(90,70,40,.1)',.5,-60,28,120,28);
 /* tall windows */for(const wx of[-30,-2,52]){BX(lg(0,-26,0,20,dusk?'#e98d5a':'#a9d8f2',dusk?'#ffd08a':'#e6f5fc'),wx,-26,14,44,.5);L(dusk?'#2c2a36':'#6d6658',.5,wx+7,-26,wx+7,18);L(dusk?'#2c2a36':'#6d6658',.5,wx,-4,wx+14,-4);
  for(let i=0;i<2;i++){const cx=wx+((T*.8+i*9)%20)-3;al(.85,()=>{g.save();g.beginPath();g.rect(wx,-26,14,44);g.clip();O('#fff',cx,-18+i*7,2,0,.9);O('#fff',cx+1.8,-18.5+i*7,1.4,0,.8);g.restore()})}
  al(dusk?.1:.16,()=>P(dusk?'#ffc070':'#fffbe8',[[wx,-26],[wx+14,-26],[wx+30,40.6],[wx+12,40.6]],0))}
 /* hanging fabric banners between the windows */for(const bx of[18,44]){const sw=sin(T*.7+bx)*.25;P(dusk?'#5a3a44':'#c9b9a0',[[bx-3,-22],[bx+3,-22],[bx+3+sw,6],[bx+sw,4.6],[bx-3+sw,6]],0);O(dusk?'#6a4a54':'#bba98e',bx+sw*.5,-12,1.8,0);for(let k=0;k<7;k++){g.save();g.translate(bx+sw*.5,-12);g.rotate(k/7*TAU+T*.2);BX(dusk?'#6a4a54':'#bba98e',-.3,-3.4,.6,1.8,0);g.restore()}}
 /* roof beams */L(STEEL2,.6,-60,-27,120,-27);for(let i=0;i<14;i++){const x=-60+i*13;L(STEEL2,.35,x,-27,x+6.5,-22,x+13,-27)}L(STEEL2,.5,-60,-22,120,-22);
 /* floor */BX(dusk?'#57505a':'#c9bfac',-60,40.6,180,8,0);for(let k=0;k<20;k++)L(dusk?'rgba(255,255,255,.05)':'rgba(80,60,30,.12)',.25,-60+k*10,40.6,-80+k*12,48);
 al(.18,()=>BX('#fff',-60,40.8,180,.6,0));
 /* dust in the light */for(let k=0;k<26;k++){const x=-20+R(k)*70,y=-20+((R(k+40)*60+T*(.6+R(k+9)))%60);al(.35+.3*sin(T+k),()=>O(dusk?'#ffe0b0':'#fff',x,y,.18+R(k+3)*.14,0))}
 if(o.hang){/* a yellow Harvard trainer hanging from the roof on two cables */const sw=sin(T*.5)*.6,hx=o.hang[0]+sw,hy=o.hang[1];L(DARK,.15,hx-3,-22,hx-3,hy-1.2);L(DARK,.15,hx+3,-22,hx+3,hy-1.2);harvard(hx,hy,.42,1)}
 if(o.rope)o.rope.forEach(([a,b])=>rope(a,b))}
function rope(a,b){/* brass stanchions and a red rope */for(let x=a;x<=b+.01;x+=(b-a)/max(1,Math.round((b-a)/9))){BX(BRASS,x-.25,37,.5,3.6,.2);O(BRASS,x,40.4,1,0,.3);O(BRASS,x,36.8,.5,.2)}
 const n=max(1,Math.round((b-a)/9)),d=(b-a)/n;for(let i=0;i<n;i++){g.strokeStyle='#a8231c';g.lineWidth=.45;g.beginPath();g.moveTo(a+i*d,37.2);g.quadraticCurveTo(a+i*d+d/2,38.8+sin(T+i)*.1,a+(i+1)*d,37.2);g.stroke()}}
function plinth(x,w,h=3.2,lab){/* a dark display plinth, its brass placard on the front */BX(PLINTH,x-w/2,40.6-h,w,h,.5);BX('#4a4f5a',x-w/2-.4,40.6-h-.6,w+.8,.8,.4);if(lab){RR(BRASS,x-lab.length*.42-1,40.6-h*.55-1,lab.length*.84+2,2,.3,.25);txt(lab,x,40.6-h*.55,1.35,'#2a2210')}}
function placard(s,x,y,c=K){pill(s,x,y,c,'#fff',2)}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function sign(s,x,y,w=22,z=3.6){RR('#fff',x-w/2,y-z*1.3,w,z*2.6,.8,.5);txt(s,x,y,z)}
function quiz(x){/* the museum's quiz kiosk: a white board on two legs */L(DARK,.6,x-6,40.4,x-6,10);L(DARK,.6,x+6,40.4,x+6,10);sign('QUICK CHECK',x,4,19,3.4);BX('#e6dfd0',x-7,9.4,14,1.2,.35)}
/* ---- exhibits ---- */
function flame(x,y,len,w,ang=0){/* a flickering jet of flame pointing along ang */g.save();g.translate(x,y);g.rotate(ang);const f=1+sin(T*31)*.08+sin(T*17)*.06,l=len*f;
 P(FIRE,[[0,-w],[l*.55,-w*.7],[l,0],[l*.55,w*.7],[0,w]],0);P(FLAME,[[0,-w*.55],[l*.4,-w*.4],[l*.7,0],[l*.4,w*.4],[0,w*.55]],0);P('#fff6d0',[[0,-w*.25],[l*.3,0],[0,w*.25]],0);g.restore()}
function rocket(x,y,s,o={}){/* standing rocket, nose up, base at (x,y) */g.save();g.translate(x,y);g.scale(s,s);
 if(o.fire){flame(0,0,10,2.2,PI/2);for(let k=0;k<6;k++){const q=(T*1.6+k/6)%1;al(.5*(1-q),()=>O('#d8d2c8',(R(k)-.5)*q*12,2+q*3,1.5+q*3,0,1+q*1.6))}}
 P(RED,[[-2.4,-3],[-5,1],[-2.4,0]],.45);P(RED,[[2.4,-3],[5,1],[2.4,0]],.45);
 if(o.cut){BX('#fff',-2.4,-22,4.8,22,.55);BX(FUEL,-1.8,-12,3.6,10,.3);BX(OXY,-1.8,-20,3.6,7,.3);txt('FUEL',0,-7,1.1,K);txt('OXYGEN',0,-16.5,.95,'#fff')}else{BX('#fff',-2.4,-22,4.8,22,.55);L(RED,1.2,-2.4,-9,2.4,-9);O(AIRB,0,-16,1.1,.35)}
 P(RED,[[-2.4,-22],[2.4,-22],[0,-28]],.55);BX(DARK,-1.6,-.2,3.2,1.2,.35);g.restore()}
function fireArrow(x,y,s,lit=1){/* an ancient Chinese fire arrow: a bamboo shaft with a gunpowder tube tied on */g.save();g.translate(x,y);g.scale(s,s);L('#8a6a3a',.6,-10,0,10,0);P('#cfd6dc',[[10,-.9],[12.6,0],[10,.9]],.3);
 for(const d of[-1,1])P('#e6e0cc',[[-10,0],[-12,d*1.5],[-8,d*.2]],.25);BX('#b5452f',-3,-.4-1.4,6,1.6,.35);L(K,.2,-1.4,-1.8,-1.4,-.2);L(K,.2,1.4,-1.8,1.4,-.2);
 if(lit){flame(-3,-1,5,.8,PI);for(let k=0;k<5;k++){const q=(T*2+k/5)%1;O(`rgba(200,195,185,${.5*(1-q)})`,-8-q*9,-1-q*1.5,.6+q*1.4,0)}}g.restore()}
function radialEng(x,y,R0,rot,crank,n=9,c=STEEL){/* front view: cylinders in a circle; crank turns the hub and prop */
 for(let k=0;k<n;k++){g.save();g.translate(x,y);g.rotate(rot+k/n*TAU);for(let f=0;f<5;f++)RR(c,-R0*.18,-R0*(.42+f*.12),R0*.36,R0*.07,.2,.25);BX('#7d8792',-R0*.12,-R0*1.06,R0*.24,R0*.12,.25);g.restore()}
 O('#4d5560',x,y,R0*.4,.5);O(DARK,x,y,R0*.16,.3);g.save();g.translate(x,y);g.rotate(crank);L(DARK,R0*.12,0,-R0*1.4,0,R0*1.4);g.restore()}
function inline4(x,y,s,a){/* the Wright brothers' four-cylinder engine, upright, on its crankcase: pistons pump in turn */g.save();g.translate(x,y);g.scale(s,s);P('#9aa3ad',[[-9,0],[9,0],[8,4],[-8,4]],.5);
 for(let k=0;k<4;k++){const cx=-6+k*4,py=sin(a+[0,PI,PI,0][k])*1.2;BX('#c3cad2',cx-1.7,-10,3.4,10,.4);al(.9,()=>BX('#7d8792',cx-1.2,-6+py,2.4,2,.25));O(DARK,cx,-10.6,.6,.2)}BX('#7d8792',-9,-11.6,18,1.4,.35);g.restore()}
function prop(x,y,len,a,c=DARK){/* a propeller seen side-on: a blade that grows and shrinks as it turns */const q=cos(a);P(c,[[x-.5,y],[x+.5,y],[x+.3,y-len*q],[x-.3,y-len*q]],.25);P(c,[[x-.5,y],[x+.5,y],[x+.3,y+len*q],[x-.3,y+len*q]],.25);al(.18,()=>O(c,x,y,.6,0,len));O(DARK,x,y,.7,.2)}
function jet(x,y,s,o={}){/* a gas turbine, side cutaway, flow left to right. o.kind: jet | prop | shaft | fan | ram. o.hi highlights a part */
 const k=o.kind||'jet',sp=o.off?0:1,tt=T*sp;g.save();g.translate(x,y);g.scale(s,s);
 if(k==='fan'){RR('#d9dde2',-14,-7,15,14,2,.5)}
 /* casing: lower half solid, upper half cut away to show the inside */P('#b4bcc5',[[-11,0],[-11,4.4],[2,4.6],[7,3.6],[12,2.4],[12,0]],.5);P('#eef1f4',[[-11,0],[-11,-4.4],[2,-4.6],[7,-3.6],[12,-2.4],[12,0]],.5);
 if(k!=='ram'){/* compressor stages */for(let i=0;i<6;i++){const cx=-9+i*1.6,hh=4-i*.25,ph=(tt*9+i)%1;BX(o.hi==='comp'?'#6fa8dc':'#8d97a3',cx-.35,-hh,.7,hh*2,.2);L('rgba(255,255,255,.7)',.25,cx-.3,-hh+ph*hh*2,cx+.3,-hh+ph*hh*2)}
  /* turbine */for(let i=0;i<3;i++){const cx=4+i*1.4,hh=3.4-i*.2,ph=(tt*9+i*.3)%1;BX(o.hi==='turb'?'#e08a3a':'#6d7681',cx-.35,-hh,.7,hh*2,.2);L('rgba(255,255,255,.7)',.25,cx-.3,-hh+ph*hh*2,cx+.3,-hh+ph*hh*2)}
  L(DARK,.6,-10,0,7,0)}
 /* combustor */const cx0=k==='ram'?-3:-.6,cx1=k==='ram'?6:3.2;BX('#5a5f68',cx0,-3,cx1-cx0,6,.35);if(sp)al(o.hi==='comb'||k!=='off'?1:.6,()=>{flame(cx0+.3,-1.4,cx1-cx0-.4,1,0);flame(cx0+.3,1.4,cx1-cx0-.4,1,0)});
 /* air in, exhaust out */if(sp){for(let i=0;i<8;i++){const q=(tt*.9+i/8)%1;O(AIRB,-15+q*5,(R(i)-.5)*6,.35,0)}for(let i=0;i<8;i++){const q=(tt*1.6+i/8)%1;al(1-q,()=>O(FIRE,12+q*8,(R(i+5)-.5)*3*(1+q),.4+q*.4,0))}}
 if(k==='prop'){L(DARK,.6,-14,0,-10,0);BX('#7d8792',-13,-1.6,2.2,3.2,.3);prop(-14.2,0,7,tt*14)}
 if(k==='shaft'){L(DARK,.6,7,0,13,0);BX('#7d8792',12,-1.8,2.6,3.6,.3);L(DARK,.6,13.3,-1.8,13.3,-9);const rw=cos(tt*12)*9;L(DARK,.9,13.3-rw,-9.4,13.3+rw,-9.4);al(.15,()=>O(DARK,13.3,-9.4,9,0,.7))}
 if(k==='fan'){for(let i=0;i<7;i++){const q=(tt*1.1+i/7)%1;O(AIRB,-16+q*18,-5.6+R(i)*1.2,.35,0);O(AIRB,-16+q*18,5.6-R(i+2)*1.2,.35,0)}L(DARK,.5,-14,-7,1,-7);L(DARK,.5,-14,7,1,7);
  const ph=tt*12;for(let b=0;b<5;b++){const yy=-6.4+((b/5+ph*.05)%1)*12.8;L('#4d5560',.9,-12.6,yy,-12,yy)}BX('#4d5560',-12.8,-6.6,1.2,13.2,.3)}
 if(k==='ram'){P('#eef1f4',[[-11,-4.4],[-6,-2.4],[-11,-2.4]],.3);P('#b4bcc5',[[-11,4.4],[-6,2.4],[-11,2.4]],.3)}
 g.restore()}
/* ---- aircraft, side views ---- */
function harvard(x,y,s,run=1){/* the Harvard: yellow trainer, one radial piston engine */g.save();g.translate(x,y);g.scale(s,s);P('#f5c518',[[-14,-1],[10,-2.2],[12,-1],[12,2],[-12,1.4],[-16,.4]],.5);P('#f5c518',[[-15,-.6],[-18,-5],[-15.6,-5],[-12,-.8]],.45);
 RR('#c7e3f2',-2,-4.6,8,2.8,1,.4);P('#e8b40f',[[-6,1],[8,1],[7,2.6],[-5,2.6]],.4);BX(DARK,12,-2.6,1.6,5,.35);prop(14,0,5,run?T*20:0.6);L(DARK,.5,1,2,0,5);O(DARK,0,5.4,1,.3);txt('',0,0,1);g.restore()}
function herc(x,y,s){/* CC-130 Hercules: high wing, four turboprops */g.save();g.translate(x,y);g.scale(s,s);P('#9aa3ad',[[-20,-2],[14,-2.4],[18,0],[16,3],[-14,3],[-20,1]],.5);P('#9aa3ad',[[-17,-2],[-22,-9],[-19,-9],[-13,-2.2]],.45);
 BX('#7d8792',-6,-3.6,14,1.4,.4);for(const ex of[-1,4]){BX('#6d7681',ex-1,-4,5,2,.3);prop(ex-1.4,-3,3.4,T*22+ex)}RR('#c7e3f2',13,-1.6,3,1.4,.4,.3);O(DARK,-4,3.6,1,.3);O(DARK,6,3.6,1,.3);g.restore()}
function polaris(x,y,s){/* CC-150 Polaris: an airliner shape, two turbofans under the wings */g.save();g.translate(x,y);g.scale(s,s);P('#f2f2f2',[[-20,-1.8],[15,-1.8],[19,0],[15,1.8],[-18,1.8],[-21,0]],.5);P('#f2f2f2',[[-18,-1.4],[-22,-9],[-19.4,-9],[-14,-1.6]],.45);
 BX('#d42a20',-21,-1,40,.5,0);for(let i=0;i<9;i++)O('#7fb6dd',-12+i*2.8,-.6,.35,0);P('#cfd4d9',[[-6,1],[6,1],[2,3.2],[-4,3.2]],.4);RR('#9aa3ad',-2,3,6,2.4,1,.35);O(DARK,1,4.2,.5,0);g.restore()}
function tutor(x,y,s){/* CT-114 Tutor in Snowbirds colours: small jet trainer, one turbojet */g.save();g.translate(x,y);g.scale(s,s);P('#fff',[[-12,-1],[8,-1.6],[12,0],[8,1.6],[-12,1]],.5);P('#d42a20',[[-11,-1],[-14,-6],[-12,-6],[-8,-1]],.45);
 P('#d42a20',[[-3,.6],[6,.6],[3,2.6],[-2,2.6]],.4);RR('#7fb6dd',3,-3,5,1.8,.8,.35);L('#d42a20',.6,-12,.2,8,.2);g.restore()}
function griffon(x,y,s){/* CH-146 Griffon helicopter: one turboshaft drives the rotor */g.save();g.translate(x,y);g.scale(s,s);P('#5c6a4c',[[-4,-4],[7,-4],[10,0],[8,3],[-4,3],[-6,0]],.5);P('#5c6a4c',[[-6,-1],[-18,-.6],[-18,.6],[-5,1.4]],.4);
 RR('#a7c9de',5,-3.4,4,3,1,.35);BX(DARK,0,-6,4,2,.35);L(DARK,.5,2,-6,2,-7.4);const rw=cos(T*14)*13;L(DARK,.8,2-rw,-7.6,2+rw,-7.6);const tw=cos(T*20)*2.4;L(DARK,.5,-18,-tw,-18,tw);L(DARK,.5,-4,3.6,9,3.6);g.restore()}
function aircard(x,y,w,h,d,lab,on){/* a framed photograph on the museum wall */RR(on?'#fff':'#f3efe6',x-w/2,y-h/2,w,h,.6,.5);g.save();g.beginPath();g.rect(x-w/2+.8,y-h/2+.8,w-1.6,h-1.6);g.clip();BX('#cfe8f6',x-w/2,y-h/2,w,h,0);d();g.restore();if(lab)pill(lab,x,y+h/2+1.6,on?RED:DARK,'#fff',1.7)}
