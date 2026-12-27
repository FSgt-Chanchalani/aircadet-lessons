const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const CX=29,CY=28.5,GY=38.6;
const lab=(t,x,y,c='#d42a20')=>pill(t,x,y,c,'#fff',1.6);
function foil(o={},sky=1){if(sky)skyBG('day',.8,0);airfoil(CX,CY,.92,{span:21,...o});}
function cut(){/* where the section is cut: a small aircraft, wing marked */bigSide(CX+13,44,.2,{hi:'wing'})}
const VIEWS={x:()=>{skyBG();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){apron('day');const q=(T*.08)%1;bigSide(mix(14,40,q),GY-3.4-max(0,q-.5)*14,.55,{},max(0,q-.5)*.35);for(let k=0;k<4;k++)al(.5,()=>L('#fff',.3,10+k*6,GY-1,14+k*6,GY-1))}},
 rev:{d(){skyBG('day',1,0);bigSide(CX-1,CY,.5,{});forceA(CX+1,CY-3.4,CX+1,CY-12,'#2f8a3a','LIFT');forceA(CX+1,CY+3,CX+1,CY+11,'#5f6873','WEIGHT');forceA(CX+10,CY-.2,CX+16,CY-.2,'#1f6fb5','THRUST',CX+13,CY-3.4);forceA(CX-12,CY-1,CX-17,CY-1,'#d42a20','DRAG',CX-14,CY-4.4)}},
 why:{d(){skyBG('day',1.2,1);bigSide(CX,CY+2,.55,{},.2);forceA(CX+1,CY-1,CX+1,CY-11,'#2f8a3a','LIFT')}},
 newton:{d(){const st=W.ST;foil({aoa:.12});cut();if(st>=2)forceA(CX+11,CY+3,CX+14,CY+8,'#1f6fb5','AIR PUSHED DOWN',CX+4,CY+11);if(st>=3)forceA(CX,CY-3,CX,CY-12,'#2f8a3a','AIR PUSHES BACK: LIFT',CX,CY-14)}},
 mass:{d(){skyBG('day',.8,0);for(let i=0;i<60;i++){const x=10+((i*7.3+T*4*(1+i%3))%36),y=12+((i*5.1)%32);O(FLOW,x,y,.55,0)}bigSide(CX,CY,.45,{});lab('AIR HAS MASS',CX,CY+12,'#14161c')}},
 bern:{d(){skyBG('day',.8,0);/* a narrowing tube: faster, lower pressure */P('#e9edf1',[[10,18],[46,18],[46,21],[34,23.6],[22,23.6],[10,21]],.4);P('#e9edf1',[[10,39],[46,39],[46,36],[34,33.4],[22,33.4],[10,36]],.4);
  airDots(10,25.6,22,28.5,4,.8);airDots(22,28.5,34,28.5,7,1.8);airDots(34,28.5,46,31.4,4,.8);airDots(10,31.4,22,28.5,4,.8);lab('SPEED UP',28,28.5,'#1f6fb5');lab('PRESSURE DOWN',28,41.6)}},
 shape:{d(){foil({});cut();lab('LOWER PRESSURE',CX,CY-10,'#1f6fb5');lab('HIGHER PRESSURE',CX-4,CY+10)}},
 paper:{d(){const st=W.ST;skyBG('day',.5,0);BX('rgba(255,255,255,.35)',8,8,40,38,0);
  if(st<=1){P('#fff',[[18,16],[28,15],[29,40],[18,41]],.4);P('#fff',[[30,15],[40,16],[40,41],[31,40]],.4);g.setLineDash([.6,.5]);L(DARK,.3,29.5,15,30,40);g.setLineDash([]);lab('TEAR IN HALF',CX,44,'#14161c')}
  else{const up=st>=4?min(1,((T%4)/2)):0,ty=mix(34,24,up);L('#ffcf24',1.2,14,26,22,26);O(DARK,22.4,26,.5,0);g.strokeStyle=K;g.lineWidth=1.6;g.beginPath();g.moveTo(15,26.6);g.quadraticCurveTo(30,26,42,ty);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;g.stroke();
   if(st>=3){for(let k=0;k<3;k++)airDots(10,24-k*1.6,44,ty-3-k*1.6,4,1.4)}lab(st==2?'CURVE IT OVER A PENCIL':st==3?'BLOW GENTLY OVER IT':'IT RISES',CX,42,'#14161c')}}},
 balloons:{d(){skyBG('day',.5,0);L(DARK,.6,14,12,44,12);const t=min(1,(T%5)/2.4);balloon(22+t*2.2,28,'#d42a20');balloon(36-t*2.2,28,'#1f6fb5');L(DARK,.25,22+t*2.2,12,22+t*2.2,24);L(DARK,.25,36-t*2.2,12,36-t*2.2,24);airDots(29,44,29,16,5,1.6);lab('BLOW BETWEEN THEM',CX,44.6,'#14161c')}},
 chk1:{d(){foil({});cut()}},
 aoa:{d(){const st=W.ST;foil({aoa:.14,hi:st==3?'foil':null});if(st>=1)lab('TOP: FASTER',CX-3,CY-10,'#1f6fb5');if(st>=2)lab('BOTTOM: SLOWED',CX-3,CY+10);if(st>=3){g.setLineDash([1,.6]);L(DARK,.4,CX-20,CY,CX+18,CY);g.setLineDash([]);lab('ANGLE OF ATTACK',CX+9,CY+5,'#14161c')}}},
 more:{d(){const st=W.ST;const a=st<=1?.06+.12*(.5+.5*sin(T)):.14;foil({aoa:a});const L1=st<=1?6+a*40:12;forceA(CX-2,CY-4,CX-2,CY-4-L1,'#2f8a3a','MORE LIFT');if(st>=2)lab('MORE SPEED',CX-14,CY+12,'#1f6fb5')}},
 stall:{d(){foil({aoa:.38,stall:1});lab('STALL',CX+8,CY+12)}},
 build:{d(){const st=W.ST;skyBG('day',.4,0);BX('#c9a06a',18,40,22,3,.4);
  const up=st>=5?min(1,(T%5)/2):0,fy=mix(36,22,up);if(st>=4){L('#8a6a3a',.6,24,40,24,14);L('#8a6a3a',.6,34,40,34,14)}
  if(st>=1){g.save();g.translate(29,fy);g.scale(.42,.42);P('#fff',foilPts({thick:.2}),.9);g.restore();if(st>=3){BX('#ffcf24',23.4,fy-1.2,1.2,2.4,.2);BX('#ffcf24',33.4,fy-1.2,1.2,2.4,.2)}}
  if(st>=5){fan(12,30,.7,1);for(let k=0;k<3;k++)airDots(16,fy-2+k*2,44,fy-2+k*2,4,1.4)}
  lab(['FOLD AND TAPE: CURVED TOP','FOLD AND TAPE: CURVED TOP','TWO HOLES AT THE THICKEST PART','TWO STRAW PIECES','SKEWERS INTO THE BASE','FAN ON: IT RISES'][st],CX,46,'#14161c')}},
 chk2:{d(){foil({aoa:.12});cut()}},
 end:{d(){skyBG('evening',1.2,1);const q=(W.E*.06)%1;bigSide(mix(18,52,q),CY+6-q*16,.48,{},.25)}}
};
const FIT={};const MOOD={end:'evening'};
