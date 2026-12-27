const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== guiding stars: the seven responsibilities light the Big Dipper, the pointers lead to the North Star ===== */
const GY=44;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const DIP=[[16,26],[23,23],[29,22],[35,23],[36,30],[44,31],[45,23]];
const RL=[['CHAIN OF COMMAND',0,-3],['SET THE EXAMPLE',0,-3],['FIRM, FAIR, FRIENDLY',0,-3],['RESPECTFUL',0,-3],['SAFETY HAZARDS',0,3.4],['INITIATIVE',0,3.4],['SET GOALS',0,-3]];
const POL=[50,0];
let CURID='title';
const ORDERS=['title','why','brain','r1','r2','r3','sq','q1','goals','sheet','end'];
const at=id=>CURID===id,S_=()=>W.ST;
function lit(i){const s=S_();if(['title','why','brain'].includes(CURID))return 0;if(at('r1'))return i<s?1:0;if(at('r2'))return i<2+s?1:0;if(at('r3'))return i<4+s?1:0;return 1}
function starP(x,y,r,c='#fff6c0',on=1){const tw=.85+.15*sin(T*3+x);g.fillStyle=on?c:'rgba(255,255,255,.35)';g.beginPath();for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,rr=k%2?r*.42:r*tw;g.lineTo(x+cos(a)*rr,y+sin(a)*rr)}g.closePath();g.fill();if(on){g.strokeStyle=DARK;g.lineWidth=.2;g.stroke();O('rgba(255,246,192,.18)',x,y,r*2.4,0)}}
function sky(){BX(lg(0,-60,0,GY,'#0b1430','#2a3a70'),-80,-80,260,GY+80,0);for(let k=0;k<120;k++){const x=-70+(k*37.3)%220,y=-60+(k*53.7)%104;O('#fff',x,y,.12+(k%4)*.05,0)}
 /* parchment atlas border */g.strokeStyle='rgba(233,214,168,.5)';g.lineWidth=.4;g.strokeRect(-6,-16,76,56);for(let k=0;k<9;k++){L('rgba(233,214,168,.15)',.15,-6+k*9.5,-16,-6+k*9.5,40)}for(let k=0;k<6;k++)L('rgba(233,214,168,.15)',.15,-6,-16+k*11,70,-16+k*11);
 g.strokeStyle='rgba(233,214,168,.25)';g.lineWidth=.25;g.beginPath();g.arc(50,0,40,PI*.55,PI*.95);g.stroke();
 P('#0d1a2a',[[-80,GY],[-40,GY-6],[0,GY-3],[40,GY-8],[80,GY-2],[180,GY-4],[180,GY+40],[-80,GY+40]],0)}
function scene(){sky();const s=S_();
 /* the dipper lines and stars */for(let i=0;i<6;i++){const [a,b]=DIP[i],[c,d]=DIP[i+1];if(lit(i)&&lit(i+1))L('rgba(255,246,192,.55)',.3,a,b,c,d)}if(lit(3)&&lit(6))L('rgba(255,246,192,.55)',.3,35,23,45,23);
 DIP.forEach(([x,y],i)=>{starP(x,y,1.3,'#fff6c0',lit(i));if(lit(i)&&['r1','r2','r3','q1'].includes(CURID)){const [t,dx,dy]=RL[i];lab(t,x+dx,y+dy,['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0','#e2733a','#3ab0b0'][i],.8)}});
 /* the pointers to the North Star */const showP=['goals','sheet','end'].includes(CURID);starP(POL[0],POL[1],1.8,'#ffcf24',1);if(showP){const q=at('goals')?clamp(W.E/2):1;L('rgba(255,207,36,.7)',.3,44,31,mix(44,POL[0],q),mix(31,POL[1],q));txt('NORTH STAR',POL[0],POL[1]-3.6,.9,'#ffcf24')}
 /* the stargazers on the hill */cad(-4,GY-3,.4,kc(at('why')||at('brain')?'talk':'smile',[1,-.5],1));cad(3,GY-3,.34,kc('smile',[1,-.6],3));L('#9aa4aa',.5,8,GY-3,10,GY-9);L('#9aa4aa',.5,12,GY-3,10,GY-9);BX('#3a3f4a',9,GY-12,6,2,.3);g.save();g.translate(12,GY-11);g.rotate(-.5);BX('#3a3f4a',-1,-1,7,2,.3);g.restore();
 if(at('why')){lab('OTHERS LOOK TO YOU',30,8,'#1d3f7a');lab('SECOND YEAR',30,12.6,'#2f8a3a')}
 if(at('brain'))for(let k=0;k<5;k++){const q=(T*.3+k/5)%1;al(1-q,()=>txt('?',-2+k*3,GY-14-q*10,1.8,'#ffcf24'))}
 if(at('sq')){BX('#e9d6a8',26,8,24,18,.35);txt('STANDING ORDERS',38,12,1.2,'#1d3f7a');for(let k=0;k<4;k++)L('rgba(29,63,122,.4)',.25,29,15+k*2.4,47,15+k*2.4);lab('OUR LEVEL TWO DUTIES',38,30,'#e2a83a')}
 if(at('goals')){if(s>=1){starP(52,18,1,'#9cf0ff',1);starP(58,12,1,'#9cf0ff',1);lab('SHORT-TERM',58,22,'#3ab0b0',.9)}if(s>=2)lab('LONG-TERM',POL[0]+8,POL[1]+3,'#e2a83a',.9)}
 if(at('sheet')){BX('#e9d6a8',22,-12,44,34,.4);txt('MY GOAL MAP',44,-8,1.4,'#1d3f7a');const G=[[30,8,'SHORT 1'],[40,12,'SHORT 2'],[50,-2,'LONG 1'],[60,2,'LONG 2']];G.forEach(([x,y,t],i)=>{if(s>=1){starP(x,y,1.2,i<2?'#9cf0ff':'#ffcf24',1);txt(t,x,y+3,.75,'#14161c')}if(s>=2){L('#1d3f7a',.25,26,18,x,y)}});if(s>=3)lab('HAND IT IN, TAKE IT HOME',44,24,'#d42a20',.9)}
 if(at('end'))for(let k=0;k<6;k++){const q=(T*.3+k/6)%1;L('rgba(255,255,255,'+(1-q)+')',.2,60-q*40-k*8,-10+q*14,58-q*40-k*8,-9+q*14)}}
const VIEWS={x:()=>{sky();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};FIT[id]=fitR([-8,8,56,GY])});
Object.assign(FIT,{title:fitR([-6,-16,70,GY+2]),why:fitR([0,0,56,GY]),brain:fitR([-10,8,36,GY]),r1:fitR([8,14,40,34]),r2:fitR([16,14,46,34]),r3:fitR([26,12,56,38]),sq:fitR([0,4,56,GY]),q1:fitR([4,10,58,40]),goals:fitR([30,-8,66,36]),sheet:fitR([20,-14,68,26]),end:fitR([-6,-16,70,GY+2])});
const MOOD={};
