const AIRT='AIR AND SPACE';
const FIT={};const MOOD={end:'evening'};
function area(name,icon){room('day',{board(){btxt(name,24,-11,2.6,MK[1]);icon()}});teacher(2,.76,{look:[1,0],R:[8,-22],mouth:'talk'});desks([[14],[24,1,{hand:W.ST>=2?1:0}],[34],[44]])}
const IC={
 fit(){O(null,24,2,5,.45);g.strokeStyle=MK[0];g.lineWidth=.35;g.beginPath();g.arc(24,2,5,-1,1);g.stroke();bline(MK[0],.35,19,2,29,2);bline(MK[0],.35,24,-3,24,7)},
 music(){const b=sin(W.T*3)*.6;g.fillStyle=MK[0];g.beginPath();g.ellipse(21,6+b,2,1.4,-.4,0,TAU);g.fill();g.beginPath();g.ellipse(29,4-b,2,1.4,-.4,0,TAU);g.fill();bline(MK[0],.5,22.8,5.4+b,22.8,-4);bline(MK[0],.5,30.8,3.4-b,30.8,-6);bline(MK[0],1,22.8,-4,30.8,-6)},
 mark(){[5,3.6,2.2,.9].forEach((r,i)=>{g.fillStyle=i%2?'#fff':MK[1];g.beginPath();g.arc(24,2,r,0,TAU);g.fill()});O(null,24,2,5,.3)},
 air(){g.save();g.translate(24+sin(W.T*.8)*3,2);g.fillStyle=MK[0];g.beginPath();g.moveTo(-7,0);g.lineTo(6,-.6);g.lineTo(7,0);g.lineTo(6,.6);g.closePath();g.fill();g.beginPath();g.moveTo(-1,0);g.lineTo(-3,-6);g.lineTo(-1.4,-6);g.lineTo(2,0);g.lineTo(-1.4,6);g.lineTo(-3,6);g.closePath();g.fill();g.beginPath();g.moveTo(-6,0);g.lineTo(-7.4,-2.6);g.lineTo(-6.4,-2.6);g.lineTo(-4.6,0);g.closePath();g.fill();g.restore()},
 surv(){g.fillStyle=MK[2];g.beginPath();g.moveTo(17,7);g.lineTo(22,-3);g.lineTo(27,7);g.closePath();g.fill();bline('#fff',.3,22,-3,22,7);const f=1+.2*sin(W.T*9);g.fillStyle='#e8701a';g.beginPath();g.moveTo(29,7);g.quadraticCurveTo(31,7-4*f,32,1);g.quadraticCurveTo(33,7-4*f,35,7);g.closePath();g.fill();bline('#8a5a2a',.6,28.6,7.4,35.4,7.4)}
};
const S={
 fit:{d(){area('FITNESS AND SPORTS',IC.fit)}},
 music:{d(){area('MUSIC',IC.music)}},
 mark:{d(){area('MARKSMANSHIP AND LEADERSHIP',IC.mark)}},
 air:{d(){area(AIRT,IC.air)}},
 surv:{d(){area('AIRCREW SURVIVAL',IC.surv)}}
};
