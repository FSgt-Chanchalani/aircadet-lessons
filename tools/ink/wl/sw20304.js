const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== Canada geese on a long lake: a flock is a team ===== */
const WL=34,SW=44;
const RS=['review','myth','rules','seven','input','turtle','views','strong','coop','party','turns'];
const rx=id=>RS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.3)}
const P7=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0','#e2733a','#3ab0b0'];
let CURID='title';
const ORDERS=['title','review','why','myth','rules','seven','talk','q1','input','turtle','views','strong','coop','party','q2','setup','turns','debrief','q3','end'];
const at=id=>CURID===id,S_=()=>W.ST;
function goose(x,y,s=1,d=1,fly=0,o={}){g.save();g.translate(x,y);g.scale(d*s,s);const fl=fly?sin(T*6+x)*.8:0;
 if(fly){P('#8a7a6a',[[-1,-.4],[2,-.4],[0,-4-fl*2]],.25)}g.fillStyle='#a8957e';g.strokeStyle=DARK;g.lineWidth=.25;g.beginPath();g.ellipse(0,0,3.2,1.6,0,0,TAU);g.fill();g.stroke();P('#fff',[[-3,0],[-4.2,-.6],[-4.2,.6]],.2);
 const up=o.up?-1.4:0;L('#14161c',.9,2.4,-.6,3.4,-3.2+up);g.fillStyle='#14161c';g.beginPath();g.ellipse(3.9,-3.6+up,1.1,.7,0,0,TAU);g.fill();BX('#fff',3.2,-3.6+up,1,.5,0);P('#3a3a3a',[[4.8,-3.8+up],[5.8,-3.5+up],[4.8,-3.2+up]],0);
 if(fly)P('#8a7a6a',[[-1,.2],[2,.2],[0,-2.8+fl]],.25);if(o.talk){for(let k=0;k<2;k++){const q=(T*1.4+k/2)%1;al(1-q,()=>txt('♪',6+q*2,-5-q*3,1,'#1d3f7a'))}}g.restore()}
function lake(){BX(lg(0,-40,0,WL,'#7fc4f0','#f6e6c8'),-120,-160,RS.length*SW+240,WL+160,0);for(let k=0;k<8;k++){const x=((k*61+T*1.2)%(RS.length*SW+80))-40;O('#fff',x,-14+k*2.4,2.6,0);O('#fff',x+3,-15+k*2.4,2.2,0)}
 P('#7a9ab0',[...Array.from({length:RS.length*3+8},(_,i)=>[-60+i*16,WL-6-((i*7)%5)*1.4]),[RS.length*SW+80,WL],[-60,WL]],0);for(let k=0;k<RS.length*4;k++){const x=-50+k*12;P('#3f6a4a',[[x,WL],[x+2,WL-7-(k%3)*2],[x+4,WL]],0)}
 BX(lg(0,WL,0,WL+30,'#6aaad8','#2a6fb0'),-120,WL,RS.length*SW+240,120,0);for(let k=0;k<RS.length*5;k++)L('rgba(255,255,255,.4)',.2,-40+k*9+sin(T+k),WL+3+(k%4)*2.4,-36+k*9+sin(T+k),WL+3+(k%4)*2.4)}
