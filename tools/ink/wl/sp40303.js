const LIFE={mood:'day'};
const S={
 title:{d(){hall('day');lead(8,.8,{R:[8,-22],mouth:'smile'});crew([24,33,42],.6,{look:[-1,0],mouth:'grin'})}},
 ext:{d(){hall('day');lead(10,.8,{R:[8,-22],mouth:'talk'});cad(28,40.4,.66,{look:[-1,0],mouth:'grin',ph:2,skin:CSK[3],hair:CHR[0]});pill('A REWARD FROM OUTSIDE',28,-9,'#1f6fb5')}},
 int:{d(){hall('day');cad(24,40.4,.74,{look:[0,0],mouth:'grin',ph:2,skin:CSK[1],hair:CHR[2]});pill('PRIDE FROM INSIDE',24,-9,'#1f8a3a')}},
 ex:{d(){hall('day');const q=(W.T*.12)%1;lead(4+q*30,.74,{walk:W.T*4,look:[1,0],mouth:'smile'});[0,1,2].forEach(i=>cad(-6+q*30-i*7,40.4,.6,{walk:W.T*4+i,look:[1,0],mouth:'smile',ph:i,skin:CSK[i+1],hair:CHR[i]}))}},
 talk:{d(){hall('eve');[6,15,24,33,42].forEach((x,i)=>cad(x,40.4,.6,{mouth:floor(W.T/2)%5===i?'talk':'smile',look:[i<2?1:-1,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===0,ph:i}))}}
};
