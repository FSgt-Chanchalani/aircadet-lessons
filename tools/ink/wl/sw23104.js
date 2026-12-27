const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const CX=29,CY=28.5,LC='#d42a20',TC='#1f6fb5',VC='#2f8a3a';
function roll(st){skyBG('day',1,0);const a=.55*sin(T*1.2);bigFront(CX,CY,.62,a,{ail:sin(T*1.2+1.2)});O(LC,CX,CY-1.1,.9,.3);curl(CX,CY-1.1,6,-2.4,-.6,LC);pill('ROLL',CX,CY+9,LC,'#fff',1.8);pill('LONGITUDINAL AXIS',CX,CY-13,LC,'#fff',1.5)}
function pitch(st){skyBG('day',1,0);const a=.28*sin(T*1.2);bigSide(CX,CY,.6,{elev:-.4*sin(T*1.2+.6)},a);O(TC,CX,CY,.9,.3);curl(CX,CY,8,-2.6,-1.0,TC);pill('PITCH',CX,CY+9,TC,'#fff',1.8);pill('LATERAL AXIS',CX,CY-13,TC,'#fff',1.5)}
function yaw(st){skyBG('day',1,0);const a=.3*sin(T*1.2);bigTop(CX,CY,.6,{rud:-.5*sin(T*1.2+.6)},a);O(VC,CX,CY,.9,.3);g.strokeStyle=VC;g.lineWidth=.3;g.beginPath();g.arc(CX,CY,1.8,0,TAU);g.stroke();curl(CX,CY,10,-.9,.9,VC);pill('YAW',CX-10,CY+12,VC,'#fff',1.8);pill('VERTICAL AXIS',CX+9,CY-4,VC,'#fff',1.4)}
function axes3(n){skyBG('day',.6,0);bigTop(CX,CY,.6,{});const c=[CX+1,CY];
 if(n>=1)axisLine(CX-16,CY,CX+16,CY,LC,'LONGITUDINAL',CX+10,CY-3);if(n>=2)axisLine(CX+1,CY-15,CX+1,CY+15,TC,'LATERAL',CX+8,CY-12);
 if(n>=3){O(VC,c[0],c[1],1,.3);g.strokeStyle=VC;g.lineWidth=.35;g.beginPath();g.arc(c[0],c[1],2+sin(T*4)*.3,0,TAU);g.stroke();pill('VERTICAL',CX+9,CY+5,VC,'#fff',1.5)}}
const VIEWS={x:()=>{skyBG();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){skyBG('day',1.4,0);speedLines(5,14,6);bigSide(CX,CY,.66,{},.06*sin(T))}},
 rev:{d(){skyBG('day',1,0);bigSide(CX-1,CY,.5,{});forceA(CX+1,CY-3.4,CX+1,CY-12,'#2f8a3a','LIFT');forceA(CX+1,CY+3,CX+1,CY+11,'#5f6873','WEIGHT');forceA(CX+10,CY-.2,CX+16,CY-.2,'#1f6fb5','THRUST',CX+13,CY-3.4);forceA(CX-12,CY-1,CX-17,CY-1,'#d42a20','DRAG',CX-14,CY-4.4)}},
 why:{d(){skyBG('day',1,0);bigFront(CX,CY,.62,.45+.06*sin(T))}},
 dims:{d(){const st=W.ST;if(st<=1)roll(st);else if(st==2)pitch(st);else yaw(st)}},
 cg:{d(){skyBG('day',1,0);const a=.2*sin(T*1.2);bigSide(CX,CY,.6,{elev:-.3*sin(T*1.2+.6)},a);O('#14161c',CX,CY,1.3,.3);BX('#ffcf24',CX-1.3,CY-1.3,1.3,1.3,0);BX('#ffcf24',CX,CY,1.3,1.3,0);pill('CENTRE OF GRAVITY',CX,CY+10,'#14161c','#fff',1.6)}},
 axes:{d(){axes3(W.ST)}},
 chk1:{d(){axes3(3)}},
 roll:{d(){roll()}},pitch:{d(){pitch()}},yaw:{d(){yaw()}},
 chk2:{d(){const f=min(W.ST,2);[roll,pitch,yaw][f]()}},
 slip:{d(){const st=W.ST;if(st<=1){skyBG('day',1,0);const q=(T*.3)%1;bigTop(CX,CY-3+q*4,.55,{rud:-.5},-.25);forceA(CX-4,CY+11,CX-4,CY+16,'#d42a20','SKID',CX+5,CY+15)}else{skyBG('day',1,0);bigFront(CX,CY,.6,.5,{ail:1});pill('BANK',CX,CY+13,'#1f6fb5','#fff',1.8)}}},
 bike:{d(){skyBG('day',1,0);BX('#8cc46a',-60,CY+15.6,200,30,0);BX('#9aa0a6',-60,CY+15.6,200,2.2,0);bigFront(CX+8,CY-8,.38,.42);const bx=CX-8,by=CY+16.2,ln=.42+.04*sin(T*1.2);rot(bx,by,ln,()=>{g.save();g.beginPath();g.ellipse(0,-3.6,.9,3.6,0,0,TAU);g.fillStyle='#22262c';g.fill();g.restore();L(DARK,.5,0,-7.2,0,-9);L(DARK,.6,-3,-9.2,3,-9.2);cad(0,-6.6,.36,{mouth:'grin',look:[0,0],skin:CSK[2],hair:CHR[1],ph:0})});pill('LEAN INTO THE TURN',CX+11,CY+5,'#14161c','#fff',1.5)}},
 climb:{d(){skyBG('day',1,0);const q=(T*.15)%1;bigSide(CX-4+q*6,CY+4-q*8,.6,{elev:.35},.25);pill('ROLL',CX-9,CY-11,LC,'#fff',1.5);pill('PITCH',CX,CY-11,TC,'#fff',1.5);pill('YAW',CX+9,CY-11,VC,'#fff',1.5)}},
 brain:{d(){outdoors('day');const q=(T*.08)%1;park('cessna172',mix(0,70,q),17,9);crew([16,26,36],.5);for(let k=0;k<3;k++){const y=24-((T*.6+k*.33)%1)*6;al(.8,()=>txt('?',16+k*10,y,2.6,DARK))}}},
 end:{d(){skyBG('evening',1,0);const q=(W.E*.05)%1;bigSide(mix(20,60,q),CY-q*10,.5,{},.12)}}
};
const FIT={};const MOOD={end:'evening'};
