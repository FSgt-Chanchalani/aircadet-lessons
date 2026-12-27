const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== one big comic page: panels are pencilled, then inked as the lesson reaches them ===== */
const PW=30,PH=22,GU=2,PX0=2,PY0=30;
const ORDERP=['same','pitch','tone','vol','speed','pause','artic','body','face','eye','gest','move','dress','dep','prac','nerv','door','friend'];
const NST={same:1,pitch:2,tone:2,vol:2,speed:3,pause:3,artic:1,body:2,face:3,eye:2,gest:2,move:3,dress:3,dep:4,prac:3,nerv:4,door:3,friend:2};
const PBG=['#ffe9a8','#cfe3f4','#f6d0c8','#d6f0c8','#ffe9a8','#e6d6f4','#cfe3f4','#f6d0c8','#ffe9a8','#d6f0c8','#cfe3f4','#e6d6f4','#f6d0c8','#ffe9a8','#d6f0c8','#cfe3f4','#e6d6f4','#ffe9a8'];
function pxy(i){const r=floor(i/3),c=i%3;return [PX0+c*(PW+GU),PY0+r*(PH+GU)]}
let CUR=-1,CST=0;
function fitP(i){const [x,y]=pxy(i),s=1.9;return [s,x+PW/2+3/s,y+PH/2+.2]}
function fitRows(r0,r1){const s=min(80/(3*PW+2*GU+4),84/((r1-r0+1)*(PH+GU)+4));const y0=PY0+r0*(PH+GU),y1=PY0+(r1+1)*(PH+GU);return [s,PX0+(3*PW+2*GU)/2+2/s,(y0+y1)/2-1]}
/* desk and page */
function desk(){BX(lg(0,-80,0,220,'#b07a48','#8a5a32'),-120,-90,360,330,0);for(let k=0;k<26;k++)L('rgba(60,30,10,.18)',.3,-120,-80+k*12,240,-76+k*12+sin(k)*3);
 BX('rgba(0,0,0,.18)',PX0-1,PY0-30,3*PW+2*GU+4.4,6*(PH+GU)+34,0);BX('#fbf6ea',PX0-2.6,PY0-31.6,3*PW+2*GU+5.2,6*(PH+GU)+33.6,.4);
 /* tools on the desk */g.save();g.translate(PX0+3*PW+2*GU+10,PY0+20);g.rotate(.5);BX('#ffcf24',0,0,2,26,.3);P('#f3d6a8',[[0,26],[2,26],[1,29]],.2);g.restore();
 O('#14161c',PX0+3*PW+2*GU+12,PY0+64,4,.4);O('#2a2d36',PX0+3*PW+2*GU+12,PY0+63,2.6,.2);BX('#fff',PX0-26,PY0+20,12,16,.3);for(let k=0;k<5;k++)L('#9cc8ea',.25,PX0-24,PY0+23+k*2.6,PX0-16,PY0+23+k*2.6)}
function halftone(x,y,w,h,c){g.fillStyle=c;for(let j=0;j<h/1.6;j++)for(let i=0;i<w/1.6;i++){if((i+j)%2)continue;g.beginPath();g.arc(x+i*1.6+.8,y+j*1.6+.8,.22,0,TAU);g.fill()}}
function cap(t,x,y,sz=1.05){const w=t.length*sz*.6+2;RR('#ffcf24',x,y,w,sz*1.9,.15,.3);txt(t,x+w/2,y+sz*1.25,sz,'#14161c')}
function bub(x,y,w,h,tx,ty,t,sz=1.1,o={}){const c=o.c||'#fff';
 if(o.think){O(c,tx,ty,.6,.25);O(c,(tx+x)/2,(ty+y)/2,.9,.25);g.fillStyle=c;g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y,w/2,h/2,0,0,TAU);g.fill();g.stroke()}
 else if(o.burst){const pts=[];for(let k=0;k<22;k++){const a=k/22*TAU,r=(k%2?1:.78);pts.push([x+cos(a)*w/2*r,y+sin(a)*h/2*r])}P(c,[[x-w*.1,y+h*.3],[tx,ty],[x+w*.1,y+h*.3]],.3);P(c,pts,.35)}
 else{P(c,[[x-w*.12,y+h*.3],[tx,ty],[x+w*.08,y+h*.36]],.3);g.fillStyle=c;g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y,w/2,h/2,0,0,TAU);g.fill();g.stroke();BX(c,x-w*.12-.1,y+h*.22,w*.22,h*.16,0)}
 if(t)t.split('|').forEach((l,i,a)=>txt(l,x,y+.4+(i-(a.length-1)/2)*sz*1.2,sz,o.tc||'#14161c'))}
