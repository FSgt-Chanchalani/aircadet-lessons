const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a model railway layout: every learner rides a different train ===== */
const SW=44,RY=38;
const RS=['why','rel','mean','ret','mem','proc','dps','len','dp1','dp2','crit','strips','styles','dom','survey','try','tips','acts','stations'];
const rx=id=>RS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const VC='#1f6fb5',AC='#d42a20',KC='#2f8a3a';
function loco(x,c='#1d3f7a',kind){BX(c,x,RY-6,9,4.6,.3);BX(c,x+5.4,RY-9,3.6,3.2,.3);BX('#14161c',x+.6,RY-8.4,1.6,2.6,.25);BX('#fff',x+6,RY-8.4,2.4,1.6,.2);for(let k=0;k<3;k++){O('#14161c',x+1.6+k*3,RY-1.2,1.2,.25);O('#9aa4aa',x+1.6+k*3,RY-1.2,.4,0)}
 for(let k=0;k<3;k++){const q=(T*.6+k/3)%1;al(1-q,()=>O('rgba(255,255,255,.85)',x+1.4-q*3,RY-9-q*5,.7+q,.15))}if(kind==='a')for(let k=0;k<2;k++){const q=(T*.8+k/2)%1;al(1-q,()=>txt('♪',x+8+q*3,RY-11-q*3,1.3,AC))}}
function car(x,c,w=8,f){BX(c,x,RY-5.4,w,4,.3);BX('#bfe0f2',x+.8,RY-4.8,w-1.6,1.6,.2);O('#14161c',x+1.6,RY-1.2,.9,.2);O('#14161c',x+w-1.6,RY-1.2,.9,.2);L('#5f6873',.3,x+w,RY-3,x+w+.8,RY-3);if(f)f(x,w)}
function train(x,c,n,kind,cars){loco(x+n*8.8,c,kind);for(let i=0;i<n;i++)car(x+i*8.8,cars?cars[i]:c,8)}
function platform(x,w,sign,c='#1d3f7a'){BX('#c9b98f',x,RY-3,w,3,.3);L('#5f6873',.4,x+w/2,RY-3,x+w/2,RY-12);RR(c,x+w/2-6,RY-16,12,4,.3,.3);txt(sign,x+w/2,RY-13.4,1.1,'#fff')}
function shed(x,c,lab_){BX(c,x,RY-9,9,9,.35);P('#5f6873',[[x-1,RY-9],[x+10,RY-9],[x+4.5,RY-12.4]],.3);BX('#3a2a1c',x+2.6,RY-6,3.8,6,.25);if(lab_)txt(lab_,x+4.5,RY-10,.7,'#fff')}
function signal(x,green){L('#3a3f4a',.6,x,RY,x,RY-12);BX('#14161c',x-1.2,RY-15,2.4,4.4,.3);O(green?'#3a3f4a':'#ff3a2a',x,RY-14,.8,0);O(green?'#3ad05a':'#3a3f4a',x,RY-12,.8,0)}
function tree(x,y,s=1){O('#3f8a4a',x,y-4*s,2.6*s,.3);BX('#6a4a2a',x-.4*s,y-1.6*s,.8*s,1.6*s,.2)}
function layout(){BX(lg(0,-80,0,30,'#8fcaf0','#e8f4fb'),-80,-80,RS.length*SW+160,110,0);BX('#e9e2d0',-80,RY+3,RS.length*SW+160,120,0);for(let k=0;k<RS.length*2+4;k++){P('#9fbf8a',[[-58+k*24,22],[-46+k*24,10+(k%3)*3],[-34+k*24,22]],.25)}BX('#8cc46a',-80,22,RS.length*SW+160,18,0);for(let k=0;k<RS.length*3;k++)tree(-50+k*15+(k%2)*4,RY-4-(k%3),.6+(k%3)*.15);
 BX('#a8743f',-60,RY,RS.length*SW+120,3,.3);for(let k=0;k<RS.length*8;k++)BX('#6a4a2a',-58+k*5.6,RY-.2,1.4,1.4,0);L('#5f6873',.4,-60,RY-.2,RS.length*SW+60,RY-.2)}
