const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const CX=28,CY=28;
const lab=(t,x,y,c='#d42a20')=>pill(t,x,y,c,'#fff',1.5);
function pit(hi){const s=state();cockpitBG('day',s);sixpack(27.4,30.4,10.8,4.8,{s,hi})}
function big(k,o={},bg=1){const s=o.s||state();if(bg){cockpitBG('day',s);BX('rgba(20,22,28,.35)',-80,20,240,60,0)}INST[k](CX,CY+5,12.6,s,o)}
function linePath(pts,c){g.strokeStyle=c;g.lineWidth=.7;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();const n=pts.length-1;for(let m=0;m<3;m++){const q=((T*.4+m/3)%1)*n,i=floor(q),f=q-i;O(c,mix(pts[i][0],pts[i+1][0],f),mix(pts[i][1],pts[i+1][1],f),.5,0)}}
const VIEWS={x:()=>{pit();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){pit()}},
 why:{d(){pit(SIX[floor(T/1.8)%6])}},
 ps:{d(){const st=W.ST;skyBG('day',1.2,0);bigSide(CX,CY,.6,{});const px=CX+2*.6,py=CY-5*.6;pitotTube(px-1,py+1.6,.5,0);O(st>=2?HY:'#14161c',CX+12*.6,CY-1.6*.6,.6,.2);
  if(st<=1){for(let k=0;k<3;k++)al(.8,()=>arrowR(px+12-((T*4+k*3)%9),py+.6,px+8-((T*4+k*3)%9),py+.6,'#1f6fb5',.4));lab('PITOT: RAM AIR',CX+4,CY+9,'#1f6fb5')}else lab('STATIC: STILL AIR',CX+8,CY+9,'#14161c')}},
 conn:{d(){const st=W.ST,s=state();BX(PANEL,-80,-60,240,130,0);const ip=[[16,38],[28,38],[40,38]];
  pitotTube(12,16,.6,0);txt('PITOT',15,20.6,1.4,'#fff');O('#9aa3ad',36,15,1.2,.3);O('#14161c',36,15,.4,0);txt('STATIC',41.4,15.4,1.4,'#fff');
  if(st>=1)linePath([[17,15],[17,22],[14,22],[14,32.6]],'#e23a2a');if(st>=1)linePath([[36,16.4],[36,24],[17,24],[17,32.6]],'#3f9fe8');if(st>=2){linePath([[36,16.4],[36,26],[27,26],[27,32]],'#3f9fe8');linePath([[36,16.4],[36,26],[38.5,26],[38.5,32]],'#3f9fe8')}
  asi(15.5,38,4.6,s,{on:st>=1});alti(27,38,4.6,s,{on:st>=2});vsi(38.5,38,4.6,s,{on:st>=2});lab('ASI',15.5,45.2);lab('ALTIMETER',27,45.2,'#1f6fb5');lab('VSI',38.5,45.2,'#1f6fb5')}},
 block:{d(){skyBG('day',.6,0);pitotTube(18,30,2,1);for(let k=0;k<5;k++)al(.6+.4*sin(T*3+k),()=>O('#ff9a5a',22+k*2.6,26.4,.5,0));lab('PITOT HEAT',CX,CY+10);lab('NOT BLOCKED',CX+8,CY-8,'#1f6fb5')}},
 asi:{d(){const st=W.ST;big('asi',{hi:['','r','y','g','w'][st]||null});lab(['','RED LINE: NEVER EXCEED','YELLOW ARC: CAUTION','GREEN ARC: NORMAL','WHITE ARC: FLAPS'][st]||'AIRSPEED',CX,CY-10,st==1?'#e23a2a':st==2?'#b8860b':st==3?'#2f8a3a':'#14161c')}},
 asierr:{d(){const st=W.ST,s=state();if(st==3)s.spd=105+20*sin(T*.3-1.4);if(st==4)s.spd=max(0,105*(1-min(1,(T%5)/2)));if(st==5)s.spd=105+8*sin(T*9);big('asi',{s});lab(['','DENSITY','POSITION','LAG','ICING','WATER'][st]||'ERRORS',CX,CY-10,'#14161c')}},
 asidef:{d(){const st=W.ST,s=state();cockpitBG('day',s);BX('rgba(20,22,28,.35)',-80,20,240,60,0);asi(20,33,9.4,s,{});const V=[['IAS',100],['CAS',102],['EAS',101],['TAS',112]];V.forEach(([n,v],i)=>{const on=st===i+1;al(st&&!on&&i>=st?.3:1,()=>pill(n+'  '+v,39,24+i*5.4,on?'#d42a20':'#14161c','#fff',1.6))})}},
 alt:{d(){big('alti')}},
 alterr:{d(){skyBG('day',.4,1);const q=(T*.12)%1,x=mix(12,44,q),y=mix(18,34,q);g.setLineDash([1,.7]);L('#fff',.4,12,18,44,34);L('rgba(20,22,28,.4)',.3,12,18,44,18);g.setLineDash([]);bigSide(x,y,.28,{},-.1);txt('H',12,46,3,'#1f6fb5');txt('L',44,46,3,'#d42a20');alti(19,32,4.6,{alt:3000},{});lab('LOOK OUT BELOW',CX+6,CY+10)}},
 altdef:{d(){const st=W.ST;skyBG('day',.4,0);BX('#8cc46a',-60,40,200,30,0);P('#9fbf8a',[[20,40],[30,33],[40,40]],.3);g.setLineDash([1,.7]);L('#1f6fb5',.4,-10,44,60,44);g.setLineDash([]);txt('SEA LEVEL',40,45.6,1.2,'#1f6fb5');bigSide(30,16,.3,{});
  if(st==1)dim(30,18.4,30,43.6,'INDICATED','#d42a20',3,'#fff');if(st==2){g.setLineDash([.6,.5]);L('#14161c',.3,-10,42,60,42);g.setLineDash([]);dim(30,18.4,30,41.6,'PRESSURE: 29.92','#14161c',3,'#fff')}if(st==3)dim(30,18.4,30,41.6,'DENSITY','#b8860b',3,'#fff');if(st>=4)dim(30,18.4,30,33.4,'ABSOLUTE','#2f8a3a',3,'#fff')}},
 vsi:{d(){big('vsi')}},
 act:{d(){const st=W.ST,k=floor(T/5),s={bank:.3*sin(k*2.3),pitch:.05*cos(k*1.7),spd:90+(k*17)%60,alt:2000+(k*733)%4000,vs:((k*577)%2000)-1000,hdg:(k*97)%360,turn:.4*sin(k*2.3),ball:0};cockpitBG('day',s);sixpack(27.4,30.4,10.8,4.8,{s});const left=5-(T%5);g.strokeStyle='#ffcf24';g.lineWidth=.8;g.beginPath();g.arc(42,12.6,2.4,-PI/2,-PI/2+TAU*left/5);g.stroke();txt(String(Math.ceil(left)),42,12.8,2,'#fff')}},
 gyro:{d(){const st=W.ST;skyBG('day',.3,0);BX('rgba(255,255,255,.25)',-60,-60,200,130,0);if(st<=1){gyroRotor(CX,CY,8,0,1,.3*sin(T*.8));lab('RIGIDITY IN SPACE',CX,CY+14)}else{const t=(T%5)/5;gyroRotor(CX,CY,8,.5*min(1,max(0,(t-.3)*3)),1,0);forceA(CX-4,CY-14,CX-4,CY-9,'#d42a20','PUSH',CX-9,CY-14);lab('MOVES 90° ON',CX,CY+14,'#14161c')}}},
 power:{d(){const st=W.ST;skyBG('day',1,0);bigSide(CX,CY,.6,{hi:st<=1?null:null});if(st<=1){al(.5+.3*sin(T*4),()=>O(HY,CX+15*.6,CY-1*.6,2.4,0));lab('ENGINE VACUUM',CX,CY+10)}else if(st==2){RR(HY,CX-4,CY+2.8,4,1.4,.5,.3);for(let k=0;k<3;k++)airDots(CX+6,CY+3.4,CX-8,CY+3.4,3,1.5);lab('VENTURI: NEEDS AIRSPEED',CX,CY+10)}else{RR('#14161c',CX-3,CY-14,6,4,.6,.4);P(HY,[[CX+.6,CY-13.6],[CX-1,CY-11.8],[CX,CY-11.8],[CX-.6,CY-10.4],[CX+1.2,CY-12.4],[CX+.2,CY-12.4]],0);lab('ELECTRIC: WORKS UP HIGH',CX,CY+10)}}},
 hi:{d(){big('headi')}},ai:{d(){big('att')}},
 turn:{d(){const st=W.ST;big('turnc');if(st>=1)lab(st==1?'NEEDLE: RATE OF TURN':st==2?'BALL: SLIP OR SKID':'ALSO RATE OF ROLL',CX,CY-10,'#14161c')}},
 chk1:{d(){pit(['att','headi','turnc'])}},
 aoa:{d(){skyBG('day',.8,0);airfoil(CX,CY-2,.7,{span:18,aoa:.1+.12*(.5+.5*sin(T*.6))});const a=.5+.5*sin(T*.6);ring(CX+11,CY+12,5,0);arcC(CX+11,CY+12,4.2,-PI*.9,-PI*.4,'#3fbf5a',.8);arcC(CX+11,CY+12,4.2,-PI*.4,-PI*.2,'#ffcf24',.8);arcC(CX+11,CY+12,4.2,-PI*.2,0,'#e23a2a',.8);needle(CX+11,CY+12,4.4,-PI*.9+PI*.9*a);if(a>.85)lab('STALL WARNING',CX-6,CY+13)}},
 mach:{d(){skyBG('day',2.4,0);speedLines(5,14,6,2.4);park('hornet',CX-2,CY-4,20);const m=.55+.4*(.5+.5*sin(T*.5));ring(CX+9,CY+11,5,0);ticks(CX+9,CY+11,5,-PI*1.2,PI*.2,10);L('#e23a2a',.6,CX+9+5*cos(PI*.2*1-PI*.2+PI*.2),CY+11,CX+9+3.6,CY+11);needle(CX+9,CY+11,4.4,-PI*1.2+PI*1.4*m);txt('M '+m.toFixed(2),CX+9,CY+13.4,1.2,'#fff');lab('MACH 1 = SPEED OF SOUND',CX-6,CY+10)}},
 chk2:{d(){pit()}},
 end:{d(){const s=state();cockpitBG('evening',s);sixpack(27.4,30.4,10.8,4.8,{s})}}
};
const FIT={};const MOOD={end:'evening'};
