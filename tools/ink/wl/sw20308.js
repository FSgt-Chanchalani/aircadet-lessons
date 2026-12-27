const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a night under the big top: two trust games in the circus ring ===== */
const GY=40;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const SH=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0','#e2733a'];
let CURID='title';
const ORDERS=['title','why','safe','pairs','palms','lose','q1','lines','walk','fast','q2','end'];
const at=id=>CURID===id,S_=()=>W.ST;
function tent(){BX('#2a1430',-80,-80,260,200,0);for(let k=0;k<14;k++){P(k%2?'#c0202a':'#f3ecd8',[[30,-30],[-60+k*14,GY+2],[-46+k*14,GY+2]],0)}BX('rgba(20,10,30,.45)',-80,-80,260,200,0);
 L('#8a6238',1,30,-30,30,GY);for(let k=0;k<20;k++){const a=k/20*PI;O(['#ffcf24','#fff'][k%2],30+cos(a)*50,-10-sin(a)*12+20,.5+.2*sin(T*3+k),0)}
 for(let k=0;k<3;k++){g.save();g.globalAlpha=.12;g.fillStyle='#fff6c0';g.beginPath();g.moveTo(10+k*20,-30);g.lineTo(18+k*12-8,GY);g.lineTo(18+k*12+8,GY);g.closePath();g.fill();g.restore()}
 BX('#d8b47a',-80,GY,260,30,0);g.fillStyle='#c99a62';g.strokeStyle=DARK;g.lineWidth=.4;g.beginPath();g.ellipse(30,GY+4,40,6,0,0,TAU);g.fill();g.stroke();g.strokeStyle='#d42a20';g.lineWidth=1.2;g.beginPath();g.ellipse(30,GY+4,41,6.6,0,0,TAU);g.stroke();
 for(let r=0;r<2;r++)for(let i=0;i<16;i++){const x=-14+i*6+r*3;O('#14161c',x,GY+12+r*4,1.6,0);O(CSK[(i+r)%5],x,GY+10.4+r*4,1.1,0)}}
