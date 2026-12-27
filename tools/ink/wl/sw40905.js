const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== an evening at the concert hall: the instructor conducts, the lesson plan is the score ===== */
const GY=40;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const P5=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0'];
let CURID='title';
const ORDERS=['title','why','run','score','stage','intro','body','concl','time','voice','chk1','go1','fb','go2','deb','end'];
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const at=id=>CURID===id;
function stand(x,y){L('#3a3f4a',.4,x,y,x,y-6);BX('#fff',x-1.8,y-8,3.6,2.4,.2)}
function player(x,k,inst,on=1,play=0){al(on?1:.25,()=>{cad(x,GY,.42,kc(play?'smile':'smile',[-1,0],k,{c:'#14161c'}));if(inst==='vio'){g.save();g.translate(x+1.8,GY-11);g.rotate(-.6);P('#a8743f',[[-1,0],[1,0],[1.2,2.4],[-1.2,2.4]],.2);g.restore();L('#c9a46a',.25,x-1,GY-12+sin(T*6*play)*.6,x+4,GY-10)}if(inst==='brass'){P('#ffcf24',[[x+1.4,GY-11],[x+5,GY-12.6],[x+5,GY-9.4]],.25)}if(inst==='drum'){O('#d42a20',x+3,GY-3,2.2,.3);O('#fff',x+3,GY-4.4,2,.2)}if(inst==='flute')L('#9aa4aa',.4,x,GY-12,x+5,GY-12.8);stand(x+4.4,GY)})}
function cond(x,m='smile',lk=[1,0]){cad(x,GY-2,.52,kc(m,lk,1,{c:'#14161c'}));BX('#8a6238',x-3.6,GY-2,7.2,2,.3);const a=-.6+sin(T*4)*.5;L('#fff',.35,x+2.4,GY-14,x+2.4+cos(a)*5,GY-14+sin(a)*5)}
function hall(){BX('#3a1a1a',-80,-80,420,200,0);for(let k=0;k<20;k++)BX('#4a2222',-80+k*22,-80,2,200,0);
 /* lobby */BX('#e9dcc0',0,-4,44,44,.4);BX('#c89a5a',0,GY,44,2,.3);for(let k=0;k<3;k++){BX('#8a6238',4+k*13,4,10,14,.35);BX(['#ffe36a','#cfe3f4','#c8f0c0'][k],5+k*13,5,8,12,.2)}O('#ffcf24',22,-1,2,.3);
 /* backstage */BX('#5a4a3a',44,-4,44,44,.4);for(let k=0;k<4;k++)L('#3a2a1c',.4,44,4+k*9,88,4+k*9);BX('#c89a5a',44,GY,44,2,.3);
 /* stage */BX('#2a1414',88,-10,96,52,0);BX('#a8743f',90,GY-1,92,3,.35);for(let k=0;k<12;k++)L('#8a6238',.2,92+k*7.6,GY-1,92+k*7.6,GY+2);
 P('#b0202a',[[88,-10],[100,-10],[96,GY],[88,GY]],.35);P('#b0202a',[[184,-10],[172,-10],[176,GY],[184,GY]],.35);BX('#b0202a',88,-10,96,4,.3);for(let k=0;k<8;k++)L('#d43a3a',.3,90+k*1.4,-8,90+k*1.2,GY-2);
 for(let r=0;r<3;r++)for(let i=0;i<14;i++){const x=94+i*6.4,y=GY+6+r*4;O('#14161c',x,y,1.4,0);O(CSK[(i+r)%5],x,y-1.6,1,0)}
 /* green room */BX('#6a8a5a',184,-4,40,44,.4);BX('#c89a5a',184,GY,40,2,.3);BX('#2f6a3a',190,GY-7,28,4,.35);BX('#3f8a4a',190,GY-10,28,3,.3);for(let k=0;k<4;k++){O('#ffe9a8',192+k*8,6,1.4,.25)}}
