const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const CX=28.5,CY=28;
const lab=(t,x,y,c=BPY)=>pill(t,x,y,c,BPB,1.5);
function lamPts(o){return foilPts(o).map(([x,y])=>{const u=(x+15)/30;return [-15+30*Math.pow(u,.576),y]})}
function frontWing(o={}){/* the wing seen from ahead */const y=CY+2,a=o.roll||0;g.save();g.translate(CX,y);g.rotate(a);g.scale(.86,.86);bl([[-17,-.6],[17,-.6],[17,.6],[-17,.6]],1,.45);g.strokeStyle=BPW;g.lineWidth=.4;g.beginPath();g.arc(0,1,2.6,0,TAU);g.stroke();bl([[-.4,-1.6],[-.4,-8],[.4,-8],[.4,-1.6]],1,.35);
 for(const sd of[-1,1]){const tx=sd*17;if(o.tank){g.beginPath();g.ellipse(tx+sd*.6,0,1.4,1.2,0,0,TAU);g.strokeStyle=BPY;g.stroke()}if(o.wl)bl([[tx,-.6],[tx+sd*.8,-5],[tx+sd*1.6,-5],[tx+sd*.8,-.6]],1,.4,BPY);if(o.droop)bl([[tx,-.6],[tx+sd*3,1.6],[tx+sd*3,2.6],[tx,.6]],1,.4,BPY);if(o.spill){for(let k=0;k<2;k++){g.strokeStyle=BPR;g.lineWidth=.3;g.beginPath();g.arc(tx+sd*.6,0,1.6+k,T*4*sd+k,T*4*sd+k+4.2);g.stroke()}}
  if(o.spoilSide===sd)bl([[sd*8,-.6],[sd*11,-3.2]],0,.8,BPY)}g.restore()}
