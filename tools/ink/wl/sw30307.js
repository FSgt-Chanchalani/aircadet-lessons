const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
function site(m='day'){outdoors(m);for(let k=0;k<4;k++){const x=12+k*10;L(DARK,.3,x,40.4,x,37);P('#ff7a1a',[[x,37],[x+1.6,37.6],[x,38.2]],0)}}
function staff(x){cad(x,40.4,.42,{c:OFF,mouth:'smile',look:[-1,0],skin:CSK[3],hair:CHR[0],ph:5})}
function pitch(q){bigTent(34,1,max(.15,q));team([27,41],{s:.34,walk:q<1})}
function watch(x,y){O('#fff',x,y,3,.4);const a=T*.8;L(DARK,.4,x,y,x+2.2*cos(a-PI/2),y+2.2*sin(a-PI/2));L(DARK,.5,x,y,x+1.4*cos(a/12-PI/2),y+1.4*sin(a/12-PI/2))}
const VIEWS={x:()=>{site();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){site();leader(16,{R:[7,-26]});pitch(.5+.5*sin(T*.5))}},
 why:{d(){site();leader(16);bigTent(30,1);bigTent(42,.8)}},
 five:{d(){const st=W.ST;site();['PREPARE','INTRODUCE','CONDUCT','DEBRIEF','REPORT'].forEach((n,i)=>{const on=st===0||st>i;al(on?1:.3,()=>{step(16+i*7,24,i+1,on);txt(n,16+i*7,27.6,1.1,'#14161c')})});leader(30,{s:.36})}},
 goal:{d(){site();leader(18,{look:[1,0]});staff(26);card(36,22,['WHAT IS','THE GOAL?'])}},
 recce:{d(){const st=W.ST;site();const q=(T*.1)%1;leader(mix(12,42,q),{s:.38,mouth:'smile'});if(st>=2)lb('FIND THE BOUNDARIES',28,22,'#ff7a1a');else{RR('#c9a06a',30,33,6,3,.4,.3);lb('CHECK THE RESOURCES',28,22,'#14161c')}}},
 time:{d(){const st=W.ST;site();leader(16);watch(30,22);if(st>=1)lb(['','TIME GIVEN','TIME FOR EACH STAGE','SOME AT THE SAME TIME'][st],30,29,'#1f6fb5')}},
 plan:{d(){const st=W.ST;site();leader(16,{R:[7,-20]});sketch(30,20,(x,y)=>{P('#3f7a4a',[[x-3,y+3],[x,y-2],[x+3,y+3]],.3);if(st>=2){L('#d42a20',.4,x-5,y+3.6,x-3,y+3.6);L('#d42a20',.4,x+3,y+3.6,x+5,y+3.6)}});if(st>=3)lb('SHARE THE RESOURCES',30,28.6,'#14161c')}},
 sample:{d(){const st=W.ST;site();sketch(20,18,(x,y)=>{for(let k=0;k<3;k++)BX('#c9a06a',x-4+k*3,y,2,1.2,.2)});if(st>=2){['A','B','C'].forEach((t,i)=>{team([30+i*6],{s:.32});pill(t,30+i*6,24,'#1d3f7a','#fff',1.4)})}}},
 q1:{d(){site();leader(18);staff(26)}},
 attn:{d(){site();leader(14,{R:[7,-30]});team([24,29,34,39],{s:.36,look:[-1,0]});lb('LOUD, CLEAR, CONCISE',28,20,'#d42a20')}},
 in1:{d(){const st=W.ST;site();leader(14,{R:[7,-22]});team([24,29,34,39],{s:.36,look:[-1,0]});if(st>=1)lb(['','THE ASSIGNMENT','THE GOAL','THE RESOURCES'][st],30,20,'#1f6fb5')}},
 in2:{d(){const st=W.ST;site();leader(14,{R:[7,-22]});team([24,29,34,39],{s:.36,look:[-1,0]});if(st>=1)lb(['','THE OVERALL PLAN','TASKS FOR EVERYONE','CHECK THEY UNDERSTAND'][st],30,20,'#1f6fb5')}},
 ask:{d(){const st=W.ST;site();leader(16);team([28,33],{s:.36,look:[-1,0]});lb(st>=2?'"WHAT ARE YOU GOING TO DO?"':'NOT "DO YOU UNDERSTAND?"',28,20,st>=2?'#2f8a3a':'#d42a20')}},
 q2:{d(){site();leader(14);team([24,29,34],{s:.36,look:[-1,0]})}},
 sup:{d(){const st=W.ST;site();pitch((T*.12)%1);leader(16,{s:.4});if(st>=1)lb(['','SAFETY FIRST','CORRECT MISTAKES FAST','KEEP ASKING QUESTIONS'][st],30,18,st==1?'#d42a20':'#14161c')}},
 ctrl:{d(){site();pitch((T*.12)%1);leader(16,{s:.4,R:[7,-24]});lb('MOTIVATE ALL THE WAY',30,18,'#2f8a3a')}},
 mod:{d(){const st=W.ST;site();pitch((T*.06)%1);leader(16,{s:.4});watch(16,16);if(st>=1)lb(['','TOO SLOW OR TOO FAST?','STOP: THE NEW PLAN','CARRY IT OUT'][st],32,18,'#1f6fb5')}},
 q3:{d(){site();pitch(.6);leader(16,{s:.4})}},
 rev:{d(){site();bigTent(34,1,1);sketch(20,18,(x,y)=>P('#3f7a4a',[[x-3,y+3],[x,y-2],[x+3,y+3]],.3));team([26,42],{s:.34,mouth:'grin'});lb('DID IT MATCH THE SKETCH?',30,27,'#14161c')}},
 fbk:{d(){const st=W.ST;site();bigTent(36,.9,1);for(let i=0;i<5;i++){const a=i*TAU/5+PI/2,x=22+cos(a)*8,y=33+sin(a)*2.6;cad(x,y+7,.3,{mouth:i===floor(T/2)%5?'talk':'smile',look:[-cos(a)*.6,0],skin:CSK[i%5],hair:CHR[(i+2)%5],ph:i})}lb(st>=2?'THEN THE LEADER':'THE TEAM FIRST',22,24,'#1f6fb5')}},
 remo:{d(){site();bigTent(36,.9,1);team([18,22,26,30],{s:.36,mouth:'grin',R:[6,-34]});lb('WORKING TOGETHER',28,18,'#2f8a3a')}},
 q4:{d(){site();bigTent(36,.9,1);team([18,22,26],{s:.36})}},
 aar:{d(){const st=W.ST;site('evening');leader(20);staff(28);if(st>=1)lb(['','REFLECT ON HOW YOU DID','THE DAY AFTER','BRING YOUR OWN RUBRIC'][st],26,20,'#14161c')}},
 q5:{d(){site('evening');leader(20);staff(28)}},
 act:{d(){site();leader(18);RR('#fff',26,16,14,12,.6,.4);for(let k=0;k<4;k++)L('rgba(20,22,28,.4)',.25,28,19+k*2.4,38,19+k*2.4);lb('PLANNING GUIDE',33,30,'#1f6fb5')}},
 end:{d(){site('evening');bigTent(30,1,1);bigTent(42,.8,1);team([14,18],{s:.38,mouth:'grin'})}}
};
const FIT={};const MOOD={aar:'evening',q5:'evening',end:'evening'};
