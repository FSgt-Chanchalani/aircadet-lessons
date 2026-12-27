const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== an event planner's table: graph-paper floor plans, cards and the lesson plan ===== */
const RG={terms:[0,0,48,36],ccsam:[52,0,100,36],spec:[104,0,152,36],lspec:[0,40,40,76],ig:[44,40,84,76],loc:[88,40,152,76],clean:[100,44,140,72],seat:[0,80,100,118],format:[104,80,152,160],intro:[104,80,152,104],tp:[104,102,152,128],concl:[104,126,152,152],act:[2,119,54,162]};
function fitR([x0,y0,x1,y1],pad=2){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz)}
function graph(x,y,w,h,a=0){g.save();g.translate(x+w/2,y+h/2);g.rotate(a);BX('rgba(0,0,0,.2)',-w/2+.6,-h/2+.8,w,h,0);BX('#f4f8fc',-w/2,-h/2,w,h,.3);for(let i=1;i<w/2;i++)L(i%5?'rgba(31,111,181,.15)':'rgba(31,111,181,.35)',.12,-w/2+i*2,-h/2,-w/2+i*2,h/2);for(let j=1;j<h/2;j++)L(j%5?'rgba(31,111,181,.15)':'rgba(31,111,181,.35)',.12,-w/2,-h/2+j*2,w/2,-h/2+j*2);g.restore()}
function chair(x,y,a=0,c='#1f6fb5'){g.save();g.translate(x,y);g.rotate(a);RR(c,-1,-1,2,2,.3,.2);BX(c,-1,-1.6,2,.6,.15);g.restore()}
function tableP(x,y,w,h){BX('#e9dcc0',x,y,w,h,.25)}
function inkPen(x,y,a=.7){g.save();g.translate(x,y);g.rotate(a);BX('#1d3f7a',-.6,-10,1.2,9,.2);BX('#ffcf24',-.6,-11,1.2,1.4,.15);P('#14161c',[[-.6,-1],[.6,-1],[0,.8]],.1);g.restore()}
function seatPlan(x,y,kind,on,label){al(on?1:.25,()=>{graph(x,y,18,16);BX('#5f6873',x+5,y+1.2,8,1,.15);const cx=x+9,cy=y+9;
 if(kind==='u'){for(let i=0;i<4;i++){chair(x+3,y+5+i*2.6,PI/2);chair(x+15,y+5+i*2.6,-PI/2)}for(let i=0;i<4;i++)chair(x+5.4+i*2.4,y+14,PI)}
 if(kind==='chev'){for(let r=0;r<3;r++)for(let i=0;i<2;i++){chair(x+4+i*2.6,y+6+r*3+i*1,.5);chair(x+14-i*2.6,y+6+r*3+i*1,-.5)}}
 if(kind==='horse'){for(let i=0;i<9;i++){const a=PI*.1+i/8*PI*.8;chair(cx+cos(a)*6,y+3+sin(a)*10,a-PI/2)}}
 if(kind==='semi'){for(let i=0;i<7;i++){const a=PI*.15+i/6*PI*.7;chair(cx+cos(a)*7,y+4+sin(a)*8,a-PI/2)}}
 if(kind==='line'){for(let r=0;r<3;r++)for(let i=0;i<4;i++)chair(x+4.4+i*3,y+6+r*3.2,PI)}
 txt(label,x+9,y+19.2,1.05,'#14161c')})}