const VIEWS={x:()=>{bpSheet();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){bpSheet();const F=tf(foilPts({}),CX,CY-4,.95);bl(F,1,.5);trace(F,6);bpPlan(CX+2,CY+13,.32,'taper')}},
 why:{d(){const st=W.ST;bpSheet();bpFlow(CX,CY,.85,{aoa:.08});bpFoil(CX,CY,.85,{aoa:.08});if(st>=1)forceA(CX-2,CY-4,CX-2,CY-13,'#5fd27a','LIFT');if(st>=2)lab('DESIGN CHANGES THE LIFT',CX,CY+12)}},
 chord:{d(){const st=W.ST;bpSheet();if(st<=2){bpFoil(CX,CY,.95,{chord:st>=2});O(BPY,CX-14.2,CY,.6,0);O(BPY,CX+14.2,CY,.6,0);if(st>=1){lab('LEADING EDGE',CX-10,CY-6);lab('TRAILING EDGE',CX+10,CY+6)}if(st>=2)dim(CX-14.2,CY+3,CX+14.2,CY+3,'CHORD')}
  else{bpPlan(CX,CY,.62,'taper');const mx=CX+.62*1.5;dim(CX-2*.62,CY-12*.62,CX+5.4*.62,CY-12*.62,'MAC',BPY,-2)}}},
 thick:{d(){const st=W.ST;bpSheet();bpFoil(CX,CY-7,.7,{thick:.22,fill:st<=1?'rgba(255,213,74,.18)':null});lab('THICK: SLOW',CX+8,CY-13);bpFoil(CX,CY+8,.7,{thick:.07,fill:st>=2?'rgba(255,213,74,.18)':null});lab('THIN: FAST',CX+8,CY+12.6)}},
 bl:{d(){const st=W.ST;bpSheet();const tr=st<=1?20:st==2?4:mix(4,-6,.5+.5*sin(T));bpFlow(CX,CY,.85,{aoa:.08,turb:st>=2?tr:undefined});bpFoil(CX,CY,.85,{aoa:.08});lab('LAMINAR',CX-8,CY-10);if(st>=2)lab('TURBULENT',CX+9,CY-11,BPR)}},
 lam:{d(){const st=W.ST;bpSheet();const A=tf(foilPts({thick:.14}),CX,CY-7,.7);bl(A,1,.45);L(BPY,.3,CX-15*.7+.25*30*.7,CY-11,CX-15*.7+.25*30*.7,CY-3);lab('THICKEST AT 25%',CX-2,CY-13.4);
  if(st>=2){const B=tf(lamPts({thick:.14}),CX,CY+8,.7);bl(B,1,.45,BPY);L(BPY,.3,CX,CY+4,CX,CY+12);lab('LAMINAR: AT 50%',CX+2,CY+14)}}},
 plan:{d(){const st=W.ST,k=['rect','rect','ellipse','delta'][st];bpSheet();bpPlan(CX,CY,.62,k,{hi:st>0});lab(['FROM ABOVE','RECTANGULAR','ELLIPTICAL','DELTA'][st],CX,CY+17)}},
 ar:{d(){const st=W.ST;bpSheet();bpPlan(CX-1,CY-4,.42,'glider',{hi:st>=3});bpPlan(CX-1,CY+14,.4,'stubby',{});dim(CX-1+.42*4,CY-4-26*.42,CX-1+.42*4,CY-4+26*.42,'SPAN',BPY,-3.4);lab(st>=2?'HIGH: MORE LIFT':'SPAN ÷ CHORD',CX+12,CY+14)}},
 inc:{d(){const st=W.ST;bpSheet();bpSide(CX,CY+2,.62,.12);if(st>=1)lab('LONGITUDINAL AXIS',CX+8,CY+5.6);if(st>=2)lab('CHORD AT AN ANGLE',CX+2,CY-9)}},
 wash:{d(){const st=W.ST;bpSheet();const root=.14,tip=st==2?.24:.04;bpFoil(CX,CY,.85,{aoa:root,w:.45});bpFoil(CX,CY,.85,{aoa:tip,c:BPY,w:.4});lab('ROOT',CX-14,CY-6);lab('TIP',CX+12,CY+(tip>root?8:3),BPY);
  lab(st<=1?'WASH-OUT':st==2?'WASH-IN':'ROOT STALLS FIRST',CX,CY+14,st==3?BPR:BPY);if(st==3)bpFlow(CX,CY,.85,{aoa:.14,turb:0})}},
 chk1:{d(){bpSheet();bpFlow(CX,CY,.85,{aoa:.1,turb:mix(4,-6,.5+.5*sin(T))});bpFoil(CX,CY,.85,{aoa:.1})}},
 hl:{d(){const st=W.ST;bpSheet();bpFoil(CX,CY,.85,{aoa:.08,slat:1,flap:.35});if(st>=2)forceA(CX-2,CY-4,CX-2,CY-13,'#5fd27a','MORE LIFT');if(st>=3){bl([[CX+8,CY+9],[CX+14,CY+9],[CX+15,CY+13],[CX+7,CY+13]],1,.4,BPR);btxt('KG',CX+11,CY+11.4,1.4,BPR)}}},
 tips:{d(){const st=W.ST;bpSheet();frontWing({spill:st==0,tank:st==1,wl:st==2,droop:st==3});lab(['STOP THE SPILL','TIP FUEL TANKS','TIP PLATES OR WINGLETS','DROOPED TIPS'][st],CX,CY+12)}},
 fence:{d(){const st=W.ST;bpSheet();bpPlan(CX,CY,.62,'sweep');const q=(T*.4)%1;for(let k=-2;k<=2;k++)O(BPW,CX+12-q*24,CY+k*4,.35,0);for(const sd of[-1,1])L(BPY,.7,CX-2.6*.62,CY+sd*9*.62,CX+7.6*.62,CY+sd*9*.62);lab('WING FENCES',CX+10,CY-9.4)}},
 slat:{d(){const st=W.ST;bpSheet();bpFlow(CX,CY,.85,{aoa:.3,turb:st>=3?undefined:-4});bpFoil(CX,CY,.85,{aoa:.3,slat:st>=2});lab(st<=1?'EDDIES ON TOP':st==2?'THE SLAT MOVES OUT':'SMOOTH FLOW',CX,CY+13,st<=1?BPR:BPY)}},
 slot:{d(){const st=W.ST;bpSheet();if(st<=2){bpFlow(CX,CY,.85,{aoa:.28});bpFoil(CX,CY,.85,{aoa:.28,slot:1});lab(st<=1?'BUILT IN: DOES NOT MOVE':'SAME EFFECT AS A SLAT',CX,CY+13)}else{bpPlan(CX,CY,.62,'rect');L(BPY,.8,CX+4.6*.62,CY-21*.62,CX+4.6*.62,CY-8*.62);L(BPY,.8,CX+4.6*.62,CY+8*.62,CX+4.6*.62,CY+21*.62);lab('PARTIAL SPAN',CX+10,CY+16)}}},
 flap:{d(){const st=W.ST;bpSheet();if(st<=3){const f=st<=1?.25:st==2?.3:.85;bpFlow(CX,CY,.8,{aoa:.05});bpFoil(CX,CY,.8,{aoa:.05,flap:f});if(st>=1)forceA(CX-2,CY-4,CX-2,CY-(st==3?9:14),'#5fd27a','LIFT');if(st==3)forceA(CX+14,CY+3,CX+21,CY+3,BPR,'DRAG',CX+18,CY+6.4)}else{bpSide(CX,CY+2,.5,.1);bl([[CX-18,CY-12],[CX+18,CY+12]],0,.35,BPY,[1,.7]);lab('SLOWER, STEEPER',CX+6,CY-8)}}},
 types:{d(){const st=W.ST;bpSheet();const T4=[['PLAIN',{flap:.6}],['SPLIT',{}],['SLOTTED',{flap:.5,slot:0}],['FOWLER',{flap:.35}]];T4.forEach(([n,o],i)=>{const x=CX-8+(i%2)*17,y=CY-7+floor(i/2)*15;bpFoil(x,y,.42,o);if(n==='SPLIT')bl(tf([[3,1.6],[12,6],[12.6,5.2],[4,1.2]],x,y,.42),1,.4,BPY);const ok=i>=2;lab(n,x,y+5,(st>=1&&!ok)?BPR:(st>=2&&ok)?'#5fd27a':BPY)})}},
 chk2:{d(){bpSheet();frontWing({wl:1})}},
 spoil:{d(){const st=W.ST;bpSheet();if(st<=1){bpFlow(CX,CY,.85,{aoa:.05,turb:4});bpFoil(CX,CY,.85,{aoa:.05,spoil:1});lab('LESS LIFT, MORE DRAG',CX,CY+13)}else{const q=(T*.2)%1;bpPlan(CX,CY-8+q*16,.4,'glider');lab('GLIDERS DESCEND FASTER',CX,CY+15)}}},
 roll:{d(){const st=W.ST;bpSheet();frontWing({roll:-.25*min(1,(T%4)/1.6),spoilSide:-1});lab('ONE UP: BANK TO THAT SIDE',CX,CY+13)}},
 brake:{d(){const st=W.ST;bpSheet();if(st<=2){bpFoil(CX,CY,.85,{brake:1});forceA(CX+14,CY,CX+21,CY,BPR,'DRAG',CX+18,CY+3.4)}else{bpSide(CX,CY,.6,.06);bl([[CX-6,CY+1],[CX-8,CY+4.6],[CX-7,CY+5],[CX-5,CY+1.4]],1,.45,BPY);lab('DOORS ON THE FUSELAGE',CX,CY+12)}}},
 chk3:{d(){bpSheet();bpFlow(CX,CY,.85,{aoa:.05,turb:4});bpFoil(CX,CY,.85,{aoa:.05,spoil:1})}},
 end:{d(){bpSheet();const P2=tf(planPts('taper'),CX,CY,.6);bpPlan(CX,CY,.6,'taper');trace(P2,6)}}
};
const FIT={};const MOOD={end:'night'};
