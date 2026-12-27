const FIT={};const MOOD={end:'evening'};
function foil(x,y,s,aoa=0,o={}){g.save();g.translate(x,y);g.rotate(-aoa);g.scale(s,s);g.beginPath();g.moveTo(-8,0);g.bezierCurveTo(-7,-3.4,2,-3.2,9,0);g.bezierCurveTo(2,1.2,-7,1.4,-8,0);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=o.c||MK[0];g.lineWidth=.45;g.stroke();g.restore()}
function streams(y0,n,sp,c){for(let i=0;i<n;i++){const y=y0+i*2.4,q=(W.T*sp+i*.3)%1;g.strokeStyle=c;g.lineWidth=.25;g.setLineDash([1.2,1]);g.beginPath();g.moveTo(8,y);g.lineTo(40,y);g.stroke();g.setLineDash([]);O(c,8+q*32,y,.35,0)}}
function arr(x1,y1,x2,y2,c,t){bline(c,.6,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);g.fillStyle=c;g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-cos(a-.5)*1.6,y2-sin(a-.5)*1.6);g.lineTo(x2-cos(a+.5)*1.6,y2-sin(a+.5)*1.6);g.fill();if(t)btxt(t,x2+(x2>x1?2.5:-2.5)*(abs(x2-x1)>1?1:0),y2+(y2<y1?-1.4:y2>y1?1.8:0),1.5,c)}
function fsc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
const S={
 title:{d(){fsc('DRAG',()=>{foil(24,1,1.3,.06);streams(-5,2,.5,MK[2]);streams(5,2,.5,MK[2]);arr(30,1,38,1,MK[1],'DRAG')})}},
 what:{d(){const st=W.ST;fsc('TYPES OF DRAG',()=>{foil(18,1,1,.06);arr(26,1,34,1,MK[1],'');if(st>=2)btxt('PARASITE',30,-5,1.8,MK[0]);if(st>=3)btxt('INDUCED',30,7,1.8,MK[2])})}},
 para:{d(){fsc('FORM DRAG AND SKIN FRICTION',()=>{BX(null,12,-4,8,8,.45);streams(-4,4,.4,MK[2]);foil(32,0,1,.0);btxt('FORM',16,7,1.6,MK[1]);btxt('SKIN',32,7,1.6,MK[1])})}},
 cut:{d(){fsc('STREAMLINE IT',()=>{foil(24,1,1.4,0);streams(-5,5,.5,MK[2])})}},
 ind:{d(){const a=.08+.2*((W.T*.25)%1);fsc('ANGLE UP, DRAG UP',()=>{foil(22,2,1.2,a);arr(30,2,30+4+a*30,2,MK[1],'DRAG')})}},
 wlet:{d(){fsc('WINGLETS',()=>{g.strokeStyle=MK[0];g.lineWidth=.45;g.beginPath();g.moveTo(8,4);g.lineTo(34,2);g.lineTo(36,-4);g.stroke();for(let k=0;k<3;k++){const r=1.2+k*.8,a=W.T*3+k;g.strokeStyle=MK[2];g.lineWidth=.3;g.beginPath();g.arc(38,0,r,a,a+4.4);g.stroke()}btxt('SMALLER VORTICES',24,8,1.6,MK[2])})}},
 speed:{d(){const v=(W.T*.3)%1;fsc('FASTER, MORE DRAG',()=>{foil(20,1,1.1,.04);arr(28,1,30+v*12,1,MK[1],'DRAG');streams(-5,2,.3+v,MK[2])})}}
};