function score(x,y,w,h,n){BX('#fff',x,y,w,h,.3);for(let r=0;r<n;r++)for(let k=0;k<5;k++)L('#14161c',.12,x+1,y+2+r*4+k*.6,x+w-1,y+2+r*4+k*.6);for(let k=0;k<n*3;k++)O('#14161c',x+2+((k*7)%(w-4)),y+2.6+floor(k/3)*4,.35,0)}
function scene(){hall();
 /* lobby: why and how it runs */const wy=stOf('why');['SAFE PLACE','FEEDBACK','CONFIDENCE'].forEach((t,i)=>{if(wy>i)txt(t,9+i*13,11.4,.75,'#14161c')});
 const rn=stOf('run');for(let k=0;k<3;k++)cad(8+k*6,GY,.32,kc('smile',[1,0],k+2));cad(34,GY,.34,kc(rn>=1?'talk':'smile',[-1,0],1,{c:OFF}));if(at('run')){const T3=['SHORT BRIEF','30 MIN EACH','FEEDBACK EVERY TIME'];if(rn>0)lab(T3[min(rn,3)-1],22,22,'#1d3f7a')}
 /* backstage: the score and the set-up */const sc=stOf('score');score(48,4,12,14,3);if(sc>=1){score(64,6,10,12,3);cad(78,GY,.32,kc('smile',[-1,0],3,{c:OFF}));BX('#a8743f',62,GY-6,20,1,.3)}cad(54,GY,.34,kc(sc>=3?'smile':'smile',[1,-.3],2,{c:'#14161c'}));if(at('score')){if(sc>=1)lab('COPY TO THE ASSESSOR',70,22,'#1d3f7a',.9);if(sc>=3)lab('LOOK UP MORE THAN DOWN',62,26,'#2f8a3a',.9)}
 const sg=stOf('stage');if(at('stage')){for(let k=0;k<4;k++){const on=sg>=1;al(on?1:.3,()=>{BX('#3a3f4a',48+k*9,GY-4,4,.8,.2);L('#3a3f4a',.4,48.6+k*9,GY-3.2,48.6+k*9,GY);L('#3a3f4a',.4,51.4+k*9,GY-3.2,51.4+k*9,GY)})}if(sg>=1)lab('EVERYONE CAN SEE',66,22,'#1d3f7a',.9);if(sg>=2){BX('#5f6873',70,GY-12,8,5,.3);O('#ffcf24',76,GY-10,.6,0);lab('AIDS TESTED',74,26,'#2f8a3a',.9)}if(sg>=3){for(let k=0;k<4;k++)BX('#fff',50+k*1,GY-14+k*.6,6,4,.2);lab('HANDOUTS COUNTED',56,30,'#e2733a',.9)}}
 /* the stage */const SEC=[['vio',2],['vio',3],['flute',4],['brass',0],['brass',2],['drum',3]];const ns=(()=>{if(at('intro'))return 0;if(at('body'))return min(6,stOf('body')*2);if(['concl','time','voice','go1','go2','deb','end','chk1'].includes(CURID))return 6;if(ORDERS.indexOf(CURID)<ORDERS.indexOf('intro'))return 6;return 6})();
 SEC.forEach(([ins,k],i)=>player(116+i*9.4,k,ins,i<ns,i<ns&&!at('intro')));cond(106,at('voice')?'talk':'smile',[1,0]);
 if(['intro','body','concl','time','voice','go1','go2','deb'].includes(CURID)){g.save();g.globalAlpha=.16;g.fillStyle='#fff6c0';g.beginPath();g.moveTo(106,-10);g.lineTo(100,GY);g.lineTo(112,GY);g.closePath();g.fill();g.restore()}
 score(98,GY-15,7,5,1);
 const it=stOf('intro');if(at('intro')){if(it>=1)lab('GET THEIR ATTENTION',132,13,'#d42a20');if(it>=2)lab('SAY WHAT AND WHY',132,17.4,'#1f6fb5')}
 const bd=stOf('body');if(at('body')){const B3=['ONE POINT AT A TIME','GET THEM INVOLVED','CONFIRM, THEN GO ON'];if(bd>0)lab(B3[min(bd,3)-1],136,13,P5[min(bd,3)-1])}
 const cl=stOf('concl');if(at('concl')){const C3=['CONFIRM THE WHOLE LESSON','SUM UP','WHAT COMES NEXT'];if(cl>0)lab(C3[min(cl,3)-1],136,13,P5[min(cl,3)-1]);for(let k=0;k<4;k++){const q=(T*.7+k/4)%1;al(1-q,()=>txt('♪',122+k*12+q*3,GY-14-q*10,1.6,'#ffcf24'))}}
 /* metronome and the 30-minute dial */const tm=stOf('time');P('#8a6238',[[91,GY-1],[97,GY-1],[95,GY-11],[93,GY-11]],.3);const sw=sin(T*3)*.45;L('#14161c',.35,94,GY-2,94+sin(sw)*8,GY-2-cos(sw)*8);if(at('time')||['go1','go2'].includes(CURID)){O('#fff',140,15,5,.35);for(let k=0;k<6;k++){const a=-PI/2+k/6*TAU;L(DARK,.25,140+cos(a)*4.2,15+sin(a)*4.2,140+cos(a)*4.8,15+sin(a)*4.8)}const fr=at('time')?(tm>=2?.7:.3):(W.E/60)%1;g.fillStyle='rgba(212,42,32,.4)';g.beginPath();g.moveTo(140,15);g.arc(140,15,4,-PI/2,-PI/2+fr*TAU);g.closePath();g.fill();txt('30',140,16.2,1.4,'#14161c')}
 if(at('time')){const T3=['KNOW YOUR MINUTES','WATCH THE CLOCK','SAVE TIME FOR THE END'];if(tm>0)lab(T3[min(tm,3)-1],122,13,P5[min(tm,3)-1])}
 const vo=stOf('voice');if(at('voice')){if(vo>=1){L('rgba(255,207,36,.6)',.4,108,GY-12,180,GY+14);lab('BACK ROW',170,GY+3,'#e2a83a')}if(vo>=2)for(let k=0;k<4;k++)L('rgba(255,255,255,.3)',.2,108,GY-12,96+k*24,GY+8);if(vo>=3)lab('ASK, PAUSE, THEN NAME',136,13,'#2f8a3a')}
 /* box seat: the assessor */BX('#6a1a1a',172,2,12,8,.35);cad(178,8,.24,kc('smile',[-1,0],3,{c:OFF}));if(at('go1')){const g1=stOf('go1');const G3=['TEACH','TAKE PART','NOTES FOR FEEDBACK'];if(g1>0)lab(G3[min(g1,3)-1],124,13,P5[min(g1,3)-1]);BX('#fff',176,4,3,3,.15)}
 /* green room: feedback */const fb=stOf('fb');for(let k=0;k<3;k++)cad(194+k*8,GY-3,.3,kc(k===0&&fb>=1?'talk':'smile',[k===0?1:-1,0],k+1,{c:k===0?OFF:'#14161c'}));if(at('fb')){const F3=['WHAT WENT WELL','ONE THING TO IMPROVE','HOW TO DO IT'];if(fb>0)lab(F3[min(fb,3)-1],204,14,P5[min(fb,3)-1])}
 /* change over and curtain call */if(at('go2')){const g2=stOf('go2');const G3=['RESET THE ROOM','NEXT INSTRUCTOR UP','USE THE FEEDBACK'];if(g2>0)lab(G3[min(g2,3)-1],124,13,P5[min(g2,3)-1]);cad(mix(92,100,sm(clamp(W.SE/2))),GY-2,.36,kc('smile',[1,0],4,{c:'#14161c'}))}
 if(at('deb')||at('end')){for(let k=0;k<6;k++)star(110+k*12,6+sin(T*3+k),1);const db=stOf('deb');if(at('deb')){const D3=['BEST MOMENTS','TRENDS TO WORK ON','WELL DONE, EVERYONE'];if(db>0)lab(D3[min(db,3)-1],136,13,P5[min(db,3)-1])}}}
const VIEWS={x:()=>{hall();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}}});
Object.assign(FIT,{title:fitR([86,-12,186,56]),why:fitR([0,-4,44,42]),run:fitR([0,-4,44,42]),score:fitR([44,-4,88,42]),stage:fitR([44,-4,88,42]),intro:fitR([94,8,150,44]),body:fitR([104,8,170,44]),concl:fitR([98,4,178,44]),time:fitR([88,6,150,44]),voice:fitR([90,-6,184,56]),chk1:fitR([0,-10,224,56]),go1:fitR([100,0,186,44]),fb:fitR([184,-4,224,42]),go2:fitR([88,8,150,44]),deb:fitR([96,0,180,44]),end:fitR([0,-12,224,56])});
const MOOD={};