function cdt(x,y,k,m='smile',lk=[0,0],s=.34){cad(x,y,s,kc(m,lk,k,{c:SH[k%6]}))}
function arm(x,y,s,dir,up){const sx=x+dir*s*3.6,sy=y-s*21;const a=-up*1.1;L(CSK[0],s*3,sx,sy,sx+dir*cos(a)*s*14,sy+sin(a)*s*14)}
function scene(){tent();const s=S_();
 if(['title','why','end'].includes(CURID)){cad(14,GY,.42,kc('talk',[1,0],1,{c:'#d42a20'}));BX('#14161c',11.8,GY-17,4.4,1,.2);BX('#14161c',12.6,GY-20.6,2.8,3.8,.2);for(let k=0;k<4;k++)cdt(26+k*7,GY,k+1,'grin',[0,0]);if(at('why')){lab('TRUST',30,6,'#d42a20');lab('COMMUNICATION',30,10.4,'#1f6fb5');lab('GROUP DYNAMICS',30,14.8,'#2f8a3a')}if(at('end'))for(let k=0;k<5;k++)star(10+k*10,4+sin(T*3+k),1)}
 if(at('safe')){cad(30,GY,.46,kc('talk',[0,0],1,{c:'#d42a20'}));BX('#fff',14,2,32,12,.4);BX('#d42a20',14,2,32,3,0);txt('ONE RULE',30,4.2,1.4,'#fff');txt('THE ACTIVITY WILL BE STOPPED',30,8.6,1.05,'#14161c');txt('IF HORSEPLAY OCCURS.',30,11.4,1.05,'#14161c')}
 if(['pairs','palms','lose','q1'].includes(CURID)){const p=at('lose')&&s>=1?sin(T*2)*.2:0;[[22,1,1],[38,3,-1]].forEach(([x,k,d],i)=>{const lean=(at('palms')&&s>=2?sin(T*1.2+i*PI)*.06:0)+(i?p:-p);g.save();g.translate(x,GY);g.rotate(lean*d);cad(0,0,.4,kc('smile',[d,0],k,{c:SH[k]}));g.restore()});
  if(!at('pairs')||s>=2){L(CSK[1],.9,25,GY-11,29.6,GY-11.6);L(CSK[3],.9,35,GY-11,30.4,GY-11.6);O('#fff',30,GY-11.6,.7,.2)}
  if(at('pairs')){if(s>=1)lab('FIND A PARTNER',30,6,'#1d3f7a');if(s>=2)lab('SQUAT, FACE EACH OTHER',30,10.4,'#2f8a3a')}
  if(at('palms')){if(s>=1){L('#fff',.3,30,GY-13,30,GY-17);P('#fff',[[29.4,GY-17],[30.6,GY-17],[30,GY-18.2]],0);lab('FINGERS TO THE CEILING',30,6,'#1f6fb5')}if(s>=2)lab('SLOW MOTION',30,10.4,'#e2a83a')}
  if(at('lose')){if(s>=1){O('rgba(212,42,32,.3)',22,GY+1,2.4,0);lab('FEET MOVE, YOU LOSE',30,6,'#d42a20')}if(s>=2){const q=(T*.3)%1;lab('CHANGE PARTNERS',30,10.4,'#2f8a3a')}}}
 if(['lines','walk','fast','q2'].includes(CURID)){const n=5,walking=at('walk')||at('fast'),speed=at('fast')?(s>=2?.5:.3):.12,q=(T*speed)%1,wx=mix(4,58,q);
  /* the corridor seen from its end: two lines face each other, the walker comes down the middle */
  const showArms=!(at('lines')&&s<2),wq=walking?q:-1;const drawWalker=()=>{const d=wq,sc=.2+.22*d;cdt(30,GY-10+12*d,4,'grin',[0,0],sc)};let wd=false;
  for(let i=0;i<n;i++){const d=i/(n-1);if(walking&&!wd&&wq<d){drawWalker();wd=true}const sc=.2+.22*d,y=GY-10+12*d,off=5+11*d,near=walking?clamp(1-abs(d-wq)*4):0,up=at('fast')&&s>=2?abs(sin(T*8+i)):near;
   [[30-off,1],[30+off,-1]].forEach(([x,dir],j)=>{cdt(x,y,i+j*3,'smile',[dir,0],sc);if(showArms){const sx=x+dir*sc*3.6,sy=y-sc*21,a=-up*1.2,len=off-sc*2.6+1.2;L(CSK[(i+j)%5],sc*3.2,sx,sy,sx+dir*cos(a)*len,sy+sin(a)*len)}})}
  if(walking&&!wd)drawWalker();
  if(at('lines')){if(s>=1)lab('TWO LINES: A CORRIDOR',30,6,'#1d3f7a');if(s>=2)lab('OVERLAP A HAND WIDTH',30,10.4,'#2f8a3a')}
  if(at('walk')){const W3=['WALK THE CORRIDOR','ARMS RISE AND LOWER','JOIN THE END'];if(s>0)lab(W3[min(s,3)-1],30,6,['#1d3f7a','#e2a83a','#2f8a3a'][min(s,3)-1])}
  if(at('fast')){if(s>=1)lab('WALK, RUN, SPRINT',30,6,'#d42a20');if(s>=2)lab('ARMS CHOP UP AND DOWN',30,10.4,'#7a3fa0')}}}
const VIEWS={x:()=>{tent();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};FIT[id]=fitR([4,0,60,GY+6])});
Object.assign(FIT,{title:fitR([-20,-30,80,GY+20]),end:fitR([-20,-30,80,GY+20]),safe:fitR([8,0,52,GY+4]),pairs:fitR([12,2,48,GY+4]),palms:fitR([12,2,48,GY+4]),lose:fitR([12,2,48,GY+4]),lines:fitR([2,2,64,GY+5]),walk:fitR([2,2,64,GY+5]),fast:fitR([2,2,64,GY+5])});
const MOOD={};
