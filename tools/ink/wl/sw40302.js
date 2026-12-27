const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
function camp(m='day'){outdoors(m);tent(44,40.4,.7)}
function shelter(q){/* a lean-to: poles, a ridge and a tarp */L('#8a6a3a',.7,24,40.4,24,40.4-9*q);L('#8a6a3a',.7,36,40.4,36,40.4-9*q);if(q>.4)L('#8a6a3a',.7,23,40.4-9*q,37,40.4-9*q);if(q>.7)P('#3f7a4a',[[23,40.4-9*q],[37,40.4-9*q],[38,40.4],[22,40.4]],.35)}
function control(){camp();shelter(.6);leader(14,{R:[7,-26],mouth:'talk'});team([22,27,32,37],{s:.34,look:[-1,0]});lb('CONTROL: ONE-WAY',28,18,'#d42a20')}
function coach(){camp();shelter(.6);for(let i=0;i<5;i++){const a=i*TAU/5+PI/2,x=26+cos(a)*8,y=33+sin(a)*2.6;cad(x,y+7,.3,{mouth:i===floor(T/1.6)%5?'talk':'smile',look:[-cos(a)*.6,0],skin:CSK[i%5],hair:CHR[(i+2)%5],ph:i})}leader(26,{s:.3,mouth:'smile'});lb('COACH: TWO-WAY',28,18,'#1f6fb5')}
function empower(){camp();shelter(min(1,.4+((T*.08)%1)));team([20,30,40],{s:.34,walk:1});leader(10,{s:.38,mouth:'smile',R:[7,-26]});lb('EMPOWER: THE TEAM DECIDES',28,18,'#2f8a3a')}
function seesaw(a,lg,lt){P('#5f6873',[[23,40.4],[26,40.4],[24.5,36]],.35);g.save();g.translate(24.5,36);g.rotate(a);BX('#c9a06a',-12,-.6,24,1.2,.35);g.restore();const lx=24.5-11*cos(a),ly=36-11*sin(a),rx=24.5+11*cos(a),ry=36+11*sin(a);
 if(lg){L(DARK,.4,lx,ly-.6,lx,ly-7);P('#d42a20',[[lx,ly-7],[lx+3,ly-6],[lx,ly-5]],.2);txt('GOAL',lx,ly+2,1.2,'#14161c')}if(lt){team([rx-1.4,rx+1.4],{s:.2});txt('TEAM',rx,ry+2,1.2,'#14161c')}}
const VIEWS={x:()=>{camp();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){camp();shelter(1);team([18,40],{s:.34});leader(12,{s:.38})}},
 why:{d(){camp();shelter(.5+.5*sin(T*.3));leader(14);team([30,36],{s:.34,walk:1})}},
 tA:{d(){const st=W.ST;camp();shelter(1);leader(18,{R:[7,-20]});team([28],{s:.36,mouth:'grin'});if(st>=1){O('#ffcf24',24.6,27,1.2,.3);txt('★',24.6,27.2,1.2,'#d42a20')}if(st>=1)lb(['','REWARD FOR WHAT WAS AGREED','THE LEADER SETS THE RULES','TAKES CHARGE'][st],28,17,'#d42a20')}},
 tB:{d(){const st=W.ST;camp();shelter(1);leader(18,{R:[7,-24],mouth:'smile'});cad(28,40.4,.4,{mouth:'grin',look:[-1,0],skin:CSK[4],hair:CHR[2],ph:2});if(st>=1)BX('#d42a20',26.2,40.4-.4*24,3.6,.8,0);if(st>=1)lb(['','HELPS FOLLOWERS LEAD','VALUES EVERYONE\u2019S INPUT','SHARES LEADERSHIP'][st],28,17,'#1f6fb5')}},
 tC:{d(){camp();leader(16,{R:[7,-20]});leader(36,{look:[-1,0],mouth:'smile'});lb('DOING',16,18,'#d42a20');lb('BEING',36,18,'#1f6fb5')}},
 q1:{d(){camp();shelter(1);leader(16)}},
 focus:{d(){const st=W.ST;camp();const A=[0,.25,-.25,.25,0][st]+.03*sin(T*2);seesaw(A,st===3||st===4||st===0,st===2||st===4||st===0);lb(['TWO FOCUSES','NEITHER: CHAOS','TEAM ONLY: NOTHING DONE','GOAL ONLY: LOW MORALE','BOTH: TEAMWORK'][st],28,18,st===4?'#2f8a3a':'#d42a20');if(st===1)for(let k=0;k<3;k++){const q=(T*.6+k/3)%1;al(1-q,()=>txt('?',22+k*6,26-q*5,2,DARK))}}},
 q2:{d(){camp();seesaw(.03*sin(T*2),1,1)}},
 ap1:{d(){control()}},ap2:{d(){coach()}},ap3:{d(){empower()}},
 sel1:{d(){const st=W.ST;camp();shelter(st%2?1:.7);if(st===1||st===2){P('#ffcf24',[[40,26],[44,33],[36,33]],.35);txt('!',40,31,2.4,'#14161c')}lb(['TASK AND RISK','COMPLICATED, SOME RISK: CONTROL','SIMPLE, SOME RISK: COACH','COMPLICATED, NO RISK: COACH','SIMPLE, NO RISK: EMPOWER'][st],28,18,['#14161c','#d42a20','#1f6fb5','#1f6fb5','#2f8a3a'][st])}},
 sel2:{d(){const st=W.ST;camp();team([20,25,30,35],{s:.36,mouth:st===1||st===2?'flat':'grin'});lb(['EXPERIENCE AND MOTIVATION','NEW AND UNINSPIRED: CONTROL','EXPERIENCED, UNINSPIRED: COACH','NEW, INSPIRED: COACH','EXPERIENCED, INSPIRED: EMPOWER'][st],28,18,['#14161c','#d42a20','#1f6fb5','#1f6fb5','#2f8a3a'][st])}},
 q3:{d(){camp();shelter(1);team([20,32],{s:.34})}},
 act:{d(){const st=W.ST;camp();card(28,20,['YOUR','SCENARIO']);team([18,23,33,38],{s:.34,look:[0,0]});leader(28,{s:.36});if(st>=1)lb(['','READ: 2 MINUTES','PICK AN APPROACH','EVERYONE COMMENTS'][st],28,28,'#1f6fb5')}},
 end:{d(){camp('evening');shelter(1);team([18,40],{s:.34,mouth:'grin'});leader(12,{s:.38,mouth:'grin'})}}
};
const FIT={};const MOOD={end:'evening'};
