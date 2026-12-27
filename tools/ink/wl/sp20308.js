const LIFE={mood:'day'};
function palms(push){cad(17,40.4,.78,{look:[1,0],mouth:push?'grin':'smile',R:[7.4,-22],L:[6.4,-20],ph:1,skin:CSK[0],hair:CHR[1]});cad(29,40.4,.78,{look:[-1,0],mouth:'smile',L:[-7.4,-22],R:[-6.4,-20],ph:2,skin:CSK[3],hair:CHR[0],long:true})}
function corridor(q,sp=1){for(let i=0;i<5;i++){const x=8+i*8,a=sin(W.T*2*sp+i)*.6;cad(x,32,.5,{look:[0,1],mouth:'smile',L:[-2,-20+a*8],R:[2,-20-a*8],skin:CSK[i%5],hair:CHR[(i+1)%5],ph:i});cad(x+2,46,.5,{look:[0,-1],mouth:'smile',L:[-2,-20-a*8],R:[2,-20+a*8],skin:CSK[(i+2)%5],hair:CHR[(i+3)%5],ph:i+5})}cad(-4+q*52,40,.56,{walk:W.T*4,look:[1,0],mouth:'o',skin:CSK[4],hair:CHR[4],long:true,ph:9})}
const S={
 title:{d(){hall('day');palms(0);crew([4,42],.6)}},
 safe:{d(){hall('day');pill('ONE RULE: SAFETY FIRST',24,-9,'#d42a20','#fff',2.6);crew([10,18,26,34,42],.62)}},
 pairs:{d(){hall('day');palms(0);pill('IN PAIRS',23,-9,DARK)}},
 palms:{d(){hall('day');palms(1);pill('PALMS TOGETHER',23,-9,'#1f6fb5')}},
 lose:{d(){hall('day');const q=(W.T%3)/3;cad(17-q*2,40.4,.78,{look:[1,0],mouth:'o',walk:W.T*6,R:[7.4,-22],L:[6.4,-20],ph:1,skin:CSK[0],hair:CHR[1]});cad(29,40.4,.78,{look:[-1,0],mouth:'grin',L:[-7.4,-22],R:[-6.4,-20],ph:2,skin:CSK[3],hair:CHR[0],long:true});pill('FEET MOVE, YOU LOSE',23,-9,'#d42a20')}},
 lines:{d(){hall('day');corridor(0,0);pill('TWO LINES, ARMS OUT',22,-9,DARK)}},
 walk:{d(){hall('day');corridor((W.T%8)/8,.6);pill('WALK THE CORRIDOR',22,-9,'#1f6fb5')}},
 fast:{d(){hall('day');corridor((W.T%4)/4,1.6);pill('FASTER AND FASTER',22,-9,'#1f8a3a')}}
};
