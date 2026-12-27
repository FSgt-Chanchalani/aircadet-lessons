const LIFE={mood:'day'};
function poster(x,y,t,c){BX('#fff',x-7,y-4,14,8,.4);txt(t,x,y-1.4,1.9,c);for(let k=0;k<3;k++)L('#bbb',.3,x-5,y+.8+k*1.1,x+5,y+.8+k*1.1)}
const S={
 title:{d(){hall('day');lead(8,.8,{R:[8,-24],mouth:'smile'});crew([22,29,36,43],.62,{look:[-1,0]})}},
 act:{d(){hall('day');const st=W.ST;poster(4,2,'LEADERSHIP','#d42a20');poster(21,2,'COMMUNICATION','#1f6fb5');poster(38,2,'SUPERVISION','#1f8a3a');[4,21,38].forEach((x,j)=>{cad(x,40.4,.66,{look:[0,-.5],mouth:floor(W.T/1.8+j)%2?'talk':'smile',skin:CSK[(j*2)%5],hair:CHR[j%5],long:j===1,ph:j,R:[6,-24]})})}},
 talk:{d(){hall('eve');[8,16,24,32,40].forEach((x,i)=>cad(x,40.4,.62,{mouth:floor(W.T/2)%5===i?'talk':'smile',look:[i<2?1:-1,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===0,ph:i}))}}
};
