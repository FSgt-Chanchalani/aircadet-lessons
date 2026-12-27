const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a building site: the team leader supervises the whole build, and it becomes the squadron ===== */
const GY=40,BX0=40,BW_=50;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const P8=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0','#e2733a','#3ab0b0','#a0306a'];
let CURID='title';
const ORDERS=['title','why','purp','micro','q1','when','rA','rB','q2','d1','sq','d2','end'];
const at=id=>CURID===id,S_=()=>W.ST;
const PROG={title:.1,why:.15,purp:.25,micro:.3,q1:.35,when:.45,rA:.55,rB:.7,q2:.8,d1:.85,sq:1,d2:1,end:1};
function worker(x,k,m='smile',lk=[0,0],s=.34,o={}){cad(x,GY,s,kc(m,lk,k,{c:o.c||'#1f6fb5'}));g.fillStyle=o.hat||'#ffcf24';g.strokeStyle=DARK;g.lineWidth=.25;g.beginPath();g.arc(x,GY-28.6*s,4.8*s,PI,TAU);g.closePath();g.fill();g.stroke();BX(o.hat||'#ffcf24',x-5.6*s,GY-28.8*s,11.2*s,.9*s,.2);if(o.vest){BX('#ff8a2a',x-3.4*s,GY-20*s,6.8*s,9*s,.2);L('#fff',.25,x-3.4*s,GY-16*s,x+3.4*s,GY-16*s)}}
function leader(x,m='smile',lk=[1,0]){worker(x,1,m,lk,.38,{hat:'#fff',vest:1});BX('#8a6238',x+1.6,GY-9,2.6,3.2,.2);BX('#fff',x+1.9,GY-8.6,2,2.4,.1)}
function site(){BX(lg(0,-40,0,40,'#7fc4f0','#e8f4fb'),-80,-80,260,120,0);for(let k=0;k<4;k++){const x=((k*53+T*1.2)%200)-60;O('#fff',x,-14+k*3,2.6,0);O('#fff',x+3,-15+k*3,2.2,0)}
 BX('#c9a46a',-80,GY,260,30,0);for(let k=0;k<30;k++)O('#b8935a',-70+k*8,GY+3+(k%3)*2,.5,0);
 /* crane */L('#e2a83a',1,100,GY,100,-16);for(let k=0;k<11;k++)L('#e2a83a',.3,99,GY-k*5,101,GY-k*5-5);L('#e2a83a',1,70,-16,112,-16);const hk=74+sin(T*.4)*6;L('#5f6873',.25,hk,-16,hk,-2);BX('#8a6238',hk-3,-2,6,1.4,.25);
 /* fence */for(let k=0;k<6;k++){L('#ff8a2a',.5,-6+k*6,GY,-6+k*6,GY-5)}L('#ff8a2a',.4,-6,GY-4,24,GY-4);L('#fff',.4,-6,GY-2.6,24,GY-2.6)}
function building(p,full){/* grows from footings to the finished squadron */BX('#9aa4aa',BX0-1,GY-1.4,BW_+2,1.4,.3);const fl=3,fh=12;const levels=p*fl;
 for(let i=0;i<fl;i++){const vis=clamp(levels-i);if(vis<=0)break;const y=GY-1.4-(i+1)*fh;al(1,()=>{for(let k=0;k<=5;k++)L('#b0443a',.8,BX0+k*BW_/5,GY-1.4-i*fh,BX0+k*BW_/5,GY-1.4-i*fh-fh*vis);if(vis>=1)BX('#9aa4aa',BX0-1,y-1,BW_+2,1.4,.3)})}
 if(full){BX('#e9dcc0',BX0,GY-37.4,BW_,36,.4);P('#b0443a',[[BX0-3,GY-37.4],[BX0+BW_+3,GY-37.4],[BX0+BW_/2,GY-46]],.35);L('#5f6873',.4,BX0+BW_/2,GY-46,BX0+BW_/2,GY-54);P('#d42a20',[[BX0+BW_/2,GY-54],[BX0+BW_/2+6,GY-53],[BX0+BW_/2,GY-51.6]],.2);maple(BX0+BW_/2+2.8,GY-52.8,.1,'#fff')}}
