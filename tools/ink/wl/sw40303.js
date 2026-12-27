const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a rocket launch from pad to orbit: boosters and the main engine ===== */
const GND=200,RX=40;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const P7=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0','#e2733a','#3ab0b0'];
let CURID='title';
const ORDERS=['title','why','act','ext','int','quote','ex','q1','when','how','talk','end'];
const at=id=>CURID===id,S_=()=>W.ST;
function flame(x,y,s=1,big=1){const f=sin(T*20)*.4;P('#ff6a2a',[[x-1.6*s,y],[x,y+(6+f)*s*big],[x+1.6*s,y]],.25);P('#ffcf24',[[x-.8*s,y],[x,y+(3.4-f)*s*big],[x+.8*s,y]],0)}
function rocket(x,y,o={}){/* y is the base of the rocket */const b=o.boost!==false,eng=o.engine;
 if(b){[-1,1].forEach(d=>{const bx=x+d*4.6,by=y+(o.drop?o.drop*(1+d*.1):0),ba=o.drop?d*o.drop*.04:0;g.save();g.translate(bx,by);g.rotate(ba);BX('#e9e4da',-1.4,-16,2.8,16,.3);P('#d42a20',[[-1.4,-16],[1.4,-16],[0,-19]],.25);if(o.icons){O('#ffcf24',0,-11,.9,.2);txt(['A+','★'][d<0?0:1],0,-10.6,.8,'#14161c')}if(o.bfire)flame(0,0,.8);g.restore()})}
 BX('#fff',x-3,y-30,6,30,.35);P('#d42a20',[[x-3,y-30],[x+3,y-30],[x,y-36]],.3);O('#bfe0f2',x,y-22,1.4,.3);BX('#1d3f7a',x-3,y-14,6,2,.2);P('#d42a20',[[x-3,y-6],[x-6,y],[x-3,y]],.25);P('#d42a20',[[x+3,y-6],[x+6,y],[x+3,y]],.25);maple(x,y-17.6,.12,'#d42a20');
 if(eng){flame(x,y,1.2,eng);if(o.heart){O('rgba(255,90,122,.9)',x,y+3,1.2,.2)}}}
function sky(){BX(lg(0,-40,0,GND,'#05081a','#7fc4f0'),-120,-80,360,GND+80,0);for(let k=0;k<90;k++){const y=-60+((k*53)%180),x=-100+(k*37)%320;al(clamp((120-y)/120),()=>O('#fff',x,y,.18+(k%3)*.08,0))}
 for(let k=0;k<6;k++){const x=((k*61+T*1.2)%300)-100,y=150+k*7;O('#fff',x,y,3,0);O('#fff',x+3.4,y-1,2.6,0)}
 BX('#8cc46a',-120,GND,360,40,0);P('#9fbf8a',[[-120,GND],[-60,GND-8],[-10,GND-3],[80,GND-10],[160,GND-4],[240,GND],[240,GND+1],[-120,GND+1]],0);
 /* the pad */BX('#9aa4aa',RX-12,GND-2,24,2,.3);L('#5f6873',.8,RX+9,GND-2,RX+9,GND-38);for(let k=0;k<7;k++)L('#5f6873',.3,RX+9,GND-2-k*5,RX+12,GND-7-k*5);L('#5f6873',.8,RX+12,GND-2,RX+12,GND-38);
 /* mission control */BX('#e9dcc0',80,GND-16,40,16,.4);BX('#d8c8a8',80,GND-19,40,3,.3);for(let k=0;k<5;k++)BX('#bfe0f2',83+k*7.4,GND-13,5,5,.25);L('#5f6873',.4,116,GND-19,116,GND-26);O('#9aa4aa',116,GND-27,1.6,.3);
 /* two group tents */[[-30,'#e2a83a','A'],[-12,'#1f6fb5','B']].forEach(([x,c,t])=>{P(c,[[x-7,GND],[x+7,GND],[x,GND-10]],.35);txt(t,x,GND-3,2,'#fff')})}
