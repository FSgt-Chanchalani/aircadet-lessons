const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a detective's corkboard under a desk lamp ===== */
const BW=150,BH=132;
const RG={purp:[2,2,46,44],plan:[48,2,70,44],qual:[72,2,118,44],write:[120,2,148,44],fam:[2,48,46,90],types1:[48,48,100,90],types2:[100,48,148,90],never:[2,94,30,130],seq:[32,94,100,130],act:[102,94,148,130]};
function fitR([x0,y0,x1,y1],pad=3){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.3);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
let FOC=[BW/2,BH/2,90];
function cork(){BX('#3a2a1c',-80,-70,320,280,0);BX('#7a5530',-5,-5,BW+10,BH+10,.5);BX('#c99a62',0,0,BW,BH,.3);
 g.fillStyle='rgba(120,80,40,.22)';for(let i=0;i<900;i++){const x=(i*37.7)%BW,y=(i*53.3)%BH;g.fillRect(x,y,.5,.5)}}
function lamp(){const [x,y,r]=FOC;const gr=g.createRadialGradient(x,y,r*.25,x,y,r);gr.addColorStop(0,'rgba(255,240,190,.0)');gr.addColorStop(1,'rgba(20,14,8,.55)');g.fillStyle=gr;g.fillRect(-80,-70,320,280)}
function pin(x,y,c='#d42a20'){O('rgba(0,0,0,.25)',x+.3,y+.4,.8,0);O(c,x,y,.8,.25);O('rgba(255,255,255,.6)',x-.25,y-.25,.25,0)}
function rot(x,y,a,f){g.save();g.translate(x,y);g.rotate(a);f();g.restore()}
function polaroid(x,y,a,lab,f,on=1,c='#d42a20'){al(on?1:.18,()=>{rot(x,y,a,()=>{BX('rgba(0,0,0,.2)',-7.4,-8.4,16,19,0);BX('#fbf8f0',-8,-9,16,19,.3);g.save();g.beginPath();g.rect(-7,-8,14,12);g.clip();BX('#cfe3f4',-7,-8,14,12,0);BX('#e9dcc0',-7,0,14,4,0);f();g.restore();g.strokeStyle=DARK;g.lineWidth=.25;g.strokeRect(-7,-8,14,12);txt(lab,0,7.6,1.05,'#14161c')});pin(x,y-8.4,c)})}
function card(x,y,a,lab,sub,on=1,c='#1d3f7a'){al(on?1:.18,()=>{rot(x,y,a,()=>{BX('rgba(0,0,0,.2)',-6.6,-3.6,14,8,0);BX('#fff',-7,-4,14,8,.3);BX(c,-7,-4,14,1.2,0);for(let k=0;k<3;k++)L('rgba(31,111,181,.25)',.15,-6.4,-1.4+k*1.8,6.4,-1.4+k*1.8);txt(lab,0,.4,1.2,'#14161c');if(sub)txt(sub,0,2.6,.8,'#5f6873')});pin(x,y-3.6)})}
function sticky(x,y,a,t,c='#ffe36a',on=1,sz=1.2){al(on?1:.18,()=>{rot(x,y,a,()=>{BX('rgba(0,0,0,.18)',-4.6,-4.2,10,10,0);BX(c,-5,-5,10,10,.25);t.split('|').forEach((l,i,A)=>txt(l,0,.5+(i-(A.length-1)/2)*sz*1.25,sz,'#14161c'))});pin(x,y-4.2,'#1f6fb5')})}
function string(pts,p=1){const n=pts.length;if(n<2)return;const seg=(n-1)*clamp(p);const out=[];for(let i=0;i<n-1;i++){if(i>seg)break;const q=min(1,seg-i),[a,b]=pts[i],[c,d]=pts[i+1];if(!out.length)out.push(a,b);out.push(mix(a,c,q),mix(b,d,q)+sin(q*PI)*.6)}if(out.length>=4)L('#c0201a',.35,...out)}
function mag(x,y){rot(x,y,-.6,()=>{L('#5a3a1e',1.2,0,2.6,0,8);g.strokeStyle='#14161c';g.lineWidth=.8;g.beginPath();g.arc(0,0,2.8,0,TAU);g.stroke();g.fillStyle='rgba(207,227,244,.35)';g.beginPath();g.arc(0,0,2.5,0,TAU);g.fill();L('rgba(255,255,255,.8)',.3,-1.4,-1,-.4,-1.9)})}
function magOver(pts){const n=pts.length,q=(T*.25)%n,i=floor(q),f=sm(q-i);const [a,b]=pts[i],[c,d]=pts[(i+1)%n];mag(mix(a,c,f)+2,mix(b,d,f)+2)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const Q=(x,y,sz=2)=>txt('?',x,y,sz,'#d42a20');
/* polaroid scenes (local coords: photo is x -7..7, y -8..4, floor at 3.6) */
const SC={
 know(){cad(-2.6,3.6,.26,kc('smile',[1,0],1));cad(3.4,3.6,.24,kc('talk',[-1,0],3));Q(3.4,-4.6,1.6)},
 interest(){cad(-2.4,3.6,.26,kc('talk',[1,0],1));cad(3,3.6,.24,kc('grin',[-1,-.4],2));star(3,-5,.8);star(5.4,-3.6,.5)},
 guide(){L('#8a6a3a',.5,0,3.6,0,-6);P('#1f6fb5',[[0,-6],[5,-6],[6,-5],[5,-4],[0,-4]],.25);P('#d42a20',[[0,-3],[-5,-3],[-6,-2],[-5,-1],[0,-1]],.25)},
 confirm(){cad(-3,3.6,.26,kc('smile',[1,0],4));O('#2f8a3a',3,-2.4,2.4,.3);L('#fff',.5,1.8,-2.4,2.6,-1.4,4.2,-3.4)},
 lead(){cad(-4.4,3.6,.24,kc('talk',[1,0],1));for(let k=0;k<3;k++)cad(-.6+k*2.8,3.6,.18,kc('smile',[-1,0],k+2));Q(0,-5.2,1.6)},
 follow(){cad(-4,3.6,.24,kc('talk',[1,0],1));cad(3.4,3.6,.24,kc('talk',[-1,0],3));Q(-1,-5.6,1.3);Q(1.2,-4.6,1.1)},
 overhead(){cad(-4.6,3.6,.22,kc('talk',[1,0],1));for(let k=0;k<4;k++)cad(-1.2+k*2.4,3.6,.17,kc('smile',[-1,-.3],k+2));g.strokeStyle='#d42a20';g.lineWidth=.3;g.beginPath();g.arc(2.4,-.6,4.4,PI*1.1,PI*1.9);g.stroke();Q(2.4,-5.6,1.4)},
 direct(){cad(-4.4,3.6,.22,kc('talk',[1,0],1));for(let k=0;k<3;k++)cad(-.4+k*2.8,3.6,.18,kc(k===1?'grin':'smile',[-1,0],k+2));pill('ALEX',2.4,-4.6,'#d42a20','#fff',.7)},
 reverse(){cad(-4.4,3.6,.22,kc('smile',[1,0],1));cad(1,3.6,.2,kc('talk',[-1,0],3));cad(5,3.6,.2,kc('smile',[-1,0],4));L('#d42a20',.3,0,-4.4,-3.6,-4.4);P('#d42a20',[[-3.6,-5],[-4.6,-4.4],[-3.6,-3.8]],0);L('#2f8a3a',.3,1.6,-2.6,4.8,-2.6);P('#2f8a3a',[[4.8,-3.2],[5.8,-2.6],[4.8,-2]],0)},
 bowlH(){bowl(0,0,'#d42a20');for(let k=0;k<3;k++){const q=(T*.8+k/3)%1;al(1-q,()=>L('#fff',.3,-1.4+k*1.4,-2-q*3,-1+k*1.4,-3.4-q*3))}},
 bowlC(){bowl(0,0,'#1f6fb5');O('#cfe3f4',-1.6,-1.6,.6,.15);O('#cfe3f4',1.2,-1.8,.5,.15)},
 bowlR(){bowl(0,0,'#2f8a3a');star(0,-5,1)}
};
function bowl(x,y,c){P(c,[[x-5,y-1.4],[x+5,y-1.4],[x+3.6,y+2.6],[x-3.6,y+2.6]],.3);BX('#f3d6a8',x-4.6,y-2,9.2,.8,.2)}
function folder(x,y,a,lab,sub,c,on=1){al(on?1:.18,()=>{rot(x,y,a,()=>{P(c,[[-10,-7],[-3,-7],[-2,-8.4],[4,-8.4],[5,-7],[10,-7],[10,8],[-10,8]],.35);BX('#fbf8f0',-8,-5,16,11,.25);txt(lab,0,-1.4,1.3,'#14161c');txt(sub,0,2.4,.95,'#5f6873')});pin(x,y-8)})}
function notepad(x,y,p){BX('rgba(0,0,0,.2)',x-7.4,y-11.4,16,24,0);BX('#fffbe0',x-8,y-12,16,24,.3);for(let k=0;k<9;k++)L('rgba(31,111,181,.35)',.18,x-7,y-8+k*2.2,x+7,y-8+k*2.2);L('#d42a20',.2,x-5,y-12,x-5,y+12);
 const Ls=['1. What is lift?','2. Name one force.','3. Why does it climb?','4. What would you do?'];const n=Ls.length*clamp(p);Ls.forEach((l,i)=>{if(i<n){const vis=min(1,n-i);g.save();g.beginPath();g.rect(x-4.6,y-9.6+i*4.4,11*vis,3);g.clip();txt(l,x+.8,y-7.8+i*4.4,.95,'#1d3f7a','center');g.restore()}});
 const i=min(floor(n),Ls.length-1),px=x-4.6+11*min(1,n-floor(n)||1),py=y-8.4+i*4.4;rot(px,py,.7,()=>{BX('#ffcf24',-.5,-9,1,8,.2);P('#f3d6a8',[[-.5,-1],[.5,-1],[0,.6]],.1)})}
function board(){cork();
 /* case file in the gutter of the board */
 const st=k=>W.ST;
 /* A purposes */const A=[['KNOW',SC.know],['INTEREST',SC.interest],['GUIDE',SC.guide],['CONFIRM',SC.confirm]];
 A.forEach(([l,f],i)=>polaroid(13+(i%2)*21,13+floor(i/2)*21,(i%2?.05:-.06),l,f,vis('purp',i)));
 /* plan sticky notes */['WHAT?','WHEN?','HOW?'].forEach((t,i)=>sticky(59,10+i*12,(i-1)*.08,t,['#ffe36a','#ffc8d0','#c8f0c0'][i],vis('plan',0)));
 /* qualities */const Qs=[['BRIEF','and complete'],['CLEAR','simple words'],['A CHALLENGE',''],['NOT TOO HARD',''],['RELEVANT','']];Qs.forEach(([l,s],i)=>card(82+(i%2)*18+(i===4?9:0),9+floor(i/2)*13,(i%3-1)*.05,l,s,vis('qual',i)));
 /* write */notepad(134,23,CURID==='write'?clamp(W.E/3):1);
 /* families */folder(14,68,-.05,'PARTICIPATORY','DURING',  '#e2a83a',vis('fam',0));folder(36,72,.06,'EVALUATIVE','START OR END','#6aa2d8',vis('fam',1));
 /* types */const T1=[['LEAD-OFF',SC.lead],['FOLLOW-UP',SC.follow],['OVERHEAD',SC.overhead]];T1.forEach(([l,f],i)=>polaroid(58+i*16.5,68+(i%2)*3,(i-1)*.06,l,f,vis('types1',i)));
 const T2=[['DIRECT',SC.direct],['REVERSE OR RELAY',SC.reverse]];T2.forEach(([l,f],i)=>polaroid(112+i*22,69+(i%2)*2,(i?.05:-.05),l,f,vis('types2',i)));
 string([[58,59.6],[74.5,62.6],[91,59.6],[112,60.6],[134,62.6]],strP('types'));
 /* never */sticky(12,106,-.08,"DON'T KNOW?|SAY SO",'#ffc8d0',vis('never',0),1.05);sticky(22,120,.07,'FOLLOW UP|LATER','#ffe36a',vis('never',0),1.05);
 /* sequence */const SQ=['POSE','PAUSE','POUNCE','PONDER','PRAISE'];SQ.forEach((t,i)=>card(40+i*13.4,112+(i%2)*4,(i%2?.06:-.06),t,String(i+1),vis('seq',i),['#d42a20','#e2a83a','#2f8a3a','#1f6fb5','#7a3fa0'][i]));
 string(SQ.map((t,i)=>[40+i*13.4,108.4+(i%2)*4]),CURID==='seq'?W.ST/5:(ORDERS.indexOf(CURID)>ORDERS.indexOf('seq')?1:0));
 /* goldilocks */[['TOO HARD',SC.bowlH],['TOO EASY',SC.bowlC],['JUST RIGHT',SC.bowlR]].forEach(([l,f],i)=>polaroid(112+i*14.6,106+(i===1?2:0),(i-1)*.06,l,f,vis('act',0)));
 if(vis('act',1)>0)for(let k=0;k<5;k++)al(vis('act',1),()=>cad(110+k*7,129.4,.28,kc(k===2?'talk':'smile',[k<2?1:-1,0],k)));
 if(vis('act',2)>0)al(1,()=>pill('ONE QUESTION EACH',125,95.6,'#14161c','#fff',1.1));
 lamp();if(MAGP)magOver(MAGP)}
const ORDERS=['title','why','purp','plan','qual','write','fam','types1','types2','never','seq','act','chk','end'];
let CURID='title',MAGP=null;
const NSTEP={purp:4,plan:0,qual:5,write:0,fam:2,types1:3,types2:2,never:0,seq:5,act:3};
function vis(id,i){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||CURID==='chk'||CURID==='end'||CURID==='title')return 1;if(a<b)return 0;if(!NSTEP[id])return sm(clamp(W.E/.6));return W.ST>i?sm(clamp(W.ST>i+1?1:W.SE/.5)):0}
function strP(k){const a=ORDERS.indexOf(CURID);if(CURID==='types1')return W.ST/5;if(CURID==='types2')return (3+W.ST)/5;return a>ORDERS.indexOf('types2')?1:0}
const VIEWS={x:()=>{cork();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
const MAGS={purp:[[13,13],[34,13],[13,34],[34,34]],qual:[[82,9],[100,9],[82,22],[100,22],[91,35]],fam:[[14,68],[36,72]],types1:[[58,66],[74,69],[91,66]],types2:[[112,67],[134,69]],seq:[[40,112],[53,116],[67,112],[80,116],[94,112]],act:[[112,104],[126,106],[141,104]]};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;MAGP=MAGS[id]||null;const r=RG[id];FOC=r?[(r[0]+r[2])/2,(r[1]+r[3])/2,max(r[2]-r[0],r[3]-r[1])*.95]:[BW/2,BH/2,140];board()}};if(RG[id])FIT[id]=fitR(RG[id])});
FIT.title=fitR([0,0,BW,BH],2);FIT.why=fitR([2,2,148,44],2);FIT.chk=fitR([0,0,BW,BH],2);FIT.end=fitR([0,0,BW,BH],2);
S.why={d(){CURID='why';MAGP=[[13,13],[59,22],[90,20],[134,23]];FOC=[75,23,170];board()}};
const MOOD={};
