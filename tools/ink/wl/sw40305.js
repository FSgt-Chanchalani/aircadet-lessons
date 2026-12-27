const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
function gfield(m='day'){outdoors(m);windsock(44,40.4);{const gx=14+((T*1.6)%32);al(min(1,(gx-14)/4,(46-gx)/4),()=>gliderS(gx,18,.45,-.03))}L('#c9c4b4',.6,-60,40,140,40)}
function pair(x,walk=0,o={}){cad(x,40.4,.4,{c:OFF,mouth:o.m1||'talk',look:[1,0],skin:CSK[3],hair:CHR[0],ph:0,walk:walk?T*3:undefined});cad(x+5,40.4,.38,{mouth:o.m2||'smile',look:[-1,0],skin:CSK[2],hair:CHR[1],ph:1,walk:walk?T*3+1:undefined})}
function table(x){BX('#a07444',x-6,34.4,12,1.2,.35);L('#8a6238',.6,x-4,35.6,x-5,40.4);L('#8a6238',.6,x+4,35.6,x+5,40.4);BX('#a07444',x-7,37,3,.8,.3);BX('#a07444',x+4,37,3,.8,.3)}
function session(){table(28);cad(21.6,40.4,.38,{c:OFF,mouth:'talk',look:[1,0],skin:CSK[3],hair:CHR[0],ph:0});cad(34.4,40.4,.36,{mouth:'smile',look:[-1,0],skin:CSK[2],hair:CHR[1],ph:1});RR('#fff',26,32.6,4,1.6,.2,.2)}
const VIEWS={x:()=>{gfield();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){gfield();const q=(T*.04)%1;pair(mix(10,24,q),1)}},
 why:{d(){gfield();pair(16,0,{m2:'talk'});lb('BOTH OF YOU TAKE PART',28,16,'#1f6fb5')}},
 rel:{d(){const st=W.ST;gfield();const q=(T*.04)%1;pair(mix(10,24,q),1);if(st>=1)lb(['','TWO PEOPLE','SHARE EXPERIENCE','INDEPENDENT, INSPIRED'][st],28,16,'#1f6fb5')}},
 brings:{d(){const st=W.ST;gfield();pair(16,0,{m2:'talk'});if(st>=1)lb(['','BOTH CHOOSE THE MATCH','OPEN TO NEW THINGS','FEEDBACK BOTH WAYS','LEARN FROM THE EXAMPLE'][st],28,16,'#1f6fb5')}},
 q1:{d(){gfield();pair(16)}},
 fi:{d(){const st=W.ST;gfield();if(st<=1){session();lb('FORMAL: REGULAR MEETINGS',28,16,'#1d3f7a')}else{const q=(T*.05)%1;pair(mix(12,24,q),1,{m2:'talk'});lb('INFORMAL: ON THE SPOT',28,16,'#2f8a3a')}}},
 ps:{d(){gfield();session();lb('PEOPLE',18,16,'#1d3f7a');lb('PERFORMANCE',29,16,'#1f6fb5');lb('POSITIVE OUTCOMES',40,20,'#2f8a3a')}},
 steps:{d(){const st=W.ST;gfield();const N=['ACQUAINTED','SET GOALS','MEET GOALS','CONCLUDE'];for(let i=0;i<4;i++){const x=11+i*8.4;L('#8a6a3a',.5,x,40.4,x,24);al(st>i||st===0?1:.35,()=>{RR('#1d3f7a',x-4,20.4,8,3,.4,.3);txt(N[i],x,22,1,'#fff')})}const px=mix(6,34,min(st,4)/4);cad(px,40.4,.32,{c:OFF,mouth:'talk',look:[1,0],skin:CSK[3],hair:CHR[0],ph:0,walk:T*3});cad(px+4,40.4,.3,{mouth:'smile',look:[-1,0],skin:CSK[2],hair:CHR[1],ph:1,walk:T*3+1})}},
 q2:{d(){gfield();session()}},
 trust:{d(){const st=W.ST;gfield();session();if(st>=1)lb(['','FRIENDLY, NOT FRIENDS','CONFIDENTIAL','FEEDBACK GROUND RULES'][st],28,16,'#1d3f7a')}},
 rules:{d(){const st=W.ST;gfield();session();const R6=['WHAT YOU OBSERVED','BEHAVIOUR','NEUTRAL','TO INFORM','SUPPORTIVE','SIMPLE'];if(st>=1)lb(R6[min(st,6)-1],28,16,'#2f8a3a');for(let i=0;i<6;i++)O(i<st?'#2fa24f':'#c9ced4',18+i*4,20.4,.9,.2)}},
 demo:{d(){const st=W.ST;gfield();session();if(st>=1)lb(['','SIT ACROSS. INTRODUCE','SET GOALS','REVIEW: HOW IS IT GOING?','PLAN. BOOK THE NEXT ONE'][st],28,16,'#1f6fb5')}},
 q3:{d(){gfield();session()}},
 role:{d(){const st=W.ST;gfield();cad(14,40.4,.34,{mouth:'talk',look:[1,0],skin:CSK[1],hair:CHR[2],ph:0});cad(19,40.4,.34,{mouth:'smile',look:[-1,0],skin:CSK[4],hair:CHR[3],ph:1});cad(30,40.4,.34,{mouth:'smile',look:[1,0],skin:CSK[0],hair:CHR[4],long:1,ph:2});cad(35,40.4,.34,{mouth:'talk',look:[-1,0],skin:CSK[3],hair:CHR[0],ph:3});if(st>=1)lb(['','SCENARIO 1, SCENARIO 2','ALL FOUR STEPS','SWAP ROLES'][st],26,16,'#1d3f7a')}},
 end:{d(){gfield('evening');const q=(W.E*.04)%1;pair(mix(10,24,q),1,{m2:'grin'})}}
};
const FIT={};const MOOD={end:'evening'};
