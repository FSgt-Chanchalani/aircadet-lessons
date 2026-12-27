const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a notebook of paper planes: messages fly from sender to receiver across the pages ===== */
const SW=40,FL=34;
const RS=['why','vn','hl','act','poor','ting','proc','bar','intra','dist','deliv','puz'];
const rx=id=>RS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.3)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const P5=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0'];
let CURID='title';
const ORDERS=['title','why','vn','q1','hl','act','poor','ting','q2','proc','q3','bar','intra','dist','deliv','puz','deb','end'];
const at=id=>CURID===id,S_=()=>W.ST;
function notebook(){BX('#7a5530',-80,-80,RS.length*SW+160,200,0);for(let k=0;k<30;k++)L('rgba(40,20,5,.2)',.3,-80,-70+k*8,RS.length*SW+80,-66+k*8);
 BX('rgba(0,0,0,.25)',-3,-6,RS.length*SW+6,50,0);BX('#fbf8ea',-4,-8,RS.length*SW+6,50,.4);for(let k=0;k<14;k++)L('rgba(31,111,181,.22)',.15,-4,-2+k*3,RS.length*SW+2,-2+k*3);for(let p=0;p<RS.length;p+=2){L('rgba(212,42,32,.4)',.2,p*SW+3,-8,p*SW+3,42);L('rgba(0,0,0,.12)',.4,(p+2)*SW-.5,-8,(p+2)*SW-.5,42)}
 for(let k=0;k<RS.length*5;k++){O('#7a5530',-2+k*8,-6,.7,0);g.strokeStyle='#9aa4aa';g.lineWidth=.4;g.beginPath();g.arc(-2+k*8,-7.4,1.2,PI*1.2,PI*1.9+PI*.9);g.stroke()}}
