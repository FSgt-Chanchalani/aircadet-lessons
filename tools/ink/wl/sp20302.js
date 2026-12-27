const FIT={};const MOOD={end:'evening'};
function story(name,sub,icon){room('day',{board(){btxt(name,24,-11,2.8,MK[1]);btxt(sub,24,-6.6,2,MK[0]);icon()}});teacher(2,.76,{look:[1,0],R:[8,-22],mouth:'talk'});desks([[14],[24,1,{hand:W.ST>=3?1:0}],[34],[44]])}
const S={
 p2:{d(){const st=W.ST;room('day',{board(){btxt('INFLUENCE',24,-11,2.8,MK[1]);if(st>=1){btxt('+',16,-1,8,MK[2]);btxt('POSITIVE',16,6,2.2,MK[2])}if(st>=2){btxt('\u2212',32,-1,8,MK[1]);btxt('NEGATIVE',32,6,2.2,MK[1])}}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}},
 simon:{d(){story('SIMON JACKSON','SAVING THE SPIRIT BEAR',()=>{g.fillStyle='#fff';g.strokeStyle=MK[0];g.lineWidth=.35;g.beginPath();g.ellipse(24,3,6,3.4,0,0,TAU);g.fill();g.stroke();g.beginPath();g.arc(30,0.6,2.2,0,TAU);g.fill();g.stroke();[20,23,26,28].forEach(x=>bline(MK[0],.35,x,6,x,8.4));O(MK[0],30.8,.2,.3)})}},
 craig:{d(){story('CRAIG KIELBURGER','FREE THE CHILDREN',()=>{O(null,24,3,5,.4);bline(MK[2],.35,19,3,29,3);g.strokeStyle=MK[2];g.beginPath();g.ellipse(24,3,2.4,5,0,0,TAU);g.stroke()})}},
 green:{d(){story('THE GREENKIDS','FOR KIDS, BY KIDS',()=>{g.fillStyle=MK[2];g.beginPath();g.moveTo(24,-2);g.quadraticCurveTo(31,2,24,8);g.quadraticCurveTo(17,2,24,-2);g.fill();bline('#fff',.3,24,-1,24,7.6)})}},
 face:{d(){story('MELISSA POE','KIDS FOR A CLEAN ENVIRONMENT',()=>{g.strokeStyle=MK[0];g.lineWidth=.4;g.strokeRect(18,-1,12,8);bline(MK[0],.4,18,-1,24,3.4,30,-1)})}}
};