function vform(cx,cy,n=7,lead=0,s=.9){for(let i=0;i<n;i++){const r=floor((i+1)/2),side=i%2?1:-1;const x=cx-r*5,y=cy+side*r*3+sin(T*2+i)*.3;goose(x,y,s,1,1)}}
function circleOnWater(cx,n=6,talk=-1){for(let i=0;i<n;i++){const a=i/n*TAU+PI/2,x=cx+cos(a)*11,y=WL+1.4+sin(a)*3;goose(x,y,.9,cos(a)>0?-1:1,0,{talk:i===talk})}}
function scene(){lake();const s=S_(),X=rx(CURID);
 if(['title','why','end'].includes(CURID)){vform(30+(T*2)%20,6,7);if(at('why'))lab('BETTER TOGETHER',30,18,'#2f8a3a')}
 if(at('review')){vform(X+30,10,7);const R=['CLEAR COMMUNICATION','COOPERATION','A COMMON GOAL','ESPRIT DE CORPS'];R.forEach((t,i)=>lab(t,X+12+(i%2)*18,20+floor(i/2)*4.6,P7[i],.85));L('rgba(255,255,255,.5)',.3,X+34,10,X+44,6);P('rgba(255,255,255,.7)',[[X+44,5],[X+46,6],[X+44,7]],0)}
 if(at('myth')){goose(X+12,WL+1,1.1,1);O('#fff',X+18,WL-12,4.6,.3);O('#fff',X+15,WL-6,.8,.2);txt('NOBODY FEELS',X+18,WL-12.6,.75,'#14161c');txt('THE WAY I DO',X+18,WL-10.8,.75,'#14161c');for(let k=0;k<3;k++){goose(X+28+k*5,WL+1,.9,-1);O('#fff',X+28+k*5,WL-8,1.6,.2);txt('?',X+28+k*5,WL-7.4,1.2,'#1d3f7a')}lab('A MYTH',X+30,6,'#d42a20')}
 if(at('rules')||at('talk')||at('q1')){const cx=rx('rules')+22;circleOnWater(cx,6,floor(T/2)%6);if(at('rules')){const R=['LISTEN, DON\'T INTERRUPT','ONE AT A TIME','NO IDEAS MADE FUN OF','DISAGREE WITH IDEAS'];R.forEach((t,i)=>lab(t,cx,4+i*4.6,P7[i],.85))}if(at('talk')){const Q=['WHAT MUST A CADET SHOW?','MATTER MORE?','WHERE ELSE?'];if(s>0)lab(Q[min(s,3)-1],cx,8,P7[min(s,3)-1])}}
 if(at('seven')){vform(X+34,6,7,0,.8);const S7=['CONTRIBUTE','TRUST','SAFE TO SHARE','FOLLOW THE LEADER','FINISH THE TASK','ESPRIT DE CORPS','APPRECIATE OTHERS'];S7.forEach((t,i)=>{if(s>i)lab(t,X+12+(i%2)*20,14+floor(i/2)*4.4,P7[i],.8)})}
 if(at('input')){for(let k=0;k<4;k++)goose(X+8+k*7,WL+1,.9,1,0,{talk:k<s+1});if(s>=2)lab('BE MOTIVATED',X+22,12,'#2f8a3a');if(s>=3){L('#5f6873',.4,X+38,WL,X+38,WL-12);P('#d42a20',[[X+38,WL-12],[X+42,WL-11],[X+38,WL-10]],.2);lab('SET THE GOALS',X+34,6,'#d42a20')}if(s>=1)lab('CONTRIBUTE',X+14,6,'#1f6fb5')}
 if(at('turtle')){BX('#8a6238',X+8,WL-1,24,2.4,.35);const out=s>=1?sm(clamp(W.SE/1.5)):0;g.save();g.translate(X+20,WL-1);g.fillStyle='#5a8a3a';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(0,0,5,3.2,0,PI,TAU);g.fill();g.stroke();O('#8ac06a',4.6+out*3,-1.2-out*.6,1.4,.25);if(out>.5)O(DARK,5.2+out*3,-1.6-out*.6,.22,0);g.restore();lab('SAFE IN ITS SHELL',X+16,8,'#1f6fb5');if(s>=1)lab('TO MOVE AHEAD: STICK YOUR NECK OUT',X+22,13,'#2f8a3a',.85)}
 if(at('views')){goose(X+14,WL+1,1.1,1,0,{talk:1});goose(X+30,WL+1,1.1,-1,0,{up:s>=2});if(s>=1)lab('LISTEN TO OTHERS',X+22,8,'#1f6fb5');if(s>=2)lab('RESPECT DISAGREEMENT',X+22,12.6,'#2f8a3a',.9)}
 if(at('strong')){const q=(T*.2)%1;vform(X+30,8,5,0,.9);if(s>=1)lab('STRENGTHS AND WEAKNESSES',X+22,18,'#e2a83a',.9);if(s>=2){O('#fff',X+14,4,3.6,.3);txt('I CAN!',X+14,4.6,1,'#2f8a3a');lab('POSITIVE SELF-TALK',X+22,22.6,'#2f8a3a',.9)}}
 if(at('coop')){const a=T*.4;for(let i=0;i<6;i++){const x=X+22+cos(a+i*.3)*14-i*2,y=10+sin(a+i*.3)*4;goose(x,y,.8,-sin(a)>0?1:-1,1)}if(s>=1)lab('BE COOPERATIVE',X+22,22,'#1f6fb5');if(s>=2)lab('SOLVE CONFLICTS FAST',X+22,26.4,'#2f8a3a',.9)}
 if(at('party')){circleOnWater(X+22,6,-1);for(let k=0;k<6;k++){const q=(T*.8+k/6)%1;al(1-q,()=>O('rgba(255,255,255,.8)',X+12+k*4,WL-q*8,.6,0))}for(let k=0;k<5;k++)star(X+12+k*5,8+sin(T*3+k),.9);lab('JOB WELL DONE',X+22,16,'#e2a83a')}
 if(['setup','turns','debrief','q3'].includes(CURID)){const cx=rx('turns')+22;const sp=at('turns')?(s===1||s===3?0:1):-1;goose(cx-8,WL+1,1.2,1,0,{talk:sp===0,up:sp===1});goose(cx+8,WL+1,1.2,-1,0,{talk:sp===1,up:sp===0});
  if(at('setup')){lab('FACE TO FACE',cx,8,'#1d3f7a');lab('EYE CONTACT, OPEN POSTURE',cx,12.6,'#2f8a3a',.9)}if(at('turns')){O('#fff',cx,10,3.4,.3);const a=-PI/2+(T*.5)%TAU;L('#d42a20',.3,cx,10,cx+cos(a)*2.6,10+sin(a)*2.6);lab(s<=2?'2 MIN':'1 MIN',cx,16,'#e2733a');if(s>0)lab((s%2?'CADET 1 SPEAKS':'CADET 2 SPEAKS'),cx,4,'#1f6fb5')}
  if(at('debrief')){lab('STAY SILENT AND INTERESTED?',cx,6,'#1d3f7a',.9);lab('BODY LANGUAGE',cx,10.6,'#2f8a3a',.9)}}
 if(at('end'))for(let k=0;k<5;k++)star(12+k*8,16+sin(T*3+k),.9)}
const VIEWS={x:()=>{lake();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};if(RS.includes(id))FIT[id]=fitR([rx(id)+2,0,rx(id)+SW-2,WL+5])});
Object.assign(FIT,{title:fitR([-10,-14,70,WL+8]),why:fitR([0,-6,60,WL+6]),talk:FIT.rules,q1:fitR([rx('review'),-6,rx('seven')+SW,WL+6]),q2:fitR([rx('input'),-6,rx('party')+SW,WL+6]),setup:FIT.turns,debrief:FIT.turns,q3:fitR([rx('party'),-6,rx('turns')+SW,WL+6]),end:fitR([-10,-14,70,WL+8])});
const MOOD={};
