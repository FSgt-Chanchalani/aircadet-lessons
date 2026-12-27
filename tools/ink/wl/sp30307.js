const FIT={};const MOOD={end:'evening'};
const S={
 title:{d(){room('day',{board(){btxt('TEAM ASSIGNMENT',24,-11,2.6,MK[1]);['PREPARE','INTRODUCE','CONDUCT','DEBRIEF','REPORT'].forEach((s,i)=>{btxt((i+1)+'. '+s,14,-5+i*3.4,2.2,MK[i%2?3:0],'left')})}});stander(4,.7,{mouth:'smile',look:[1,0],R:[6,-18]});desks([[12],[20],[36],[44]])}},
 sample:{d(){const st=W.ST,q=clamp(W.SE*.4);room('day',{board(){btxt('REARRANGE THE ROOM',24,-11,2.6,MK[1]);btxt('ROWS \u2192 GROUPS',24,-3,3,MK[0]);btxt('10 MIN',24,4,3,MK[2])}});stander(4,.7,{mouth:'talk',look:[1,0],R:[6,-18]});const P=st>=1?[[12,46],[20,46],[36,46],[44,46]].map(([x,y],i)=>[x+[-2,-6,-2,2][i]*q,y]):[[12,46],[20,46],[36,46],[44,46]];desks(P.map(([x])=>[x]))}}
};
