const LIFE={mood:'day'};
const S={
 title:{d(){hall('day');lead(8,.8,{R:[8,-22],mouth:'smile'});crew([24,33,42],.6,{look:[-1,0]})}},
 why:{d(){hall('day');cad(10,40.4,.78,{look:[1,0],mouth:'smile',pl4:true,ph:1,skin:CSK[2],hair:CHR[1]});crew([24,33,42],.58,{look:[-1,-.2],mouth:'grin'});pill('THEY LOOK TO YOU',28,-9,'#1f6fb5')}},
 brain:{d(){hall('eve');[6,15,24,33,42].forEach((x,i)=>cad(x,40.4,.6,{mouth:floor(W.T/2)%5===i?'talk':'smile',look:[i<2?1:-1,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===0,ph:i}))}}
};
