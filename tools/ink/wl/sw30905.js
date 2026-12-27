const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a workshop shadow board: each instructional aid hangs over its painted outline ===== */
const RG={what:[2,2,62,46],must:[64,2,96,46],two:[98,2,150,46],get:[2,50,50,92],show:[52,50,92,92],stations:[94,50,152,92],rotate:[2,96,50,134],share:[52,96,100,134]};
function fitR([x0,y0,x1,y1],pad=3){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.3);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
function shop(){BX('#c9d3d8',-80,-70,330,280,0);for(let k=0;k<30;k++)L('rgba(80,90,100,.12)',.3,-80,-60+k*10,250,-60+k*10);
 [[0,0,64,48],[63,0,34,48],[97,0,56,48]].forEach(([x,y,w,h])=>{BX('#d8b47a',x,y,w,h,.45);g.fillStyle='rgba(90,60,30,.35)';for(let j=1;j<h/3;j++)for(let i=1;i<w/3;i++){g.beginPath();g.arc(x+i*3,y+j*3,.28,0,TAU);g.fill()}});
 BX('#8a6238',-80,48,330,1.4,.3);[92,132].forEach(y=>{BX('#a8743f',-80,y,330,3,.35);for(let k=0;k<34;k++)L('rgba(60,30,10,.3)',.2,-80+k*10,y,-80+k*10,y+3)});BX('#7a8288',-80,135,330,80,0)}
function hook(x,y){L('#5f6873',.5,x,y,x,y+1.6,x+.8,y+2.2)}
const TOOLS={
 handout(x,y){for(let k=0;k<3;k++){BX('#fff',x-4+k*.5,y-5+k*.5,8,10,.25)}for(let k=0;k<5;k++)L('#9cc8ea',.25,x-2.5+1,y-2.6+k*1.6+1,x+2.5+1,y-2.6+k*1.6+1)},
 verbal(x,y){P('#fff',[[x-2,y+2.4],[x-3.4,y+5],[x+.4,y+2.6]],.3);g.fillStyle='#fff';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y-.6,5.2,3.6,0,0,TAU);g.fill();g.stroke();txt('e.g.',x,y,1.6,'#1d3f7a')},
 av(x,y){BX('#5f6873',x-4.6,y-2,9.2,5,.3);O('#cfe3f4',x+2.4,y+.5,1.6,.3);O('#14161c',x+2.4,y+.5,.7,0);BX('#14161c',x-3.6,y-1,3,1,0);L(DARK,.4,x-3,y+3,x-4,y+5);L(DARK,.4,x+3,y+3,x+4,y+5)},
 sim(x,y){BX('#3a4250',x-5,y+1,10,4,.3);BX('#1d3f7a',x-4,y-5,8,5,.3);P('#9cc8ea',[[x-3.4,y-1],[x+3.4,y-2.6],[x+3.4,y-.6],[x-3.4,y-.6]],0);L('#14161c',.7,x+2.6,y+1,x+2.2,y-1.6);O('#d42a20',x+2.2,y-1.8,.6,.2)},
 real(x,y){g.save();g.translate(x,y);g.rotate(.4);P('#a8743f',[[-6,-.8],[-1,-.5],[0,-1],[1,-.5],[6,-.8],[6,.6],[1,.4],[0,1],[-1,.4],[-6,.6]],.3);O('#5f6873',0,0,.8,.2);g.restore()},
 pointer(x,y){L('#8a6238',.6,x-5,y+3,x+5,y-3);O('#d42a20',x+5,y-3,.5,.15)},
 model(x,y){P('#fff',[[x-5,y],[x+5,y],[x+5.6,y+.6],[x-5,y+.8]],.25);P('#d42a20',[[x-1,y-.2],[x+1.4,y-.2],[x-2,y-4.4],[x-3,y-4.4]],.25);P('#d42a20',[[x+3.4,y],[x+5,y],[x+5,y-2.4]],.25)},
 marker(x,y){g.save();g.translate(x,y);g.rotate(-.5);BX('#1f6fb5',-1,-4,2,7,.25);BX('#fff',-1,-1.6,2,1.4,0);BX('#14161c',-.7,3,1.4,1.4,.2);g.restore()},
 sheet(x,y){BX('#fff',x-4,y-5,8,10,.25);for(let k=0;k<4;k++){BX('#fff',x-3,y-3.6+k*2.2,1,1,.15);L('#9cc8ea',.25,x-1.4,y-3.1+k*2.2,x+3,y-3.1+k*2.2)}},
 cards(x,y){for(let k=0;k<3;k++){g.save();g.translate(x+k*.6-.6,y);g.rotate(-.2+k*.2);RR(['#ffe36a','#cfe3f4','#ffc8d0'][k],-3,-2,6,4,.3,.25);g.restore()}}
};
function outline(k,x,y){g.save();g.globalAlpha=.55;g.filter='none';g.translate(x,y);g.scale(1.08,1.08);g.translate(-x,-y);const f=g.fillStyle;/* painted silhouette */g.restore();g.save();al(.35,()=>{g.save();g.translate(.4,.4);paintShape(k,x,y);g.restore()});g.restore()}
function paintShape(k,x,y){const C='#7a2a1a';const save=[O,BX,P,L,RR];/* silhouette: draw tool in one colour */const w=window;const o={O:w.O,BX:w.BX,P:w.P,L:w.L,RR:w.RR};}
function shadowTool(k,x,y,state,lab){/* state 0 outline only, 1 lifted (current), 2 hung */
 g.save();g.globalAlpha=.32;g.fillStyle='#7a2a1a';g.beginPath();const S=SIL[k];g.ellipse(x,y,S[0],S[1],S[2],0,TAU);g.fill();g.restore();hook(x,y-S[1]-1.6);
 if(state>0){const dy=state===1?-1.6+sin(T*2.4)*.5:0;g.save();g.translate(0,dy);if(state===1){g.save();g.globalAlpha=.25;g.fillStyle='#000';g.beginPath();g.ellipse(x+.8,y+1.2-dy,S[0],S[1]*.9,S[2],0,TAU);g.fill();g.restore()}TOOLS[k](x,y);g.restore()}
 if(lab&&state>0)pill(lab,x,y+S[1]+2.2,state===1?'#d42a20':'#14161c','#fff',1.05)}
