const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a puppet theatre play in three acts ===== */
const PB=30;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
let CURID='title';
const ORDERS=['title','why','what','nv','srr','q1','styles','q2','istat','body','listen','q3','qe','end'];
const ACT={title:1,why:1,what:1,nv:1,srr:1,q1:1,styles:2,q2:2,istat:3,body:3,listen:3,q3:3,qe:3,end:3};
const st=()=>W.ST;
function puppet(x,m,lk,k,c,bob=1,s=.5){const y=PB+5.4+sin(T*3*bob+x)*.5*bob;cad(x,y,s,kc(m,lk,k,{c}))}
function bubble(x,y,t,o={}){const w=o.w||t.length*.68+3.4,h=o.h||4.6;if(o.burst){const p=[];for(let k=0;k<20;k++){const a=k/20*TAU,r=k%2?1:.8;p.push([x+cos(a)*w/2*r,y+sin(a)*h/2*r])}P(o.c||'#fff',p,.3)}else{g.fillStyle=o.c||'#fff';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y,w/2,h/2,0,0,TAU);g.fill();g.stroke();P(o.c||'#fff',[[x+(o.tx||-1)*1,y+h/2-.6],[x+(o.tx||-1)*2.6,y+h/2+1.8],[x+(o.tx||-1)*-.4,y+h/2-.4]],.25)}txt(t,x,y+.5,o.sz||1.1,o.tc||'#14161c')}
function backdrop(a){g.save();g.beginPath();g.rect(6,4,48,PB-4);g.clip();if(a===1){BX(lg(0,4,0,30,'#8fcaf0','#d6eefb'),6,4,48,26,0);for(let k=0;k<4;k++){BX(['#e9dcc0','#d8c8a8','#f0e0c0','#d0c0a0'][k],10+k*11,16-(k%2)*3,8,14,.3);P('#b0443a',[[9+k*11,16-(k%2)*3],[19+k*11,16-(k%2)*3],[14+k*11,12-(k%2)*3]],.3)}O('#fff3b0',46,9,2.4,0)}
 if(a===2){BX(lg(0,4,0,30,'#1b2550','#4a4a8a'),6,4,48,26,0);for(let k=0;k<14;k++)O('#fff',8+k*3.4,6+((k*7)%5)*1.6,.2,0);O('#f4f0d8',44,9,2.2,0);P('#2a3a50',[[6,30],[14,20],[22,26],[32,18],[44,25],[54,20],[54,30]],0)}
 if(a===3){BX(lg(0,4,0,30,'#f2b880','#fbe6c0'),6,4,48,26,0);O('#ffcf24',30,24,6,0);for(let k=0;k<8;k++){const an=PI+k/7*PI;L('#ffcf24',.5,30+cos(an)*7,24+sin(an)*7,30+cos(an)*10,24+sin(an)*10)}P('#8cc46a',[[6,30],[20,24],[40,26],[54,22],[54,30]],0)}g.restore()}
function booth(open){/* the booth frame, curtains, playboard */BX('#8a5a32',0,-2,60,6,.4);BX('#a8743f',2,-1,56,3,.25);for(let k=0;k<7;k++)O('#ffcf24',6+k*8,.5,.6,.15);
 const cw=open?6:24;P('#b0202a',[[6,4],[6+cw,4],[6+cw*.8,PB],[6,PB]],.35);P('#b0202a',[[54,4],[54-cw,4],[54-cw*.8,PB],[54,PB]],.35);for(let k=0;k<4;k++){L('#d43a3a',.3,8+k*cw/4,5,7+k*cw/4*.9,PB-1);L('#d43a3a',.3,52-k*cw/4,5,53-k*cw/4*.9,PB-1)}
 BX('#8a5a32',0,4,6,PB+20,.4);BX('#8a5a32',54,4,6,PB+20,.4);BX('#a8743f',0,PB,60,20,.4);for(let k=0;k<5;k++)BX('#8a5a32',3+k*11.6,PB+3,9,13,.3);BX('#ffcf24',0,PB,60,1.2,.25)}
