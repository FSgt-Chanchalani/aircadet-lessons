const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== an indoor climbing gym: the lesson climbs one tall wall ===== */
const WW=60,WTOP=0,WBOT=220;
const RG={plan:[0,186,60,222],order:[0,158,60,190],prep:[0,130,60,162],teach:[0,98,60,134],timer:[0,70,60,102],assess:[0,44,60,74],feed:[0,20,60,48],brief:[0,-8,60,24]};
function fitR([x0,y0,x1,y1],pad=2){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const HC=['#d42a20','#1f6fb5','#2f8a3a','#ffcf24','#7a3fa0','#e2733a'];
function hold(x,y,k,r=1.2){P(HC[k%6],[[x-r,y],[x-r*.4,y-r*.8],[x+r*.7,y-r*.6],[x+r,y+.2],[x+r*.2,y+r*.7],[x-r*.6,y+r*.6]],.25);O('rgba(255,255,255,.4)',x-r*.3,y-r*.3,r*.25,0)}
function lab(t,x,y,c='#1d3f7a',sz=1.1){pill(t,x,y,c,'#fff',sz*1.35)}
function wallPanel(x0,x1,seed){BX('#e8e2d6',x0,WTOP,x1-x0,WBOT-WTOP,.45);for(let k=0;k<11;k++)L('rgba(20,22,28,.12)',.25,x0,WTOP+k*20,x1,WTOP+k*20);for(let k=1;k<4;k++)L('rgba(20,22,28,.12)',.25,x0+k*(x1-x0)/4,WTOP,x0+k*(x1-x0)/4,WBOT);
 const rnd=k=>{const v=Math.sin(k*127.1+seed*311.7)*43758.5453;return v-Math.floor(v)};for(let i=0;i<60;i++){const x=x0+3+rnd(i)*(x1-x0-6),y=WTOP+4+rnd(i+500)*(WBOT-WTOP-8);hold(x,y,i+seed,.7+rnd(i+900)*.6)}}
function gym(){BX('#3c4654',-140,-80,420,340,0);for(let k=0;k<12;k++)BX('#4a5666',-140+k*36,-80,2,340,0);
 wallPanel(-66,-6,3);wallPanel(0,WW,0);wallPanel(66,126,5);BX('#2a6fb0',-150,WBOT,440,4,.4);BX('#1d3f7a',-150,WBOT+4,440,40,0);
 /* side routes have their own climbers, seen in wide views */[[-36,150,1],[96,120,3]].forEach(([x,y,k])=>{L('#ffcf24',.3,x,WTOP,x,y-9);cad(x,y,.36,kc('smile',[0,-1],k,{c:'#2f8a3a'}))})}
function climber(x,y,m='smile'){L('#ffcf24',.35,x,WTOP+1,x,y-9.6);O('#5f6873',x,WTOP+1,.8,.25);cad(x,y,.38,kc(m,[0,-.6],2,{c:'#d42a20'}));BX('#14161c',x-1.6,y-6.4,3.2,.8,.2)}
const ORDERS=['title','why','plan','order','prep','teach','timer','assess','feed','brief','groups','end'];
let CURID='title';
const CY={title:200,why:200,plan:212,order:186,prep:158,teach:128,timer:100,assess:72,feed:46,brief:16,groups:46,end:16};
function scene(){gym();const st=W.ST;const at=id=>CURID===id;const past=id=>ORDERS.indexOf(CURID)>ORDERS.indexOf(id)||CURID==='end'||CURID==='groups';
 /* base: hand in the plan */BX('#8a6238',34,206,18,2,.35);L('#6a4a2a',.6,36,208,36,WBOT);L('#6a4a2a',.6,50,208,50,WBOT);cad(46,WBOT,.42,kc('smile',[-1,0],3,{c:OFF}));
 const handed=at('plan')?sm(clamp(W.E/1.4)):1;cad(mix(20,30,handed),WBOT,.4,kc('smile',[1,0],2,{c:'#d42a20'}));BX('#fff',mix(23,37,handed),mix(208,205,handed),4,5,.25);for(let k=0;k<3;k++)L('#9cc8ea',.2,mix(23.6,37.6,handed),mix(209.4,206.4,handed)+k*1.2,mix(26.4,40.4,handed),mix(209.4,206.4,handed)+k*1.2);if(at('plan'))lab('LESSON PLAN',39,196,'#1d3f7a');
 /* route tags: the order */BX('#8a6238',12,166,36,16,.35);BX('#c99a62',13,167,34,14,.2);for(let i=0;i<4;i++){const x=17+i*8.6,on=!at('order')||W.E>i*.4;al(on?1:0,()=>{L('#5f6873',.3,x,168,x,170);RR(HC[i],x-3,170,6,8,.4,.3);txt(String(i+1),x,175.6,2.2,'#fff')})}if(at('order'))lab('WHO TEACHES WHEN',30,162,'#14161c');
 /* set up: a ledge with a classroom corner */BX('#8a6238',4,150,52,2.4,.4);BX('#fff',8,140,12,8,.3);L('#9aa4aa',.4,10,148,10,150);L('#9aa4aa',.4,18,148,18,150);for(let k=0;k<3;k++){const q=at('prep')?sm(clamp(W.E-k*.5)):1;const x=mix(56,30+k*7,q);BX('#a8743f',x-2.4,146,4.8,.8,.25);L('#6a4a2a',.4,x-2,146.8,x-2,150);L('#6a4a2a',.4,x+2,146.8,x+2,150)}if(at('prep'))lab('PREPARE THE AREA',32,136,'#2f8a3a');
 /* teach: three big holds */const T3=[['PLAN',10,124],['METHOD',24,116],['AID',38,108]];T3.forEach(([t,x,y],i)=>{const on=!at('teach')||st>i;hold(x,y,i,2.6);if(on)lab(t,x,y-4.4,HC[i])});if(at('teach'))lab('15 MINUTES',24,101,'#14161c');
 /* timer */BX('#14161c',12,78,36,18,.4);BX('#2a2d36',13.4,79.4,33.2,15.2,0);{const run=at('timer')&&st>0,rem=run?max(0,900-W.SE):900,mm=floor(rem/60),ss=floor(rem%60);txt(String(mm).padStart(2,'0')+':'+String(ss).padStart(2,'0'),30,90.6,6,run?'#ff5a4a':'#ffcf24');if(at('timer'))txt(st>0?'LESSON '+st:'READY',30,83,1.4,'#fff')}
 /* assess: the form on a ledge */BX('#8a6238',4,66,52,2.4,.4);cad(14,66,.4,kc('talk',[1,0],3,{c:OFF}));BX('#8a6238',20,52,13,12,.3);BX('#fff',21,53,11,10,.2);for(let k=0;k<4;k++){BX('#fff',22,54.4+k*2.2,1.4,1.4,.15);if(past('assess')||at('assess')&&W.E>k*.5)L('#2f8a3a',.3,22.2,55+k*2.2,22.7,55.6+k*2.2,23.4,54.4+k*2.2);L('#9cc8ea',.2,24.4,55.1+k*2.2,31,55.1+k*2.2)}if(at('assess'))lab('ASSESSMENT FORM',40,52,'#d42a20');
 /* feedback, then next */BX('#8a6238',4,40,52,2.4,.4);cad(14,40,.4,kc(at('feed')?'talk':'smile',[1,0],3,{c:OFF}));cad(24,40,.4,kc('grin',[-1,0],2,{c:'#d42a20'}));if(at('feed')&&st>=1){star(19,26,1.2);lab('FEEDBACK',19,22,'#2f8a3a')}if(at('feed')&&st>=2){cad(44,40,.4,kc('smile',[0,0],4,{c:'#1f6fb5'}));lab('NEXT CADET',44,24,'#1f6fb5')}
 /* summit: the debrief */BX('#8a6238',2,8,56,2.4,.4);O('#ffcf24',52,-4,2,.35);L(DARK,.3,52,-6,52,-7.4);const F=['BEST PRACTICES','TRENDS','RE-MOTIVATION'];F.forEach((t,i)=>{const on=!at('brief')||st>i;const x=7+i*15.4;L('#5f6873',.4,x,8,x,-2);if(on){P(HC[i],[[x,-2],[x+7,-1+sin(T*3+i)*.4],[x,0]],.25);lab(t,x+1,4,HC[i],.95)}});
 /* our climber goes up the wall with the lesson */const CXs={teach:[51,128],timer:[54,100],assess:[46,66],brief:[54,8],end:[54,8],groups:[30,100]};const c=CXs[CURID];if(c)climber(c[0]+sin(T*.8)*.6,c[1],CURID==='brief'||CURID==='end'?'grin':'smile');
 if(CURID==='groups')['ROUTE 1','ROUTE 2','ROUTE 3'].forEach((t,i)=>lab(t,-36+i*66,-4,HC[i],2))}
const VIEWS={x:()=>{gym();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};if(RG[id])FIT[id]=fitR(RG[id])});
FIT.title=fitR([-10,150,70,224]);FIT.why=fitR([-40,130,100,224]);FIT.groups=fitR([-70,-8,130,110],2);FIT.end=fitR([-10,-8,70,60]);
const MOOD={};
