const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a school cut open like a doll house: one bright room per method ===== */
const RW=28,RH=20,WL=1.6,FLR=18.6;
const GRID=[['know','kprep','skill','sprep','music'],['lec','demo','icl','prac','game'],['stn','five','topics','share','lobby']];
const RC={know:'#cfe3f4',kprep:'#ffe9a8',skill:'#d6f0c8',sprep:'#f6d0c8',music:'#e6d6f4',lec:'#ffe9a8',demo:'#cfe3f4',icl:'#e6d6f4',prac:'#f6d0c8',game:'#d6f0c8',stn:'#d6f0c8',five:'#cfe3f4',topics:'#ffe9a8',share:'#f6d0c8',lobby:'#ece4d3'};
function rxy(id){for(let r=0;r<3;r++){const c=GRID[r].indexOf(id);if(c>=0)return [WL+c*(RW+WL),WL+r*(RH+WL)]}return [158,44]}
function fitR([x0,y0,x1,y1],pad=2){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.6);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const fitRoom=id=>{const [x,y]=rxy(id);return fitR([x,y,x+RW,y+RH],2.4)};
const BWID=5*(RW+WL)+WL,BHGT=3*(RH+WL)+WL;
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const tch=(x,m='talk',lk=[1,0])=>cad(x,FLR,.34,kc(m,lk,1));const cdt=(x,m='smile',k=2,lk=[-1,0],s=.28)=>cad(x,FLR,s,kc(m,lk,k));
function desk(x){BX('#a8743f',x-2.4,FLR-4.2,4.8,.8,.25);L('#6a4a2a',.4,x-2,FLR-3.4,x-2,FLR);L('#6a4a2a',.4,x+2,FLR-3.4,x+2,FLR)}
function wb(x,y,w,h){BX('#fff',x,y,w,h,.3);BX('#9aa4aa',x,y+h,w,.5,.2)}
function books(x,y,w){BX('#8a6238',x,y,w,.6,.2);for(let i=0;i<w/1.2;i++)BX(['#d42a20','#1f6fb5','#2f8a3a','#ffcf24','#7a3fa0'][i%5],x+i*1.2+.1,y-3+(i%3)*.4,1,3-(i%3)*.4,.15)}
function rope(x,y,k=0){g.strokeStyle='#c9a46a';g.lineWidth=.45;g.beginPath();g.moveTo(x-2,y);g.bezierCurveTo(x-1,y-2-k,x+1,y+2,x+2,y-.4);g.stroke()}
const lab=(t,x,y,c='#1d3f7a',sz=.85)=>pill(t,x,y,c,'#fff',sz*1.15);
const ROOM={
 know(st){books(1,8,8);books(19,8,8);wb(8.6,2.2,11,6);if(st>=1){['WHO','WHAT','WHEN','WHERE','WHY'].forEach((w,i)=>txt(w,11+((i%3)*3.2),4+floor(i/3)*2.6,.75,'#1d3f7a'))}tch(5);[14,19.6,25].forEach((x,i)=>{desk(x);cdt(x,i===1&&st>=2?'talk':'smile',i+2)});if(st>=2)txt('?',19.6,8.6,1.6,'#d42a20');if(st>=3)lab('QUESTIONS',22,1.6,'#2f8a3a')},
 kprep(st){BX('#a8743f',8,FLR-6,14,1,.3);L('#6a4a2a',.5,9,FLR-5,9,FLR);L('#6a4a2a',.5,21,FLR-5,21,FLR);L('#5f6873',.4,20,FLR-6,19,FLR-10);O('#ffcf24',18.6,FLR-10.4,1.2,.25);tch(4.4,'smile');
  if(st>=1)['LECTURE','DEMO','GAME'].forEach((t,i)=>{g.save();g.translate(11+i*2.6,FLR-8);g.rotate(-.3+i*.3);RR(['#ffe36a','#cfe3f4','#ffc8d0'][i],-1.6,-2.2,3.2,4.4,.2,.2);g.restore()});if(st>=2){books(10,FLR-6.2,5);lab('RESEARCH',14,3,'#1f6fb5')}if(st>=3){O('#fff',24,7,2.6,.3);txt('?',24,8,2,'#d42a20');lab('AIDS',24,12,'#7a3fa0')}},
 skill(st){wb(7,2,14,6);['1','2','3'].forEach((n,i)=>{rope(10+i*4,5.6,i);txt(n,8.6+i*4,3.6,.8,'#d42a20')});tch(5,'talk');rope(8.6,FLR-6.4,1);
  [16,21,26].forEach((x,i)=>{cdt(x,'smile',i+2);if(st>=2)rope(x+1.6,FLR-4.4,i)});if(st>=2)lab('PRACTISE',21,1.6,'#2f8a3a');if(st>=3){L('rgba(212,42,32,.5)',.3,7,FLR-9,16,FLR-7);lab('WATCH',12,10.6,'#d42a20')}},
 sprep(st){wb(3,2,12,6);if(st>=1)['1','2','3'].forEach((n,i)=>{BX('#fff',4+i*3.8,3,3,3,.2);txt(n,5.5+i*3.8,5.1,1,'#1d3f7a')});tch(8,st>=2?'talk':'smile');if(st>=2)lab('REHEARSE',8,10.4,'#1f6fb5');
  [17,21.6,26].forEach((x,i)=>{cdt(x,'smile',i+2);if(st>=3)L('rgba(47,138,58,.5)',.25,x-1,FLR-7.6,10,FLR-6);if(st>=4)rope(x+1.6,FLR-4.4,i)});if(st>=3)lab('ALL CAN SEE',22,2.6,'#2f8a3a');if(st>=4)lab('PRACTISE',22,5.6,'#d42a20')},
 music(){for(let k=0;k<3;k++){O('#d42a20',6+k*7,FLR-2.6,2.4,.3);O('#ffcf24',6+k*7,FLR-2.6,1.2,.2)}BX('#14161c',20,FLR-8,7,8,.3);for(let k=0;k<6;k++)BX('#fff',20.4+k*1.1,FLR-3.2,1,3,.1);const q=(T*.6)%1;al(1-q,()=>txt('♪',14+q*4,8-q*4,1.6,'#7a3fa0'))},
 lec(st){wb(2,2,10,6);for(let k=0;k<3;k++)L('#9cc8ea',.3,3,4+k*1.4,11,4+k*1.4);tch(6,'talk');[15,20,25].forEach((x,i)=>{desk(x);cdt(x,i===2&&st>=1?'talk':'smile',i+2)});if(st>=1){RR('#ffe36a',14.6,2,6,4,.2,.2);txt('ACTIVITY',17.6,4.4,.62,'#14161c')}if(st>=2){lab('NEW SUBJECT',23.8,2.6,'#1f6fb5',.72);lab('REVIEW',24,5.4,'#2f8a3a',.72)}},
 demo(st){tch(6,st===1?'talk':'smile',[1,0]);cdt(18,st>=2?'talk':'smile',3);BX('#a8743f',9,FLR-6,8,1,.3);L('#6a4a2a',.4,10,FLR-5,10,FLR);L('#6a4a2a',.4,16,FLR-5,16,FLR);rope(12.4,FLR-7,0);
  if(st>=2)rope(21,FLR-4.6,1);const L3=['YOU SHOW','THEY DO','YOU WATCH'];L3.forEach((t,i)=>{if(st>i)lab(t,6+i*8.6,2.4,['#1f6fb5','#2f8a3a','#d42a20'][i],.75)});cdt(25,'smile',4)},
 icl(st){[7,20].forEach((x,j)=>{BX('#a8743f',x-4,FLR-4.6,8,.8,.25);BX('#fff',x-3,FLR-5.4,6,.8,.2);for(let k=0;k<3;k++)cdt(x-4+k*4,'smile',j*3+k,[k<1?1:-1,0],.24)});if(st>=1){for(let k=0;k<4;k++)RR(['#ffe36a','#ffc8d0','#c8f0c0','#cfe3f4'][k],2+k*2.6,2,2.2,2.2,.15,.15);lab('GROUP WORK',6,6.4,'#7a3fa0',.72)}
  if(st>=2){BX('#14161c',17,1.6,8,5,.3);BX('#9cc8ea',17.6,2.2,6.8,3.8,0);P('#fff',[[20,3],[22,4.1],[20,5.2]],0);lab('DEBATES, VIDEOS',21,8.2,'#d42a20',.65)}},
 prac(st){BX('#a8743f',3,FLR-5,22,1,.3);L('#6a4a2a',.4,4,FLR-4,4,FLR);L('#6a4a2a',.4,24,FLR-4,24,FLR);[7,14,21].forEach((x,i)=>{cdt(x,'smile',i+1,[0,0],.26)});for(let k=0;k<3;k++){const q=st>=1?1:0;al(q,()=>{P('#fff',[[6+k*7,FLR-6.6],[10+k*7,FLR-6],[6+k*7,FLR-5.4]],.2)})}
  if(st>=1)lab('A PRODUCT',9,2.4,'#d42a20',.75);if(st>=2){lab('A PROCESS',20,2.4,'#1f6fb5',.75);L('#1f6fb5',.3,15,5,25,5);P('#1f6fb5',[[25,4.4],[26,5],[25,5.6]],0)}},
 game(st){BX('#e2a83a',0,FLR-1,RW,1,0);g.strokeStyle='#fff';g.lineWidth=.3;g.beginPath();g.arc(14,FLR-.5,4,PI,TAU);g.stroke();BX('#1d3f7a',9,2,10,5,.3);txt('7 : 5',14,5.2,1.3,'#ffcf24');
  for(let k=0;k<4;k++){const x=4+k*6.6+(k>1?1:0);cdt(x,k%2?'grin':'smile',k+1,[k<2?1:-1,0],.26);O(k<2?'#d42a20':'#1f6fb5',x,FLR-9.6,.6,.15)}if(st>=1)lab('VARIETY',5,4,'#2f8a3a',.72);if(st>=2)lab('SUPPORTS LEARNING',22,8.6,'#d42a20',.65)},
 stn(st){const L4=['DESCRIPTION','PREPARATION','APPLICATIONS','DEVELOPMENT'];L4.forEach((t,i)=>{const x=4+i*6.6,on=st>i||st===0;al(on?1:.3,()=>{BX('#a8743f',x-2.6,FLR-4.4,5.2,.8,.25);cdt(x,'smile',i+1,[0,0],.22);lab(t,x,3+(i%2)*2.6,['#d42a20','#1f6fb5','#2f8a3a','#7a3fa0'][i],.6)})})},
 five(st){wb(2,2,24,11);const I=[['MATERIAL',(x,y)=>books(x-2,y+1.4,4)],['PLACE',(x,y)=>{BX('#8a6238',x-1,y-1.6,2,3.2,.2)}],['RESOURCES',(x,y)=>{BX('#c89a5a',x-1.6,y-1,3.2,2.4,.2)}],['TIME',(x,y)=>{O('#fff',x,y,1.5,.25);L(DARK,.2,x,y,x,y-1);L(DARK,.2,x,y,x+.8,y)}],['CADETS',(x,y)=>{O(CSK[1],x-.8,y,.7,.15);O(CSK[3],x+.8,y,.7,.15)}]];
  I.forEach(([t,f],i)=>{if(st>i){const x=5+i*4.6;f(x,6);txt(t,x,10.6,.55,'#14161c')}});tch(23,'talk',[-1,0])},
 topics(st){[6,13,20].forEach((x,i)=>{desk(x);cdt(x,'smile',i+1,[0,.5]);BX('#fff',x-1.2,FLR-5,2.4,.8,.15)});O('#fff',25,5,2.6,.3);const a=-PI/2+(T*.4)%TAU;L('#d42a20',.3,25,5,25+cos(a)*2,5+sin(a)*2);txt('10 MIN',25,9.6,.7,'#14161c');if(st>=1){BX('#fff',3,1.6,9,7,.25);for(let k=0;k<4;k++)L('#9cc8ea',.2,4,3+k*1.4,11,3+k*1.4)}},
 share(st){BX('#8a6238',2,FLR-2,14,2,.3);BX('#a8743f',6,FLR-6.6,3,4.6,.25);cad(9.6,FLR-2,.32,kc(st>=1?'talk':'smile',[1,0],0));[19,23,27].forEach((x,i)=>cdt(x,'smile',i+2,[-1,0],.26));['MY TOPIC','MY METHOD','MY REASON'].forEach((t,i)=>{if(st>i)lab(t,19+(i%2)*4,2.4+i*2.6,['#1f6fb5','#2f8a3a','#d42a20'][i],.7)})},
 lobby(){BX('#8a6238',10,2,8,FLR-2,.35);BX('#6a4a2a',11,3,6,FLR-3,.25);O('#ffcf24',16,10,.4,.15);BX('#1d3f7a',3,5,5,4,.3);maple(5.5,7,.15);BX('#2f8a3a',21,FLR-4,4,4,.3);O('#3f8a3a',23,FLR-6,2.4,.25)}
};
const ORDERS=['title','why','types','know','kprep','skill','sprep','chk1','stn','lec','demo','icl','prac','game','trip','chk2','five','topics','share','chk3','end'];
const NST={know:3,kprep:3,skill:3,sprep:4,lec:2,demo:3,icl:2,prac:2,game:2,trip:2,stn:4,five:5,topics:1,share:3};
let CURID='title';
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(b<0)return 9;if(a>b||['chk3','end'].includes(CURID))return NST[id]||9;if(a<b)return -1;return W.ST}
function lit(id){if(['title','why','end'].includes(CURID)||id==='music'||id==='lobby')return 1;const s=stOf(id);return s<0?0:1}
function bus(x,y){RR('#ffcf24',x,y-6,14,5.2,.8,.4);for(let k=0;k<4;k++)BX('#bfe0f2',x+1.2+k*3,y-5,2.2,1.8,.25);O(DARK,x+3,y-.6,1.1,.3);O(DARK,x+11,y-.6,1.1,.3);txt('CADETS',x+7,y-2,.9,'#14161c')}
function plane(x,y){P('#fff',[[x-8,y],[x+8,y-.6],[x+9,y+.6],[x-8,y+1.2]],.3);P('#1f6fb5',[[x-1,y],[x+3,y],[x-3,y+5],[x-4.6,y+5]],.3);P('#1f6fb5',[[x-7,y],[x-5,y],[x-7.6,y-3.4]],.3)}
function school(){BX(lg(0,-60,0,70,'#7fc4f0','#cfeaf9'),-80,-80,330,150,0);for(let k=0;k<5;k++){const x=((k*47+T*1.4)%300)-60;O('#fff',x,-16+k*2,2.6,0);O('#fff',x+3,-17+k*2,2.2,0)}
 BX('#8cc46a',-80,BHGT,330,60,0);BX('#5f6873',150,BHGT-.2,100,4,0);
 P('#b0443a',[[-3,0],[BWID+3,0],[BWID/2,-16]],.5);O('#fff',BWID/2,-7,3.2,.4);L(DARK,.3,BWID/2,-7,BWID/2,-9.2);L(DARK,.3,BWID/2,-7,BWID/2+1.6,-7);L('#5f6873',.5,BWID/2+16,-8,BWID/2+16,-20);P('#d42a20',[[BWID/2+16,-20],[BWID/2+22,-19],[BWID/2+16,-17.6]],.2);maple(BWID/2+18.6,-18.8,.12,'#fff');
 BX('#e9dcc0',0,0,BWID,BHGT,.5);
 GRID.forEach((row,r)=>row.forEach(id=>{const [x,y]=rxy(id),st=stOf(id);g.save();g.beginPath();g.rect(x,y,RW,RH);g.clip();BX(RC[id],x,y,RW,RH,0);BX('#c9945e',x,y+FLR,RW,RH-FLR,0);g.translate(x,y);ROOM[id](st<0?0:min(st,9));g.restore();
  if(!lit(id)){BX('rgba(20,26,48,.55)',x,y,RW,RH,0)}else if(id===CURID){const gr=g.createRadialGradient(x+RW/2,y,1,x+RW/2,y,RW*.7);gr.addColorStop(0,'rgba(255,236,160,.35)');gr.addColorStop(1,'rgba(255,236,160,0)');g.fillStyle=gr;g.fillRect(x,y,RW,RH);O('#ffcf24',x+RW/2,y+.8,.8,.2)}
  g.strokeStyle=DARK;g.lineWidth=.45;g.strokeRect(x,y,RW,RH)}));
 /* field trip outside */const tx=158,ty=BHGT,tst=stOf('trip');BX('#9aa4aa',tx-4,ty-14,40,14,0);BX('#5f6873',tx-4,ty-1,40,1,0);plane(tx+24,ty-9+sin(T)*.3);bus(tx+(tst>=1?mix(-14,0,sm(clamp(W.E/2))):-14),ty);L('#5f6873',.5,tx+33,ty,tx+33,ty-12);BX('#fff',tx+28,ty-15,10,4,.3);txt('AIRPORT',tx+33,ty-12.6,.9,'#1d3f7a');
 if(tst>=1&&CURID==='trip')lab('SEE IT IN REAL LIFE',tx+14,ty-22,'#1f6fb5',.9);if(tst>=2&&CURID==='trip'){BX('#fff',tx-2,ty-30,12,7,.3);L('#d42a20',.3,tx,ty-25,tx+4,ty-27,tx+8,ty-25);P('#d42a20',[[tx+8,ty-29],[tx+10,ty-28.4],[tx+8,ty-27.6]],.15);lab('PLAN THE GOAL',tx+20,ty-27,'#d42a20',.85)}}
const VIEWS={x:()=>{school();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;school()}};if(ROOM[id])FIT[id]=fitRoom(id)});
FIT.trip=fitR([152,BHGT-34,196,BHGT+2]);FIT.title=fitR([-4,-20,BWID+4,BHGT+3]);FIT.why=fitR([-4,-20,BWID+40,BHGT+3]);FIT.end=FIT.title;
FIT.types=fitR([0,0,BWID/2+16,RH+WL*2]);FIT.chk1=fitR([0,0,4*(RW+WL)+WL,RH+WL*2]);FIT.chk2=fitR([0,RH+WL,BWID,2*(RH+WL)+WL]);FIT.chk3=fitR([0,2*(RH+WL),4*(RW+WL)+WL,BHGT]);
const MOOD={};
