const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== the greenhouse: a team grows like a plant when its needs are met ===== */
const GY=40;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.45)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
let CURID='title';
const ORDERS=['title','why','n1','n2','q1','act','e1','e2','e3','talk','q2','end'];
const at=id=>CURID===id,S_=()=>W.ST;
const GROW={title:.2,why:.3,n1:.45,n2:.6,q1:.65,act:.7,e1:.78,e2:.86,e3:.94,talk:1,q2:1,end:1};
function house(){BX('#4a6a4a',-80,-80,260,200,0);BX(lg(0,-30,0,GY,'#cfe8d8','#eef8f0'),-6,-20,72,60,0);P('#cfe8d8',[[-6,-20],[30,-34],[66,-20]],0);
 g.strokeStyle='#5f6873';g.lineWidth=.5;for(let k=0;k<=8;k++){L('#5f6873',.4,-6+k*9,-20,-6+k*9,GY)}L('#5f6873',.6,-6,-20,30,-34,66,-20);for(let k=0;k<4;k++)L('#5f6873',.3,-6,-10+k*12,66,-10+k*12);
 for(let k=0;k<5;k++){g.save();g.globalAlpha=.12;g.fillStyle='#fff6c0';g.beginPath();g.moveTo(10+k*12,-30);g.lineTo(4+k*12,GY);g.lineTo(12+k*12,GY);g.closePath();g.fill();g.restore()}
 BX('#8a6238',-80,GY,260,30,0);for(let k=0;k<6;k++){BX('#a8743f',-4+k*12,GY-6,8,6,.3);for(let j=0;j<3;j++){const x=-2+k*12+j*2.4;L('#3f8a4a',.5,x,GY-6,x,GY-9-(j%2));O('#5aa04a',x,GY-9.4-(j%2),.8,.15)}}}
function plant(p){/* the team: a plant whose leaves are team members */const x=30,base=GY-6;BX('#b0443a',x-6,base,12,6,.35);BX('#8a4a32',x-6.6,base-1,13.2,1.4,.3);const h=8+p*26;L('#3f8a4a',1,x,base,x+sin(T*.8)*.6,base-h);
 const n=floor(3+p*6);for(let i=0;i<n;i++){const y=base-4-i*(h-6)/n,d=i%2?1:-1,len=4+p*3;g.save();g.translate(x,y);g.rotate(d*(.5+sin(T+i)*.05));g.fillStyle='#5aa04a';g.strokeStyle=DARK;g.lineWidth=.25;g.beginPath();g.ellipse(d*len/2,0,len/2,1.4,0,0,TAU);g.fill();g.stroke();g.restore();const fx=x+d*(len+.6),fy=y-d*.6;O(CSK[i%5],fx+d*1.4,fy-1.6,1.3,.25)}
 if(p>=.9)for(let k=0;k<4;k++){const a=k/4*TAU+T*.2;O(['#ff8aa0','#ffcf24','#ff8a3a','#c0a0f0'][k],x+cos(a)*3,base-h+sin(a)*2,1.3,.25);O('#ffcf24',x+cos(a)*3,base-h+sin(a)*2,.4,0)}}
function gardener(x,m='smile',lk=[1,0]){cad(x,GY,.42,kc(m,lk,1,{c:'#2f8a3a'}));BX('#e9dcc0',x-2.4,GY-9,4.8,5,.2)}
function can(x,y,on){P('#9aa4aa',[[x-2,y-2],[x+2,y-2],[x+2,y+2],[x-2,y+2]],.3);L('#9aa4aa',.6,x+2,y-1,x+5,y-3);if(on)for(let k=0;k<4;k++){const q=(T*1.4+k/4)%1;O('#6ad0ff',x+5+q*2,y-3+q*6,.25,0)}}
function scene(){house();plant(GROW[CURID]);const s=S_();
 gardener(46,['n1','n2','e1','e2','e3'].includes(CURID)?'talk':'smile',[-1,0]);
 if(at('why')){lab('HELP PEOPLE GROW',30,-14,'#2f8a3a');lab('AN EFFECTIVE TEAM LEADER',30,-10,'#1d3f7a',.95)}
 if(at('n1')){if(s>=1){for(let k=0;k<4;k++)O('#6a4a2a',27+k*2,GY-7,.6,0);lab('ACCEPTANCE BY THE TEAM',30,-14,'#e2a83a',.95)}if(s>=2)lab('UNDERSTOOD BY LEADERS',30,-9.6,'#1f6fb5',.95)}
 if(at('n2')){if(s>=1){O('#ffcf24',20,-20,3,.3);for(let k=0;k<8;k++){const a=k/8*TAU;L('#ffcf24',.4,20+cos(a)*4,-20+sin(a)*4,20+cos(a)*5.4,-20+sin(a)*5.4)}lab('APPROVAL',20,-13,'#e2a83a')}if(s>=2){lab('NEW TASKS AND ROLES',40,-13,'#2f8a3a',.95)}}
 if(at('act')){[['GOOD LEADERSHIP','#d42a20',4],['COMMUNICATION','#1f6fb5',30],['SUPERVISION','#2f8a3a',56]].forEach(([t,c,x])=>{BX(c,x-6,-4,12,4,.3);txt(t,x,-1.4,.75,'#fff')})}
 if(at('e1')){const E=['LEAD BY EXAMPLE',"THE TEAM'S NEEDS FIRST",'CULTURAL AND GENDER DIFFERENCES'];E.forEach((t,i)=>{if(s>i)lab(t,24,-16+i*5.2,'#d42a20',.9)});can(52,GY-12,s>=1)}
 if(at('e2')){const E=['SAY WHAT IS EXPECTED','EXPLAIN CHANGES','ASK, DON\'T JUST ORDER','CONCRETE EXAMPLES'];E.forEach((t,i)=>{if(s>i){lab(t,24,-16+i*5.2,'#1f6fb5',.9)}});L('#8a6a3a',.4,38,GY-6,38,GY-11);BX('#fff',35,GY-14,6,3,.25);txt('WATER',38,GY-12,.6,'#1f6fb5')}
 if(at('e3')){const E=['A SAFE PLACE','NO OVER-SUPERVISION','RECOGNIZE GOOD WORK'];E.forEach((t,i)=>{if(s>i)lab(t,24,-16+i*5.2,'#2f8a3a',.9)});if(s>=3)star(30,-26,1.2)}
 if(at('talk')){for(let k=0;k<3;k++)cad(4+k*6,GY,.36,kc(k===floor(T/3)%3?'talk':'smile',[1,0],k+2));lab('IN A CIRCLE',12,-14,'#1d3f7a')}
 if(at('end'))for(let k=0;k<5;k++)star(14+k*8,-24+sin(T*3+k),1)}
const VIEWS={x:()=>{house();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};FIT[id]=fitR([4,-22,56,GY+2])});
Object.assign(FIT,{title:fitR([-10,-36,70,GY+4]),act:fitR([-8,-22,68,GY+2]),talk:fitR([-4,-22,56,GY+2]),end:fitR([-10,-36,70,GY+4])});
const MOOD={};