const ORDERS=['title','why','terms','ccsam','spec','lspec','ig','chk1','loc','clean','seat','chk2','format','intro','tp','concl','chk3','act','end'];
let CURID='title';
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title','why'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const seen=id=>ORDERS.indexOf(CURID)>=ORDERS.indexOf(id)||['end','title','why'].includes(CURID);
function table(){BX(lg(0,-60,0,200,'#8a5a32','#6a4224'),-120,-80,400,320,0);for(let k=0;k<26;k++)L('rgba(40,20,5,.2)',.3,-120,-70+k*12,280,-66+k*12+sin(k)*3);
 /* the lamp light */const gr=g.createRadialGradient(76,70,10,76,70,120);gr.addColorStop(0,'rgba(255,236,170,.16)');gr.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=gr;g.fillRect(-120,-80,400,320);
 /* terms: file folders with tabs */const TM=['PO','EO','TP','PC','EC','IG'];graph(2,4,44,30,-.02);TM.forEach((t,i)=>{const on=seen('terms');al(on?1:.2,()=>{const x=6+(i%3)*13.4,y=9+floor(i/3)*12;P(['#e2a83a','#6aa2d8','#7ac27a','#e27a6a','#a88ad8','#d8c06a'][i],[[x,y],[x+4,y],[x+5,y-1.6],[x+9,y-1.6],[x+10,y],[x+11,y],[x+11,y+8],[x,y+8]],.3);txt(t,x+7,y-.2,1,'#14161c');BX('#fff',x+1.4,y+1.4,8.2,5,.2)})});
 /* CCSAM clipboard */BX('#8a6238',58,2,36,33,.4);BX('#5f6873',70,.4,12,3,.3);BX('#fff',60,4.4,32,29,.25);const C5=['COLLECT','CONSIDER','SELECT','ARRANGE','MASTER'],cs=stOf('ccsam');C5.forEach((t,i)=>{const on=cs>i;BX('#fff',62,7+i*5.2,2.6,2.6,.25);if(on)L('#2f8a3a',.45,62.4,8.2+i*5.2,63.2,9.2+i*5.2,64.8,7.2+i*5.2);txt(t,66,8.9+i*5.2,1.25,on?'#14161c':'rgba(20,22,28,.3)','left');if(on)txt(t[0],89,9+i*5.2,1.6,'#d42a20')});
 /* enabling objective card */graph(106,3,44,30,.02);const ss=stOf('spec');['WHAT?','CONDITIONS?','STANDARD?'].forEach((t,i)=>{const on=ss>i;al(on?1:.2,()=>{RR(['#ffe36a','#cfe3f4','#ffc8d0'][i],110,6+i*9,36,7.4,.4,.3);txt(t,128,10.8+i*9,1.4,'#14161c')})});
 /* lesson specification pages (numbers only) */for(let k=0;k<8;k++){const on=seen('lspec');al(on?1:.2,()=>{g.save();g.translate(8+k*3,48+k*1.8);g.rotate(-.12+k*.03);BX('#fff',0,0,14,18,.25);txt(String(k+4),7,4,1.6,'#1d3f7a');for(let j=0;j<5;j++)L('rgba(31,111,181,.25)',.18,2,7+j*2,12,7+j*2);g.restore()})}
 /* instructional guide binder with six tabs */al(seen('ig')?1:.2,()=>{BX('#1d3f7a',48,44,30,30,.4);BX('#fff',50,46,26,26,.2);for(let k=0;k<6;k++){RR(['#d42a20','#e2a83a','#2f8a3a','#1f6fb5','#7a3fa0','#14161c'][k],76,46+k*4.2,4,3.4,.3,.2)}txt('IG',63,58,4,'#1d3f7a');for(let k=0;k<3;k++)O('#9aa4aa',49,50+k*9,.8,.2)});
 /* the room: floor plan */graph(90,42,60,32);const ls=stOf('loc'),cl=stOf('clean');BX('#5f6873',94,46,52,24,.45);BX('#f4f8fc',95,47,50,22,0);BX('#9cc8ea',100,45.6,10,1.4,.2);BX('#9cc8ea',124,45.6,10,1.4,.2);BX('#8a6238',140,68.6,5,1.4,.2);BX('#14161c',108,48,20,1,.15);
 for(let r=0;r<2;r++)for(let i=0;i<5;i++)chair(106+i*5,58+r*5,PI,'#1f6fb5');
 const mess=CURID==='clean'?1-sm(clamp(W.E/2)):(ORDERS.indexOf(CURID)>ORDERS.indexOf('clean')||['end','title','why'].includes(CURID)?0:1);if(mess>0)al(mess,()=>{for(let k=0;k<6;k++){g.save();g.translate(98+k*7.4,52+(k%3)*5);g.rotate(k);BX(['#fff','#ffe36a','#c89a5a'][k%3],-1.4,-1,2.8,2,.2);g.restore()}});
 if(CURID==='loc'){L('#d42a20',.3,95,71.6,145,71.6);txt('SIZE',120,74.2,1.2,'#d42a20');O('#ffcf24',105,43,1.4,.25);lab('LIGHT',112,41,'#e2a83a',1);g.save();g.translate(144,50);g.rotate(T*3);for(let k=0;k<3;k++){g.save();g.rotate(k*TAU/3);P('#9aa4aa',[[0,0],[2,-.6],[2,.6]],.15);g.restore()}g.restore();lab('AIR',140,41,'#1f6fb5',1);lab('NOISE',96,41,'#7a3fa0',1)}
 if(CURID==='clean'&&W.E>1.5)lab('CLEAN',120,52,'#2f8a3a',1.4);
 /* seating plans */const sp=stOf('seat');[['u','U-SHAPED'],['chev','CHEVRON'],['horse','HORSESHOE'],['semi','SEMICIRCLE'],['line','IN LINE']].forEach(([k,l],i)=>seatPlan(2+i*19.6,82,k,sp>i,l));
 /* the lesson plan sheet */const fs=stOf('format');BX('rgba(0,0,0,.2)',106.6,80.8,44,78,0);BX('#fff',106,80,44,78,.35);txt('LESSON PLAN',128,84,1.6,'#1d3f7a');
 const SEC=[['INTRODUCTION','#ffe36a',86,18],['BODY: EACH TP','#cfe3f4',105,22],['CONFIRMATION','#c8f0c0',128,10],['CONCLUSION','#ffc8d0',139,16]];SEC.forEach(([t,c,y,h],i)=>{const on=fs>i;al(on?1:.25,()=>{BX(c,108,y,40,h,.25);txt(t,110,y+2.4,1.2,'#14161c','left')})});
 const is=stOf('intro');['WHAT','WHERE','WHY'].forEach((t,i)=>{if(is>i){RR('#fff',110+i*12.6,91,11,9,.3,.25);txt(t,115.5+i*12.6,96.4,1.3,'#d42a20')}});
 const ts=stOf('tp');['INTRODUCTION','METHOD','CONTENT','CONFIRMATION'].forEach((t,i)=>{if(ts>i){RR('#fff',110+(i%2)*19,110+floor(i/2)*7.6,17.6,6,.3,.25);txt(t,118.8+(i%2)*19,113.8+floor(i/2)*7.6,1.05,'#1f6fb5')}});
 const cn=stOf('concl');['SUMMARY','RE-MOTIVATION'].forEach((t,i)=>{if(cn>i){RR('#fff',110+i*19,145,17.6,7,.3,.25);txt(t,118.8+i*19,149.4,1.05,'#d42a20')}});
 if(['format','intro','tp','concl'].includes(CURID)){const y={format:86+((T*4)%60),intro:98,tp:122,concl:153}[CURID];inkPen(146,y)}
 /* your own plan: a worksheet on the table */const as=stOf('act');graph(4,121,48,40,-.01);txt('MY LESSON',28,125.6,1.8,'#1d3f7a');
 const AC=[['TOPIC',(x,y)=>{RR('#ffe36a',x-5,y-4,10,8,.3,.25);for(let k=0;k<3;k++)L('#9aa4aa',.2,x-3.6,y-2+k*1.8,x+3.6,y-2+k*1.8)}],['SPEC AND IG',(x,y)=>{BX('#1d3f7a',x-5,y-4.4,10,8.8,.3);BX('#fff',x-4,y-3.4,8,6.8,.2);txt('IG',x,y+1,2,'#1d3f7a')}],['TIME AND NOTES',(x,y)=>{O('#fff',x,y,4,.3);L(DARK,.35,x,y,x,y-2.8);L(DARK,.35,x,y,x+2.2,y);for(let k=0;k<12;k++){const a=k/12*TAU;L(DARK,.2,x+cos(a)*3.4,y+sin(a)*3.4,x+cos(a)*3.9,y+sin(a)*3.9)}}],['RESOURCES',(x,y)=>{BX('#c89a5a',x-5,y-3.4,10,6.8,.3);L('#8a6238',.5,x,y-3.4,x,y+3.4);BX('#fff',x-3.4,y-1.4,2.4,1.6,.15)}]];
 AC.forEach(([t,f],i)=>{const on=as>i||['end','title','why'].includes(CURID);al(on?1:.2,()=>{f(16+(i%2)*22,134+floor(i/2)*14);pill(t,16+(i%2)*22,143.2+floor(i/2)*14,['#e2a83a','#1d3f7a','#2f8a3a','#b06a1a'][i],'#fff',1.05)})});if(CURID==='act'){const k=min(max(W.ST,1)-1,3);inkPen(22+(k%2)*22,138+floor(k/2)*14)}}
const VIEWS={x:()=>{table();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;table()}};if(RG[id])FIT[id]=fitR(RG[id])});
FIT.title=fitR([0,0,152,118]);FIT.why=fitR([0,0,152,76]);FIT.chk1=fitR([0,0,152,36]);FIT.chk2=fitR([0,40,152,118]);FIT.chk3=fitR([100,78,154,160]);FIT.end=fitR([0,0,152,160]);
const MOOD={};
