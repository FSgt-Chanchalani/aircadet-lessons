const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const CX=29,CY=28.5,GY=38.6,DC='#d42a20';
const lab=(t,x,y,c='#d42a20')=>pill(t,x,y,c,'#fff',1.6);
function cruise(o={},a=0,s=.55){skyBG('day',1.3,1);speedLines(4,16,7,1.3);bigSide(CX,CY,s,o,a)}
function dragA(len,y=CY-1,x=CX-14.6){forceA(x,y,x-len,y,DC,'DRAG',x-len/2,y-3.4)}
function plate(x,y,kind){/* a shape in the airflow: 'flat' plate, or 'stream'lined */if(kind==='flat')BX('#5f6873',x-.8,y-7,1.6,14,.4);else P('#e9edf1',[[x-6,y],[x-3,y-3.4],[x+3,y-2.4],[x+9,y],[x+3,y+2.4],[x-3,y+3.4]],.45);
 for(let i=-3;i<=3;i++){const y0=y+i*2.6;for(let m=0;m<4;m++){const q=((T*.4+m/4+i*.13)%1),px=x-18+q*34;let py=y0;if(kind==='flat'&&abs(i)<3&&px>x-6&&px<x)py=y0+(i<0?-1:1)*(px-(x-6))*.9;if(kind!=='flat')py=y0+(abs(i)<2&&px>x-7&&px<x+10?(i<0?-1:1)*2.6*exp(-((px-x)/7)*((px-x)/7)):0);
   if(kind==='flat'&&px>x+1&&abs(i)<3){const r=1.2+q;g.strokeStyle='rgba(212,42,32,.7)';g.lineWidth=.3;g.beginPath();g.arc(px,y0,r,T*6+i,T*6+i+4);g.stroke()}else O(FLOW,px,py,.38,0)}}}