let CURID='title';
const ORDERS=['title','why','rel','mean','ret','mem','proc','chk1','dps','len','dp1','dp2','crit','strips','chk2','styles','dom','survey','try','chk3','tips','acts','stations','chk4','end'];
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const pax=(x,k,m='smile',lk=[0,0])=>cad(x,RY-3,.26,kc(m,lk,k));
const RF={
 why(x,st){platform(x+2,40,'ALL ABOARD','#1d3f7a');pax(x+8,1);pax(x+14,2,'grin');pax(x+20,3);if(st>=1||CURID==='why'){train(x+24,'#1d3f7a',1,'')}},
 rel(x,st){L('#8a6a3a',.5,x+10,RY,x+10,RY-14);P('#ffcf24',[[x+10,RY-14],[x+18,RY-14],[x+19,RY-13],[x+18,RY-12],[x+10,RY-12]],.3);txt('WHY?',x+14,RY-12.6,1.1,'#14161c');if(st>=1)lab('THEY DECIDE',x+14,8,'#1d3f7a');
  if(st>=2){car(x+22,'#2f8a3a',8,(cx,w)=>{BX('#c89a5a',cx+1,RY-8,6,2.6,.25)});car(x+31,'#d42a20',8,(cx,w)=>{for(let k=0;k<4;k++)BX('#c89a5a',cx+.6+(k%2)*3.4,RY-8-floor(k/2)*2.6-2,3,2.4,.2)});noX(x+35,RY-11,3);lab('LESS IS MORE',x+30,12,'#2f8a3a')}},
 mean(x,st){const L3=[['REFLECT','#1f6fb5'],['RELATE','#2f8a3a'],['APPLY','#d42a20']];if(st>=1){BX('#9cc8ea',x+2,RY-4,12,4,.25);L('rgba(255,255,255,.8)',.3,x+3,RY-2,x+12,RY-2)}if(st>=2){BX('#e9dcc0',x+16,RY-8,4,8,.3);BX('#d8c8a8',x+21,RY-10,4,10,.3);P('#b0443a',[[x+15,RY-8],[x+21,RY-8],[x+18,RY-11]],.25)}if(st>=3){P('#5f6873',[[x+30,RY],[x+30,RY-8],[x+34,RY-12],[x+42,RY-12],[x+42,RY]],.35);BX('#14161c',x+33,RY-7,7,7,0)}L3.forEach(([t,c],i)=>{if(st>i)lab(t,x+8+i*13,10+i*3,c)})},
 ret(x,st){train(x+4,'#7a3fa0',2,'');O('#fff',x+33,RY-15,5,.35);const v=st>=2?.9:st>=1?.5:.1,a=PI*.75+v*PI*1.5;for(let k=0;k<10;k++){const b=PI*.75+k/9*PI*1.5;L(DARK,.2,x+33+cos(b)*4,RY-15+sin(b)*4,x+33+cos(b)*4.6,RY-15+sin(b)*4.6)}L('#d42a20',.45,x+33,RY-15,x+33+cos(a+sin(T*4)*.03)*3.6,RY-15+sin(a)*3.6);if(st>=1)lab('REMEMBER IT LATER',x+20,6,'#7a3fa0');if(st>=2)lab('SAY IT AND DO IT: 90%',x+33,10,'#2f8a3a',1)},
 mem(x,st){const C4=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a'];for(let i=0;i<4;i++){const on=st>i;al(on?1:.3,()=>shed(x+2+i*10.4,C4[i],''))}if(st>=1)lab('STORED IN DIFFERENT PLACES',x+22,8,'#1d3f7a',1);if(st>=4){O('#ff5a7a',x+22,14,1.6,.3);txt('♥',x+22,15,2,'#fff');lab('STRONG EMOTIONS',x+22,19,'#d42a20',1)}},
 proc(x,st){signal(x+30,st>=2&&(T%4>2));train(x+4,'#1d3f7a',1,'');O('#fff',x+12,10,4,.35);const a=-PI/2+(T*.3)%TAU;L('#d42a20',.35,x+12,10,x+12+cos(a)*3,10+sin(a)*3);if(st>=1)lab('1 MIN PER YEAR OF AGE',x+18,17,'#e2733a',1);if(st>=2)lab('TIME TO THINK',x+34,8,'#2f8a3a')},
 dps(x,st){[['DP 1 · 12–14','#e2a83a'],['DP 2 · 15–16','#1f6fb5'],['DP 3 · 17–18','#7a3fa0']].forEach(([t,c],i)=>{if(st>i){platform(x+1+i*14,12.6,t,c);pax(x+5+i*14,i);pax(x+10+i*14,i+2)}})},
 len(x,st){[1,2,4].forEach((n,i)=>{if(st>i){const y=0;g.save();g.translate(0,-i*9);train(x+4,['#e2a83a','#1f6fb5','#7a3fa0'][i],n,'');g.restore();lab(['SAME LESSON','2 TO 3 LESSONS','4 OR MORE'][i],x+36,RY-6-i*9,['#e2a83a','#1f6fb5','#7a3fa0'][i],.9)}})},
 dp1(x,st){platform(x+2,40,'DP 1','#e2a83a');for(let k=0;k<4;k++)pax(x+6+k*5,k,k===1?'talk':'smile');cad(x+30,RY-3,.32,kc('smile',[-1,0],1,{c:OFF}));const T4=['CONCRETE','SUPERVISION','ACTIVE','"ME"'];T4.forEach((t,i)=>{if(st>i)lab(t,x+8+(i%2)*14,6+floor(i/2)*4,'#e2a83a',1)})},
 dp2(x,st){platform(x+2,40,'DP 2','#1f6fb5');for(let k=0;k<4;k++)pax(x+6+k*5,k+1,k===2?'talk':'smile');const T4=['TO ABSTRACT','THINKING SKILLS','FAIRNESS','FIT IN?'];T4.forEach((t,i)=>{if(st>i)lab(t,x+10+(i%2)*16,6+floor(i/2)*4,'#1f6fb5',1)})},
 crit(x,st){BX('#3a3f4a',x+4,RY-14,36,14,.4);const C4=['ACTIVE','STRUCTURE','CHOICE','GOALS'];C4.forEach((t,i)=>{const lx=x+9+i*8.6,on=st>i,ang=on?(i===0?0:sin(T*1.5+i)*.5):-.5;L('#9aa4aa',.5,lx,RY-4,lx+sin(ang)*6,RY-4-cos(ang)*6);O(on?['#d42a20','#1f6fb5','#2f8a3a','#e2a83a'][i]:'#5f6873',lx+sin(ang)*6,RY-4-cos(ang)*6,1,.25);txt(t,lx,RY-1.6,.65,'#fff')});lab('DP 1  ⇄  DP 2',x+22,8,'#14161c')},
 strips(x,st){BX('#8a6238',x+4,4,36,30,.35);BX('#c99a62',x+5,5,34,28,.2);txt('DP 1',x+13,9,1.6,'#e2a83a');txt('DP 2',x+31,9,1.6,'#1f6fb5');L('#14161c',.3,x+22,6,x+22,32);const n=st>=4?6:st>=3?3:st>=1?1:0;for(let k=0;k<n;k++)BX('#fff',x+7+(k%2)*18,12+floor(k/2)*5,12,3,.2)},
 styles(x,st){if(st>=1){g.save();g.translate(0,-18);train(x+2,VC,1,'');O('#fff',x+6,RY-8,1,.25);O(DARK,x+6.2,RY-8,.4,0);g.restore();lab('VISUAL',x+34,RY-22,VC)}if(st>=2){g.save();g.translate(0,-9);train(x+2,AC,1,'a');g.restore();lab('AUDITORY',x+34,RY-13,AC)}if(st>=3){BX(KC,x+4,RY-4,10,3,.3);O('#14161c',x+6,RY-1,1,.25);O('#14161c',x+12,RY-1,1,.25);const q=sin(T*4)*1.6;L('#5f6873',.5,x+9,RY-4,x+9,RY-8);L('#5f6873',.5,x+6+q,RY-8,x+12-q,RY-8);pax(x+5,2,'grin');pax(x+13,3,'grin');lab('KINAESTHETIC',x+34,RY-4,KC)}},
 dom(x,st){train(x+4,VC,2,'',[VC,AC]);car(x+4+2*8.8,KC);g.save();g.translate(x+34,12);g.fillStyle='#fff';g.strokeStyle=DARK;g.lineWidth=.35;g.beginPath();g.ellipse(0,0,5,3,0,0,TAU);g.fill();g.stroke();O(VC,0,0,2,.25);O(DARK,0,0,.8,0);g.restore();if(st>=1)lab('MOST LEARN BY SEEING',x+22,22,VC);if(st>=2)lab('TEACH ALL THREE WAYS',x+18,6,'#14161c')},
 survey(x,st){BX('#b0443a',x+4,RY-14,12,14,.35);BX('#bfe0f2',x+6,RY-12,8,5,.25);txt('TICKETS',x+10,RY-15,.8,'#fff');if(st>=1){BX('#fff',x+18,RY-14,8,10,.3);for(let k=0;k<4;k++){BX('#fff',x+19,RY-12.4+k*2,1,1,.15);L('#9cc8ea',.2,x+20.6,RY-12+k*2,x+25,RY-12+k*2)}}if(st>=2){['V','A','K'].forEach((t,i)=>{O([VC,AC,KC][i],x+31+i*4,10,1.6,.3);txt(t,x+31+i*4,10.8,1.4,'#fff')})}if(st>=3)[VC,AC,KC].forEach((c,i)=>{pax(x+30+i*4.6,i,'smile');BX(c,x+28.4+i*4.6,RY-3.4,3.2,.6,0)})},
 try(x,st){BX('#a8743f',x+4,RY-6,36,1.2,.3);L('#6a4a2a',.6,x+6,RY-5,x+6,RY);L('#6a4a2a',.6,x+38,RY-5,x+38,RY);
  if(st>=1){P('#fff',[[x+7,RY-7],[x+15,RY-7],[x+13,RY-9],[x+9,RY-9]],.25);P('#fff',[[x+11,RY-9],[x+11,RY-13],[x+13,RY-9]],.2);lab('HEAR IT',x+11,RY-17,AC,1);txt('♪',x+14,RY-15,1.2,AC)}if(st>=2){P('#7ad06a',[[x+18,RY-7],[x+26,RY-7],[x+22,RY-11]],.25);O('#fff',x+21,RY-9.4,.4,.1);O('#fff',x+23,RY-9.4,.4,.1);const j=abs(sin(T*3))*2;g.save();g.translate(0,-j);g.restore();lab('SEE IT',x+22,RY-17,VC,1)}
  if(st>=3){P('#ffcf24',[[x+29,RY-7],[x+37,RY-7],[x+33,RY-12]],.25);L(DARK,.2,x+33,RY-12,x+33,RY-7);lab('WATCH AND DO',x+33,RY-17,KC,1)}},
 tips(x,st){const TL=[['SEATS TO SEE',VC],['DISCUSSION',AC],['HANDS-ON',KC]];TL.forEach(([t,c],i)=>{const on=st>i;al(on?1:.3,()=>{car(x+2+i*12,c,11);lab(t,x+7.5+i*12,RY-10-i*3,c,.95)})});loco(x+38,'#1d3f7a','')},
 acts(x,st){[['DP 1','#e2a83a',['VERY STRUCTURED','LOTS OF PLAY','SHORT']],['DP 2','#1f6fb5',['REASONS','SOME CHOICE','2 TO 3 LESSONS']]].forEach(([t,c,L3],i)=>{if(st>i){const bx=x+3+i*20;BX('#14161c',bx,6,18,22,.35);BX(c,bx,6,18,4,0);txt(t,bx+9,9,1.4,'#fff');L3.forEach((l,j)=>txt(l,bx+9,14.6+j*4.4,.9,'#ffcf24'))}})},
 stations(x,st){O('#a8743f',x+22,RY-5,12,.4);O('#8a6238',x+22,RY-5,8,.3);const a=CURID==='stations'?T*.3:0;g.save();g.translate(x+22,RY-5);g.rotate(a);BX('#5f6873',-9,-.6,18,1.2,.2);g.restore();
  for(let i=0;i<4;i++){const on=st>i;const bx=x+4+i*10;al(on?1:.3,()=>{shed(bx,['#d42a20','#1f6fb5','#2f8a3a','#e2a83a'][i],String(i+1))})}}
};
function noX(x,y,r){g.strokeStyle='#d42a20';g.lineWidth=.5;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();L('#d42a20',.5,x-r*.7,y-r*.7,x+r*.7,y+r*.7)}
function scene(){layout();RS.forEach(id=>{const x=rx(id);g.save();g.beginPath();g.rect(x,-20,SW,62);g.clip();RF[id](x,stOf(id));g.restore()});
 /* a train runs the whole layout in wide views */if(['title','end'].includes(CURID)||CURID.startsWith('chk')){const q=(T*3)%(RS.length*SW);train(q-30,'#1d3f7a',2,'',[VC,AC])}}
const VIEWS={x:()=>{layout();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};if(RS.includes(id))FIT[id]=fitR([rx(id)+2,2,rx(id)+SW-2,RY+3])});
FIT.title=fitR([-4,-10,3*SW,RY+4]);FIT.chk1=fitR([1*SW,-6,6*SW,RY+4]);FIT.chk2=fitR([6*SW,-6,12*SW,RY+4]);FIT.chk3=fitR([12*SW,-6,16*SW,RY+4]);FIT.chk4=fitR([16*SW,-6,19*SW,RY+4]);FIT.end=fitR([0,-14,19*SW,RY+4]);
const MOOD={};