function lin(x,y,c=1){/* listener at a desk, seen from the side */return cad(x,y,.42,c)}
const CC=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
function inst(x,y,m='talk',lk=[1,0],o={}){cad(x,y,.4,Object.assign(CC(m,lk,1),o))}
function pupil(x,y,m='smile',k=2,lk=[-1,0],o={}){cad(x,y,.34,Object.assign(CC(m,lk,k),o))}
function lineGraph(x,y,w,f,c='#d42a20'){const p=[];for(let i=0;i<=24;i++){const q=i/24;p.push(x+q*w,y-f(q))}L(c,.5,...p)}
function chk(x,y){O('#2f8a3a',x,y,1.1,.25);L('#fff',.35,x-.5,y,x-.1,y+.45,x+.6,y-.45)}
function noP(x,y,r=1.6){g.strokeStyle='#d42a20';g.lineWidth=.45;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();L('#d42a20',.45,x-r*.7,y-r*.7,x+r*.7,y+r*.7)}
/* the panels: local coords, panel is 30 x 22, floor at 19.6 */
const FL=19.6;
const PANEL={
 same(st){cap('SAME WORD, NEW VOICE',1,1);inst(6,FL,'talk',[1,0]);pupil(25,FL,'smile',3);
  const B=[['Good job.',{}],['Good job?',{c:'#e6d6f4'}],['GOOD JOB!',{burst:1,c:'#ffe9a8'}]];if(st>=1)B.forEach(([t,o],i)=>bub(12+i*5.8,6.6+i*2.6,9.6,4,8.4,9.6,t,.95,o))},
 pitch(st){cap('PITCH',1,1);inst(6,FL);pupil(25,FL,st>=2?'grin':'flat',3);BX('#fff',10.8,4,13,9,.3);
  if(st>=1){lineGraph(11.6,11,11.4,q=>2+(st>=2?3.4*sin(q*TAU*1.5+T*2)+3.6:0));pill('HIGH',22,5.4,'#1d3f7a','#fff',.75);pill('LOW',22,11.6,'#1d3f7a','#fff',.75)}if(st>=2)pill('CHANGE IT UP',17.3,15,'#d42a20','#fff',.8)},
 tone(st){cap('TONE',1,1);inst(6,FL,'talk');const mono=st<2;pupil(25,FL,mono?'flat':'smile',4,[-1,mono?.8:0]);
  if(st>=1){BX('#fff',10.8,4,13,8,.3);lineGraph(11.6,8.4,11.4,q=>mono?0:1.8*sin(q*TAU*2+T*3),mono?'#5f6873':'#2f8a3a');pill(mono?'MONOTONE':'WARM',17.3,13.6,mono?'#5f6873':'#2f8a3a','#fff',.85)}
  if(st===1)for(let k=0;k<3;k++){const q=(T*.5+k/3)%1;al(1-q,()=>txt('z',27+q*2,8-q*4,1+q,'#1d3f7a'))}},
 vol(st){cap('VOLUME',1,1);if(st>=2)for(let k=0;k<5;k++)L('#9a8f7a',.3,22+k*1.6,4+((k*3+floor(T*6))%5),23+k*1.6,6+((k*3+floor(T*6))%5));
  inst(6,FL,st>=2?'grin':'talk');pupil(25,FL,'smile',2);if(st===1)bub(13,9,7,3.4,9,11,'psst...',.8);if(st>=2){bub(15,8.4,13,6,9.4,11,'LISTEN UP!',1.25,{burst:1,c:'#ffe9a8'});pill('BEAT THE NOISE',16,16.4,'#d42a20','#fff',.8)}},
 speed(st){cap('SPEED',1,1);inst(6,FL,'talk');const s=st;
  if(s===1){bub(15,8,12,4,9,10.6,'toofasttoofast!',.9);pupil(25,FL,'flat',3);for(let k=0;k<3;k++){const a=T*4+k*2.1;O('#ffcf24',25+cos(a)*2,7+sin(a)*.6,.3,0)}}
  if(s===2){bub(15,8,12,4,9,10.6,'too...  slow...',.9);pupil(25,FL,'flat',3,[-1,.8]);txt('z',27.5,6+sin(T*2)*.4,1.2,'#1d3f7a')}
  if(s>=3){bub(15,8,12,4,9,10.6,'Every word clear.',.9);pupil(25,FL,'grin',3);chk(27,6)}if(s===0)pupil(25,FL,'smile',3)},
 pause(st){cap('PAUSE',1,1);inst(6,FL,st>=1?'smile':'talk');if(st>=1)bub(13,8,6,3.4,9,10.6,'. . .',1.2);pupil(25,FL,'smile',3);
  if(st>=1)bub(22,6,6,4,24.4,10,'',1,{think:1});if(st>=1){g.save();g.translate(22,6);g.rotate(T);for(let k=0;k<6;k++)L(DARK,.4,0,0,cos(k*PI/3)*1.2,sin(k*PI/3)*1.2);g.restore();O('#ffcf24',22,6,.5,.2)}
  if(st>=2)bub(27.4,3.6,3,3,26,6,'?',1.2);if(st>=3){star(17,14.4,1.4);pill('NEW!',17,16.8,'#d42a20','#fff',.8)}},
 artic(st){cap('ARTICULATION',1,1);inst(6,FL,'talk');pupil(25,FL,'smile',4);if(st>=1){bub(16.4,8,13,5,9,10.6,'EACH. WORD.|CLEAR.',1);for(let k=0;k<3;k++)O('#2f8a3a',13+k*3.4,13.6,.4,.15)}},
 body(st){cap('MORE THAN WORDS',1,1);inst(9,FL,'smile',[1,0]);if(st>=1){L('#1f6fb5',.4,13,9,15,8);L('#1f6fb5',.4,13,11,15.4,11);pill('BODY LANGUAGE',21,7,'#1f6fb5','#fff',.8)}
  if(st>=2){for(let k=0;k<3;k++)star(4+k*2.4,6+k*1.4+sin(T*3+k)*.3,.6);pill('DRESS AND DEPORTMENT',19,12,'#d42a20','#fff',.75)}},
 face(st){cap('FACIAL EXPRESSIONS',1,1);cad(15,47,1.3,CC(st>=3?'grin':'smile',[0,0],1));if(st>=1){pill('EYES',6,9,'#1f6fb5','#fff',.8);pill('EYEBROWS',24,7,'#1f6fb5','#fff',.8);pill('MOUTH',24,15,'#1f6fb5','#fff',.8)}
  if(st>=2)pill('MATCH YOUR TONE',8,15,'#2f8a3a','#fff',.8);if(st>=3)pill('SMILE',15,3.6,'#d42a20','#fff',.85)},
 eye(st){cap('EYE CONTACT',1,1);inst(4.6,FL,'talk',[1,0]);const n=4,cur=floor(T/2.4)%n;for(let k=0;k<n;k++){const x=12+k*5,y=FL-(k%2)*1.6;pupil(x,y,'smile',k,[-1,0])}
  if(st>=1){const x=12+cur*5;L('rgba(212,42,32,.7)',.35,7,10.4,x,FL-7.6-(cur%2)*1.6);pill('LEFT TO RIGHT',23,2.2,'#1d3f7a','#fff',.75)}if(st>=2)pill('2 TO 3 SECONDS',20,20.8,'#d42a20','#fff',.75)},
 gest(st){cap('GESTURES',1,1);inst(9,FL,'smile');if(st>=1){for(let k=0;k<3;k++){const a=-.6+k*.6+sin(T*2)*.1;L('#1f6fb5',.35,13+cos(a)*1.4,9+sin(a)*1.4,13+cos(a)*2.8,9+sin(a)*2.8)}pill('NATURAL',18,6,'#2f8a3a','#fff',.8)}
  if(st>=2){BX('#f2c79c',21.4,12,4,1.4,.25);BX('#f2c79c',20.4,11.6,1.6,2.6,.25);noP(23,12.8,2.6);pill('NO POINTING',23,17,'#d42a20','#fff',.75)}},
 move(st){cap('MOVEMENT',1,1);const x=st>=2?10+sin(T*5)*6:10+sin(T*.8)*3;inst(x,FL,'talk');pupil(26,FL,st>=2?'flat':'smile',2);
  if(st>=1)pill('CLOSER, AWAY, SIDE TO SIDE',15,4.4,'#1d3f7a','#fff',.7);if(st>=2){L('rgba(212,42,32,.6)',.3,4,17,8,15,12,17,16,15);pill('TOO MUCH',15,8,'#d42a20','#fff',.75)}if(st>=3)pill('HANDS OUT OF POCKETS',15,11.6,'#2f8a3a','#fff',.7)},
 dress(st){cap('DRESS',1,1);inst(8,FL,'grin',[1,0]);for(let k=0;k<3;k++)star(4+k*4,5+sin(T*2+k)*.4,.5);
  ['CLEAN','WELL PRESSED','RIGHT FOR THE EVENT'].forEach((t,i)=>{if(st>i){chk(15.4,6+i*4);txt(t,22,6.4+i*4,.85,'#14161c')}})},
 dep(st){cap('DEPORTMENT',1,1);inst(6,FL,'smile',[1,0]);const I=[['PREPARED',(x,y)=>{BX('#fff',x-1.2,y-1.4,2.4,2.8,.25);L('#9cc8ea',.2,x-.8,y-.4,x+.8,y-.4)}],['ON TIME',(x,y)=>{O('#fff',x,y,1.4,.25);L(DARK,.25,x,y,x,y-1);L(DARK,.25,x,y,x+.8,y)}],['CONFIDENT',(x,y)=>star(x,y,1.2)],['INTERESTED',(x,y)=>{O('#ffcf24',x,y,1.3,.25);txt('!',x,y+.5,1.3,'#14161c')}]];
  I.forEach(([t,f],i)=>{if(st>i){const x=15+(i%2)*8,y=6+floor(i/2)*7;f(x,y);txt(t,x,y+2.8,.75,'#14161c')}})},
 prac(st){cap('PRACTISE',1,1);inst(6,FL,'talk',[1,0]);for(let k=0;k<3;k++){BX('#8a6238',16+k*4.4,FL-3.6,3,.6,.25);L('#8a6238',.3,16.4+k*4.4,FL-3,16.4+k*4.4,FL);L('#8a6238',.3,18.6+k*4.4,FL-3,18.6+k*4.4,FL);BX('#8a6238',18.4+k*4.4,FL-7,.5,4,.2)}
  if(st>=1)bub(14,7,8,3.4,9,10,'Aloud!',.9);if(st>=2)pill('STANDING',23,6,'#1d3f7a','#fff',.8);if(st>=3){RR('#fff',18,9,4.4,3,.2,.25);txt('INTRO',20.2,10.9,.65,'#14161c');RR('#fff',23.6,9,4.4,3,.2,.25);txt('END',25.8,10.9,.65,'#14161c')}},
 nerv(st){cap('CONTROL NERVOUSNESS',1,1);inst(5.4,FL,st>=4?'grin':'smile',[1,0]);const I=[['KNOW THE ROOM',(x,y)=>{BX('#fff',x-1.4,y-1.4,2.8,2.8,.25);BX('#8a6238',x-.5,y-.6,1,2,.15)}],['ORGANIZE',(x,y)=>{for(let k=0;k<3;k++)BX(['#ffcf24','#cfe3f4','#fff'][k],x-1.4,y-1+k*.7,2.8,.7,.15)}],['TEST',(x,y)=>{BX('#5f6873',x-1.4,y-.9,2.8,1.8,.25);O('#9cc8ea',x+.6,y,.5,.15)}],['REHEARSE',(x,y)=>bub(x,y,3,2,x-1,y+1.4,'',1)]];
  I.forEach(([t,f],i)=>{if(st>i){const x=14.4+(i%2)*8.4,y=6.4+floor(i/2)*7;f(x,y);txt(t,x,y+2.8,.72,'#14161c');chk(x+2.4,y-1.6)}})},
 door(st){cap('AT THE DOOR',1,1);BX('#8a6238',19,4,8,FL-4,.35);BX('#6a4a2a',20,5,6,FL-5,.25);O('#ffcf24',25,12,.4,.15);const x=st>=2?mix(12,21,sm(clamp(W.SE/2))):12;inst(x,FL,st>=2?'grin':'smile',[1,0]);
  if(st>=1){const q=(T*.6)%1;al(1-q,()=>O('rgba(255,255,255,.9)',x+2.8+q*2,8-q*2,.8+q,.15));pill('DEEP BREATH',8,5.6,'#1f6fb5','#fff',.75)}if(st>=3)pill('DIAPHRAGM',8,9,'#2f8a3a','#fff',.75)},
 friend(st){cap('A FRIENDLY FACE',1,1);inst(4.6,FL,st>=2?'grin':'talk',[1,0]);for(let k=0;k<4;k++){const fr=k===2;pupil(12+k*5,FL-(k%2)*1.6,fr&&st>=1?'grin':'flat',k,[-1,0])}
  if(st>=1){L('rgba(47,138,58,.8)',.4,7,10.4,22,FL-9);star(22,FL-12.2+sin(T*3)*.3,.9)}if(st>=2)pill('CONFIDENCE',20,20.8,'#2f8a3a','#fff',.8)}
};
function panel(i){const id=ORDERP[i],[x,y]=pxy(i);const state=i<CUR?2:i===CUR?1:0;
 const draw=(st)=>{g.save();g.beginPath();g.rect(x,y,PW,PH);g.clip();BX(PBG[i],x,y,PW,PH,0);halftone(x,y,PW,PH,'rgba(20,22,28,.06)');BX('#fff',x,y+FL+.2,PW,PH-FL,0);g.translate(x,y);PANEL[id](st);g.restore()};
 if(state===2){draw(NST[id]);g.strokeStyle=DARK;g.lineWidth=.7;g.strokeRect(x,y,PW,PH);return}
 /* pencil version */al(.28,()=>draw(NST[id]));g.strokeStyle='rgba(31,111,181,.6)';g.lineWidth=.25;g.strokeRect(x+.2,y-.15,PW,PH);g.strokeRect(x-.15,y+.2,PW,PH);
 if(state===1){const p=sm(clamp(W.E/1.1));g.save();g.beginPath();g.rect(x,y,PW*p,PH);g.clip();draw(CST);g.restore();if(p>.02){g.strokeStyle=DARK;g.lineWidth=.7;g.beginPath();g.moveTo(x+PW*p,y);g.lineTo(x,y);g.lineTo(x,y+PH);g.lineTo(x+PW*p,y+PH);g.stroke();if(p>=1)g.strokeRect(x,y,PW,PH)}
  /* the inking brush rides the edge, then rests by the panel */const bx=p<1?x+PW*p:x+PW+1.6,by=p<1?y+PH*(.5+.4*sin(T*6)):y+PH-4+sin(T*2)*.4;g.save();g.translate(bx,by);g.rotate(.6);BX('#14161c',-.5,-9,1,8,.2);BX('#c9a46a',-.6,-12,1.2,3.4,.2);P('#14161c',[[-.5,-1],[.5,-1],[0,.6]],.1);g.restore()}}
