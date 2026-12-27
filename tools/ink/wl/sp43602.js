const FIT={};const MOOD={end:'evening'};
function sc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
function front(kind,y,off){const c=kind==='cold'?MK[0]:MK[1];bline(c,.5,8,y,40,y);for(let k=0;k<5;k++){const x=10+((k*6+off)%30);if(kind==='cold')P(c,[[x,y],[x+2.4,y],[x+1.2,y-2]],0);else{g.fillStyle=c;g.beginPath();g.arc(x+1.2,y,1.2,PI,0);g.fill()}}}
const S={
 title:{d(){sc('AIR MASSES AND FRONTS',()=>{front('cold',-3,W.T*2);front('warm',5,W.T*2)})}},
 cold:{d(){sc('COLD FRONT',()=>front('cold',1,W.T*2))}},
 warm:{d(){sc('WARM FRONT',()=>front('warm',1,W.T*2))}},
 sym:{d(){sc('FRONT SYMBOLS',()=>{front('cold',-4,0);front('warm',2,0);btxt('COLD',42,-4,1.4,MK[0]);btxt('WARM',42,2,1.4,MK[1])})}},
 occl:{d(){sc('OCCLUDED FRONT',()=>{const c=MK[3];bline('#7a3fa0',.5,8,1,40,1);for(let k=0;k<5;k++){const x=10+k*6;if(k%2)P('#7a3fa0',[[x,1],[x+2.4,1],[x+1.2,-1]],0);else{g.fillStyle='#7a3fa0';g.beginPath();g.arc(x+1.2,1,1.2,PI,0);g.fill()}}})}}
};
