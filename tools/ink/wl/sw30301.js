const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a mountain expedition: camps on the leadership team model, six pieces of gear ===== */
const GY=40,SW=40,G0=90;
const GEAR=['c1','c2','c3','c4','c5','c6','op'];
const gx=id=>G0+GEAR.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const P6=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0','#e2733a','#3ab0b0'];
let CURID='title';
const ORDERS=['title','why','m1','m2','q1','c0','q2','c1','q3','c2','q4','c3','q5','c4','q6','c5','q7','c6','q8','op','q9','qe','end'];
const at=id=>CURID===id,S_=()=>W.ST;
function hiker(x,y,k,m='smile',lk=[1,0],s=.34,c='#2f8a3a'){BX(['#d42a20','#1f6fb5','#e2a83a'][k%3],x-(lk[0]>0?4.6:-1.6)*s*2,y-20*s,3.2*s*2,9*s,.25);cad(x,y,s,kc(m,lk,k,{c}))}
function tent(x,y,c,s=1){P(c,[[x-4*s,y],[x+4*s,y],[x,y-5*s]],.3);P('#fff',[[x-1*s,y],[x+1*s,y],[x,y-2.4*s]],.15)}
function flag(x,y,c){L('#5f6873',.3,x,y,x,y-6);P(c,[[x,y-6],[x+3,y-5.2],[x,y-4.4]],.15)}
function land(){BX(lg(0,-60,0,GY,'#5aa0e0','#e8f4fb'),-80,-80,520,GY+80,0);for(let k=0;k<6;k++){const x=((k*71+T*1.2)%460)-60;O('#fff',x,-24+k*4,2.8,0);O('#fff',x+3.4,-25+k*4,2.4,0)}
 P('#8a9ab0',[[-60,GY],[-10,0],[20,8],[40,-34],[60,-10],[90,6],[140,-8],[200,10],[260,-6],[330,6],[400,-4],[440,GY]],.35);P('#fff',[[30,-22],[40,-34],[50,-18],[44,-20],[40,-26],[34,-18]],.2);
 BX('#8cc46a',-80,GY,520,30,0);for(let k=0;k<50;k++){const x=-60+k*10;P('#3f8a4a',[[x,GY],[x+2,GY-5],[x+4,GY]],.2)}
 /* the trail of gear stations */L('#c9a46a',1.2,80,GY+2,G0+7*SW,GY+2)}
const CAMPS=[['YEAR 1: FOLLOWER',10,30],['YEAR 2: PEER LEADER',20,16],['YEARS 3-4: TEAM LEADER',30,2],['YEARS 5+: ACTIVITY LEADER',36,-14],['STAFF: ACTIVITY MANAGERS',40,-32]];
const GD={c1:['INTRAPERSONAL',['PERSONAL NEEDS','SELF-CONTROL','SELF-MANAGEMENT','SELF-IMPROVEMENT','POSITIVE IDENTITY']],c2:['INTERPERSONAL',['CADET COMMUNITY','OTHER CADETS','RESPECTFUL IN CONFLICT']],c3:['TEAMWORK',['STAGES','TEAM DYNAMICS','TEAM-BUILDING']],c4:['COMMUNICATION',['RECEIVE','INTERPRET','RESPOND']],c5:['APPLIED LEADERSHIP',['SET THE EXAMPLE','ASSIGNMENTS','SUPERVISE','TEAM-BUILDING','DEBRIEF','REPORT']],c6:['MENTORSHIP',['BEING MENTORED','BEING A MENTOR']],op:['YEAR THREE',['BE A MENTOR','A LEADERSHIP ASSIGNMENT']]};
function gearItem(id,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);
 if(id==='c1'){O('#fff',0,0,3,.35);O('#e9dcc0',0,0,2.4,.2);const a=sin(T*1.4)*.4;P('#d42a20',[[0,-2],[.6,0],[-.6,0]],.1);g.save();g.rotate(a);P('#d42a20',[[0,-2.2],[.5,0],[-.5,0]],.1);P('#1d3f7a',[[0,2.2],[.5,0],[-.5,0]],.1);g.restore()}
 if(id==='c2'){g.strokeStyle='#e2733a';g.lineWidth=.8;for(let k=0;k<3;k++){g.beginPath();g.ellipse(0,0,3-k*.6,1.8-k*.3,0,0,TAU);g.stroke()}}
 if(id==='c3')tent(0,2,'#2f8a3a',1);
 if(id==='c4'){BX('#14161c',-1.4,-2.6,2.8,5,.3);L('#14161c',.3,.8,-2.6,.8,-5);BX('#5af07a',-1,-1.8,2,1.2,0)}
 if(id==='c5'){BX('#fbf6e0',-3,-2,6,4,.3);L('#d42a20',.3,-2,1,0,-1,2,.4);L('#5f6873',.3,3.6,2,3.6,-4);P('#d42a20',[[3.6,-4],[5.6,-3.4],[3.6,-2.8]],.1)}
 if(id==='c6'){L('#e2733a',.4,-2,0,2,-1)}
 if(id==='op'){flag(-1.4,2,'#1f6fb5');flag(1.6,2,'#d42a20')}g.restore()}
