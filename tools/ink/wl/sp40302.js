const FIT={};const MOOD={end:'evening'};
function bar(x,t,v,c){btxt(t,x,8,2.2,c);bline(MK[3],.4,x,-6,x,5);const y=5-11*v;g.fillStyle=c;g.fillRect(x-2,y-1,4,2)}
const S={
 focus:{d(){const st=W.ST,a=.5+.35*sin(W.T*.7);room('day',{board(){btxt('THE LEADER\u2019S FOCUS',24,-11,2.6,MK[1]);bar(17,'GOAL',st>=1?a:.5,MK[1]);bar(31,'TEAM',st>=2?1-a:.5,MK[2])}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}},
 ap1:{d(){room('day',{board(){btxt('CONTROL',24,-9,4,MK[1]);btxt('THE LEADER DECIDES',24,-1,2.4,MK[0])}});teacher(2,.76,{look:[1,0],R:[8,-22],mouth:'talk'});desks([[14],[24],[34],[44]])}},
 ap2:{d(){room('day',{board(){btxt('COACH',24,-9,4,MK[1]);btxt('DECIDE, THEN EXPLAIN',24,-1,2.4,MK[0])}});teacher(2,.76,{look:[1,0],R:[8,-22],mouth:'talk'});desks([[14],[24,1,{hand:1}],[34],[44]])}},
 ap3:{d(){room('day',{board(){btxt('EMPOWER',24,-9,4,MK[1]);btxt('THE TEAM DECIDES',24,-1,2.4,MK[0])}});teacher(2,.76,{look:[1,0],mouth:'smile'});desks([[14,1,{hand:1}],[24],[34,1,{hand:1}],[44]])}}
};
