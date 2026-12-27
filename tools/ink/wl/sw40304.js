const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== the control tower: the leader is the controller, team members are aircraft ===== */
const FY=40;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const P5=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0'];
let CURID='title';
const ORDERS=['title','review','why','brain','fast','fa','st','beh','q2','r1','r2','r3','r4','r5','r6','pairs','q3','give','recv','q4','scen','end'];
const at=id=>CURID===id,S_=()=>W.ST;
const RC=[56,28],RR_=11;
function plane(x,y,s=1,a=0,c='#fff'){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);P(c,[[-6,0],[5,-.6],[6.4,0],[5,.6]],.3);P(c,[[-1,0],[1.6,0],[-1.8,-4],[-3,-4]],.25);P(c,[[-1,0],[1.6,0],[-1.8,4],[-3,4]],.25);P(c,[[-5.4,0],[-4.2,0],[-5.8,-1.8]],.2);g.restore()}
function tower(){BX('#2a2d36',-80,-80,320,200,0);
 /* windows: sky, airfield and the approach */BX(lg(0,-14,0,10,'#f2b880','#fbe6c0'),-4,-14,124,24,0);P('#8cc46a',[[-4,4],[120,2],[120,10],[-4,10]],0);BX('#5f6873',10,6,100,2.4,0);for(let k=0;k<12;k++)BX('#fff',12+k*8,7,4,.4,0);
 for(let k=0;k<7;k++){BX('#3a3f4a',-4+k*18,-14,1.4,24,0)}BX('#3a3f4a',-4,-15,124,1.6,0);BX('#3a3f4a',-4,9.6,124,1.6,0);
 /* console */P('#4a5060',[[-4,FY-14],[120,FY-14],[120,FY],[-4,FY]],.3);BX('#5a6070',-4,FY-16,124,2,.3);BX('#3a3f4a',-4,FY,124,20,0);for(let k=0;k<40;k++)O(['#ff5a4a','#5af07a','#ffcf24','#6ad0ff'][k%4],30+(k%10)*1.8+floor(k/10)*0,FY-10+floor(k/10)*1.8,.35+.1*sin(T*3+k),0);[[72,FY-12],[96,FY-12]].forEach(([x,y])=>{BX('#14161c',x,y,12,8,.3);BX('#1d3f7a',x+.6,y+.6,10.8,6.8,0);for(let j=0;j<3;j++)L('#6ad0ff',.2,x+1.4,y+2+j*1.8,x+1.4+6+sin(T+j)*3,y+2+j*1.8)});for(let k=0;k<8;k++)BX('#2a2d36',-4+k*16,-22,10,4,.3);BX('#3a3f4a',-4,-18,124,3,0);
 /* flight strips */BX('#2a2d36',2,FY-30,24,14,.3);for(let k=0;k<6;k++){BX(['#ffcf24','#cfe3f4','#c8f0c0','#ffc8d0','#e6d6f4','#fff'][k],3,FY-29+k*2.2,22,1.8,.15)}
 /* radar scope */O('#14161c',RC[0],RC[1],RR_+1.2,.4);O('#0a2a14',RC[0],RC[1],RR_,0);for(let k=1;k<4;k++){g.strokeStyle='rgba(80,220,120,.35)';g.lineWidth=.15;g.beginPath();g.arc(RC[0],RC[1],k*RR_/4*1.33,0,TAU);g.stroke()}L('rgba(80,220,120,.3)',.15,RC[0]-RR_,RC[1],RC[0]+RR_,RC[1]);L('rgba(80,220,120,.3)',.15,RC[0],RC[1]-RR_,RC[0],RC[1]+RR_);
 const sw=T*1.6;g.fillStyle='rgba(80,220,120,.25)';g.beginPath();g.moveTo(RC[0],RC[1]);g.arc(RC[0],RC[1],RR_,sw-.5,sw);g.closePath();g.fill();L('#5af07a',.25,RC[0],RC[1],RC[0]+cos(sw)*RR_,RC[1]+sin(sw)*RR_)}