const SQ=[['STAIRWAYS',(x,y)=>{for(let k=0;k<5;k++)BX('#a8743f',x+k*1.6,y-k*1.6,1.8,k*1.6+1.6,.15)}],['DOORWAYS',(x,y)=>{BX('#8a6238',x+2,y-8,4,8,.25)}],['HALLWAYS',(x,y)=>{BX('#cfe3f4',x,y-2,10,2,.15)}],['CLASSROOMS',(x,y)=>{BX('#fff',x+1,y-8,7,4,.2);for(let k=0;k<3;k++)BX('#a8743f',x+1+k*2.6,y-2,2,.6,.1)}],['THE CANTEEN',(x,y)=>{BX('#d42a20',x+1,y-5,8,1,.2);O('#ffcf24',x+3,y-6,.8,.15);O('#fff',x+6,y-6,.8,.15)}],['PARADE SQUARE',(x,y)=>{BX('#9aa4aa',x,y-1,10,1,.15)}]];
function scene(){site();const s=S_(),p=PROG[CURID],full=p>=1;building(p,full);
 if(full){/* the finished squadron, cut open */const rooms=[[BX0+2,GY-26],[BX0+18,GY-26],[BX0+34,GY-26],[BX0+2,GY-14],[BX0+18,GY-14],[BX0+34,GY-14]];L('#b0443a',.4,BX0,GY-25,BX0+BW_,GY-25);L('#b0443a',.4,BX0,GY-13,BX0+BW_,GY-13);
  SQ.forEach(([t,f],i)=>{const [x,y]=rooms[i],on=!at('sq')||s>i;al(on?1:.2,()=>{f(x+2,y+11);txt(t,x+7,y+2.4,.8,'#14161c')});if(at('sq')&&s===i+1)O('rgba(255,207,36,.35)',x+7,y+6,7,0)})}
 /* the crew at work */const cr=[[8,2],[16,3],[26,4]];if(!full||at('end'))cr.forEach(([x,k],i)=>worker(x+(at('micro')?0:sin(T+i)*.4),k,'smile',[1,0]));
 const LX=at('micro')?10:34;if(!['sq','d2'].includes(CURID))leader(LX,['purp','rA','rB','micro'].includes(CURID)?'talk':'smile',[-1,0]);
 if(at('purp')){const P3=[['PROTECTION','#d42a20'],['SUPPORT','#1f6fb5'],['QUALITY ASSURANCE','#2f8a3a']];P3.forEach(([t,c],i)=>{if(s>i)lab(t,18,6+i*4.6,c)});if(s>=3){BX('#ffcf24',22,GY-12,6,1,.2);O('#5af07a',25,GY-11.6,.4,0)}}
 if(at('micro')){g.strokeStyle='#d42a20';g.lineWidth=.6;g.beginPath();g.arc(9,GY-8,8,0,TAU);g.stroke();L('#d42a20',.6,3.4,GY-13.6,14.6,GY-2.4);lab("DON'T HOVER",18,8,'#d42a20')}
 if(at('when')){BX('#fff',-4,0,36,12,.3);['FOOTINGS','WALLS','ROOF'].forEach((t,i)=>{BX(P8[i],-2+i*11,4,10,3,.2);txt(t,3+i*11,9.4,.8,'#14161c')});const q=(T*.1)%1;L('#d42a20',.4,-2+q*33,2,-2+q*33,11);lab('THE ENTIRE TASK',14,-4,'#1d3f7a')}
 const R=at('rA')?['SAFETY','WELL-BEING','ENCOURAGE','ADJUST']:at('rB')?['CONTROL','CORRECT ERRORS','REPORT MISCONDUCT','COMPLETION']:null;if(R)R.forEach((t,i)=>{if(s>i)lab(t,18,5+i*4.4,P8[i+(at('rB')?4:0)])});
 if(at('rA')&&s>=2){BX('#9cc8ea',20,GY-6,2,3,.2)}if(at('rB')&&s>=4){P('#2f8a3a',[[BX0+BW_/2,GY-38],[BX0+BW_/2+5,GY-37],[BX0+BW_/2,GY-36]],.2)}
 if(at('d1')||at('d2')){BX('#e9dcc0',-6,GY-12,20,12,.35);BX('#bfe0f2',-3,GY-9,6,4,.2);for(let k=0;k<3;k++)worker(18+k*6,k+2,k===floor(T/3)%3?'talk':'smile',[-1,0]);const D=at('d1')?['EFFECTIVE SUPERVISOR?','MOST IMPORTANT?','USED THE LEAST?','EXAMPLES?']:['THESE AREAS','THE REST OF THE BUILDING?','ENCOURAGE?','REPORT?'];if(s>0)lab(D[min(s,4)-1],16,8,P8[min(s,4)-1])}
 if(at('end')){BX('#d42a20',BX0+6,GY-8,BW_-12,.8,0);for(let k=0;k<5;k++)star(BX0+5+k*10,GY-60+sin(T*3+k),1)}}
const VIEWS={x:()=>{site();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};FIT[id]=fitR([-6,2,44,GY+3])});
Object.assign(FIT,{title:fitR([-10,-20,114,GY+6]),why:fitR([-10,-20,114,GY+6]),micro:fitR([-4,-2,34,GY+3]),sq:fitR([BX0-4,GY-56,BX0+BW_+4,GY+3]),end:fitR([-10,-20,114,GY+6]),when:fitR([-6,-6,44,GY+3]),q1:fitR([-6,0,60,GY+3]),q2:fitR([-6,-10,92,GY+3]),d1:fitR([-8,2,40,GY+3]),d2:fitR([-8,-16,92,GY+3])});
const MOOD={};