const ALT={title:0,why:0,act:0,ext:0,int:30,quote:56,ex:72,q1:72,when:90,how:0,talk:0,end:230};
function scene(){sky();const s=S_();let alt=ALT[CURID];
 if(at('ext'))alt=s>=1?sm(clamp(W.SE/2))*16+(s>=2?14:0):0;if(at('how'))alt=96+min(s,7)*8;if(at('talk'))alt=180;if(at('end'))alt=230;
 const y=GND-2-alt,onPad=alt<1,boost=!(alt>40||at('int')||ORDERS.indexOf(CURID)>ORDERS.indexOf('int'));const drop=at('ext')&&s>=2?sm(clamp(W.SE/2))*30:0;
 rocket(RX,y,{boost:boost||drop>0,drop,icons:at('ext'),bfire:at('ext')&&s>=1&&s<2,engine:onPad?0:(at('int')&&s<2?.5:1),heart:at('int')});
 if(onPad&&['title','why'].includes(CURID)){for(let k=0;k<3;k++){const q=(T*.4+k/3)%1;al(1-q,()=>O('rgba(255,255,255,.7)',RX-8+q*3,GND-4-q*4,1+q,.15))}}
 if(at('why')){BX('#d42a20',RX-26,GND-7,12,5,.35);O('#14161c',RX-24,GND-1.4,1.2,.25);O('#14161c',RX-16,GND-1.4,1.2,.25);L('#14161c',.6,RX-14,GND-5,RX-3,GND-10);lab('KEY INGREDIENT',RX-20,GND-14,'#e2733a');lab('YOUR JOB',RX+20,GND-24,'#1d3f7a')}
 if(at('act')){for(let k=0;k<2;k++){BX('#fff',-36+k*18,GND-18,8,6,.3);for(let j=0;j<3;j++)L('#9cc8ea',.2,-35+k*18,GND-16.6+j*1.6,-29+k*18,GND-16.6+j*1.6)}const pair=s>=2;cad(pair?-23:-26,GND,.34,kc(pair?'talk':'smile',[1,0],2,{c:'#e2a83a'}));cad(pair?-18:-8,GND,.34,kc('smile',[-1,0],3,{c:'#1f6fb5'}));if(s>=1)lab('GROUP A: EXTRINSIC   GROUP B: INTRINSIC',-20,GND-24,'#14161c',.85);if(s>=3){const q=(T*.6)%1;BX('#fff',mix(-23,-18,q)-1,GND-12-sin(q*PI)*3,2,2.6,.2)}}
 if(at('ext')){lab('GRADES, BADGES, TROPHIES',RX-14,GND-48,'#e2a83a',.95);if(s>=1)lab('WORK HARD, EVEN ON A DULL TASK',RX+2,GND-56,'#2f8a3a',.9);if(s>=2)lab('ONLY A SHORT-TERM BOOST',RX+2,GND-60,'#d42a20',.9)}
 if(at('int')){lab('SATISFACTION FROM THE TASK',RX,y-44,'#e85a9a',.95);if(s>=1)lab('KEEPS GOING ON ITS OWN',RX-2,y+16,'#2f8a3a',.95);if(s>=2)lab('TAKES TIME TO DEVELOP',RX-2,y+20,'#e2733a',.95)}
 if(at('quote')){for(let k=0;k<3;k++)star(RX-16+k*16,y-20+sin(T*2+k)*2,1.1)}
 if(at('ex')||at('q1')){const ok=1;cad(98,GND,.44,kc('smile',[-1,0],1));for(let k=0;k<3;k++)cad(84+k*-5+30,GND,.34,kc('smile',[-1,0],k+2));if(at('ex')){if(s>=1)lab('UNIFORM RIGHT',98,GND-20,'#1d3f7a');if(s>=2)lab('THEY SEE IT',112,GND-24,'#2f8a3a')}}
 if(at('when')){for(let k=0;k<4;k++){const q=(T*.5+k/4)%1;g.strokeStyle='rgba(255,255,255,'+(1-q)*.8+')';g.lineWidth=.35;g.beginPath();g.arc(116,GND-27,6+q*60,PI*1.1,PI*1.45);g.stroke()}lab('EVERY OPPORTUNITY',RX+18,y-12,'#e2a83a')}
 if(at('how')){const H7=['EFFORT','NEW STRATEGIES','IMPROVEMENT','SOMETHING NEW','FINISHING','THANK EACH ONE','CREDIT THE TEAM'];H7.forEach((t,i)=>{const hy=GND-2-96-(i+1)*8-18;L('rgba(255,255,255,.4)',.2,RX+8,hy,RX+20,hy);if(s>i)lab(t,RX+28,hy,P7[i],1.1)})}
 if(at('talk')){/* inside mission control */const cx=100,cy=GND-8;BX('rgba(20,26,48,.85)',80,GND-16,40,16,0);for(let k=0;k<5;k++){const a=k/5*TAU;cad(cx+cos(a)*10,GND+0,.3,kc(k===floor(T/3)%5?'talk':'smile',[-cos(a),0],k))}lab('TALK IT OVER',100,GND-24,'#1d3f7a')}
 if(at('end')){g.save();g.beginPath();g.rect(-120,-80,360,120);g.clip();g.fillStyle='#2a6fb0';g.beginPath();g.arc(40,420,400,0,TAU);g.fill();g.fillStyle='#3f8a4a';g.beginPath();g.ellipse(20,24,14,3,0,0,TAU);g.fill();g.restore();for(let k=0;k<5;k++)star(RX-20+k*10,y-40+sin(T*3+k),.9)}}
const VIEWS={x:()=>{sky();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}}});
Object.assign(FIT,{title:fitR([-40,150,124,206]),why:fitR([4,160,70,204]),act:fitR([-42,168,8,204]),ext:fitR([14,136,70,204]),int:fitR([14,118,66,184]),quote:fitR([14,96,66,150]),ex:fitR([78,170,124,204]),q1:fitR([10,110,124,206]),when:fitR([16,80,124,140]),how:fitR([20,8,84,90]),talk:fitR([80,170,122,204]),end:fitR([0,-40,80,30])});
const MOOD={};
