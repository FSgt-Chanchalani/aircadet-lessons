const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a winter carnival on a frozen lake ===== */
const GY=40;
const RX={why:0,rule:40,interest:80,comp:120,emph:160,part:200,acc:240,conf:280,icepac:320,stations:372,rotate:372,share:436};
function fitR([x0,y0,x1,y1],pad=2){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const fitX=(x,w=40)=>fitR([x+3,15,x+w-3,46],1);
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const cdt=(x,m='smile',k=2,lk=[0,0],s=.34)=>cad(x,GY,s,kc(m,lk,k,{c:['#d42a20','#1f6fb5','#2f8a3a','#7a3fa0','#e2733a'][k%5]}));
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz)}
function iceB(x,y,w,h,letter,glow=0){BX('rgba(190,228,250,.85)',x,y,w,h,.35);BX('rgba(255,255,255,.5)',x+.6,y+.6,w*.3,h*.2,0);L('rgba(255,255,255,.7)',.25,x+w*.7,y+h*.2,x+w*.85,y+h*.6);if(glow)O('rgba(255,236,160,'+(.35*glow)+')',x+w/2,y+h/2,max(w,h)*.8,0);if(letter)txt(letter,x+w/2,y+h*.68,h*.62,'#1d3f7a')}
function pine(x,y,s){P('#2f6a4a',[[x,y-9*s],[x-3*s,y-3*s],[x+3*s,y-3*s]],.25);P('#2f6a4a',[[x,y-6*s],[x-4*s,y],[x+4*s,y]],.25);P('#fff',[[x,y-9*s],[x-1.4*s,y-6.4*s],[x+1.4*s,y-6.4*s]],0);BX('#6a4a2a',x-.5*s,y,s,1.6*s,.2)}
function lake(){BX(lg(0,-50,0,30,'#1b2550','#6b5a9a'),-80,-80,640,112,0);for(let k=0;k<40;k++)O('#fff',-60+k*13.7,-40+((k*7)%11)*2.6,.18+(k%3)*.06,0);
 O('#f4f0d8',300,-28,4,0);for(let k=0;k<3;k++){g.strokeStyle=['rgba(80,220,160,.25)','rgba(120,180,255,.2)','rgba(200,120,255,.15)'][k];g.lineWidth=2.4;g.beginPath();for(let i=0;i<=40;i++){const x=-60+i*16,y=-30+k*4+sin(i*.5+T*.4+k)*3;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 P('#3a4a70',[[-80,26],[-40,18],[0,22],[60,16],[120,21],[200,15],[280,20],[360,14],[440,19],[520,15],[560,22],[560,30],[-80,30]],0);for(let k=0;k<60;k++)pine(-70+k*10.3,29,.5+((k*3)%4)*.12);
 BX('#eef4fa',-80,29,640,60,0);BX('rgba(170,214,240,.6)',-80,GY+1.2,640,8,0);for(let k=0;k<50;k++)L('rgba(255,255,255,.8)',.2,-70+k*12,GY+3+(k%3)*1.5,-64+k*12,GY+2.4+(k%3)*1.5);
 for(let k=0;k<64;k++){const x=-60+k*9;L('#5f6873',.15,x,10,x+9,11.4+sin(k)*.4)}for(let k=0;k<64;k++){O(['#ffcf24','#ff6a5a','#6ad0ff','#8cf06a'][k%4],-60+k*9+4.5,11.4+(k%2)*.3,.45+.15*sin(T*3+k),0)}}
function swan(x,y,u){/* ice swan under a cloth that lifts */g.save();g.translate(x,y);BX('rgba(190,228,250,.9)',-6,-2,12,2,.3);P('rgba(200,236,252,.92)',[[-5,-2],[4,-2],[6,-5],[3,-6],[-3,-5]],.3);L('rgba(200,236,252,1)',1.4,2,-5,2.6,-10,1,-12);O('rgba(200,236,252,1)',1,-12,1.2,.3);P('#ffcf24',[[0,-12.4],[-1.6,-12],[0,-11.6]],.15);g.restore();
 if(u<1){const lift=u*14;P('#d42a20',[[x-7,y-lift*.2],[x+7,y-lift*.2],[x+5,y-13-lift],[x-5,y-13-lift]],.3)}}
function tent(x,c,lab_){P(c,[[x-6,GY],[x+6,GY],[x,GY-10]],.35);P('#fff',[[x-1.6,GY],[x+1.6,GY],[x,GY-4]],.2);L('#5f6873',.3,x,GY-10,x,GY-12);P(c,[[x,GY-12],[x+2.4,GY-11.4],[x,GY-10.8]],.15);if(lab_)lab(lab_,x,GY-14.6,c,1)}
function judge(x){BX('#8a6238',x-7,GY-5,14,1,.3);L('#6a4a2a',.5,x-6,GY-4,x-6,GY);L('#6a4a2a',.5,x+6,GY-4,x+6,GY)}
const ORDERS=['title','why','rule','interest','comp','emph','part','acc','conf','icepac','chk1','stations','rotate','share','chk2','end'];
let CURID='title';
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||CURID==='end'||CURID==='title')return 9;if(a<b)return 0;return W.ST}
function carnival(){lake();const s=stOf;
 /* gate */L('#8a6238',1,6,GY,6,GY-16);L('#8a6238',1,30,GY,30,GY-16);g.strokeStyle='#d42a20';g.lineWidth=1.6;g.beginPath();g.arc(18,GY-14,12.4,PI*1.05,PI*1.95);g.stroke();for(let k=0;k<7;k++){const a=PI*1.1+k*.13*PI;O(['#ffcf24','#6ad0ff'][k%2],18+cos(a)*12.4,GY-14+sin(a)*12.4,.5,0)}
 const ws=s('why');[0,1,2].forEach(k=>cdt(13+k*5,ws>=1?'grin':'smile',k,[1,0]));if(ws>=2||CURID==='why'&&0)0;cad(32,GY,.4,kc('talk',[-1,0],1));if(ws>=1&&CURID==='why')lab('YOUR CLASS',18,17,'#1d3f7a');if(ws>=2&&CURID==='why')lab('YOUR JOB',30,21,'#d42a20');
 /* rule board and six plain blocks */const rs=s('rule');L('#8a6238',.8,52,GY,52,GY-12);BX('#fff',44,GY-22,16,10,.35);txt('A BASIC TRUTH',52,GY-18.6,1.05,'#14161c');txt('YOU ACT ON',52,GY-15.6,1.05,'#14161c');for(let k=0;k<6;k++)al(rs>=2?1:.35,()=>iceB(62+(k%3)*5,GY-5-floor(k/3)*5,4.6,4.6,''));if(rs>=2)lab('SIX GUIDELINES',69,GY-15,'#2f8a3a');
 /* interest: the ice swan */const is=s('interest');swan(100,GY,is>=2?1:is===1?.25:0);[0,1].forEach(k=>cdt(88+k*24,is>=2?'grin':'smile',k+2,[k?-1:1,0]));if(is>=1&&is<2)txt('?',88,GY-14,2,'#ffcf24');if(is>=2)for(let k=0;k<5;k++)star(94+k*3,GY-18+sin(T*3+k)*1.2,.6);if(CURID==='interest'){['AROUSE','CREATE','MAINTAIN'].forEach((t,i)=>{if(is>i)lab(t,108,16.4+i*3.2,['#d42a20','#2f8a3a','#1f6fb5'][i])})}
 /* comprehension: build on what they know */const cs=s('comp');iceB(126,GY-6,12,6,'');txt('WHAT THEY KNOW',132,GY-2.2,.8,'#1d3f7a');if(cs>=1){iceB(128,GY-11,8,5,'');iceB(129.5,GY-15,5,4,'')}cdt(140.6,'smile',3,[-1,0]);
  if(cs>=2){const w=sin(T*3)*.08;g.save();g.translate(152,GY);g.rotate(w);for(let k=0;k<6;k++)iceB(-2.4+((k%2)*.8),-4-k*4,4.6,4,'');g.restore();noX(152,GY-14);lab('NOT TOO MUCH, TOO SOON',146,17,'#d42a20',1)}
 /* emphasis */const es=s('emph');cad(170,GY,.4,kc('talk',[1,0],1));if(es>=1){P('#e2733a',[[172.6,GY-9],[176,GY-11],[176,GY-6],[172.6,GY-8]],.25);for(let k=0;k<3;k++)L('#ffcf24',.3,177+k*1.2,GY-10.4+k*.4,178+k*1.2,GY-11-k*.8);lab('VOICE',176,GY-16,'#d42a20')}
  if(es>=2){L('#8a6238',.6,186,GY,186,GY-8);BX('#fff',181,GY-16,10,8,.3);iceB(183,GY-14,6,4,'');lab('TRAINING AIDS',186,GY-19,'#1f6fb5',1)}if(es>=3){iceB(192,GY-6,6,6,'');cdt(196.4,'grin',2,[-1,0],.3);lab('ACTIVITIES',194,18,'#2f8a3a',1)}
  for(let k=0;k<2;k++){g.save();g.globalAlpha=.18;g.fillStyle='#fff6c0';g.beginPath();g.moveTo(166+k*30,-2);g.lineTo(176+k*14-6,GY);g.lineTo(176+k*14+6,GY);g.closePath();g.fill();g.restore()}
 /* participation */const ps=s('part');for(let k=0;k<3;k++){const x=208+k*9+(ps>=2?sin(T*2+k)*3:0);cdt(x,ps>=2?'grin':'smile',k+1,[0,0],.34);if(ps>=1){O('#fff',x+2,GY-15,1.8,.25);txt(['?','!','★'][k],x+2,GY-14.4,1.4,'#1d3f7a')}}if(CURID==='part'){if(ps>=1)lab('MINDS',212,17,'#7a3fa0');if(ps>=2)lab('BODIES',228,17,'#2f8a3a')}
 /* accomplishment: the toboggan hill */const as=s('acc');P('#fff',[[244,GY],[262,GY-14],[268,GY-14],[278,GY]],.35);P('#dde9f2',[[262,GY-14],[268,GY-14],[278,GY],[270,GY]],0);for(let k=0;k<3;k++)L('rgba(31,111,181,.3)',.25,247+k*3,GY-.5,262+k*1.4,GY-13.5);pine(276,GY,.6);pine(281,GY,.5);{const q=(T*.3)%1;const x=mix(268,282,q);if(as>=2)0;BX('#d42a20',x-2,GY-1-0,4,.8,.2)}L('#8a6238',.5,265,GY-14,265,GY-20);P('#d42a20',[[265,GY-20],[269,GY-19],[265,GY-18]],.15);
  const q=as>=1?sm(clamp((W.E%4)/3)):0;cad(mix(250,264,as>=1?1:0),GY-(as>=1?14:0)-0,.3,kc(as>=2?'grin':'smile',[1,0],4,{c:'#e2733a'}));if(as>=2)for(let k=0;k<3;k++)star(260+k*4,GY-26+sin(T*3+k),.7);if(CURID==='acc'&&as>=2)lab('SATISFIED',254,17,'#2f8a3a')
 /* confirmation: judges' table */const fs=s('conf');judge(298);cad(294,GY,.36,kc('smile',[1,0],1,{c:OFF}));cad(302,GY,.36,kc('smile',[1,0],3,{c:OFF}));cdt(312,'smile',2,[-1,0]);if(fs>=1){for(let k=0;k<2;k++){L('#8a6238',.3,294+k*8,GY-13,294+k*8,GY-16);BX('#fff',292+k*8,GY-21,4,5,.25);chkM(294+k*8,GY-18.4)}}if(fs>=2){O('#2f8a3a',312,GY-15,1.4,.25);L('#fff',.35,311.4,GY-15,311.8,GY-14.5,312.6,GY-15.6);lab('BOTH FIND OUT',304,17,'#2f8a3a')}
 /* ICEPAC */const ic=s('icepac');'ICEPAC'.split('').forEach((c,i)=>{const on=ic>i;iceB(324+i*7.6,GY-9,7,9,c,on&&CURID==='icepac'&&ic===i+1?1:0);if(!on&&CURID==='icepac')BX('rgba(20,26,48,.35)',324+i*7.6,GY-9,7,9,0)});
  if(CURID==='icepac'){const W6=['INTEREST','COMPREHENSION','EMPHASIS','PARTICIPATION','ACCOMPLISHMENT','CONFIRMATION'];if(ic>0)lab(W6[ic-1],347,20,'#1d3f7a',1.4)}
 /* six station tents */const ss=s('stations');const TC=['#d42a20','#1f6fb5','#2f8a3a','#7a3fa0','#e2733a','#1d3f7a'];for(let k=0;k<6;k++){const x=378+k*9.6;tent(x,TC[k],'');txt(String(k+1),x,GY-5.6,1.4,'#fff')}
  if(CURID==='stations'&&ss>=2)['LEADER','RECORDER','READER'].forEach((t,i)=>{cdt(384+i*12,'smile',i,[0,0],.3);lab(t,384+i*12,GY-20+(i%2)*3,['#d42a20','#1f6fb5','#2f8a3a'][i],.95)});
  if(CURID==='rotate'){const rs2=W.ST;if(rs2>=1){BX('#fff',378,15,7,9,.3);for(let k=0;k<4;k++)L('#9cc8ea',.2,379,17+k*1.6,384,17+k*1.6)}if(rs2>=2){O('#fff',420,19,4,.3);const a=-PI/2+(T*.5)%TAU;L('#d42a20',.35,420,19,420+cos(a)*3,19+sin(a)*3);txt('5 MIN',420,25.4,1,'#fff')}if(rs2>=3){g.strokeStyle='#ffcf24';g.lineWidth=.6;g.beginPath();g.ellipse(402,GY-4,30,4,0,PI*.1,PI*1.9);g.stroke();P('#ffcf24',[[402+30*cos(PI*1.9)-1,GY-4+4*sin(PI*1.9)-1.4],[402+30*cos(PI*1.9)+1.6,GY-4+4*sin(PI*1.9)],[402+30*cos(PI*1.9)-.6,GY-4+4*sin(PI*1.9)+1.2]],0);lab('CLOCKWISE',402,26,'#14161c')}}
 /* share: the bonfire circle */const hs=s('share');fireC(456,GY);for(let k=0;k<5;k++){const x=442+k*7+(k>=2?3:0);if(k===2)continue;cdt(x,hs>=1&&k===1?'talk':'grin',k,[x<456?1:-1,0],.32)}if(CURID==='share'){if(hs>=1)lab('READ OUT',448,18,'#1f6fb5');if(hs>=2)lab('ADD WHAT IS DIFFERENT',458,22,'#2f8a3a',1)}
 if(CURID==='end')for(let k=0;k<5;k++){const q=(T*.5+k/5)%1,x=60+k*90,y=-8-q*14;al(1-q,()=>{for(let j=0;j<10;j++){const a=j/10*TAU;L(['#ffcf24','#ff6a5a','#6ad0ff','#8cf06a','#fff'][k],.3,x,y,x+cos(a)*q*8,y+sin(a)*q*8)}})}}
