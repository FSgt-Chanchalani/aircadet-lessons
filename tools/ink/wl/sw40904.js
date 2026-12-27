const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a race weekend at the circuit: practice laps and pit stops, then the finish line ===== */
const SW=44,GY=38;
const RS=['why','of','limits','cco','for','tools','can','soup','plan','targets','methods','instr','instru'];
const rx=id=>RS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const P5=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0'];
function racecar(x,y,c='#d42a20',n=7){P(c,[[x-7,y-1],[x+5,y-1.4],[x+8,y-.6],[x+8,y+.6],[x-7,y+.8]],.3);BX(c,x-8,y-3,2,3,.25);BX('#14161c',x-9,y-3.6,4,.8,.2);O('#14161c',x-4.6,y+1,1.6,.3);O('#14161c',x+4.4,y+1,1.6,.3);O('#9aa4aa',x-4.6,y+1,.6,0);O('#9aa4aa',x+4.4,y+1,.6,0);O('#fff',x-1,y-1.6,1.4,.25);O(c,x-1,y-1.6,.9,0);txt(String(n),x+2,y+.2,1,'#fff')}
function track(){BX(lg(0,-60,0,30,'#7fc4f0','#d6eefb'),-80,-80,RS.length*SW+160,110,0);for(let k=0;k<6;k++){const x=((k*71+T*1.2)%(RS.length*SW+80))-40;O('#fff',x,-20+k*3,2.6,0);O('#fff',x+3,-21+k*3,2.2,0)}
 /* grandstand along the back */for(let k=0;k<RS.length;k++){const x=k*SW;BX('#9aa4aa',x,12,SW,10,.3);for(let r=0;r<3;r++)for(let i=0;i<14;i++)O(['#d42a20','#1f6fb5','#ffcf24','#2f8a3a','#fff'][(i+r+k)%5],x+2+i*3,14+r*3,.7,0);BX('#5f6873',x,10,SW,2,.25)}
 BX('#8cc46a',-80,22,RS.length*SW+160,10,0);BX('#5f6873',-80,GY-6,RS.length*SW+160,8,0);for(let k=0;k<RS.length*12;k++)BX(k%2?'#d42a20':'#fff',-80+k*4,GY+1.8,4,.8,0);for(let k=0;k<RS.length*8;k++)BX('#fff',-76+k*6,GY-2.4,3,.3,0);BX('#8cc46a',-80,GY+2.6,RS.length*SW+160,40,0)}