function hall(){BX('#3a2a4a',-80,-80,260,200,0);for(let k=0;k<12;k++)BX('#4a3a5a',-80+k*22,-80,2,200,0);BX('#5a3a2a',-80,PB+20,260,40,0);for(let k=0;k<8;k++){const x=-6+k*10;O('#14161c',x,PB+26,2.4,0);O(CHR[k%5],x,PB+24.6,2,0)}}
function actSign(a){L('#8a6238',.5,66,PB+20,66,PB+4);BX('#fff',61,PB-4,10,8,.35);txt('ACT',66,PB-.6,1.1,'#14161c');txt(String(a),66,PB+2.8,2.4,'#d42a20')}
function scene(){hall();const a=ACT[CURID],s=st(),open=CURID!=='title';backdrop(a);
 const P_=(x,m,lk,k,c,b,sc)=>puppet(x,m,lk,k,c,b,sc);
 if(CURID==='title'){}
 if(CURID==='why'){P_(16,'talk',[1,0],1,'#d42a20');P_(30,'smile',[-1,0],2,'#1f6fb5');P_(42,'smile',[-1,0],3,'#2f8a3a');bubble(22,10,'LET\'S FIX THIS',{tx:-1})}
 if(CURID==='what'){P_(16,'talk',[1,0],1,'#d42a20');P_(44,'smile',[-1,0],3,'#2f8a3a');const I=['💭','✉','♥','★'];for(let k=0;k<4;k++){const q=(T*.35+k/4)%1;const x=mix(20,40,q),y=12-sin(q*PI)*5;al(sin(q*PI),()=>{O('#fff',x,y,1.6,.25);txt(['T','M','F','I'][k],x,y+.5,1.2,['#1f6fb5','#d42a20','#e85a9a','#e2a83a'][k])})}}
 if(CURID==='nv'){P_(18,s>=4?'grin':'smile',[1,0],1,'#d42a20',1,.56);P_(42,'smile',[-1,0],3,'#2f8a3a',1,.56);if(s>=1){L('rgba(31,111,181,.7)',.3,21,15.4,39,15.4);lab('EYE CONTACT',30,9,'#1f6fb5')}if(s>=2)lab('FACE THEM, LEAN IN',18,6,'#2f8a3a',.95);if(s>=3){for(let k=0;k<3;k++)L('#e2733a',.3,23,20+k*1.4,25.6,19+k*1.4);lab('GESTURES',30,24,'#e2733a',.95)}if(s>=5){for(let k=0;k<3;k++){g.strokeStyle='rgba(122,63,160,.7)';g.lineWidth=.3;g.beginPath();g.arc(21,17,2+k*1.2,-.5,.5);g.stroke()}lab('STEADY VOICE',42,6,'#7a3fa0',.95)}}
 if(CURID==='srr'){P_(14,s>=1?'talk':'smile',[1,0],1,'#d42a20');P_(46,s>=3?'talk':'smile',[-1,0],3,'#2f8a3a');if(s>=1){const q=s>=2?1:sm(clamp(W.SE/1.6));const x=mix(18,40,q);BX('#fff',x-2,13,4,2.8,.25);L(DARK,.2,x-2,13,x,14.6,x+2,13);lab('SEND',18,7,'#d42a20')}if(s>=2){bubble(44,7,'',{w:6,h:4,tx:1});txt('?!',44,7.6,1.4,'#1f6fb5');lab('RECEIVE',36,24,'#1f6fb5')}if(s>=3){O('#2f8a3a',30,9,1.6,.3);L('#fff',.4,29.2,9,29.8,9.7,30.9,8.4);lab('RESPOND',44,24,'#2f8a3a')}}
 if(['q1','q2','q3','qe'].includes(CURID)){P_(16,'smile',[1,0],1,'#d42a20');P_(30,'smile',[0,0],2,'#1f6fb5');P_(44,'smile',[-1,0],3,'#2f8a3a');bubble(30,8,'?',{w:5,h:5,sz:2.4,tc:'#d42a20'})}
 if(CURID==='styles'){const S3=[['AGGRESSIVE','#d42a20','talk',[1,0],'DO IT NOW!',{burst:1,c:'#ffd0c8'}],['PASSIVE','#9aa4aa','flat',[0,.8],'um... ok...',{c:'#eee'}],['ASSERTIVE','#2f8a3a','smile',[-1,0],'I\'D LIKE HELP',{}]];S3.forEach(([t,c,m,lk,line,o],i)=>{const on=s>i;al(on?1:.25,()=>{P_(14+i*16,m,lk,i+1,c,i===0?2:i===1?.3:1);if(on){bubble(14+i*16,9-(i%2)*2,line,Object.assign({w:12,sz:.9},o));lab(t,14+i*16,25,c,.9)}})})}
 if(CURID==='istat'){P_(18,'smile',[1,0],2,'#2f8a3a',1,.56);P_(44,'smile',[-1,0],4,'#1f6fb5');const L4=["I'D LIKE...","I'D APPRECIATE...",'I THINK...','I FEEL...'];L4.forEach((t,i)=>{if(s>i)bubble(32+(i%2)*6,7+i*4.4,t,{w:15,sz:.95,c:['#fff','#ffe9a8','#cfe3f4','#ffd0e0'][i]})})}
 if(CURID==='body'){P_(30,'smile',[0,0],2,'#2f8a3a',.6,.62);const B4=[['EYE CONTACT',16,8],['UPRIGHT',44,8],['OPEN GESTURES',16,20],['STEADY VOICE',44,20]];B4.forEach(([t,x,y],i)=>{if(s>i){lab(t,x,y,['#1f6fb5','#2f8a3a','#e2733a','#7a3fa0'][i],.95);L('rgba(20,22,28,.3)',.2,x+(x<30?5:-5),y,30+(x<30?-3:3),y+4)}})}
 if(CURID==='listen'){P_(18,'talk',[1,0],1,'#d42a20');P_(42,s>=4?'smile':'smile',[-1,0],3,'#2f8a3a');const L4=[['REPEAT IT BACK','#1f6fb5'],['CONCENTRATE','#2f8a3a'],['ASK','#e2a83a'],['FEELINGS, SILENCE','#e85a9a']];L4.forEach(([t,c],i)=>{if(s>i)lab(t,42,6+i*3.8,c,.9)});if(s>=1)bubble(30,10,'SO YOU MEAN...',{w:12,sz:.85,tx:1})}
 if(CURID==='end'){for(let k=0;k<3;k++)P_(16+k*14,'grin',[0,0],k+1,['#d42a20','#1f6fb5','#2f8a3a'][k],2);for(let k=0;k<5;k++)star(10+k*10,8+sin(T*3+k),1)}
 booth(open);actSign(a);
 if(CURID==='title'||CURID==='end'){/* the audience claps */for(let k=0;k<8;k++){const x=-6+k*10;if(CURID==='end'){const u=abs(sin(T*8+k))*1.4;O(CSK[k%5],x-1.6,PB+22.6-u,.6,.15);O(CSK[k%5],x+1.6,PB+22.6-u,.6,.15)}}}}
const VIEWS={x:()=>{hall();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};FIT[id]=fitR([4,2,58,PB+2])});
FIT.title=fitR([-10,-4,72,PB+28]);FIT.end=fitR([-10,-4,72,PB+28]);FIT.why=fitR([0,-2,72,PB+10]);FIT.q1=fitR([-4,-4,72,PB+18]);FIT.q2=FIT.q1;FIT.q3=FIT.q1;FIT.qe=FIT.q1;FIT.nv=fitR([8,3,52,PB+1]);FIT.istat=fitR([8,2,54,PB+1]);FIT.body=fitR([8,2,52,PB+1]);
const MOOD={};
