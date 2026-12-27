const FIT={};const MOOD={end:'evening'};
function sc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
function prop(x,y,s,sp,pitch=.4){g.save();g.translate(x,y);const a=W.T*sp;for(let k=0;k<2;k++){const b=a+k*PI;g.save();g.rotate(b);g.scale(1,.25+.75*abs(cos(b))*0+pitch);g.fillStyle='#fff';g.beginPath();g.ellipse(0,-4*s,1*s,4*s,0,0,TAU);g.fill();g.strokeStyle=MK[0];g.lineWidth=.35;g.stroke();g.restore()}O(MK[1],0,0,.9*s,.3);g.restore()}
const S={
 title:{d(){sc('PROPELLERS',()=>prop(24,1,1.3,4))}},
 thrust:{d(){sc('A ROTATING AIRFOIL',()=>{prop(18,1,1.1,4);bline(MK[1],.6,26,1,34,1);P(MK[1],[[34,-.4],[36,1],[34,2.4]],0);btxt('THRUST',32,-2,1.5,MK[1])})}},
 twist:{d(){sc('A TWISTED BLADE',()=>{g.strokeStyle=MK[0];g.lineWidth=.4;for(let k=0;k<5;k++){const x=12+k*6,a=.9-k*.18;g.save();g.translate(x,1);g.rotate(-a);g.beginPath();g.ellipse(0,0,2.4,.7,0,0,TAU);g.stroke();g.restore()}btxt('HUB',12,6,1.4,MK[1]);btxt('TIP',36,6,1.4,MK[1])})}},
 fc:{d(){const k=floor(W.T/2.5)%2;sc(k?'COARSE PITCH':'FINE PITCH',()=>{g.save();g.translate(24,1);g.rotate(-(k?.25:.9));BX('#fff',-6,-1,12,2,.4);g.restore();bline(MK[3],.3,14,1,34,1)})}},
 feather:{d(){sc('FEATHERING',()=>{g.save();g.translate(24,1);g.rotate(-PI/2+.05);BX('#fff',-6,-1,12,2,.4);g.restore();bline(MK[3],.3,14,1,34,1);btxt('EDGE INTO THE WIND',24,8,1.5,MK[1])})}}
};
