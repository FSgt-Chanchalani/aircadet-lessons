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

const S={
 title:{d(){plane(20,30,1.35,{open:1,spin:0});stand(40,26,9);cylinder(40,22,.55,T*1.2,{burn:false});pill('MAINTENANCE BAY',8,-9,DARK,'#fff',2)}},
 why:{d(){const q=(W.E*.12)%1;plane(mix(10,40,q),33,1.1,{spin:1});O('rgba(255,255,255,.5)',mix(10,40,q)+24,31,4,0,6);pill('THE ENGINE TURNS THE PROPELLER',22,-8,DARK,'#fff',2)}},
 parts:{d(){const st=W.ST,hi=['','cyl','piston','rod','crank'][min(4,st)];stand(22,30,18);cylinder(22,30,1.15,W.T*(st>=4?3:1.6),{hi,burn:st!==1});
  const L2=[['CYLINDER',4,-6],['PISTON',40,-2],['CONNECTING ROD',41,14],['CRANKSHAFT',40,28]];L2.forEach(([s,x,y],i)=>{if(st>i)al(stp(i),()=>pill(s,x,y,st===i+1?RED:DARK,'#fff',2.1))});
  if(st>=4){al(stp(3),()=>{arrowR(4,8,4,18,BLU,.5);arrowR(4,18,4,8,BLU,.5);txt('UP AND DOWN',4,20.6,1.8,BLU);g.beginPath();g.arc(22,30,9,-.4,1.9);g.strokeStyle=GRN;g.lineWidth=.5;g.stroke();txt('SPINNING',8,32,1.8,GRN)})}}},
 valves:{d(){const st=W.ST,a=W.T*2.4,hi=['','cam','intake','exhaust'][min(3,st)];stand(22,34,18);cylinder(22,34,1.05,a,{valves:1,hi:hi==='cam'?'':hi});
  const ca=a*.5,cy0=-3.8;L(hi==='cam'?RED:DARK,1,10,cy0,34,cy0);[[19.3,0],[24.7,1.9]].forEach(([x,o2])=>{g.save();g.translate(x,cy0);g.rotate(ca+o2);P(hi==='cam'?RED:'#4d5560',[[-1.4,-1.4],[1.4,-1.4],[0,2.8]],.3);g.restore()});
  if(st>=1)al(stp(0),()=>pill('CAMSHAFT',22,-10,st===1?RED:DARK));
  if(st>=2)al(stp(1),()=>{pill('INTAKE: FUEL AND AIR IN',4,4,GRN);for(let k=0;k<7;k++){const q=(W.T*.8+k/7)%1;O('rgba(150,210,140,'+(1-q)+')',mix(0,18,q),mix(10,6,q),.7,0)}});
  if(st>=3)al(stp(2),()=>{pill('EXHAUST: BURNT GAS OUT',40,4,RED);for(let k=0;k<7;k++){const q=(W.T*.7+k/7)%1;O('rgba(110,110,120,'+(.7*(1-q))+')',mix(26,44,q),mix(6,0,q),.8+q*1.4,0)}})}},
 spark:{d(){const st=W.ST,a=W.T*2.4;stand(14,34,16);cylinder(14,34,1,a,{plugs:1,valves:1,hi:st===1?'plug':''});
  if(st>=1)al(stp(0),()=>pill('TWO SPARK PLUGS',14,-10,st===1?RED:DARK));
  if(st>=2)al(stp(1),()=>{const b=((a%TAU)+TAU)%TAU;RR('#fff',2,40.5-48,1,1,0,0);pill('JUST BEFORE THE TOP',-1,20,st===2?RED:DARK);O(b>TAU-.6||b<.15?YEL:'#f1ece0',-1,25,1.4,.3)});
  if(st>=3)al(stp(2),()=>{const cx=37,cy=14;O('#3a4048',cx,cy,6,.5);for(let k=0;k<6;k++){const b=k/6*TAU;O('#e9edf1',cx+cos(b)*4.4,cy+sin(b)*4.4,.8,.2);L(DARK,.3,cx+cos(b)*6,cy+sin(b)*6,cx+cos(b)*9,cy+sin(b)*9-2)}const r=W.T*3;L(YEL,1,cx,cy,cx+cos(r)*4,cy+sin(r)*4);O(DARK,cx,cy,1,.2);L(DARK,.35,cx-6,cy,19,7);pill('DISTRIBUTOR',37,4,st===3?RED:DARK)})}},
 carb:{d(){const k=pr(.8,.2);/* the carburetor: air through the venturi, fuel from the float bowl, mixture to the cylinder */
  P('#c3cad2',[[-2,-2],[44,-2],[44,6],[26,6],[22,3],[18,6],[-2,6]],.6);P('#c3cad2',[[-2,8],[18,8],[22,5],[26,8],[44,8],[44,16],[-2,16]],.6);BX('#e9edf1',-2,6,46,2,0);P('#e9edf1',[[-2,6],[18,6],[22,3],[26,6],[44,6],[44,8],[26,8],[22,5],[18,8],[-2,8]],0);
  for(let i=0;i<20;i++){const q=(W.T*.5+i/20)%1;O('rgba(111,182,232,'+min(1,(1-q)*2)+')',mix(-1,44,q),4+((i*7)%6)*.4+3*(q>.4&&q<.6?0:0),.5,0)}
  for(let i=0;i<16;i++){const q=(W.T*.6+i/16)%1;al(q<.25?q/.25:1-q,()=>O(FUEL,mix(22,44,q)+sin(i)*.6,mix(6,4,q)+((i*5)%4)*.6-1,.32,0))}
  RR('#c3cad2',16,16,12,12,.6,.6);BX(FUEL,16.6,21+sin(W.T)*.3,10.8,6.4,0);RR('#fff',19,20+sin(W.T)*.3,6,2,.6,.3);L(DARK,.5,22,16,22,6.4);
  arrowR(-6,7,-2,7,BLU,.6);txt('AIR',-5,3,2,BLU);txt('FUEL',22,31,2,OIL);arrowR(44,7,48,7,GRN,.6);txt('MIXTURE',42,12,2,GRN);al(k,()=>pill('CARBURETOR',22,-8,RED))}},
 oil:{d(){const st=W.ST;stand(10,34,14);cylinder(10,34,.9,W.T*2);RR('#3a4048',30,6,12,18,1,.6);BX(OIL,30.7,10+sin(W.T)*.3,10.6,13.2,0);txt('OIL TANK',36,26.6,1.8,DARK);txt('DRY SUMP',36,29.4,1.6,DARK,'center',700);
  const path=[[36,6],[36,-4],[10,-4],[10,6],[18,31],[30,31],[36,24]];L(OIL,1,...path.flat());const seg=path.length-1;for(let i=0;i<14;i++){const q=((W.T*.12+i/14)%1)*seg,j=floor(q),f=q-j,[x1,y1]=path[j],[x2,y2]=path[j+1];O('#ffcf6a',mix(x1,x2,f),mix(y1,y2,f),.55,.15)}
  [['CLEANS',-1,4,BLU],['COOLS',-1,10,GRN],['SEALS',-1,16,RED]].forEach(([s2,x,y,c],i)=>{if(st>i)al(stp(i),()=>pill(s2,x,y,c))})}},
 label:{d(){const st=W.ST;stand(22,34,18);cylinder(22,34,1.05,W.T*1.6,{valves:1,plugs:1});const L2=[['A',5,-6,'VALVES'],['B',39,-8,'SPARK PLUG'],['C',40,8,'PISTON'],['D',40,26,'CRANKSHAFT'],['E',4,12,'CYLINDER']];
  L2.forEach(([s2,x,y,n])=>{O('#fff',x,y,2.4,.4);txt(s2,x,y+.1,2.6);if(st>=1)al(stp(0),()=>pill(n,x,y+4.8,RED,'#fff',1.8))})}},
 chk1:{d(){stand(14,34,18);cylinder(14,34,1,W.T*2.4,{valves:1});sign('QUICK CHECK',36,-4,20)}},
 radial:{d(){const st=W.ST;if(st<1){radialEng(22,12,13,0,W.T*4)}
  if(st>=1)al(stp(0),()=>{radialEng(8,12,10,0,W.T*4);pill('RADIAL',8,-6,BLU);txt('CYLINDERS STAY STILL',8,28,1.9,DARK);txt('CRANKSHAFT TURNS',8,31,1.9,DARK)});
  if(st>=2)al(stp(1),()=>{radialEng(36,12,10,W.T*3,W.T*3,9,'#b9a688');pill('ROTARY',36,-6,RED);txt('CYLINDERS SPIN',36,28,1.9,DARK);txt('CRANKSHAFT STILL',36,31,1.9,DARK)})}},
 rotarywhy:{d(){/* a WWI biplane in a turn, fighting the spinning weight of its own engine */const b=sin(W.T*1.1)*.18;g.save();g.translate(22,12);g.rotate(b);
  P('#b9a688',[[-18,-1],[12,-2],[16,0],[12,2],[-18,1.4]],.5);BX('#d8c9a2',-6,-7,22,1.4,.4);BX('#d8c9a2',-6,4,22,1.4,.4);L(DARK,.4,-2,-5.6,-2,4);L(DARK,.4,12,-5.6,12,4);P('#b9a688',[[-18,-1],[-21,-6],[-17,-6],[-14,-1]],.4);O('#6b8a5a',-9,-1.4,1.4,.3);
  radialEng(17,0,3.4,W.T*8,W.T*8,9,'#8a7a5a');g.restore();
  g.beginPath();g.arc(22,12,20,-2.4,-.6);g.strokeStyle=BLU;g.lineWidth=.6;g.setLineDash([1.4,1]);g.stroke();g.setLineDash([]);pill('HEAVY SPINNING CYLINDERS',22,28,RED);pill('FIGHT THE TURN',22,32.6,DARK)}},
 chk2:{d(){radialEng(14,12,12,W.T*1.2,W.T*1.2,9,'#b9a688');sign('QUICK CHECK',38,-4,18)}},
 layout:{d(){const st=W.ST,a=W.T*3;
  if(st>=1)al(stp(0),()=>{/* horizontally opposed, front view, in the nose of a light aircraft */P(PLANE,[[-2,-10],[22,-10],[24,6],[-4,6]],.6);for(const d of[-1,1]){for(let f=0;f<5;f++)RR(STEEL,10+d*4-(d<0?8:0)+f*1.6*(d>0?1:0)-(d<0?f*1.6-6.4:0),-4,1.2,6,.2,.2)}
   O('#4d5560',10,-1,2.6,.4);for(const d of[-1,1]){const o2=sin(a+(d>0?PI:0))*1;BX('#b8c0c9',10+d*(5+o2)-1.2,-2.6,2.4,3.2,.3)}pill('HORIZONTALLY OPPOSED',10,-15,BLU);txt('FLAT: LESS FORM DRAG',10,10,1.9,DARK);for(let k=0;k<3;k++){const q=(W.T+k/3)%1;L('rgba(31,111,181,.6)',.4,-4+q*26,-12.6+k*.8,0+q*26,-12.6+k*.8)}});
  if(st>=2)al(stp(1),()=>{/* in-line: a row of cylinders, tops up, crankshaft below */BX('#4d5560',22,30,24,2,.4);for(let k=0;k<4;k++){const x=24+k*5.6,o2=sin(a+k*PI/2)*.8;for(let f=0;f<4;f++)RR(STEEL,x-1.8,17+f*2.6,3.6,1.2,.2,.2);BX('#7d8792',x-1.6,15.4,3.2,1.6,.2);BX('#b8c0c9',x-1.2,24+o2,2.4,2,.2)}pill('IN-LINE',34,11,RED);txt('ONE ROW, TOPS UP',34,36,1.9,DARK)});
  if(st<1)cylinder(22,30,.9,a)}},
 chk3:{d(){BX('#4d5560',4,30,24,2,.4);for(let k=0;k<4;k++){const x=6+k*5.6;for(let f=0;f<4;f++)RR(STEEL,x-1.8,17+f*2.6,3.6,1.2,.2,.2);BX('#7d8792',x-1.6,15.4,3.2,1.6,.2)}sign('QUICK CHECK',36,-4,18)}},
 baseball:{d(){/* piston-powered baseball taped out on the hangar floor */const st=W.ST,roll=(W.T*.5)%6,n=floor(roll)+1;
  const B=[[22,40],[38,34],[22,28],[6,34]];g.setLineDash([.8,.6]);L('#f2f2f2',.5,...B.flat(),22,40);g.setLineDash([]);B.forEach(([x,y],i)=>RR('#fff',x-1.6,y-.8,3.2,1.6,.2,.3));
  [[22,40,0],[38,34,1],[6,34,2],[22,24,3]].forEach(([x,y,k],i)=>cad(x,y+.6,.32,{mouth:'smile',ph:i,skin:CSK[k],hair:CHR[k],long:i===2,look:[0,0]}));
  if(st>=1)al(stp(0),()=>{g.save();g.translate(40,4);g.rotate((roll%1)<.4?(roll%1)*14:0);RR('#fff',-3.4,-3.4,6.8,6.8,.8,.5);const P2={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];P2.forEach(([a2,b2])=>O(DARK,a2*1.8,b2*1.8,.6,0));g.restore();
   pill(['1ST BASE','2ND BASE','3RD BASE','HOME RUN','FOUL: NEW QUESTION','OUT'][n-1],40,12,n===6?RED:n===5?'#e08a1a':GRN)});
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
