const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a night at a TV studio: one show set per method of instruction ===== */
const GY=40,SW=44;
const SETS=['cartoon','six','puzzle','race','proverb','chart','gd','guided','role','exp','pbl','case','apps1','apps2','crit','talk'];
const SCOL={cartoon:'#2a6fb0',six:'#3a3f6a',puzzle:'#7a3fa0',race:'#d42a20',proverb:'#1d3f7a',chart:'#2f8a3a',gd:'#e2733a',guided:'#1f6fb5',role:'#a0306a',exp:'#e2a83a',pbl:'#3a8a8a',case:'#5a4a3a',apps1:'#2a4a8a',apps2:'#2a4a8a',crit:'#2a2d36',talk:'#6a8a3a'};
const sx=id=>SETS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
function lab(t,x,y,c='#1d3f7a',sz=1.15){pill(t,x,y,c,'#fff',sz)}
const P5=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0','#e2733a'];
function mon(x,y,w,h,on=1){BX('#14161c',x,y,w,h,.35);BX(on?'#2a3a5a':'#1a1d24',x+.6,y+.6,w-1.2,h-1.2,0)}
function cam(x){L('#3a3f4a',.6,x,GY,x-2.4,GY+0);L('#3a3f4a',.5,x,GY-6,x-2.4,GY);L('#3a3f4a',.5,x,GY-6,x+2.4,GY);L('#3a3f4a',.5,x,GY-6,x,GY);BX('#2a2d36',x-3,GY-9.4,6,3.4,.3);O('#14161c',x-3.6,GY-7.7,1.2,.25);O('#d42a20',x+2,GY-9,.35,0)}
function studio(){BX('#14161c',-80,-80,SETS.length*SW+160,200,0);for(let k=0;k<SETS.length*SW/6+30;k++)L('#2a2d36',.4,-80+k*6,-6,-80+k*6,-2);BX('#3a3f4a',-80,-3,SETS.length*SW+160,1,0);BX('#2a2d36',-80,GY,SETS.length*SW+160,30,0);for(let k=0;k<SETS.length*6+20;k++)L('rgba(255,255,255,.06)',.2,-80+k*8,GY+.4,-84+k*8,GY+20)}
let CURID='title';
const ORDERS=['title','why','cartoon','six','puzzle','race','chk1','proverb','chart','gd','guided','role','exp','pbl','case','chk2','apps1','apps2','crit','talk','chk3','end'];
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title','why'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const live=id=>CURID===id;
const SET={
 cartoon(x,st){mon(x+8,8,28,20);const cx=x+22;/* a cartoon on the monitor: the teacher talks, the class drifts */g.save();g.beginPath();g.rect(x+8.6,8.6,26.8,18.8);g.clip();BX('#fbf6ea',x+8.6,8.6,26.8,18.8,0);cad(x+13,26,.28,kc('talk',[1,0],1));BX('#fff',x+16,10,10,5,.2);for(let k=0;k<3;k++)L('#9aa4aa',.2,x+17,11.4+k*1.2,x+25,11.4+k*1.2);
  [x+22,x+27,x+32].forEach((px,i)=>{cad(px,26,.24,kc('flat',[-1,.8],i+2));const q=(T*.5+i/3)%1;al(1-q,()=>txt('z',px+1+q,19-q*3,.9+q*.4,'#1d3f7a'))});g.restore();if(st>=1)lab('SAYING?',x+22,32.6,'#d42a20');if(st>=2)lab('VARY HOW WE TEACH',x+22,36.6,'#2f8a3a')},
 six(x,st){const M=['LECTURE','DEMO','IN-CLASS','PRACTICAL','GAME','FIELD TRIP'];M.forEach((t,i)=>{const mx=x+4+(i%3)*12.4,my=7+floor(i/3)*13,on=st>i;mon(mx,my,11.6,9,on);if(on){BX(P5[i],mx+.6,my+.6,10.4,7.8,0);txt(t,mx+5.8,my+5.4,.9,'#fff')}})},
 puzzle(x,st){BX('#fff',x+6,7,32,24,.35);for(let r=0;r<5;r++)for(let c=0;c<4;c++){const on=st>=2&&r>0&&c>0||st>=1&&(r===0||c===0);BX(on?(r===0||c===0?'#1d3f7a':((r+c)%2?'#ffcf24':'#6ad0ff')):'#e9e4da',x+7+c*7.6,8+r*4.4,7,3.8,.2)}if(st>=1){txt('DESCRIPTION',x+22,10.6,.75,'#fff')}if(st>=3){lab('COLOUR A',x+14,34,'#e2a83a');lab('COLOUR B',x+30,34,'#1f6fb5')}},
 race(x,st){BX('#14161c',x+10,6,24,10,.35);const t=CURID==='race'?floor(W.E*4)%600:184;txt(String(floor(t/60))+':'+String(t%60).padStart(2,'0'),x+22,13.4,4.4,'#ff5a4a');[0,1].forEach(k=>{BX('#8a6238',x+6+k*20,GY-8,12,8,.35);O(k?'#1f6fb5':'#d42a20',x+12+k*20,GY-9,1.6,.3);cad(x+12+k*20,GY-8,.3,kc('grin',[0,0],k+2))});if(st>=3)lab('+30 S PER VISIT',x+22,20,'#d42a20');if(st>=4)lab('LEAST TIME WINS',x+22,24.4,'#2f8a3a')},
 proverb(x,st){const R=[['TELL ME','FORGET','#9aa4aa'],['SHOW ME','MAY REMEMBER','#1f6fb5'],['INVOLVE ME','UNDERSTAND','#2f8a3a']];R.forEach(([a,b,c],i)=>{if(st>i){const px=x+8+i*14;g.save();g.globalAlpha=.18;g.fillStyle='#fff6c0';g.beginPath();g.moveTo(px,-2);g.lineTo(px-6,GY);g.lineTo(px+6,GY);g.closePath();g.fill();g.restore();RR('#fff',px-6,14+i*4,12,6,.4,.3);txt(a,px,17.8+i*4,1,'#14161c');lab(b,px,23.6+i*4,c,.95);cad(px,GY,.3,kc(i===2?'grin':i===1?'smile':'flat',[0,0],i+1))}})},
 chart(x,st){L('#8a6238',.6,x+14,GY,x+18,10);L('#8a6238',.6,x+30,GY,x+26,10);BX('#fff',x+12,8,20,22,.35);['DESCRIPTION','APPLICATIONS','PREP AND DEVELOPMENT','PROS AND CONS'].forEach((t,i)=>{if(st>i){txt(t,x+22,12+i*4.8,.95,P5[i]);L(P5[i],.25,x+14,13.4+i*4.8,x+30,13.4+i*4.8)}});cad(x+36,GY,.32,kc('talk',[-1,0],3))},
 gd(x,st){BX('#c89a5a',x+8,GY-1,28,1,0);for(let k=0;k<5;k++){const a=k/5*TAU+PI/2,px=x+22+cos(a)*10,dep=sin(a);cad(px,GY-1.6+dep*1.4,.28,kc(k===floor(T/2)%5?'talk':'smile',[-cos(a),0],k))}if(st>=1)lab('KNOWLEDGE, OPINIONS, FEELINGS',x+22,12,'#e2733a',1);if(st>=2)lab('SMALL CIRCLE',x+22,16.4,'#1d3f7a',1)},
 guided(x,st){BX('#1d3f7a',x+6,GY-7,16,7,.35);cad(x+14,GY-7,.3,kc('talk',[1,0],1));for(let k=0;k<3;k++)cad(x+28+k*4.6,GY,.26,kc('smile',[-1,0],k+2));const steps=min(st,3);for(let k=0;k<3;k++){const on=k<steps;al(on?1:.25,()=>{BX('#ffcf24',x+20+k*5,22-k*3,5,1,.2)})}L('#5f6873',.4,x+36,20,x+36,12);P('#d42a20',[[x+36,12],[x+39,13],[x+36,14]],.15);if(st>=1)lab('STEP BY STEP',x+24,8,'#1f6fb5');if(st>=3)lab('REVIEW',x+14,15.6,'#2f8a3a')},
 role(x,st){BX('#a0306a',x+4,10,36,1.4,0);for(let k=0;k<6;k++)P('#c0406a',[[x+4+k*6,11.4],[x+10+k*6,11.4],[x+7+k*6,14]],0);cad(x+16,GY,.34,kc('talk',[1,0],1,{c:'#e2733a'}));cad(x+26,GY,.34,kc('smile',[-1,0],3,{c:'#2f8a3a'}));BX('#fff',x+13,GY-10,3,3.6,.2);BX('#fff',x+27,GY-10,3,3.6,.2);
  if(st>=1)lab('REALISTIC ROLES',x+22,18,'#a0306a');if(st>=2){cad(x+37,GY,.28,kc('smile',[-1,0],4,{c:OFF}));lab('DEMONSTRATE',x+36,22.4,'#1d3f7a',.95)}if(st>=3)lab('DEBRIEF',x+10,22.4,'#2f8a3a')},
 exp(x,st){const cx=x+22,cy=21,r=11;for(let k=0;k<4;k++){const a0=-PI/2+k*PI/2,on=st>k;g.fillStyle=on?P5[k]:'#3a3f4a';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,a0,a0+PI/2);g.closePath();g.fill();g.strokeStyle=DARK;g.lineWidth=.35;g.stroke();const am=a0+PI/4;txt(String(k+1),cx+cos(am)*r*.62,cy+sin(am)*r*.62+.6,2,'#fff')}O('#fff',cx,cy,2,.3);const sp=CURID==='exp'?T*1.6:0;L('#14161c',.5,cx,cy,cx+cos(sp)*8,cy+sin(sp)*8);
  const N=['EXPERIENCE','REFLECT','CONCEPT','EXPERIMENT'];if(st>0)lab(N[min(st,4)-1],cx,36,P5[min(st,4)-1],1.2)},
 pbl(x,st){BX('#8a6238',x+10,GY-7,24,1.2,.35);L('#6a4a2a',.6,x+12,GY-6,x+12,GY);L('#6a4a2a',.6,x+32,GY-6,x+32,GY);BX('#c89a5a',x+19,GY-12,6,5,.3);txt('?',x+22,GY-8.4,2.4,'#14161c');for(let k=0;k<5;k++)cad(x+8+k*7,GY,.26,kc(k===2?'talk':'smile',[k<2?1:k>2?-1:0,0],k));if(st>=1)lab('A REALISTIC PROBLEM',x+22,10,'#3a8a8a');if(st>=2)lab('GROUPS OF 5 TO 7',x+22,14.4,'#1d3f7a');if(st>=3){cad(x+40,GY,.3,kc('smile',[-1,0],1,{c:OFF}));bubble(x+38,20,'?')}},
 case(x,st){BX('#c99a62',x+4,6,36,28,.35);const H=['FACTS','ASSUMPTIONS','PROBLEMS','SOLUTIONS'];H.forEach((t,i)=>{const on=st>i;al(on?1:.25,()=>{BX('#fff',x+5+i*8.8,8,8,24,.2);BX(P5[i],x+5+i*8.8,8,8,2.4,0);txt(t,x+9+i*8.8,9.8,.62,'#fff');for(let k=0;k<4;k++)RR('#ffe36a',x+6+i*8.8,12+k*4.6,6,3.6,.2,.15)})})},
 apps1(x,st){guide(x,st,['LECTURE','DEMO','IN-CLASS','PRACTICAL','GAME','FIELD TRIP'])},
 apps2(x,st){guide(x,st,['GROUP TALK','GUIDED','ROLE-PLAY','EXPERIENTIAL','PROBLEM-BASED','CASE STUDY'])},
 crit(x,st){BX('#3a3f4a',x+2,GY-12,40,12,.35);for(let k=0;k<4;k++)mon(x+4+k*9.6,4,8.8,7,1);const C=['OBJECTIVE','CONTENT','CADETS','MATERIALS','COST','YOUR ABILITY'];C.forEach((t,i)=>{const fx=x+6+i*6.4,on=st>i,v=on?sm(clamp(W.SE*2)):0;L('#14161c',.5,fx,GY-10,fx,GY-3);RR(on?P5[i]:'#9aa4aa',fx-1,GY-4-(CURID==='crit'?(i<st?5:0):5)*1,2,1.6,.2,.2);txt(t,fx,GY-1.2,.5,'#fff')});
  if(st>0)lab(C[min(st,6)-1],x+22,17,P5[min(st,6)-1],1.3)},
 talk(x,st){BX('#2f6a3a',x+8,GY-7,28,4,.35);BX('#3f8a4a',x+8,GY-10,28,3,.3);for(let k=0;k<4;k++)cad(x+12+k*6.6,GY-3,.3,kc(k===st-1?'talk':'smile',[k<2?1:-1,0],k));O('#ffcf24',x+40,GY-14,1.6,.3);L('#5f6873',.4,x+40,GY-12.4,x+40,GY);const Q=['FAVOURITE?','IN THIS LESSON?','ANOTHER?','CRITERIA?'];if(st>0)bubble(x+12+(st-1)*6.6,14,Q[min(st,4)-1])}
};
function guide(x,st,M){BX('#14161c',x+4,5,36,32,.35);for(let i=0;i<6;i++){const on=st>i;BX(on?P5[i]:'#2a2d36',x+5,6+i*5,34,4.4,.15);txt(String(i+1),x+7,8.9+i*5,1.2,'#fff');txt(M[i],x+23,8.9+i*5,1.2,on?'#fff':'#6a6f7a')}}
function bubble(x,y,t){const w=t.length*.62+3;g.fillStyle='#fff';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y,w/2,2.4,0,0,TAU);g.fill();g.stroke();P('#fff',[[x-1,y+2],[x-2,y+4],[x+.6,y+2.2]],.25);txt(t,x,y+.5,1,'#14161c')}
function scene(){studio();SETS.forEach(id=>{const x=sx(id),st=stOf(id);BX(SCOL[id],x+1,-1,SW-2,GY+1,.3);BX('rgba(255,255,255,.06)',x+1,-1,SW-2,8,0);g.save();g.beginPath();g.rect(x+1,-1,SW-2,GY+12);g.clip();SET[id](x,st);g.restore();
  /* the lights over each set: on for the live set */const on=live(id)||['title','why','end'].includes(CURID)||(CURID.startsWith('chk')&&ORDERS.indexOf(id)<ORDERS.indexOf(CURID));if(!on)BX('rgba(10,12,18,.55)',x+1,-1,SW-2,GY+1,0);for(let k=0;k<3;k++){BX('#2a2d36',x+8+k*12,-3.4,4,2.4,.25);O(on?'#ffe9a8':'#5f6873',x+10+k*12,-.8,.9,.2)}
  if(live(id)){O('#d42a20',x+SW-5,2.4,1,.2);txt('ON AIR',x+SW-12,3,1,'#ff5a4a')}});
 const cid=SETS.includes(CURID)?CURID:null;if(cid)cam(sx(cid)+SW+1.4+sin(T*.5)*.6)}
const VIEWS={x:()=>{studio();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};if(SETS.includes(id))FIT[id]=fitR([sx(id)+1,-4,sx(id)+SW+1,GY+2])});
FIT.title=fitR([-2,-6,4*SW,GY+4]);FIT.why=fitR([-2,-6,3*SW,GY+4]);FIT.chk1=fitR([0,-6,4*SW,GY+4]);FIT.chk2=fitR([4*SW,-6,12*SW,GY+4]);FIT.chk3=fitR([12*SW,-6,16*SW,GY+4]);FIT.end=fitR([0,-6,16*SW,GY+4]);
const MOOD={};
