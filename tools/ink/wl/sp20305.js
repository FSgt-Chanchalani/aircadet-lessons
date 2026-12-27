const LIFE={mood:'day'};
function squad(xs,o={}){xs.forEach((x,i)=>cad(x,40.4,.62,{mouth:'smile',look:[-1,0],ph:i,skin:CSK[(i+2)%5],hair:CHR[(i+1)%5],long:i%2===0,...o}))}
const S={
 title:{d(){hall('day');lead(8,.8,{R:[9,-28]});squad([22,29,36,43]);bubble('LET\u2019S GO',8,4,2.2)}},
 skit1:{d(){hall('day');lead(8,.8,{R:[10,-24],mouth:'talk'});squad([22,29,36,43],{mouth:'flat'});bubble('YOU, SWEEP. YOU, DUST.',8,4,2);pill('CADET PURPLE TELLS',30,-9,'#d42a20')}},
 skit2:{d(){hall('day');lead(8,.8,{R:[8,-18],L:[-6,-20],mouth:'talk'});squad([22,29,36,43],{mouth:'smile'});bubble('IT KEEPS US SAFE',10,4,2);pill('CADET PURPLE EXPLAINS',30,-9,'#1f6fb5')}},
 skit3:{d(){hall('day');[10,18,26,34,42].forEach((x,i)=>cad(x,40.4,.66,{mouth:floor(W.T/1.6)%5===i?'talk':'smile',look:[i<2?1:-1,0],R:i===0?[8,-20]:undefined,pl4:i===0,skin:CSK[i%5],hair:CHR[(i+3)%5],long:i%2===1,ph:i}));pill('EVERYONE DECIDES',26,-9,'#1f8a3a')}},
 talk:{d(){hall('day');[8,16,24,32,40].forEach((x,i)=>cad(x,40.4,.62,{mouth:floor(W.T/2)%5===i?'talk':'smile',look:[i<2?1:-1,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===0,ph:i}));pill('SIT IN A CIRCLE',24,-9,DARK)}}
};