function noX(x,y){g.strokeStyle='#d42a20';g.lineWidth=.6;g.beginPath();g.arc(x,y,5,0,TAU);g.stroke();L('#d42a20',.6,x-3.5,y-3.5,x+3.5,y+3.5)}
function chkM(x,y){L('#2f8a3a',.4,x-1,y,x-.2,y+.8,x+1.2,y-1)}
function fireC(x,y){for(let k=0;k<3;k++)L('#6a4a2a',.8,x-3+k*3,y,x+3-k*3,y-1.6);const f=sin(T*8)*.4;P('#ff6a2a',[[x-2.6,y-1],[x,y-7+f],[x+2.6,y-1]],.25);P('#ffcf24',[[x-1.4,y-1],[x,y-4.4-f],[x+1.4,y-1]],0);for(let k=0;k<3;k++){const q=(T*.8+k/3)%1;al(1-q,()=>O('#ffcf24',x+sin(k*3+q*4)*1.4,y-7-q*8,.25,0))}}
const VIEWS={x:()=>{lake();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;carnival()}};if(RX[id]!==undefined)FIT[id]=fitX(RX[id])});
FIT.title=fitR([-4,-6,100,46]);FIT.icepac=fitR([321,15,372,46],1);FIT.chk1=fitR([300,10,372,46],1);FIT.stations=fitR([374,15,432,46],1);FIT.rotate=fitR([376,4,430,46]);FIT.share=fitX(436,40);FIT.chk2=fitR([370,-4,480,46]);FIT.end=fitR([200,-30,480,46]);
const MOOD={};
