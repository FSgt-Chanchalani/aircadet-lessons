const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a mirror lake at dusk: what the leader says, and what the water shows they do ===== */
const WL=30;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
let CURID='title';
const ORDERS=['title','why','def','match','miss','habit','chain','think','q1','brain','poster','end'];
const at=id=>CURID===id,S_=()=>W.ST;
function lake(){BX(lg(0,-50,0,WL,'#2a2a5a','#f2a070'),-80,-80,260,WL+80,0);O('#ffcf8a',50,WL-2,6,0);P('#3a3a5a',[[-80,WL],[-30,WL-10],[10,WL-4],[50,WL-12],[100,WL-6],[180,WL],[180,WL+1],[-80,WL+1]],0);for(let k=0;k<20;k++){const x=-60+k*12;P('#2a3a3a',[[x,WL],[x+2,WL-6-(k%3)*2],[x+4,WL]],0)}
 BX(lg(0,WL,0,WL+40,'#d88a6a','#2a2a5a'),-80,WL,260,50,0);for(let k=0;k<30;k++){const y=WL+2+(k%8)*3,x=-60+(k*29)%200;L('rgba(255,255,255,.25)',.2,x+sin(T+k)*1,y,x+4+sin(T+k)*1,y)}O('rgba(255,207,138,.5)',50,WL+3,4,0)}
function dock(){BX('#8a6238',-2,WL-1.4,58,1.6,.3);for(let k=0;k<10;k++)L('#6a4a2a',.7,1+k*6,WL,1+k*6,WL+5)}
function person(x,m,lk,k,o={}){cad(x,WL-1.4,o.s||.46,kc(m,lk,k,o.c?{c:o.c}:{}));/* reflection */g.save();g.translate(0,2*(WL)+.4);g.scale(1,-1);g.globalAlpha=.4;cad(x+(o.rx||0),WL-1.4,o.s||.46,kc(o.rm||m,lk,k,o.c?{c:o.c}:{}));g.restore()}
function reflIcon(kind,x,y,ok){g.save();g.globalAlpha=.7;if(kind==='time'){O('#fff',x,y,2.4,.25);const h=ok?-PI/2:PI*.2;L(DARK,.3,x,y,x+cos(h)*1.6,y+sin(h)*1.6);L(DARK,.25,x,y,x,y-2)}if(kind==='face'){O('#ffcf24',x,y,2.2,.25);g.strokeStyle=DARK;g.lineWidth=.25;g.beginPath();ok?g.arc(x,y,1.2,.3,PI-.3):g.arc(x,y+1.8,1.2,PI+.3,-.3);g.stroke()}if(kind==='door'){BX('#8a6238',x-1.6,y-2.4,3.2,4.8,.25);L(ok?'#2f8a3a':'#d42a20',.4,x+2,y,x+5,y)}g.restore()}
function bub(x,y,t){const w=t.length*.66+3;RR('#fff',x-w/2,y-1.8,w,3.6,1,.3);P('#fff',[[x-1,y+1.6],[x-2,y+3.4],[x+.4,y+1.6]],.25);txt(t,x,y+.5,1.1,'#14161c')}
function stone(x,y,t,on,c){al(on?1:.25,()=>{g.fillStyle='#9aa4aa';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y,6,1.6,0,0,TAU);g.fill();g.stroke();if(on)pill(t,x,y-3,c,'#fff',.95)})}
function scene(){lake();dock();const s=S_();
 if(['title','why','def','habit','think','end','q1'].includes(CURID)){person(12,at('think')?'flat':'smile',[1,0],1,{c:'#1d3f7a'});if(at('think')){O('#fff',18,WL-17,3,.3);O('#fff',16,WL-13,.8,.2);txt('?',18,WL-16.3,2,'#1d3f7a')}}
 if(at('why')){lab('THE BASIS OF TRUST',40,6,'#1d3f7a');lab('WITHOUT IT...',40,10.6,'#d42a20')}
 if(at('def')){BX('#e9d6a8',30,0,26,16,.35);txt('INTEGRITY',43,4,1.6,'#1d3f7a');if(s>=1)txt('MORAL UPRIGHTNESS; HONESTY',43,8.6,.85,'#14161c');if(s>=2)txt('DOING THE RIGHT THING',43,12,.95,'#2f8a3a')}
 if(at('match')||at('miss')){const ok=at('match');person(12,'talk',[1,0],1,{c:'#1d3f7a',rm:ok?'smile':'flat'});const W3=[['BE ON TIME.','time'],['BE POSITIVE.','face'],['PUT OTHERS FIRST.','door']];W3.forEach(([t,k],i)=>{if(s>i){bub(26,4+i*5,t);reflIcon(k,20+i*7,WL+10,ok)}});if(s>=3){for(let k=0;k<3;k++)person(40+k*6,ok?'smile':(k%2?'flat':'smile'),[-1,0],k+2,{s:.32,rx:ok?0:(k%2?2:0)});lab(ok?'THE TEAM IS CONSISTENT':'SOME FOLLOW, SOME DON\'T',46,20,ok?'#2f8a3a':'#d42a20',.95)}}
 if(at('habit')){for(let k=0;k<6;k++){O('rgba(255,255,255,.5)',6+k*4,WL-.4,.6,0)}BX('#9aa4aa',30,2,28,10,.35);txt('"WE ARE WHAT WE',44,6,1.05,'#14161c');txt('REPEATEDLY DO."',44,9,1.05,'#14161c')}
 if(at('chain')||at('q1')){const C=[['INTEGRITY','#1d3f7a'],['TRUST','#1f6fb5'],['CONFIDENCE','#2f8a3a'],['RELATIONSHIPS','#e2a83a'],['LEADERSHIP','#d42a20']];C.forEach(([t,c],i)=>stone(30+i*10,WL+4+i*.0-i*1.4+((i%2)*1.2),t,at('q1')||i<=s,c));if(at('chain')){const k=min(s,4);person(30+k*10,'grin',[1,0],2,{s:.3,c:'#2f8a3a'})}}
 if(at('brain')){const B=[['HONESTY','#1f6fb5'],['FAIRNESS','#2f8a3a'],['TRUSTWORTHINESS','#e2a83a']];B.forEach(([t,c],i)=>{const x=18+i*13,y=8+sin(T*1.4+i)*1;L('#5f6873',.2,x,y-4,x,-6);O('#ffcf8a',x,y,1.8,.3);O('rgba(255,207,138,.3)',x,y,4,0);lab(t,x,y+4.4,c,.9)});person(8,'smile',[1,-.4],1,{c:'#1d3f7a'})}
 if(at('poster')){for(let k=0;k<5;k++)person(4+k*5,'grin',[0,0],k,{s:.34});BX('#fff',4,WL-24,22,8,.35);txt('INTEGRITY',15,WL-19.4,1.6,'#d42a20');lab('A HUMAN POSTER',36,10,'#1d3f7a')}
 if(at('end'))for(let k=0;k<4;k++)star(30+k*7,6+sin(T*3+k),.9)}
const VIEWS={x:()=>{lake();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};FIT[id]=fitR([0,0,56,WL+14])});
Object.assign(FIT,{title:fitR([-20,-20,80,WL+20]),chain:fitR([22,10,76,WL+10]),end:fitR([-20,-20,80,WL+20])});
const MOOD={};