function splash(mode){const x=PX0,y=PY0-28,w=3*PW+2*GU,h=26;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();BX('#cfe3f4',x,y,w,h,0);halftone(x,y,w,h,'rgba(20,22,28,.06)');
 hallBG&&0;BX('#ece4d3',x,y,w,h*.78,0);for(let k=0;k<6;k++)BX('#bfe0f2',x+6+k*15,y+3,8,7,.3);BX('#c9945e',x,y+h*.78,w,h*.22,0);
 RR('#1d3f7a',x+w*.2-1,y+5,14,9,.3,.3);for(let k=0;k<3;k++)L('#fff',.3,x+w*.2+1,y+8+k*2,x+w*.2+10,y+8+k*2);
 const tk=mode==='end';inst(x+w*.2+17,y+21,tk?'grin':'talk',[1,0]);for(let k=0;k<6;k++)pupil(x+w*.5+k*6.2,y+21-(k%2)*1.4,tk?'grin':'smile',k,[-1,0]);
 if(mode==='why'){bub(x+w*.36,y+7,14,4.6,x+w*.29,y+10,'Speak well,|teach well!',.95)}if(tk)for(let k=0;k<5;k++)star(x+w*.55+k*7,y+5+sin(T*3+k)*.6,.9);g.restore();g.strokeStyle=DARK;g.lineWidth=.7;g.strokeRect(x,y,w,h)}