function skin(){/* air clings to the surface: arrows slower near the skin */BX('#e9edf1',10,34,36,4,.45);for(let i=0;i<7;i++){const y=32.6-i*2.4,len=2+i*1.4;arrowR(14,y,14+len,y,FLOW,.4);for(let m=0;m<2;m++){const q=((T*.08*(i+1)+m/2)%1);O(FLOW,18+q*26,y,.35,0)}}}
function tipVortex(x,y,r,dir){for(let k=0;k<3;k++){g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=.45;g.beginPath();g.arc(x,y,r*(.45+k*.3),T*4*dir+k,T*4*dir+k+4.2);g.stroke()}}
function hand(x,y,a){g.save();g.translate(x,y);g.scale(-1,1);g.rotate(-a);P(CSK[2],[[-8,-1],[3,-1.6],[6,-1],[7,0],[6,1],[-8,1.4]],.45);P('#1f4fa8',[[-16,-1.6],[-8,-1.4],[-8,1.8],[-16,2]],.45);g.restore()}
const VIEWS={x:()=>{skyBG();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){cruise({},.02*sin(T))}},
 rev:{d(){skyBG('day',1,0);bigSide(CX-1,CY,.5,{});forceA(CX+1,CY-3.4,CX+1,CY-12,'#2f8a3a','LIFT');forceA(CX+1,CY+3,CX+1,CY+11,'#5f6873','WEIGHT');forceA(CX+10,CY-.2,CX+16,CY-.2,'#1f6fb5','THRUST',CX+13,CY-3.4);forceA(CX-12,CY-1,CX-17,CY-1,DC,'DRAG',CX-14,CY-4.4)}},
 why:{d(){skyBG('day',1,0);park('hornet',CX,CY-6,20);park('herc',CX,CY+12,22);lab('SLEEK',CX+13,CY-9,'#1f6fb5');lab('BIG AND BOXY',CX+12,CY+13.6,'#14161c')}},
 what:{d(){const st=W.ST;skyBG('day',1.3,1);speedLines(4,16,7,1.3);if(st<=2){bigSide(CX+2,CY,.55,{hi:st==2?['wing']:null});if(st==2){al(.5+.25*sin(T*4),()=>{BX(HI,CX+2.2+4*.55-1,CY+2.4*.55,.9,2.6,0);BX(HI,CX+2+15*.55-.6,CY+2.2*.55,.9,2.6,0)})}dragA(st>=1?8:6)}
  else{bigFront(CX,CY,.6,0);tipVortex(CX-13.2,CY-3.6,2.6,1);tipVortex(CX+13.2,CY-3.6,2.6,-1);lab('PARTS THAT MAKE LIFT',CX,CY+13)}
  if(st==2)lab('PARTS THAT MAKE NO LIFT',CX,CY+12)}},
 useful:{d(){skyBG('day',1,0);bigTop(CX,CY,.58,{rud:-.5,hi:'rud'},.15*min(1,(T%4)/1.5));lab('NO DRAG, NO CONTROL',CX,CY+17,'#14161c')}},
 chk1:{d(){cruise({});dragA(8)}},
 para:{d(){const st=W.ST;skyBG('day',.4,0);if(st<=1){plate(CX-6,CY-8,'flat');plate(CX-6,CY+9,'stream');lab('FORM DRAG',CX+9,CY-8);lab('STREAMLINED',CX+11,CY+9,'#1f6fb5')}else{skin();lab('SKIN FRICTION',CX,CY+13)}}},
 cut:{d(){const st=W.ST;skyBG('day',1.3,1);if(st<=1){const up=(T%4)>2;bigSide(CX,CY,.55,{gear:up?0:1});lab(up?'GEAR RETRACTED':'GEAR DOWN',CX,CY+11,up?'#1f6fb5':'#d42a20');dragA(up?4:8)}else if(st==2){bigSide(CX,CY,.55,{});for(const gx of[CX+4*.55,CX+15*.55])P('#f4f4f4',[[gx-2,CY+3.6],[gx+2,CY+3.6],[gx+1.4,CY+4.6],[gx-1.4,CY+4.6]],.3);lab('STREAMLINE THE PARTS',CX,CY+11,'#1f6fb5')}else{const u=min(1,(T%5)/3);airfoil(CX,CY,.8,{span:20,aoa:.05});al(1-u,()=>{for(let k=0;k<6;k++)O('#e8f6ff',CX-12+((k*5)%4),CY-2+((k*3)%4),.9,.2)});lab('CLEAN OFF DIRT AND ICE',CX,CY+12)}}},
 chk2:{d(){skyBG('day',.4,0);plate(CX-6,CY-8,'flat');plate(CX-6,CY+9,'stream')}},
 pyr:{d(){const st=W.ST;skyBG('day',.4,0);const x=CX,y=CY-2;
  if(st<=1){P('#fff',[[x-9,y-9],[x+9,y-9],[x+9,y+9],[x-9,y+9]],.45)}else if(st==2){P('#fff',[[x-9,y-9],[x+9,y-9],[x+9,y+9],[x-9,y+9]],.45);g.setLineDash([.7,.5]);L(DARK,.3,x-9,y-9,x+9,y+9);L(DARK,.3,x+9,y-9,x-9,y+9);g.setLineDash([])}
  else if(st==3){P('#fff',[[x-9,y+4],[x+9,y+4],[x,y-5]],.45);g.setLineDash([.7,.5]);L(DARK,.3,x,y-5,x,y+4);g.setLineDash([])}
  else{const q=st>=5?(T*.35)%1:0,py=mix(y-6,y+14,q);P('#fff',[[x-6,py+3],[x+6,py+3],[x,py-5]],.45);P('#e9edf1',[[x,py-5],[x+6,py+3],[x+2,py+3]],.3);if(st>=5)for(let k=0;k<3;k++)al(.7,()=>L(FLOW,.3,x-4+k*4,py+5,x-4+k*4,py+9))}
  lab(['A SQUARE OF PAPER','A SQUARE OF PAPER','FOLD BOTH DIAGONALS','FOLD IN HALF','TUCK THE BOTTOM IN','DROP IT'][st],CX,CY+17,'#14161c')}},
 ind:{d(){const st=W.ST,a=st>=1?.06+.14*(.5+.5*sin(T)):.06;skyBG('day',.8,0);airfoil(CX,CY,.85,{span:20,aoa:a});forceA(CX-15,CY,CX-15-(4+a*40),CY,DC,'DRAG',CX-17,CY-4)}},
 wlet:{d(){skyBG('day',1,0);const k=floor(T/3)%2;bigFront(CX,CY,.6,0);if(k){for(const sd of[-1,1])P(AR,[[sd*(CX>0?13.2:0)+CX-sd*0,CY-3.8],[CX+sd*13.2,CY-7.6],[CX+sd*13.8,CY-7.6],[CX+sd*13.8,CY-3.6]],.3);tipVortex(CX-13.6,CY-3.4,1.2,1);tipVortex(CX+13.6,CY-3.4,1.2,-1)}else{tipVortex(CX-13.2,CY-3.6,2.8,1);tipVortex(CX+13.2,CY-3.6,2.8,-1)}lab(k?'WINGLETS: SMALLER VORTICES':'WINGTIP VORTICES',CX,CY+13,k?'#1f6fb5':'#d42a20')}},
 speed:{d(){const v=.5+.5*sin(T*.8);skyBG('day',1+v*2,1);speedLines(4,16,7,1+v*2);bigSide(CX+3,CY,.5,{});dragA(4+v*8,CY-1,CX-9)}},
 chk3:{d(){skyBG('day',.8,0);airfoil(CX,CY,.85,{span:20,aoa:.16});forceA(CX-15,CY,CX-22,CY,DC,'DRAG',CX-18,CY-4)}},
 fan:{d(){const st=W.ST;skyBG('day',.4,0);fan(12,CY-2,.8,1);const a=st>=2?.18:0;hand(CX+2,CY-2,a);for(let k=0;k<4;k++)airDots(17,CY-6+k*2.6,46,CY-6+k*2.6-(a*6),4,1.4);
  if(st>=3)forceA(CX,CY-4,CX,CY-12,'#2f8a3a','LIFT');if(st>=4)forceA(CX+10,CY+2,CX+15,CY+2,DC,'PULL BACK',CX+12,CY+5.6);lab(['HAND IN THE AIRFLOW','HAND IN THE AIRFLOW','RAISE IT, SLIGHT ANGLE','FEEL LIFT','FEEL THE PULL BACK'][st],CX,CY+14,'#14161c')}},
 game:{d(){cruise({})}},
 end:{d(){skyBG('evening',.6,1);const q=(W.E*.05)%1;bigSide(mix(14,40,q),CY+q*8,.48,{flap:.5},-.08)}}
};
const FIT={};const MOOD={end:'evening'};