const SIL={handout:[5,6,0],verbal:[5.6,4.4,0],av:[5.4,4.2,0],sim:[5.6,5.6,0],real:[6.4,2.4,.4],pointer:[6,1.6,-.55],model:[6,3,0],marker:[2,4.6,-.5],sheet:[4.6,5.6,0],cards:[4.4,3.4,0]};
function tag(x,y,t,on,c){al(on,()=>{L('#5f6873',.25,x,y-4,x,y-2.4);hook(x,y-5.4);P(c,[[x-7,y-2.4],[x+7,y-2.4],[x+7,y+2.4],[x-7,y+2.4],[x-8.4,y]],.3);O('#fff',x-6.6,y,.5,.15);txt(t,x+.6,y+.45,1.15,'#fff')})}
function bench(x,y,w){BX('#a8743f',x,y,w,2,.35);L('#6a4a2a',.8,x+1.4,y+2,x+1.4,y+9.6);L('#6a4a2a',.8,x+w-1.4,y+2,x+w-1.4,y+9.6)}
function box(x,y){BX('#c89a5a',x-5,y-7,10,7,.35);P('#b0843f',[[x-5,y-7],[x+5,y-7],[x+3.6,y-9],[x-6.4,y-9]],.3);L('#8a6238',.6,x,y-7,x,y)}
function stationT(x,y,n,lab,f,on){al(on,()=>{bench(x-6,y,12);f(x,y-1);L('#8a6a3a',.4,x,y-7,x,y-12.6);RR('#fff',x-5.4,y-19,10.8,6.4,.4,.3);txt(String(n),x,y-15.6,1.8,'#d42a20');txt(lab,x,y-13.4,.9,'#14161c')})}
let CURID='title';
const ORDERS=['title','why','what','must','get','two','chk','show','stations','rotate','share','end'];
const NSTEP={what:5,must:3,get:0,two:2,show:0,stations:5,rotate:3,share:0};
function vis(id,i){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['chk','end','title','why'].includes(CURID))return 2;if(a<b)return 0;if(!NSTEP[id])return 1;return W.ST>i+1?2:W.ST===i+1?1:0}
function wall(){shop();
 /* what counts */const A=[['handout','HANDOUTS'],['verbal','VERBAL SUPPORT'],['av','AUDIOVISUAL'],['sim','SIMULATORS'],['real','REAL EQUIPMENT']];
 A.forEach(([k,l],i)=>shadowTool(k,12+(i%3)*19+(i>=3?9.5:0),13+floor(i/3)*20,vis('what',i),l));
 /* must */['RELEVANT','SUPPORTS LEARNING','SUITS THE CADETS'].forEach((t,i)=>{const v=vis('must',i);tag(80,11+i*12,t,v?1:.15,['#2f8a3a','#1f6fb5','#7a3fa0'][i]);if(v===1)O('rgba(255,207,36,.35)',80,11+i*12,8,0)});
 /* two kinds */const v2=[vis('two',0),vis('two',1)];BX('rgba(255,255,255,.35)',99,2,24,6,0);txt('TRAINING AIDS',111,5.4,1.25,'#14161c');BX('rgba(255,255,255,.35)',125,2,26,6,0);txt('LEARNING AIDS',138,5.4,1.25,'#14161c');L('#14161c',.4,124,2,124,46);
 [['pointer','POINTER'],['marker','MARKER'],['av','PROJECTOR']].forEach(([k,l],i)=>shadowTool(k,111,15+i*11.5,v2[0]?2:0,v2[0]?l:''));[['sheet','WORKSHEET'],['model','MODEL'],['cards','FLASHCARDS']].forEach(([k,l],i)=>shadowTool(k,138,15+i*11.5,v2[1]?2:0,v2[1]?l:''));
 if(v2[0]===1||v2[0]===2)al(v2[0]===1?1:0,()=>cad(102,46,.32,kc('talk',[1,0],1)));if(v2[1]===1)cad(146,46,.3,kc('smile',[-1,0],3));
 /* where they come from */BX('#d8b47a',4,54,24,16,.4);g.fillStyle='rgba(90,60,30,.35)';for(let j=1;j<5;j++)for(let i=1;i<8;i++){g.beginPath();g.arc(4+i*3,54+j*3,.28,0,TAU);g.fill()}L('#8a6238',.7,7,57,7,66);P('#9aa4aa',[[7,57],[11,57],[11,64],[7,66]],.25);L('#5f6873',.4,15,57,18,66);L('#5f6873',.4,18,57,15,66);O('#d42a20',15,57,.7,.2);O('#d42a20',18,57,.7,.2);BX('#ffcf24',21,56,1.6,12,.25);for(let k=0;k<5;k++)L(DARK,.15,21,57+k*2.2,22,57+k*2.2);L('#14161c',.6,25,57,25,64);BX('#d42a20',24.2,64,1.6,3,.2);bench(4,82.4,26);const gv=vis('get',0);cad(10,92,.4,kc(gv?'smile':'flat',[1,0],2));TOOLS.model(20,81);TOOLS.marker(26,80);for(let k=0;k<3;k++)BX('#e9dcc0',14+k*3,80.6,2.4,1.8,.2);if(gv){pill('MADE HERE',17,66,'#2f8a3a','#fff',1.3);pill('OR BOUGHT',41,72,'#1f6fb5','#fff',1.3)}box(41,92);txt('AIDS',41,88,1.1,'#14161c');BX('#c9b98f',36,57,10,8,.3);for(let k=0;k<3;k++)L('#8a6a3a',.2,37,59+k*2,45,59+k*2)
 /* show as well as tell */const sv=vis('show',0);L('#6a4a2a',.6,62,92,66,62);L('#6a4a2a',.6,82,92,78,62);BX('#fff',60,54,26,18,.35);if(sv){g.save();g.beginPath();g.rect(60.4,54.4,25.2,17.2);g.clip();BX('#cfe3f4',60.4,54.4,25.2,17.2,0);g.save();g.translate(73+sin(T)*1.4,63);g.scale(1.4,1.4);TOOLS.model(0,0);g.restore();g.restore()}
  else for(let k=0;k<6;k++)L('#9aa4aa',.3,62,57+k*2.4,84,57+k*2.4);cad(56,91.6,.34,kc('talk',[1,0],4));if(sv){BX('#fff',87,76,4.6,6,.25);for(let k=0;k<5;k++)L('#9aa4aa',.18,87.6,77+k*1,90.8,77+k*1);txt('1000',89.3,85,.8,'#5f6873')}
 /* five stations */const ST=[['AIDS','handout'],['VERBAL','verbal'],['AUDIOVISUAL','av'],['SIMULATORS','sim'],['SELECT','sheet']];ST.forEach(([l,k],i)=>{const v=vis('stations',i);stationT(100+i*11.6,82,i+1,l,(x,y)=>{g.save();g.translate(x,y-3);g.scale(.5,.5);TOOLS[k](0,0);g.restore()},v?1:.2);if(v===1)O('rgba(255,207,36,.3)',100+i*11.6,74,6,0)});
 /* rotate */BX('#8a6238',3,98,24,12,.35);BX('#c99a62',4,99,22,10,.2);for(let k=0;k<3;k++){BX('#fff',6+k*7,100.4,5,7,.2);for(let j=0;j<3;j++)L('#9cc8ea',.15,6.6+k*7,102+j*1.6,10.4+k*7,102+j*1.6)}const r=k=>vis('rotate',k);['LEADER','RECORDER','READER'].forEach((t,i)=>{cad(8+i*7,131.6,.34,kc(r(0)?'smile':'flat',[1,0],i+1));if(r(0))pill(t,8+i*7,113.4-(i%2)*2.6,['#d42a20','#1f6fb5','#2f8a3a'][i],'#fff',.85)});
  if(r(1)){BX('#8a6238',29,107,9,12,.3);TOOLS.sheet(33.5,114)}if(r(2)){O('#fff',43,106,5,.35);for(let k=0;k<12;k++){const a=k/12*TAU;L(DARK,.2,43+cos(a)*4.2,106+sin(a)*4.2,43+cos(a)*4.7,106+sin(a)*4.7)}const a=-PI/2+(T*.3)%TAU;L('#d42a20',.4,43,106,43+cos(a)*3.6,106+sin(a)*3.6);txt('8 MIN',43,113.6,1,'#14161c');g.strokeStyle='#2f8a3a';g.lineWidth=.45;g.beginPath();g.arc(43,106,6.6,-.6,1.4);g.stroke();P('#2f8a3a',[[43+cos(1.4)*6.6-1,106+sin(1.4)*6.6],[43+cos(1.4)*6.6+.6,106+sin(1.4)*6.6+.2],[43+cos(1.4)*6.6,106+sin(1.4)*6.6-1.4]],0)}
 /* share */const shv=vis('share',0);BX('#fff',60,100,16,11,.3);TOOLS.sheet(68,105.6);cad(80,131.6,.4,kc(shv?'talk':'smile',[-1,0],0));for(let k=0;k<3;k++)cad(88+k*4.4,131.6,.3,kc('smile',[-1,0],k+2));if(shv){P('#fff',[[74,114],[78,118],[77,113]],.3);g.fillStyle='#fff';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(70,115,6,3,0,0,TAU);g.fill();g.stroke();txt('WE FOUND...',70,115.4,1,'#14161c')}}
const VIEWS={x:()=>{shop();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;wall()}};if(RG[id])FIT[id]=fitR(RG[id])});
FIT.title=fitR([0,0,152,95],2);FIT.why=fitR([0,0,152,48],2);FIT.chk=fitR([0,0,152,48],2);FIT.end=fitR([0,0,152,134],2);
const MOOD={};