let CURID='title';
const ORDERS=['title','why','of','limits','cco','for','tools','can','soup','chk1','plan','targets','methods','instr','instru','chk2','end'];
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const pcrew=(x,k,m='smile',lk=[0,0],c='#e2733a')=>cad(x,GY+2.4,.3,kc(m,lk,k,{c}));
function board(x,y,w,h,title,c='#14161c'){BX(c,x,y,w,h,.35);BX('#ffcf24',x,y,w,2.6,0);txt(title,x+w/2,y+1.9,1,'#14161c')}
const RF={
 why(x,st){for(let k=0;k<3;k++)racecar(x+10+k*12,GY-2,P5[k],k+1);if(st>=1)lab('KNOW YOUR TOOLS',x+14,6,'#1d3f7a');if(st>=2)lab('VARY THE METHOD',x+30,6,'#2f8a3a')},
 for(x,st){const q=(T*.25)%1;racecar(x+4+q*36,GY-2,'#1f6fb5',4);board(x+4,0,16,9,'PRACTICE');if(st>=1)lab('DURING PRACTICE',x+30,2,'#1f6fb5');if(st>=2){for(let k=0;k<3;k++)BX(k===1?'#d42a20':'#2f8a3a',x+6+k*4.4,4,3.6,3.6,.2);lab('WEAK AREAS',x+30,6,'#d42a20')}if(st>=3){pcrew(x+38,1,'talk',[-1,0]);lab('FEEDBACK',x+38,26,'#2f8a3a')}},
 tools(x,st){BX('#3a3f4a',x+2,GY-12,40,6,.35);const T4=[['WORKSHEETS',(px,py)=>{BX('#fff',px-2,py-2.6,4,5.2,.25);for(let k=0;k<3;k++)L('#9cc8ea',.2,px-1.4,py-1.4+k*1.4,px+1.4,py-1.4+k*1.4)}],['CHECKLISTS',(px,py)=>{BX('#8a6238',px-2.4,py-3,4.8,6,.25);BX('#fff',px-1.8,py-2.4,3.6,4.8,.15);for(let k=0;k<3;k++)L('#2f8a3a',.25,px-1.4,py-1.4+k*1.4,px-.9,py-.9+k*1.4,px-.2,py-1.8+k*1.4)}],['ACTIVITIES',(px,py)=>{for(let k=0;k<3;k++)P('#e2733a',[[px-3+k*2.4,py+2],[px-1.4+k*2.4,py+2],[px-2.2+k*2.4,py-1]],.2)}],['QUESTIONS',(px,py)=>{O('#fff',px,py,2.4,.3);txt('?',px,py+.8,2.2,'#d42a20')}]];
  T4.forEach(([t,f],i)=>{const on=st>i;al(on?1:.25,()=>{f(x+7+i*10,GY-16);lab(t,x+7+i*10,GY-21-(i%2)*3.4,P5[i],.8)})});pcrew(x+40,2,'smile',[-1,0])},
 can(x,st){racecar(x+22,GY-2,'#1f6fb5',4);const C4=[['FIX',(cx)=>{pcrew(cx,1,'smile',[1,0]);L('#9aa4aa',.6,cx+1.6,GY-6,cx+4,GY-4)}],['PLAN',(cx)=>{pcrew(cx,2,'talk',[1,0]);BX('#fff',cx-3,GY-12,4,3,.2)}],['FEEDBACK',(cx)=>{pcrew(cx,3,'talk',[-1,0]);O('#14161c',cx+1,GY-9,.6,.15)}],['REINFORCE',(cx)=>{pcrew(cx,4,'grin',[-1,0]);star(cx,GY-14,.9)}]];
  C4.forEach(([t,f],i)=>{const cx=[x+6,x+12,x+34,x+40][i];if(st>i){f(cx);lab(t,cx,[6,10,6,10][i],P5[i],.95)}})},
 soup(x,st){BX('#fff',x+4,8,36,2,.3);for(let k=0;k<6;k++)P(k%2?'#d42a20':'#fff',[[x+4+k*6,10],[x+10+k*6,10],[x+7+k*6,12.4]],.2);L('#8a6a3a',.5,x+5,10,x+5,GY+2);L('#8a6a3a',.5,x+39,10,x+39,GY+2);BX('#a8743f',x+6,GY-6,14,1.4,.3);O('#9aa4aa',x+12,GY-8,3,.35);for(let k=0;k<3;k++){const q=(T*.5+k/3)%1;al(1-q,()=>O('rgba(255,255,255,.8)',x+11+k,GY-11-q*5,.6+q,.1))}
  cad(x+9,GY+2.4,.34,kc(st>=1?'grin':'smile',[1,0],1,{c:'#fff'}));BX('#fff',x+7.4,GY-12.6,3.2,1.6,.2);if(st>=1)lab('THE COOK: FORMATIVE',x+12,15,'#2f8a3a',.95);if(st>=2){BX('#a8743f',x+24,GY-5,16,1.2,.3);pcrew(x+27,2,'grin',[0,0],'#1f6fb5');pcrew(x+33,3,'smile',[0,0],'#7a3fa0');pcrew(x+38,4,'grin',[0,0],'#2f8a3a');lab('THE GUESTS: SUMMATIVE',x+32,19,'#d42a20',.95)}},
 of(x,st){for(let r=0;r<4;r++)for(let i=0;i<2;i++)BX((r+i)%2?'#14161c':'#fff',x+20+i*2,GY-6+r*2,2,2,0);L('#5f6873',.7,x+18,GY-6,x+18,0);L('#5f6873',.7,x+26,GY-6,x+26,0);BX('#14161c',x+17,-2,10,3,.3);const w=sin(T*6)*.4;for(let r=0;r<3;r++)for(let i=0;i<4;i++)BX((r+i)%2?'#14161c':'#fff',x+29+i*1.6,2+r*1.6+w*(i/4),1.6,1.6,0);racecar(x+6+(st>=1?sm(clamp(W.E/2))*24:0),GY-2,'#d42a20',7);
  const L4=['AT THE END','SUMMATIVE','A TEST OR QUIZ','REPORTS PROGRESS'];L4.forEach((t,i)=>{if(st>i||i===0&&st>=1)0});if(st>=1)lab('AT THE END',x+10,6,'#d42a20');if(st>=2)lab('SUMMATIVE',x+36,10,'#1d3f7a');if(st>=3)lab('TEST OR QUIZ: REPORTS PROGRESS',x+22,-6,'#14161c',.9)},
 limits(x,st){board(x+4,-2,20,22,'RESULTS');for(let k=0;k<5;k++){txt(String(k+1),x+6.4,3.4+k*3.4,1,'#ffcf24');BX('#2a2d36',x+8,2+k*3.4,14,2.4,0)}BX('#ffcf24',x+30,GY-10,8,4,.3);P('#ffcf24',[[x+31,GY-10],[x+37,GY-10],[x+36,GY-15],[x+32,GY-15]],.3);O('#ffcf24',x+34,GY-17,2,.3);if(st>=1)lab('MASTERY',x+34,6,'#2f8a3a');if(st>=2)lab('LITTLE ADVICE',x+34,10,'#e2a83a');if(st>=3)lab('CAN MISS IDEAS',x+34,14,'#d42a20')},
 cco(x,st){board(x+4,-2,36,22,'SEASON');for(let k=0;k<6;k++){BX('#2a2d36',x+6+k*5.6,3,4.6,14,0);txt(String(k+1),x+8.3+k*5.6,6,1,'#fff')}if(st>=1){P('#d42a20',[[x+8,8],[x+11,9],[x+8,10]],.2);lab('PO OR CRITICAL EO',x+12,26,'#d42a20',.9)}if(st>=2){for(let r=0;r<2;r++)for(let i=0;i<2;i++)BX((r+i)%2?'#14161c':'#fff',x+36+i*1.4,9+r*1.4,1.4,1.4,0);lab('END OF PHASE',x+34,26,'#1d3f7a',.9)}if(st>=3){for(let k=0;k<6;k++)star(x+8.3+k*5.6,13,.8);lab('EVERY CHANCE',x+22,30,'#2f8a3a',.9)}},
 plan(x,st){BX('#fff',x+6,-2,32,24,.35);L('#1f6fb5',.3,x+8,14,x+16,6,x+24,12,x+32,4);const P4=['PURPOSE','WHEN','INSTRUMENTS','TARGETS AND METHODS'];P4.forEach((t,i)=>{if(st>i){RR(P5[i],x+8,1+i*5,22,4,.3,.25);txt(t,x+19,3.9+i*5,1,'#fff')}});pcrew(x+40,1,'talk',[-1,0])},
 targets(x,st){const T5=['KNOWLEDGE','REASONING','SKILLS','PRODUCTS','ATTITUDE'];T5.forEach((t,i)=>{const gx=x+4+i*8.4,on=st>i;al(on?1:.25,()=>{L('#5f6873',.4,gx,GY-6,gx,4);L('#5f6873',.4,gx+6,GY-6,gx+6,4);BX(P5[i],gx,2,6,3.4,.25);txt(t,gx+3,4.3,.62,'#fff')})});racecar(x+4+min(st,5)*8.4,GY-2,'#1f6fb5',4)},
 methods(x,st){const M4=['SELECTED','WRITTEN','PERFORMANCE','PERSONAL'];M4.forEach((t,i)=>{const on=st>i;al(on?1:.25,()=>{BX('#14161c',x+4+i*10,4+i*0,8,GY-10,.3);BX(P5[i],x+4+i*10,4,8,3,0);txt(t,x+8+i*10,6.2,.62,'#fff');for(let k=0;k<4;k++)txt(String((k*7+i*3)%10)+'.'+String(k),x+8+i*10,11+k*4,1,'#ffcf24')})})},
 instr(x,st){board(x+4,0,36,20,'WEEKEND');['PREPARATION','CONDUCT','POST'].forEach((t,i)=>{if(st>i){BX(P5[i],x+6,5+i*5,32,4,.2);txt(t,x+22,7.8+i*5,1.2,'#fff')}})},
 instru(x,st){if(st>=1){BX('#fff',x+3,0,18,16,.3);for(let r=0;r<4;r++)for(let c=0;c<4;c++)BX(['#ffe36a','#cfe3f4','#c8f0c0','#ffc8d0'][c],x+4+c*4,1+r*3.6,3.6,3.2,.1);lab('RUBRIC',x+12,19,'#1d3f7a')}if(st>=2){BX('#8a6238',x+24,0,8,12,.3);BX('#fff',x+25,1,6,10,.15);for(let k=0;k<4;k++)L('#2f8a3a',.25,x+25.6,2.6+k*2,x+26.2,3.2+k*2,x+27,2+k*2);pcrew(x+28,1);lab('ONE CADET',x+28,16,'#2f8a3a')}if(st>=3){BX('#8a6238',x+34,0,8,12,.3);BX('#fff',x+35,1,6,10,.15);for(let k=0;k<3;k++)pcrew(x+34+k*3,k+2,'smile',[0,0],'#7a3fa0');lab('A GROUP',x+38,16,'#7a3fa0')}}
};
function scene(){track();RS.forEach(id=>{const x=rx(id);g.save();g.beginPath();g.rect(x,-12,SW,60);g.clip();RF[id](x,stOf(id));g.restore()});if(['title','end'].includes(CURID)||CURID.startsWith('chk')){const q=(T*8)%(RS.length*SW+40);racecar(q-20,GY-2,'#d42a20',7);racecar(q-44,GY-2,'#1f6fb5',4)}}
const VIEWS={x:()=>{track();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};if(RS.includes(id))FIT[id]=fitR([rx(id)+2,-4,rx(id)+SW-2,GY+4])});
FIT.title=fitR([-4,-10,3*SW,GY+6]);FIT.chk1=fitR([1*SW,-8,8*SW,GY+6]);FIT.chk2=fitR([8*SW,-8,13*SW,GY+6]);FIT.end=fitR([0,-14,13*SW,GY+6]);
const MOOD={};
