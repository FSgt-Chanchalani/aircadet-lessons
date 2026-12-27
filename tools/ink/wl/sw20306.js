const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.5);
function course(o={}){outdoors(o.mood||'day');if(!o.dry)river(26,36);if(!o.dry){plank(14,40,10,0);plank(16,38.8,10,0);barrel(22.4)}}
function across(q){/* the team carries a plank across */const x=mix(14,40,q);plank(x+2,32.6,11,0);team([x-1,x+5],{s:.36,walk:1})}
const VIEWS={x:()=>{course();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){course();team([14,18],{s:.38});leader(10,{R:[7,-26]})}},
 why:{d(){course();leader(16,{R:[7,-26]});team([20,24],{s:.38})}},
 problem:{d(){const st=W.ST;course();team([14,18,22],{s:.38,mouth:st>=2?'o':'flat'});if(st>=2){const q=(T*.4)%1;plank(30,38-q*3,10,.3*sin(T*3))}lb(st<=1?'A DIFFICULT MATTER':'TRIAL AND ERROR',30,22,'#d42a20')}},
 logical:{d(){course();leader(14);card(30,20,['LOGICAL','ANALYSIS','8 STEPS'])}},
 sA:{d(){const st=W.ST;course();leader(14,{R:[7,-20]});card(24,16,['TASK:','CROSS THE','RIVER']);for(let i=0;i<3;i++)step(32+i*4.4,24,i+1,st>i||st===0);if(st>=2)lb('THE RIVER, 2 PLANKS',36,30,'#14161c');if(st>=3)lb('PLANKS TOO SHORT',36,33.6,'#d42a20')}},
 sB:{d(){const st=W.ST;course();sketch(20,18,(x,y)=>{L('#4a9ad0',1,x-2,y-3,x-2,y+3);L('#c9a06a',.6,x-5,y,x+1,y)});sketch(33,18,(x,y)=>{L('#4a9ad0',1,x,y-3,x,y+3);O('#5f6873',x,y,1,.2);L('#c9a06a',.6,x-5,y,x+5,y)});if(st>=2)lb('COMPARE',27,26,'#d42a20');for(let i=0;i<2;i++)step(24+i*6,30,4+i,st>i||st===0)}},
 cmp:{d(){const st=W.ST;course();sketch(20,18,(x,y)=>{L('#4a9ad0',1,x-2,y-3,x-2,y+3);L('#c9a06a',.6,x-5,y,x+1,y)});sketch(33,18,(x,y)=>{L('#4a9ad0',1,x,y-3,x,y+3);O('#5f6873',x,y,1,.2);L('#c9a06a',.6,x-5,y,x+5,y)});const Q=['','SIMPLEST?','SAFEST?','WORST OUTCOME?','MOST FLEXIBLE?','TIME?'];if(st>=1)lb(Q[min(st,5)],27,27,'#1f6fb5')}},
 sC:{d(){const st=W.ST;course();if(st<=1){sketch(30,18,(x,y)=>{L('#4a9ad0',1,x,y-3,x,y+3);O('#5f6873',x,y,1,.2);L('#c9a06a',.6,x-5,y,x+5,y)});step(30,26,6,1,'BEST SOLUTION')}else if(st==2){across((T*.12)%1);step(30,16,7,1,'IMPLEMENT')}else{team([40,44],{s:.36,mouth:'grin'});step(30,16,8,1,'EVALUATE')}}},
 ev:{d(){const st=W.ST;course();team([40,44,47],{s:.34,mouth:'grin'});leader(38.5,{s:.4});const Q=['','A SUCCESS?','IMPROVE NEXT TIME?','LESSONS?','GOOD ONE'];if(st>=1)lb(Q[min(st,4)],30,20,'#2f8a3a')}},
 q1:{d(){course();leader(14);card(30,20,['8 STEPS',''])}},
 act:{d(){course();RR('#fff',18,14,20,14,.8,.45);for(let k=0;k<5;k++)L('rgba(20,22,28,.4)',.25,20,17+k*2.2,36,17+k*2.2);RR('#2f8a3a',38,28,4,5,.4,.3);RR('#1f6fb5',42.6,28,4,5,.4,.3);lb('RECYCLING PROGRAM',28,32,'#2f8a3a')}},
 disc:{d(){const st=W.ST;course({dry:1});for(let i=0;i<6;i++){const a=i*TAU/6+PI/2,x=30+cos(a)*10,y=33+sin(a)*3.2;cad(x,y+7,.3,{mouth:i===floor(T/2)%6?'talk':'smile',look:[-cos(a)*.6,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i})}}},
 dq:{d(){course({dry:1});for(let i=0;i<6;i++){const a=i*TAU/6+PI/2,x=30+cos(a)*10,y=33+sin(a)*3.2;cad(x,y+7,.3,{mouth:i===floor(T/2)%6?'talk':'smile',look:[-cos(a)*.6,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i})}}},
 end:{d(){course({mood:'evening'});team([40,44],{s:.36,mouth:'grin'});leader(37,{s:.4,mouth:'grin'})}}
};
const FIT={};const MOOD={end:'evening'};