function plane(x,y,a=0,c='#fff',s=1){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);P(c,[[3,0],[-3,-1.6],[-2,0]],.3);P('#e9e4da',[[3,0],[-3,1.4],[-2,0]],.3);g.restore()}
function fly(x0,x1,y,p,arc=4,o={}){const x=mix(x0,x1,p),yy=y-sin(p*PI)*arc+(o.wob?sin(T*8)*1:0);plane(x,yy,(o.wob?sin(T*8)*.3:0)+(x1<x0?PI:0),o.c||'#fff');L('rgba(31,111,181,.35)',.2,x0,y,x,yy)}
const person=(x,m,lk,k,c)=>cad(x,FL,.38,kc(m,lk,k,{c:c||'#1d3f7a'}));
function scene(){notebook();const s=S_(),X=rx(CURID),q=(T*.25)%1;
 if(['title','end'].includes(CURID)){for(let k=0;k<4;k++)fly(10+k*30,40+k*30,10+k*4,(q+k*.25)%1,5)}
 if(at('why')){person(X+8,'talk',[1,0],1);person(X+32,'smile',[-1,0],3,'#2f8a3a');fly(X+11,X+29,FL-10,q,5);lab('IDEAS HAVE TO TRAVEL',X+20,4,'#1d3f7a');lab('BREAKS DOWN BARRIERS',X+20,8.6,'#2f8a3a',.95)}
 if(at('vn')||at('q1')){const X2=rx('vn');person(X2+6,'talk',[1,0],1);person(X2+34,'smile',[-1,0],3,'#2f8a3a');lab('SENDER',X2+6,FL+3,'#d42a20',.85);lab('RECEIVER',X2+34,FL+3,'#2f8a3a',.85);
  const T3=['VERBAL','NON-VERBAL','WRITTEN'];T3.forEach((t,i)=>{if(at('q1')||s>i){fly(X2+9,X2+31,6+i*7,(q+i*.33)%1,2,{c:['#fff','#ffe36a','#cfe3f4'][i]});lab(t,X2+20,2+i*7,P5[i],.85)}})}
 if(at('hl')){person(X+8,'talk',[1,0],1);person(X+32,s>=2?'smile':'flat',[-1,s>=2?0:.8],3,'#2f8a3a');fly(X+11,X+29,FL-10,q,4);if(s>=1){for(let k=0;k<3;k++){g.strokeStyle='rgba(31,111,181,.5)';g.lineWidth=.3;g.beginPath();g.arc(X+30,FL-12,2+k*1.4,PI*.7,PI*1.3);g.stroke()}lab('HEARING: SOUND ARRIVES',X+20,4,'#1f6fb5',.9)}if(s>=2)lab('LISTENING: PAY ATTENTION',X+20,8.6,'#2f8a3a',.9)}
 if(at('act')){person(X+8,'talk',[1,0],1);person(X+32,'smile',[-1,0],3,'#2f8a3a');fly(X+11,X+29,FL-10,q,4);const A=['REPEAT IT BACK','CONCENTRATE','ASK','SUPPORT FEELINGS'];A.forEach((t,i)=>{if(s>i)lab(t,X+20,2+i*4.4,P5[i],.85)})}
 if(at('poor')){person(X+8,'talk',[1,0],1);person(X+32,'flat',[0,-.8],3,'#2f8a3a');fly(X+11,X+22,FL-10,(q*.6)%1,4,{wob:1});const A=['PLANNING A REPLY','WANDERING MIND','INTERRUPTING','JUMPING TO CONCLUSIONS'];A.forEach((t,i)=>{if(s>i)lab(t,X+20,2+i*4.4,'#d42a20',.85)});if(s>=2){O('#fff',X+36,FL-16,2.4,.3);txt('🍕',X+36,FL-15.4,1,'#14161c')}}
 if(at('ting')){const H=[['HEART',(x,y)=>{O('#e85a9a',x-.7,y,1,.2);O('#e85a9a',x+.7,y,1,.2);P('#e85a9a',[[x-1.6,y+.3],[x+1.6,y+.3],[x,y+2]],.2)}],['MIND',(x,y)=>{O('#c0a0f0',x,y,1.8,.25)}],['EARS',(x,y)=>{g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.arc(x,y,1.6,PI*.6,PI*1.9);g.stroke()}],['EYES',(x,y)=>{g.fillStyle='#fff';g.beginPath();g.ellipse(x,y,2,1.1,0,0,TAU);g.fill();g.stroke();O(DARK,x,y,.5,0)}]];person(X+20,'smile',[0,0],3,'#2f8a3a');H.forEach(([t,f],i)=>{if(s>i){const x=X+6+(i%2)*28,y=8+floor(i/2)*12;f(x,y);lab(t,x,y+4.4,P5[i],.85);L('rgba(31,111,181,.3)',.2,x,y,X+20,FL-8)}})}
 if(at('proc')||at('q3')){const X2=rx('proc');person(X2+6,'talk',[1,0],1);person(X2+34,s>=3||at('q3')?'talk':'smile',[-1,0],3,'#2f8a3a');const R=['RECEIVE','INTERPRET','RESPOND'];R.forEach((t,i)=>{if(at('q3')||s>i)lab(t,X2+20,3+i*4.6,P5[i],.9)});fly(X2+9,X2+31,FL-10,q,4);if(s>=2||at('q3')){O('#fff',X2+36,FL-17,2.4,.3);txt('?',X2+36,FL-16.2,1.6,'#1d3f7a')}if(s>=3||at('q3'))fly(X2+31,X2+9,FL-14,(q+.5)%1,3,{c:'#ffe36a'})}
 if(at('bar')){person(X+8,'talk',[1,0],1);person(X+32,'smile',[-1,0],3,'#2f8a3a');BX('#9aa4aa',X+18,8,3,FL-8,.3);for(let k=0;k<6;k++)L('#7a8288',.2,X+18,10+k*4,X+21,12+k*4);fly(X+11,X+18,FL-12,clamp(q*1.4),4);lab('REAL',X+14,4,'#d42a20');lab('PERCEIVED',X+28,4,'#7a3fa0')}
 if(at('intra')){person(X+8,'talk',[1,0],1);person(X+32,'flat',[-1,0],3,'#2f8a3a');const I=['STRESS, EMOTION','MISINTERPRETATION','CLOSED-MINDEDNESS'];I.forEach((t,i)=>{if(s>i){for(let k=0;k<6;k++)L('#14161c',.15,X+30+sin(k*2.3+i)*3,FL-18-i*3+cos(k*1.7)*1.4,X+30+sin(k*2.3+i+1)*3,FL-18-i*3+cos(k*1.7+1)*1.4);lab(t,X+18,4+i*4.4,P5[i],.85)}});fly(X+11,X+26,FL-10,q,4)}
 if(at('dist')){person(X+8,'talk',[1,0],1);person(X+32,'flat',[0,0],3,'#2f8a3a');if(s>=1){for(let k=0;k<4;k++)star(X+18+k*3,12+sin(T*3+k)*2,.7);lab('VISUAL',X+20,4,'#e2a83a')}if(s>=2){for(let k=0;k<4;k++){const q2=(T+k/4)%1;al(1-q2,()=>txt('♪',X+22+q2*4,24-q2*8,1.2,'#7a3fa0'))}lab('AUDITORY',X+20,8.6,'#7a3fa0')}fly(X+11,X+29,FL-10,q,4,{wob:s>=1})}
 if(at('deliv')){person(X+8,'talk',[1,0],1);person(X+32,'flat',[-1,0],3,'#2f8a3a');if(s>=1)lab('LANGUAGE',X+20,4,'#d42a20');if(s>=2)lab('MIXED MESSAGES',X+20,8.4,'#1f6fb5');if(s>=3){for(let k=0;k<6;k++)plane(X+20+sin(T*2+k)*6,18+cos(T*2+k*1.3)*4,k,'#fff',.8);lab('OVERLOAD',X+20,12.8,'#e2a83a')}else fly(X+11,X+29,FL-10,q,4)}
 if(at('puz')||at('deb')){const X2=rx('puz');cad(X2+16,FL,.38,kc(s>=2||at('deb')?'talk':'talk',[-1,0],1,{c:'#1d3f7a'}));cad(X2+24,FL,.38,kc(s>=3||at('deb')?'talk':'flat',[1,0],3,{c:'#2f8a3a'}));for(let k=0;k<4;k++)BX(['#ffcf24','#cfe3f4','#c8f0c0','#ffc8d0'][k],X2+28+(k%2)*3,FL-12+floor(k/2)*3,2.6,2.6,.2);BX('#fff',X2+4,FL-14,6,8,.25);
  const R=['ROUND 1: ONLY A TALKS','ROUND 2','ROUND 3: BOTH TALK'];if(at('puz')&&s>0)lab(R[min(s,3)-1],X2+20,4,P5[min(s,3)-1]);if(at('deb'))lab('WHAT GOT IN THE WAY?',X2+20,4,'#1d3f7a')}}
const VIEWS={x:()=>{notebook();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};if(RS.includes(id))FIT[id]=fitR([rx(id),-2,rx(id)+SW,FL+5])});
Object.assign(FIT,{title:fitR([-6,-10,124,44]),q1:FIT.vn,q2:fitR([rx('hl'),-4,rx('ting')+SW,FL+5]),q3:FIT.proc,deb:FIT.puz,end:fitR([-6,-10,RS.length*SW+4,44])});
const MOOD={};
