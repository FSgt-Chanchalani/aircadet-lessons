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
 /* tool chest and drum by the wall, left */RR('#c43a2c',-14,26,9,14,.5,.4);for(let i=0;i<5;i++)L('#7a1f16',.3,-13.4,28.4+i*2.4,-5.6,28.4+i*2.4);RR('#2f6fb5',-3,30,6,10,.6,.4);L('#1b4a80',.3,-3,33,3,33);L('#1b4a80',.3,-3,37,3,37);
 /* pegboard with tools */RR('#d9c7a3',-14,6,18,14,.4,.3);for(let r=0;r<5;r++)for(let c=0;c<8;c++)O('rgba(90,70,40,.35)',-12.6+c*2.2,7.4+r*2.6,.18,0);L(DARK,.5,-11,9,-11,15);O(DARK,-11,9,1,.2);L(DARK,.5,-7,9,-5,16);L(DARK,.5,-2,9,-2,14);O('#c43a2c',-2,15,1.2,.2);
 /* floor: polished concrete with a painted safety line */BX(dusk?'#4b4c52':'#9ea4aa',-60,39.6,180,1,0);BX(lg(0,40,0,60,dusk?'#5a5b61':'#b9bec3',dusk?'#45464c':'#9aa0a6'),-60,40.6,180,30,0);L(YEL,.6,-60,45.5,120,45.5);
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

