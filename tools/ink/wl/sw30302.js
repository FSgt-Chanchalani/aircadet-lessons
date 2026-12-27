const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a sailing voyage: mentor and cadet in one boat ===== */
const SW=44,SEA=32;
const RS=['why','what','purpose','benefit','match','open','fb','storm','act','thanks','talk'];
const rx=id=>RS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
let CURID='title';
const ORDERS=['title','why','what','purpose','benefit','match','open','fb','storm','act','thanks','q1','talk','end'];
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const wave=(x,amp=.6)=>SEA+sin(x*.3+T*1.6)*amp;
function boat(x,o={}){const storm=o.storm,y=wave(x,storm?1.6:.6),tilt=storm?sin(T*2)*.12:sin(T*1.2)*.03;g.save();g.translate(x,y);g.rotate(tilt);
 L('#6a4a2a',.7,0,-1,0,-22);P(o.sail||'#fff',[[.6,-21],[.6,-3],[10,-3]],.3);P('#ffcf24',[[-.6,-20],[-.6,-6],[-7,-6]],.3);if(o.nest){BX('#8a6238',-1.6,-22,3.2,1.6,.25)}
 cad(-6,4,.3,kc(o.mm||'smile',[1,0],3,{c:'#1d3f7a'}));cad(5,4,.28,kc(o.cm||'smile',[-1,0],2,{c:'#2f8a3a'}));if(o.climb){cad(0,-15,.24,kc('grin',[0,-1],2,{c:'#2f8a3a'}))}
 P('#b0443a',[[-11,-1],[11,-1],[8,3.4],[-8,3.4]],.35);BX('#fff',-11,-1,22,.8,.2);txt('MENTOR',-5,1.8,.7,'#fff');g.restore()}
function seaBG(storm){BX(lg(0,-50,0,SEA,storm?'#5a6a7a':'#7fc4f0',storm?'#9aa4aa':'#e8f4fb'),-80,-80,RS.length*SW+160,SEA+80,0);
 for(let k=0;k<RS.length*2;k++){const x=((k*37+T*1.4)%(RS.length*SW+80))-40,y=-10+(k%4)*4;O('#fff',x,y,2.4,0);O('#fff',x+3,y-.8,2,0)}
 P('#2a6fb0',[...Array.from({length:RS.length*10+20},(_,i)=>{const x=-60+i*5;return [x,wave(x)+1.4]}),[RS.length*SW+80,SEA+60],[-60,SEA+60]],0);BX(lg(0,SEA,0,SEA+40,'#2a6fb0','#0d3a6a'),-80,SEA+2,RS.length*SW+160,60,0);
 for(let k=0;k<RS.length*6;k++){const x=-40+k*8;L('rgba(255,255,255,.5)',.25,x,wave(x)+3+(k%3)*3,x+3,wave(x)+3+(k%3)*3)}}