function page(){desk();splash(PAGEMODE);for(let i=0;i<ORDERP.length;i++)panel(i)}
let PAGEMODE='title';
const VIEWS={x:()=>{desk();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERP.forEach((id,i)=>{S[id]={d(){CUR=i;CST=W.ST;PAGEMODE='title';page()}};FIT[id]=fitP(i)});
const fitSplash=()=>{const s=80/(3*PW+2*GU+4);return [s,PX0+(3*PW+2*GU)/2+2/s,PY0-15+40/s*.0+0]};
S.title={d(){CUR=-1;PAGEMODE='title';page()}};FIT.title=[.9,PX0+48+2/.9,PY0+6];
S.why={d(){CUR=-1;PAGEMODE='why';page()}};FIT.why=[1.62,PX0+47+2/1.62,PY0-15];
S.chk1={d(){CUR=7;PAGEMODE='title';page()}};FIT.chk1=fitRows(0,2);
S.chk2={d(){CUR=14;PAGEMODE='title';page()}};FIT.chk2=fitRows(2,4);
S.chk3={d(){CUR=99;PAGEMODE='title';page()}};FIT.chk3=fitRows(3,5);
S.end={d(){CUR=99;PAGEMODE='end';page()}};FIT.end=[1.62,PX0+47+2/1.62,PY0-15];
const MOOD={};
