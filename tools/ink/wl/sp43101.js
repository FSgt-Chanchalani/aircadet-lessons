const FIT={};const MOOD={end:'evening'};
function foil(x,y,s,aoa=0,o={}){g.save();g.translate(x,y);g.rotate(-aoa);g.scale(s,s);g.beginPath();g.moveTo(-8,0);g.bezierCurveTo(-7,-3.4,2,-3.2,9,0);g.bezierCurveTo(2,1.2,-7,1.4,-8,0);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=o.c||MK[0];g.lineWidth=.45;g.stroke();g.restore()}
function streams(y0,n,sp,c){for(let i=0;i<n;i++){const y=y0+i*2.4,q=(W.T*sp+i*.3)%1;g.strokeStyle=c;g.lineWidth=.25;g.setLineDash([1.2,1]);g.beginPath();g.moveTo(8,y);g.lineTo(40,y);g.stroke();g.setLineDash([]);O(c,8+q*32,y,.35,0)}}
function arr(x1,y1,x2,y2,c,t){bline(c,.6,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);g.fillStyle=c;g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-cos(a-.5)*1.6,y2-sin(a-.5)*1.6);g.lineTo(x2-cos(a+.5)*1.6,y2-sin(a+.5)*1.6);g.fill();if(t)btxt(t,x2+(x2>x1?2.5:-2.5)*(abs(x2-x1)>1?1:0),y2+(y2<y1?-1.4:y2>y1?1.8:0),1.5,c)}
function fsc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
function wingTop(shape,hi){g.strokeStyle=MK[0];g.lineWidth=.45;g.beginPath();if(shape==='rect'){g.rect(10,-3,28,6)}else if(shape==='taper'){g.moveTo(10,-3);g.lineTo(38,-1.6);g.lineTo(38,1.6);g.lineTo(10,3);g.closePath()}else{g.moveTo(10,-3);g.lineTo(38,2);g.lineTo(36,3);g.lineTo(10,3);g.closePath()}g.stroke()}
const S={
 title:{d(){fsc('WING DESIGN',()=>{foil(24,1,1.3,.06);streams(-5,2,.5,MK[2])})}},
 chord:{d(){fsc('CHORD',()=>{foil(24,1,1.3,0);g.setLineDash([1,.8]);bline(MK[1],.35,13.6,1,35.7,1);g.setLineDash([]);btxt('CHORD LINE',24,5,1.6,MK[1])})}},
 thick:{d(){fsc('THICK OR THIN?',()=>{foil(16,1,.9,0);g.save();g.translate(32,1);g.scale(1,.5);foil(0,0,.9,0);g.restore();btxt('THICK',16,6,1.5,MK[0]);btxt('THIN',32,6,1.5,MK[0])})}},
 plan:{d(){const k=['rect','taper','swept'][floor(W.T/2)%3];fsc('PLANFORM',()=>{wingTop(k);btxt(k==='rect'?'RECTANGULAR':k==='taper'?'TAPERED':'SWEPT',24,8,1.6,MK[1])})}},
 ar:{d(){fsc('ASPECT RATIO',()=>{BX(null,8,-5,32,3,.4);BX(null,16,2,16,6,.4);btxt('HIGH',24,-6.6,1.4,MK[2]);btxt('LOW',24,9.6,1.4,MK[1])})}},
 inc:{d(){fsc('ANGLE OF INCIDENCE',()=>{foil(24,1,1.3,.12);bline(MK[3],.3,8,1,40,1);btxt('FIXED ANGLE',24,8,1.5,MK[1])})}},
 slat:{d(){fsc('SLATS',()=>{foil(25,1,1.3,.12);g.save();g.translate(12,1.4);g.rotate(-.3);BX(MK[1],-1,-1,3,1.4,.2);g.restore()})}},
 flap:{d(){const a=.2+.25*sin(W.T);fsc('FLAPS',()=>{foil(22,0,1.1,.04);g.save();g.translate(31,.6);g.rotate(a);BX(MK[1],0,-.5,6,1,.2);g.restore()})}},
 spoil:{d(){const a=.4+.4*sin(W.T*1.5);fsc('SPOILERS',()=>{foil(24,1,1.3,.04);g.save();g.translate(25,-2.6);g.rotate(-a);BX(MK[1],0,-.4,5,.8,.2);g.restore()})}},
 brake:{d(){fsc('SPEED BRAKES',()=>{foil(24,1,1.3,.04);arr(36,1,42,1,MK[1],'')})}}
};