function blip(x,y,lab_){O('#5af07a',x,y,.6,0);if(lab_)txt(lab_,x+3.4,y-1,.7,'#5af07a')}
function controller(x,m='talk'){cad(x,FY+3,.42,kc(m,[-1,0],1,{c:'#1d3f7a'}));g.strokeStyle='#14161c';g.lineWidth=.4;g.beginPath();g.arc(x,FY+3-13.6,2.6,PI*1.1,PI*1.9);g.stroke();O('#14161c',x-2.4,FY+3-12.4,.7,.2)}
function bub(x,y,t,o={}){const lines=t.split('|'),w=o.w||max(...lines.map(l=>l.length))*.74+3,h=lines.length*1.9+2.2;g.fillStyle=o.c||'#fff';g.strokeStyle=DARK;g.lineWidth=.3;RR(o.c||'#fff',x-w/2,y-h/2,w,h,1,.3);P(o.c||'#fff',[[x+(o.tx||-1)*w*.2,y+h/2-.2],[x+(o.tx||-1)*w*.3,y+h/2+2],[x+(o.tx||-1)*w*.1,y+h/2-.2]],.25);lines.forEach((l,i)=>txt(l,x,y+.7+(i-(lines.length-1)/2)*1.9,1.2,o.tc||'#14161c'));if(o.no){L('#d42a20',.5,x-w/2,y-h/2,x+w/2,y+h/2);L('#d42a20',.5,x-w/2,y+h/2,x+w/2,y-h/2)}if(o.yes){O('#2f8a3a',x+w/2,y-h/2,1.4,.25);L('#fff',.35,x+w/2-.6,y-h/2,x+w/2-.1,y-h/2+.6,x+w/2+.7,y-h/2-.6)}}
/* the training corner of the tower cab, where the ground rules happen */
const TX=84;
function trainee(pose,k=3){if(pose==='boots')cad(TX+14,FY+3,.4,kc('flat',[0,1],k,{c:'#2f8a3a'}));else if(pose==='slouch'){g.save();g.translate(TX+14,FY+3);g.rotate(-.18);cad(0,0,.4,kc('flat',[0,0],k,{c:'#2f8a3a'}));g.restore();BX('#5a6070',TX+16.6,FY-16,1.6,19,.3)}else if(pose==='late'){BX('#8a6238',TX+18,FY-15,7,18,.35);cad(TX+16,FY+3,.4,kc('flat',[-1,0],k,{c:'#2f8a3a'}))}else if(pose==='team'){for(let i=0;i<3;i++){cad(TX+10+i*5,FY+3,.36,kc('smile',[-1,0],k+i,{c:'#2f8a3a'}));BX('#5a3a1a',TX+8.6+i*5,FY+2.2,2.8,.8,.15)}}else cad(TX+14,FY+3,.4,kc('smile',[-1,0],k,{c:'#2f8a3a'}))}
const RULES={r1:['boots','PAY ATTENTION.','YOU SHOULD BE|LOOKING HERE.'],r2:['slouch',"DON'T BE LAZY.",'STAND UP|STRAIGHT.'],r3:['late','YOU ARE LATE A LOT.','YOU HAVE BEEN LATE THREE|TIMES IN THE PAST TWO MONTHS.'],r4:['team','EVERYONE NEEDS TO|WORK ON THEIR BOOTS.',"OUR TEAM'S BOOTS ARE NOT|MEETING INSPECTION STANDARD."],r5:['plain','I WANT TO TALK TO YOU|ABOUT THAT ACTIVITY.',"I THOUGHT YOUR ACTIVITY WENT|WELL, BUT LET'S HAVE A CHAT|ABOUT MAKING IT EVEN BETTER."]};
function scene(){tower();const s=S_();
 /* traffic in the window and on the scope */const q=(T*.04)%1;plane(mix(130,20,q),mix(-10,4.6,q),.7,.06);plane(mix(-10,130,(q+.5)%1),-8,.5,0);
 [[RC[0]+5,RC[1]-4,'AC1'],[RC[0]-6,RC[1]+3,'AC2'],[RC[0]+2,RC[1]+7,'AC3']].forEach(([x,y,l],i)=>blip(x+sin(T*.3+i)*.6,y,l));
 controller(74,['why','fast','fa','st','beh','give'].includes(CURID)||CURID.startsWith('r')&&s>=1?'talk':'smile');
 if(at('review')){['ANSWER','REPLY','REVISION','EVALUATE'].forEach((t,i)=>lab(t,14+i*0,FY-34+i*0,P5[i],.0001));const R4=['ANSWER','REPLY','REVISE','EVALUATE'];R4.forEach((t,i)=>lab(t,10+i*13,-18,P5[i],1))}
 if(at('why'))lab('AN ESSENTIAL LEADER SKILL',56,-18,'#1d3f7a');
 if(at('brain')){for(let k=0;k<6;k++){txt(['BEFORE','DURING','AFTER','?','?','?'][k],14,FY-27.6+k*2.2,.75,'#14161c')}lab('WHEN?',14,FY-34,'#d42a20',1.3)}
 if(at('fast')){const F4=['FREQUENT','ACCURATE','SPECIFIC','TIMELY'];F4.forEach((t,i)=>{if(s>i)lab(t,RC[0]+(i%2?14:-14),RC[1]-8+floor(i/2)*12,P5[i],1)})}
 if(at('fa')||at('st')){const drift=(s>=1)?sin(T*.8)*2.4:5;const bx=RC[0]+drift,by=RC[1]-2;L('rgba(255,207,36,.7)',.3,RC[0]-9,RC[1]+6,RC[0]+0,RC[1]-2,RC[0]+0,RC[1]-10);blip(bx,by,'AC1');
  if(at('fa')){if(s>=1)bub(76,-10,'AC1, TURN LEFT|A LITTLE MORE',{tx:-1});if(s>=2)lab('TRUTHFUL, FACTS',40,-18,'#1f6fb5',1)}if(at('st')){if(s>=1)bub(76,-10,'AC1, HEADING 270,|DESCEND NOW',{tx:-1});if(s>=2)lab('RIGHT AFTER THE ACTION',40,-18,'#2f8a3a',1)}}
 if(at('beh')){bub(88,-6,'YOU ARE NO GOOD.',{no:1,tx:-1});bub(88,2,'CHECK YOUR HEADING.',{yes:1,tx:-1})}
 const r=RULES[CURID];if(r){trainee(r[0]);bub(TX+2,FY-24,r[1],{no:s>=2,tx:1,c:'#fff'});if(s>=2)bub(TX+2,FY-36,r[2],{yes:1,tx:1,c:'#e8f8e8'})}
 if(at('r6')){trainee('plain');BX('#fff',TX-8,FY-38,16,20,.3);for(let k=0;k<7;k++){const keep=k<2;txt(keep?'MAJOR POINT '+(k+1):'minor point',TX,FY-34.6+k*2.6,keep?.95:.75,keep?'#2f8a3a':'#9aa4aa');if(!keep&&s>=2)L('#d42a20',.25,TX-6,FY-35+k*2.6,TX+6,FY-35+k*2.6)}if(s>=2)lab('ONE OR TWO POINTS',TX,FY-16,'#2f8a3a',1)}
 if(at('pairs')){trainee('plain',2);cad(TX+6,FY+3,.4,kc('talk',[1,0],4,{c:'#2f8a3a'}));lab('TAKE TURNS',TX+10,FY-22,'#1d3f7a')}
 if(at('give')){const G5=['PLAN','EXAMPLES','DISCUSS','MOTIVATE','FOLLOW UP'];G5.forEach((t,i)=>{const wx=110-i*20,wy=-12+i*3.6;O(s>i?P5[i]:'#9aa4aa',wx,wy,1,.25);if(s>i)lab(t,wx,wy-3.4,P5[i],.9)});const p=min(s,5)/5;plane(mix(124,24,p),mix(-14,6,p),.8,.08)}
 if(at('recv')||at('q4')||at('end')){/* the cockpit on approach */BX('#3a3f4a',124,-16,44,56,.4);BX(lg(0,-14,0,10,'#f2b880','#fbe6c0'),126,-14,40,22,0);BX('#8cc46a',126,4,40,4,0);P('#5f6873',[[140,8],[152,8],[150,4],[142,4]],0);BX('#2a2d36',124,8,44,10,.3);for(let k=0;k<4;k++){O('#fff',130+k*9,13,2.4,.3);L('#d42a20',.3,130+k*9,13,130+k*9+cos(T+k)*2,13+sin(T+k)*2)}cad(160,40,.42,kc('smile',[0,-.3],2,{c:'#2f8a3a'}));
  if(at('recv')){const R5=['A LEARNING CHANCE','LISTEN ACTIVELY','ASK FOR MORE','BE HONEST','STAY OPEN-MINDED'];R5.forEach((t,i)=>{if(s>i)lab(t,140,21+i*3.8,P5[i],.85)})}}
 if(at('scen')){for(let k=0;k<4;k++){g.save();g.translate(14+k*9,FY-8);g.rotate(-.1+k*.07);BX('#fff',-3.6,-2.6,7.2,5.2,.25);for(let j=0;j<3;j++)L('#9cc8ea',.2,-2.6,-1.2+j*1.2,2.6,-1.2+j*1.2);g.restore()}lab('YOUR SCENARIO',30,FY-20,'#7a3fa0')}
 if(at('end'))for(let k=0;k<4;k++)star(40+k*14,-6+sin(T*3+k),1)}
const VIEWS={x:()=>{tower();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};FIT[id]=fitR([-4,-20,120,FY+4])});
Object.assign(FIT,{why:fitR([30,-20,100,FY+4]),brain:fitR([-2,-6,46,FY+2]),fast:fitR([30,8,82,FY+1]),fa:fitR([36,-20,100,FY+2]),st:fitR([36,-20,100,FY+2]),beh:fitR([60,-14,108,FY+4]),give:fitR([10,-22,124,12]),recv:fitR([122,-18,170,FY+2]),q4:fitR([40,-20,170,FY+4]),scen:fitR([2,FY-26,60,FY+4]),end:fitR([-4,-20,170,FY+4])});
['r1','r2','r3','r4','r5','r6','pairs'].forEach(id=>FIT[id]=fitR([TX-18,FY-44,TX+26,FY+4]));
const MOOD={};
