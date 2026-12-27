const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const CXc=21,S5=.62;
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.5);
const PT={wedge:[-1.6,-39],tie:[0,-24.4],shirt:[-5,-24],jacket:[0,-19],tag:[3,-22],belt:[0,-15.3],pants:[-2.2,-9],boot:[-2.9,-1],hair:[0,-36],hand:[-6.4,-11.6],sleeve:[-5.6,-24]};
function pt(k){const p=PT[k];return [CXc+p[0]*S5,40.4+p[1]*S5]}
function model(o={}){hallBG();cad(CXc,40.4,S5,{mouth:'smile',look:[1,0],skin:CSK[2],hair:CHR[1],ph:0,...o});wedgeOn(CXc,40.4,S5)}
function ring(k){const [x,y]=pt(k);g.strokeStyle='#ffcf24';g.lineWidth=.5+.2*sin(T*5);g.beginPath();g.arc(x,y,2.6,0,TAU);g.stroke();L('rgba(255,207,36,.8)',.3,x+2.6,y,28.6,25)}
function close(k,f){O('#fff',36.6,25,8.2,.5);g.save();g.beginPath();g.arc(36.6,25,7.8,0,TAU);g.clip();BX('#e8ecf0',28,16,18,18,0);g.translate(36.6,25);g.scale(.95,.95);g.translate(-38,-24);f(38,24);g.restore();g.strokeStyle=K;g.lineWidth=.5;g.beginPath();g.arc(36.6,25,8.2,0,TAU);g.stroke();ring(k)}
function bigWedge(x,y){P('#1d3f7a',[[x-7,y+2],[x+6,y+2.4],[x+4,y-3.4],[x-5.4,y-3]],.5);O('#ffcf24',x-2,y-.4,.8,.3);O('#ffcf24',x+.4,y-.4,.8,.3);txt('2.5 CM',x,y+5,1.2,'#14161c')}
function tieC(x,y){P('#1d2a44',[[x-1.6,y-5],[x+1.6,y-5],[x+1,y-3],[x-1,y-3]],.4);P('#1d2a44',[[x-1,y-3],[x+1,y-3],[x+2.4,y+6],[x,y+7.6],[x-2.4,y+6]],.4);P('#cfe2f5',[[x-6,y-6],[x-1.6,y-5],[x-1,y-3],[x-6,y-2]],.3);P('#cfe2f5',[[x+6,y-6],[x+1.6,y-5],[x+1,y-3],[x+6,y-2]],.3)}
function buckle(x,y){BX('#14161c',x-9,y-1.4,18,2.8,.3);RR('#c9a548',x-2.4,y-2,4.8,4,.5,.4);BX('#c9a548',x+2.4,y-1.4,1.6,2.8,.2)}
function creases(x,y,leg){P(leg?'#26406e':'#cfe2f5',leg?[[x-4,y-8],[x+4,y-8],[x+3.4,y+8],[x-3.4,y+8]]:[[x-7,y-6],[x+7,y-6],[x+7,y+6],[x-7,y+6]],.4);L('rgba(255,255,255,.7)',.3,x,y-8,x,y+8)}
function tagC(x,y){RR('#1d3f7a',x-6,y-2,12,4,.4,.4);RR('#fff',x-5.4,y-1.4,10.8,2.8,.3,0);txt('CADET',x,y+.1,1.6,'#1d3f7a')}
function shoe(x,y){P('#f4f4f4',[[x-6,y],[x-6,y-3],[x-1,y-3.6],[x+4,y-2],[x+6,y],[x+6,y+.8],[x-6,y+.8]],.4);BX('#9aa3ad',x-6,y-6,4,3,.3)}
const VIEWS={x:()=>{model();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){model();crew([38,43],.4)}},
 why:{d(){model();crew([36,41],.38,{mouth:'grin'})}},
 wedge:{d(){model();close('wedge',(x,y)=>bigWedge(x,y))}},
 insig:{d(){model();close('wedge',(x,y)=>{bigWedge(x,y);O('#ffcf24',x-4,y-1,1.4,.3);maple(x-4,y-1,.15)})}},
 hats:{d(){model();close('wedge',(x,y)=>{P('#c8b27a',[[x-7,y],[x+7,y],[x+4,y-1],[x+3,y-4],[x-3,y-4],[x-4,y-1]],.4);P('#1d2a44',[[x-3,y+6],[x+3,y+6],[x+2.6,y+2.4],[x-2.6,y+2.4]],.3)})}},
 q1:{d(){model();close('wedge',(x,y)=>bigWedge(x,y))}},
 shirt:{d(){model();close('shirt',(x,y)=>creases(x,y,0))}},
 tie:{d(){model();close('tie',(x,y)=>tieC(x,y))}},
 jacket:{d(){model();close('jacket',(x,y)=>{P('#3a68a8',[[x-7,y-7],[x+7,y-7],[x+6,y+7],[x-6,y+7]],.4);for(let k=0;k<3;k++)O('#ffcf24',x,y-4+k*3,.5,.2);BX('#26406e',x-7,y+3,14,1.6,.3)})}},
 allseason:{d(){model();close('jacket',(x,y)=>{P('#1d2a44',[[x-7,y-7],[x+7,y-7],[x+6,y+7],[x-6,y+7]],.4);L('#9aa3ad',.4,x,y-7,x,y+7)})}},
 tag:{d(){model();close('tag',(x,y)=>tagC(x,y))}},
 q2:{d(){model();close('tie',(x,y)=>tieC(x,y))}},
 pants:{d(){model();close('pants',(x,y)=>creases(x,y,1))}},
 q3:{d(){model();close('belt',(x,y)=>buckle(x,y))}},
 boots:{d(){model();close('boot',(x,y)=>bootC(x-1,y+4,1,0))}},
 polish:{d(){const st=W.ST;model();close('boot',(x,y)=>{bootC(x-1,y+4,1,min(1,st/8));const a=T*3;if(st>=4){O('#fff',x+2+cos(a)*(st>=6?2.4:1),y+1+sin(a)*(st>=6?1.4:.6),.9,.2)}})}},
 socks:{d(){model();close('boot',(x,y)=>shoe(x,y+3))}},
 q4:{d(){model();close('boot',(x,y)=>bootC(x-1,y+4,1,1))}},
 badges:{d(){model();close('sleeve',(x,y)=>{O('#3a68a8',x,y,8,0);RR('#1d3f7a',x-4,y-6,8,2.4,.6,.3);txt('SQN',x,y-4.8,1.2,'#ffcf24');propB(x,y+2,1.2)})}},
 q5:{d(){model();close('sleeve',(x,y)=>{O('#3a68a8',x,y,8,0);RR('#1d3f7a',x-4,y-6,8,2.4,.6,.3);txt('SQN',x,y-4.8,1.2,'#ffcf24')})}},
 look:{d(){const st=W.ST;model();['wedge','tie','belt','boot'].forEach((k,i)=>{if(st>i||st===0){const [x,y]=pt(k);O('#2fa24f',x+4.6,y,.9,.2);L('#fff',.3,x+4.2,y,x+4.5,y+.4,x+5.1,y-.4)}})}},
 hair:{d(){model();close('hair',(x,y)=>{head(x,y+1,5.4,{skin:CSK[2],hair:CHR[1],long:1});O(CHR[1],x+5,y-1,1.6,.3)})}},
 face:{d(){model();close('hand',(x,y)=>{O(CSK[2],x,y,4,.4);g.strokeStyle='#c9a548';g.lineWidth=.6;g.beginPath();g.arc(x-1,y-2,1,0,TAU);g.stroke()})}},
 carry:{d(){hallBG();cad(CXc,40.4,S5,{mouth:'smile',look:[1,0],skin:CSK[2],hair:CHR[1],ph:0,L:[-7,-12]});wedgeOn(CXc,40.4,S5);RR('#3b3f48',CXc-7.6*S5-2,40.4-14*S5,3.6,4,.6,.35);lb('LEFT HAND',34,24,'#1f6fb5')}},
 deport:{d(){model();lb('STAND TALL',34,20,'#1d3f7a')}},
 q6:{d(){model()}},
 end:{d(){model({mouth:'grin'});crew([36,41],.38,{mouth:'grin'})}}
};
const FIT={};const MOOD={};