function scene(){land();const s=S_();
 /* the camps on the mountain: the leadership team model */CAMPS.forEach(([t,x,y],i)=>{const on=!at('m1')||s>i;al(on?1:.2,()=>{tent(x,y,P6[i],.8);if(at('m1')||at('m2')||at('title')||at('why'))txt('',0,0,1)})});
 if(at('m1'))CAMPS.forEach(([t,x,y],i)=>{if(s>i)lab(t,x+4+t.length*.52,y-2,P6[i],.85)});
 if(at('m2')){L('rgba(255,255,255,.8)',.4,10,30,20,16,30,2,36,-14,40,-32);const q=(T*.15)%1;hiker(mix(10,30,q),mix(30,2,q),2,'smile',[1,0],.2);const M3=["IT'S FLUID",'MOVING UP MEANS MORE','TALK AND MENTOR'];if(s>0)lab(M3[min(s,3)-1],56,0,P6[min(s,3)-1])}
 if(at('q1'))lab('YEARS 3-4: TEAM LEADER',30+4+22*.52,0,'#2f8a3a',.85);
 /* the gear tarp (six competencies) */BX('#1f6fb5',G0-34,GY-3,30,4,.3);['c1','c2','c3','c4','c5','c6'].forEach((id,i)=>gearItem(id,G0-31+i*5,GY-1,.7));if(at('c0')||at('q2'))lab('SIX PIECES OF GEAR',G0-19,GY-10,'#14161c',.9);
 if(['why','title'].includes(CURID)){for(let k=0;k<3;k++)hiker(66+k*6,GY,k+1,'smile',[1,0]);if(at('why')){lab('KNOW WHERE YOU STAND',60,10,'#1d3f7a');lab("KNOW WHAT'S EXPECTED",60,14.6,'#2f8a3a')}}
 /* the gear stations along the trail */GEAR.forEach((id,i)=>{const x=gx(id),cur=at(id)||at(['q3','q4','q5','q6','q7','q8','q9'][i]);gearItem(id,x+8,GY-10,1.8);L('#8a6238',.5,x+8,GY,x+8,GY-6);txt(GD[id][0],x+8,GY-17,.9,'#14161c');
  if(cur||at('end')){const nh=id==='c6'?2:1;hiker(x+20,GY,2,'smile',[-1,0]);if(nh===2)hiker(x+28,GY,3,'smile',[-1,0],.3,'#1f6fb5');if(id==='c2'){g.strokeStyle='#e2733a';g.lineWidth=.4;g.beginPath();g.moveTo(x+21,GY-6);g.quadraticCurveTo(x+25,GY-3,x+29,GY-6);g.stroke();hiker(x+30,GY,3,'smile',[-1,0])}if(id==='c3'){tent(x+30,GY,'#2f8a3a',1.4)}if(id==='c4'){for(let k=0;k<3;k++){const q=(T*.6+k/3)%1;g.strokeStyle='rgba(31,111,181,'+(1-q)+')';g.lineWidth=.3;g.beginPath();g.arc(x+8,GY-14,2+q*8,-PI*.8,-PI*.2);g.stroke()}}}
  if(at(id)){GD[id][1].forEach((t,j)=>{if(s>j)lab(t,x+24,GY-34+j*4.2,P6[j],.85)})}});
 if(at('qe')||at('end')){for(let k=0;k<4;k++)star(40+k*6-8,-38+sin(T*3+k),.9);flag(40,-32,'#d42a20')}}
const VIEWS={x:()=>{land();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}}});
Object.assign(FIT,{title:fitR([-10,-40,90,GY+4]),why:fitR([-4,-30,80,GY+4]),m1:fitR([-4,-40,72,GY+4]),m2:fitR([-4,-40,76,GY+4]),q1:fitR([-10,-40,80,GY+4]),c0:fitR([G0-40,GY-28,G0,GY+4]),q2:fitR([G0-44,GY-30,G0+4,GY+4]),qe:fitR([-10,-44,G0+7*SW,GY+6]),end:fitR([-10,-44,G0+7*SW,GY+6])});
GEAR.forEach((id,i)=>{FIT[id]=fitR([gx(id)-2,GY-38,gx(id)+SW+2,GY+3]);const q=['q3','q4','q5','q6','q7','q8','q9'][i];FIT[q]=fitR([gx(id)-2,GY-30,gx(id)+SW+2,GY+3])});
const MOOD={};
