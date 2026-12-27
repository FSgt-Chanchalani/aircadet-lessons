const FIT={};const MOOD={end:'evening'};
function foil(x,y,s,aoa=0,o={}){g.save();g.translate(x,y);g.rotate(-aoa);g.scale(s,s);g.beginPath();g.moveTo(-8,0);g.bezierCurveTo(-7,-3.4,2,-3.2,9,0);g.bezierCurveTo(2,1.2,-7,1.4,-8,0);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=o.c||MK[0];g.lineWidth=.45;g.stroke();g.restore()}
function streams(y0,n,sp,c){for(let i=0;i<n;i++){const y=y0+i*2.4,q=(W.T*sp+i*.3)%1;g.strokeStyle=c;g.lineWidth=.25;g.setLineDash([1.2,1]);g.beginPath();g.moveTo(8,y);g.lineTo(40,y);g.stroke();g.setLineDash([]);O(c,8+q*32,y,.35,0)}}
function arr(x1,y1,x2,y2,c,t){bline(c,.6,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);g.fillStyle=c;g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-cos(a-.5)*1.6,y2-sin(a-.5)*1.6);g.lineTo(x2-cos(a+.5)*1.6,y2-sin(a+.5)*1.6);g.fill();if(t)btxt(t,x2+(x2>x1?2.5:-2.5)*(abs(x2-x1)>1?1:0),y2+(y2<y1?-1.4:y2>y1?1.8:0),1.5,c)}
function fsc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
const S={
 title:{d(){fsc('LIFT',()=>{foil(24,1,1.3,.08);streams(-5,2,.6,MK[2]);streams(5,2,.35,MK[0]);arr(24,-1,24,-7,MK[1],'LIFT')})}},
 bern:{d(){fsc('FASTER AIR, LOWER PRESSURE',()=>{g.strokeStyle=MK[0];g.lineWidth=.45;g.beginPath();g.moveTo(8,-6);g.lineTo(18,-6);g.quadraticCurveTo(24,-2,30,-6);g.lineTo(40,-6);g.moveTo(8,6);g.lineTo(18,6);g.quadraticCurveTo(24,2,30,6);g.lineTo(40,6);g.stroke();streams(-2,2,.4,MK[2]);btxt('FAST',24,-4.6,1.6,MK[1])})}},
 shape:{d(){fsc("THE WING'S SHAPE",()=>{foil(24,1,1.3,.06);streams(-5,2,.6,MK[2]);streams(5,2,.35,MK[0]);btxt('LOWER PRESSURE',24,-7,1.6,MK[1]);btxt('HIGHER PRESSURE',24,8,1.6,MK[0])})}},
 aoa:{d(){const a=.1+.12*sin(W.T*.8);fsc('ANGLE OF ATTACK',()=>{foil(24,1,1.3,a);bline(MK[3],.3,8,1,40,1);arr(8,6,16,6,MK[0],'');btxt('RELATIVE WIND',14,8.6,1.4,MK[0])})}},
 more:{d(){const a=.08+.18*((W.T*.25)%1);fsc('MORE ANGLE, MORE LIFT',()=>{foil(24,2,1.3,a);arr(24,0,24,-2-a*30,MK[1],'LIFT')})}},
 stall:{d(){fsc('TOO MUCH ANGLE: STALL',()=>{foil(24,2,1.3,.42);for(let k=0;k<4;k++){const q=(W.T*.8+k/4)%1;g.strokeStyle=MK[0];g.lineWidth=.3;g.beginPath();g.arc(26+q*12,-2+sin(q*9+k)*1.4,1+k*.3,0,PI*1.5);g.stroke()}})}}
};