function island(x,w,h,c='#e9d6a8'){P(c,[[x-w/2,SEA+.6],[x-w/3,SEA-h*.6],[x,SEA-h],[x+w/3,SEA-h*.7],[x+w/2,SEA+.6]],.35);P('#8cc46a',[[x-w/3,SEA-h*.6],[x,SEA-h],[x+w/3,SEA-h*.7],[x+w/4,SEA-h*.4],[x-w/4,SEA-h*.4]],.2)}
function palm(x,y){L('#8a6238',.8,x,y,x+1,y-8);for(let k=0;k<5;k++){const a=-PI/2+(k-2)*.6;L('#3f8a4a',.8,x+1,y-8,x+1+cos(a)*4,y-8+sin(a)*3+2)}}
function scene(){const stormy=CURID==='storm';seaBG(stormy);
 /* harbour and lighthouse */BX('#9aa4aa',-40,SEA-4,36,4,.35);for(let k=0;k<4;k++)L('#6a4a2a',.6,-36+k*9,SEA,-36+k*9,SEA+4);BX('#fff',-28,SEA-18,5,14,.35);for(let k=0;k<3;k++)BX('#d42a20',-28,SEA-16+k*4.6,5,1.8,0);BX('#ffcf24',-27,SEA-21,3,3,.3);
 /* islands along the way */island(rx('purpose')+30,18,8);island(rx('open')+30,22,12);palm(rx('open')+28,SEA-10);island(rx('talk')+24,36,8);palm(rx('talk')+40,SEA-4);
 const s=stOf(CURID),ci=RS.indexOf(CURID),bx=ci>=0?rx(CURID)+16:(CURID==='end'?-12:CURID==='q1'?rx('thanks')+16:0);
 const o={};
 if(CURID==='purpose'){o.cm='grin'}if(CURID==='open'){o.climb=1;o.nest=1}if(CURID==='storm'){o.storm=1;o.mm='talk'}if(CURID==='fb')o.mm=s>=2?'smile':'talk',o.cm=s>=2?'talk':'smile';if(CURID==='thanks'){o.mm='grin';o.cm='grin'}
 if(CURID!=='talk')boat(bx,o);
 const X=rx(CURID);
 if(CURID==='why'){lab('LEADERSHIP',X+12,6,'#1d3f7a');lab('COMMUNICATION',X+30,10,'#2f8a3a');lab('FEEDBACK',X+16,14,'#e2a83a')}
 if(CURID==='what'){lab('MENTOR: THE GUIDE',X+8,8,'#b0443a');lab('MENTEE',X+28,12,'#2f8a3a')}
 if(CURID==='purpose'){lab('KNOWLEDGE',X+8,8,'#1f6fb5');lab('CONFIDENCE',X+28,8,'#2f8a3a');O('#fff',X+16,SEA-12,1.6,.3);L('#d42a20',.3,X+16,SEA-12,X+16,SEA-13.4)}
 if(CURID==='benefit'){[['THE CADET','#2f8a3a',X+8],['THE MENTOR','#b0443a',X+32]].forEach(([t,c,x],i)=>{if(s>i){BX('#8a6238',x-3,4,6,4,.3);BX('#ffcf24',x-3,3,6,1.4,.25);star(x,1,.8);lab(t,x,11,c)}})}
 if(CURID==='match'){g.strokeStyle='#c9a46a';g.lineWidth=.5;g.beginPath();g.moveTo(X+10,SEA-6);g.bezierCurveTo(X+14,SEA-12,X+18,SEA-2,X+22,SEA-8);g.stroke();O('#c9a46a',X+16,SEA-7,1,.25);lab('BUILT ON TRUST',X+22,6,'#1d3f7a')}
 if(CURID==='open'){lab('TRY NEW THINGS',X+10,4,'#2f8a3a');lab('COURAGE',X+30,8,'#d42a20')}
 if(CURID==='fb'){if(s>=1){BX('#d42a20',X+4,6,4,3,.25);P('#d42a20',[[X+9,10],[X+20,10],[X+20,9],[X+22,10.5],[X+20,12],[X+20,11],[X+9,11]],0);lab('MENTOR TO CADET',X+16,4,'#b0443a',.95)}if(s>=2){BX('#1f6fb5',X+32,14,4,3,.25);P('#1f6fb5',[[X+31,18],[X+20,18],[X+20,17],[X+18,18.5],[X+20,20],[X+20,19],[X+31,19]],0);lab('CADET TO MENTOR',X+26,23,'#2f8a3a',.95)}}
 if(CURID==='storm'){for(let k=0;k<6;k++){const q=(T*1.2+k/6)%1;L('rgba(200,220,240,.6)',.2,X+k*8+q*3,-6+q*30,X+k*8+q*3-1,-4+q*30)}if(s>=1)lab('THE MENTOR SETS AN EXAMPLE',X+20,4,'#1d3f7a',.95);if(s>=2)lab('FAIL FORWARD',X+20,8.6,'#2f8a3a')}
 if(CURID==='act'){for(let k=0;k<3;k++)L('rgba(255,255,255,.6)',.3,X+4+k*4,SEA+4+k*2,X+30-k*4,SEA+4+k*2);BX('#fff',X+30,8,8,10,.3);for(let k=0;k<4;k++)L('#9cc8ea',.2,X+31,10+k*2,X+37,10+k*2);lab('REFLECTION',X+10,6,'#1f6fb5');lab('SELF-ASSESSMENT',X+32,22,'#2f8a3a',.95)}
 if(CURID==='thanks'){O('#ffcf24',X+34,SEA-2,5,0);for(let k=0;k<3;k++)star(X+12+k*6,6+sin(T*3+k),.8);lab('EFFORT, TIME, ACCOMPLISHMENTS',X+20,12,'#e2733a',.9)}
 if(CURID==='talk'){const cx=X+24;for(let k=0;k<3;k++)L('#6a4a2a',.8,cx-2+k*2,SEA-9,cx+2-k*2,SEA-10.4);const f=sin(T*8)*.4;P('#ff6a2a',[[cx-2,SEA-9.6],[cx,SEA-15+f],[cx+2,SEA-9.6]],.25);for(let k=0;k<4;k++){cad(cx+[-10,-5,5,10][k],SEA-8.2,.28,kc(k===floor(T/3)%4?'talk':'smile',[k<2?1:-1,0],k,{c:k===0?'#1d3f7a':'#2f8a3a'}))}lab('TALK IT OVER',cx,2,'#1d3f7a')}
 if(CURID==='end'){for(let k=0;k<4;k++)star(-20+k*8,0+sin(T*3+k),.9)}}
const VIEWS={x:()=>{seaBG(0);return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};if(RS.includes(id))FIT[id]=fitR([rx(id)+1,-2,rx(id)+SW-1,SEA+8])});
FIT.title=fitR([-44,-14,60,SEA+10]);FIT.q1=fitR([rx('what'),-10,rx('thanks')+SW,SEA+10]);FIT.end=fitR([-44,-14,40,SEA+10]);
const MOOD={};
