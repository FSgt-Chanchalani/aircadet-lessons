
const exp=Math.exp,DARK='#2a2f36',STEEL='#8d97a3',MK=['#1f4fa8','#d42a20','#1f8a3a','#14161c'];
function btxt(s,x,y,z=3,c=MK[0],a='center'){g.fillStyle=c;g.font=`700 ${z}px "Barlow Condensed",sans-serif`;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)}
function bline(c,w,...p){g.lineCap='round';L(c,w,...p)}
function tickB(x,y,c=MK[2]){bline(c,.7,x-1,y,x-.2,y+.9,x+1.4,y-1)}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function sheet(x,y,w=6,h=8,a=0){g.save();g.translate(x,y);g.rotate(a);BX('#fff',-w/2,-h/2,w,h,.3);for(let k=0;k<4;k++)L('#b8c4d0',.2,-w/2+.8,-h/2+1.6+k*1.6,w/2-.8,-h/2+1.6+k*1.6);g.restore()}
function badge(n,x,y,c='#d42a20'){O(c,x,y,1.3,.3);txt(String(n),x,y+.1,1.5,'#fff')}
/* the squadron's rolling whiteboard on its stand: content drawn in a box x 16..44, y -14..12 */
function wb(board,x0=16,x1=44){L(DARK,.8,x0+3,12,x0+1,40.4);L(DARK,.8,x1-3,12,x1-1,40.4);L(DARK,.6,x0+2,30,x1-2,30);O(DARK,x0+1,40.4,.8,.25);O(DARK,x1-1,40.4,.8,.25);BX('#a9b2bc',x0-1,-15,x1-x0+2,28,.5);BX('#fff',x0,-14,x1-x0,26,.3);BX('#8d97a3',x0+2,12.4,x1-x0-4,1,.3);g.save();g.beginPath();g.rect(x0,-14,x1-x0,26);g.clip();g.translate((x0+x1)/2-24,0);board();g.restore()}
function lead(x=6,s=.8,o={}){cad(x,40.4,s,{mouth:o.mouth||'talk',look:o.look||[.4,0],R:o.R||[9,-26],L:o.L,pl4:o.pl4!==false,ph:3,skin:o.skin||CSK[1],hair:o.hair||CHR[2],long:o.long,c:o.c,walk:o.walk,hold:o.hold})}
function backs(list,y=47){list.forEach(([x,s,o],i)=>back(x,y,s||1,{hair:CHR[(i+1)%5],skin:CSK[(i+2)%5],long:i%2===1,...(o||{})}))}
function crew(xs,s=.66,o={}){xs.forEach((x,i)=>cad(x,40.4,s,{mouth:'smile',ph:i,skin:CSK[(i+1)%5],hair:CHR[(i+3)%5],long:i%2===1,look:[0,0],...o}))}
/* ---- the world: the drill hall ---- */
function maple(x,y,s,c=RED){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();const p=[[0,-5],[1,-3],[2.2,-3.6],[1.8,-1],[3.6,-2],[3.2,-.6],[4.6,0],[2.6,1.4],[3,2.4],[.6,2],[.4,4.4],[-.4,4.4],[-.6,2],[-3,2.4],[-2.6,1.4],[-4.6,0],[-3.2,-.6],[-3.6,-2],[-1.8,-1],[-2.2,-3.6],[-1,-3]];p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=c;g.fill();g.restore()}
/* a flag on its pole, waving; kind 'ca' = Canada, 'sq' = squadron banner */
function flag(x,y,len,kind='ca',wave=1,ph=0){L('#8a6a3a',.9,x,y,x,y-len);O('#d8b23a',x,y-len-.9,1.1,.4);const fw=len*.55,fh=fw*.5,top=y-len+.8,n=14;
 const pt=(u,v)=>[x+u*fw,top+v*fh+sin(T*3.2+ph-u*4)*u*fh*.16*wave];
 const quad=(u0,u1,c)=>{g.beginPath();for(let i=0;i<=n;i++){const [a,b]=pt(mix(u0,u1,i/n),0);i?g.lineTo(a,b):g.moveTo(a,b)}for(let i=n;i>=0;i--){const [a,b]=pt(mix(u0,u1,i/n),1);g.lineTo(a,b)}g.closePath();g.fillStyle=c;g.fill()};
 if(kind==='ca'){quad(0,1,'#fff');quad(0,.25,RED);quad(.75,1,RED);const [mx,my]=pt(.5,.5);maple(mx,my,fh*.1)}
 else{quad(0,1,'#1d3f7a');const [mx,my]=pt(.5,.5);O(YEL,mx,my,fh*.2,0);L(YEL,.5,mx-fh*.42,my,mx+fh*.42,my)}
 g.beginPath();for(let i=0;i<=n;i++){const [a,b]=pt(i/n,0);i?g.lineTo(a,b):g.moveTo(a,b)}for(let i=n;i>=0;i--){const [a,b]=pt(i/n,1);g.lineTo(a,b)}g.closePath();g.strokeStyle=K;g.lineWidth=.45;g.stroke()}
function hall(mood){/* drawn in scene units: floor at y 40.6; back wall above with high windows, trusses and pennants */
 const night=mood==='night',eve=mood==='eve';
 BX(lg(0,-40,0,40,night?'#1c2333':eve?'#ecd3b2':'#ece4d3',night?'#283044':eve?'#dcbc98':'#ddd2bd'),-60,-60,180,101,0);
 for(let r=0;r<22;r++)for(let c=0;c<40;c++){const x=-60+c*4.6+(r%2)*2.3,y=-56+r*2.4;BX(night?'rgba(255,255,255,.04)':'rgba(120,90,50,.085)',x,y,4.3,2.15,0)}
 for(let i=0;i<9;i++){const x=-34+i*13;RR('#8c8170',x-.6,-15.6,9.2,10.2,.7,0);RR(night?'#34466b':eve?'#f4c98e':'#bfe0f2',x,-15,8,9,.6,.4);O(night?'rgba(255,255,255,.5)':'rgba(255,255,255,.85)',x+2+((T*.6+i)%6),-12,1.1,0);L('#8c8170',.4,x+4,-15,x+4,-6);L('#8c8170',.4,x,-10.5,x+8,-10.5);if(!night)al(.12+.05*sin(T*.7+i),()=>P(eve?'#ffd9a0':'#fff6d8',[[x,-6],[x+8,-6],[x+20,40.6],[x+7,40.6]],0))}
 /* honour boards and a long squadron banner on the wall */for(let i=0;i<4;i++){const x=-27+i*26;RR('#5a3d24',x,4,9,12,.4,.35);for(let l=0;l<5;l++)L('rgba(255,207,36,.55)',.25,x+1.5,6.4+l*2,x+7.5,6.4+l*2)}BX('rgba(29,63,122,.85)',-60,19,180,2.2,0);for(let k=0;k<30;k++)O(YEL,-58+k*6,20.1,.35,0);
 L('#6d6658',.4,-60,-18.6,120,-18.6);for(let k=0;k<44;k++){const x=-56+k*3.8,sw=sin(T*1.5+k*.7)*.5;P(['#d42a20','#ffffff','#1f6fb5','#ffcf24'][k%4],[[x,-18.4],[x+3,-18.4],[x+1.5+sw,-15.8]],.22)}
 BX(night?'#1a1f2c':'#7a5a3c',-60,39.6,180,1,0);BX(lg(0,40,0,60,night?'#3a3226':'#c9945e',night?'#2c261d':'#a8743f'),-60,40.6,180,30,0);
 for(let k=0;k<30;k++)L('rgba(80,45,15,.18)',.2,-60+k*6.4,40.6,-60+k*6.4-(k-13)*3.4,70);L(YEL,.35,-60,45,120,45);
 for(let i=0;i<50;i++){const x=-40+((R(i)*110+T*(1+R(i+7))*.8)%110),y=-20+((R(i+3)*60+T*.4*(1+R(i+5)))%60);O(night?'rgba(255,255,255,.14)':'rgba(255,250,230,.8)',x,y,.15+R(i+11)*.2,0)}}
/* a cadet seen from behind, at a desk in the foreground: shoulders and the back of the head */
function back(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);const hr=o.hair||CHR[0],sk=o.skin||CSK[0];
 if(o.hand){const hy=-16-sin(W.T*3+x)*.6;limb(UNI,2.2,o.hand>0?3.6:-3.6,-7,o.hand>0?5.4:-5.4,hy);O(sk,o.hand>0?5.4:-5.4,hy-1,1.3,.35)}
 P(UNI,[[-6,0],[-5.4,-6.6],[-2.4,-8],[2.4,-8],[5.4,-6.6],[6,0]],.5);O(sk,0,-9,1.4,.35);
 if(o.long)P(hr,[[-3.6,-11],[3.6,-11],[3.4,-6.4],[-3.4,-6.4]],.4);O(hr,0,-11.4,3.6,.45);O('rgba(255,255,255,.12)',-1,-12.6,1.2,0);g.restore()}
/* ---- the world: a cadet summer training centre ---- */
const GRASS='#8cc46a',GRASS2='#74ad55',ROOF='#3f7a4a',HUT='#efe6cf',ASPH='#9aa0a6';
function outdoors(mood='day'){const ev=mood==='evening',nt=mood==='night';
 BX(lg(0,-40,0,30,nt?'#16203a':ev?'#f2b880':'#7fc4f0',nt?'#2c3a5a':ev?'#f7d9a8':'#cfeaf9'),-80,-60,220,100,0);
 if(!nt)O(ev?'#ffd58a':'#fff3b0',40,-22,3.4,0);else for(let k=0;k<18;k++)O('#fff',-20+k*4.3,-26+((k*7)%9)*1.6,.18,0);
 for(let k=0;k<4;k++){const x=((k*23+T*1.2)%110)-30,y=-24+k*3;['#fff'].forEach(c=>{O(c,x,y,2.6,0);O(c,x+2.6,y-.8,2.2,0);O(c,x+5,y,2,0)})}
 P(nt?'#2a3a40':'#9fbf8a',[[-80,18],[-40,12],[-10,15],[20,10],[50,14],[90,9],[140,16],[140,24],[-80,24]],0);
 for(let k=0;k<30;k++){const x=-60+k*6.4,h=4+((k*5)%4);P(nt?'#1f3030':'#4f8a4a',[[x,22],[x+2,22-h],[x+4,22]],0)}
 BX(lg(0,20,0,48,nt?'#2f4a30':GRASS,nt?'#22381f':GRASS2),-80,21.6,220,30,0)}
function hut(x,y=40.4,w=18,lab){/* an H-hut barrack block */BX(HUT,x,y-10,w,10,.5);P(ROOF,[[x-1,y-10],[x+w/2,y-14.4],[x+w+1,y-10]],.5);for(let k=0;k<3;k++)BX('#bfe0f2',x+2+k*(w-4)/3,y-7.6,3,3,.35);BX('#8a6a3a',x+w-4.4,y-6,2.6,6,.35);if(lab)pill(lab,x+w/2,y-16.8,'#1d3f7a','#fff',1.6)}
function square(x0=-4,x1=50,y=40.4){P(ASPH,[[x0,y+.2],[x1,y+.2],[x1+4,y+7],[x0-4,y+7]],0);for(let k=0;k<6;k++)L('rgba(255,255,255,.55)',.25,x0+k*10,y+1,x0+k*10-2,y+6.6)}
function gate(x,y=40.4){L(DARK,1,x-10,y,x-10,y-16);L(DARK,1,x+10,y,x+10,y-16);RR('#1d3f7a',x-12,y-21,24,6,1,.5);txt('CADET TRAINING CENTRE',x,y-18,1.7,'#fff');maple(x-10,y-23,.5);maple(x+10,y-23,.5)}
function bus(x,y=40.4){RR('#ffcf24',x,y-9,20,7.6,1.2,.5);for(let k=0;k<5;k++)BX('#bfe0f2',x+1.6+k*3.6,y-7.6,2.8,2.6,.3);O(DARK,x+4,y-1,1.6,.4);O(DARK,x+16,y-1,1.6,.4);txt('CADETS',x+10,y-3.4,1.3,'#14161c')}
function tent(x,y=40.4,s=1,c='#3f7a4a'){g.save();g.translate(x,y);g.scale(s,s);P(c,[[-6,0],[0,-7],[6,0]],.5);P('#2b5534',[[-1.4,0],[0,-3.6],[1.4,0]],.3);L(DARK,.4,0,-7,0,-8.4);g.restore()}
function fire(x,y=40.4){for(let k=0;k<3;k++)L('#7a4a1e',.9,x-2.4+k*1.2,y,x+1.6-k*1.6,y-1.4);const f=1+.15*sin(T*9);P('#ff8a1a',[[x-1.6,y-.6],[x,y-4.6*f],[x+1.6,y-.6]],0);P('#ffcf24',[[x-.8,y-.6],[x,y-2.6*f],[x+.8,y-.6]],0);for(let k=0;k<3;k++){const q=(T*.5+k/3)%1;al(1-q,()=>O('#c9c9c9',x+sin(q*6+k)*1.2,y-6-q*10,.8+q,0))}}
function goal(x,y=40.4){g.strokeStyle='#fff';g.lineWidth=.6;g.strokeRect(x,y-6,10,6);for(let k=1;k<5;k++)L('rgba(255,255,255,.5)',.15,x+k*2,y-6,x+k*2,y)}
function ball(x,y){O('#fff',x,y,1.1,.3);O(DARK,x,y,.4,0)}
function gliderS(x,y,s=1,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);P('#ffcf24',[[-12,0],[-2,-1.4],[8,-.8],[10,0],[8,.8],[-2,1.2]],.4);P('#1f4fa8',[[-11,0],[-12.6,-4],[-10.6,-4],[-9,-.4]],.35);P('#ffcf24',[[-3,-.6],[2,-.6],[3,0],[-3,0]],.3);BX('#bfe0f2',4,-1.2,3,1,.2);g.restore();g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);P('rgba(255,207,36,.95)',[[-1,-.4],[1,-.4],[-6,-.8],[-7,-.8]],.2);g.restore()}
function wingTop(x,y,s){g.save();g.translate(x,y);g.scale(s,s);P('#ffcf24',[[-14,-1],[14,-1],[14,1],[-14,1]],.35);g.restore()}
function windsock(x,y=40.4){L(DARK,.6,x,y,x,y-10);const a=sin(T)*.1;g.save();g.translate(x,y-10);g.rotate(a);P('#ff7a1a',[[0,-1],[6,-.5],[6,.5],[0,1]],.3);BX('#fff',2,-.8,1.4,1.6,0);g.restore()}
function target(x,y=40.4){L('#8a6a3a',.6,x-2,y,x-2,y-8);L('#8a6a3a',.6,x+2,y,x+2,y-8);BX('#f6f4ee',x-3,y-12,6,6,.4);[2.2,1.4,.6].forEach((r,i)=>O(i%2?'#fff':'#14161c',x,y-9,r,i?0:.2))}
function drum(x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);BX('#d42a20',-2.6,-2.4,5.2,4.2,.4);O('#f6f4ee',0,-2.4,2.6,.35,.8);for(let k=0;k<4;k++)L('#ffcf24',.25,-2.2+k*1.5,-1.8,-1.4+k*1.5,1.4);g.restore()}
function signpost(x,list,y=40.4){L('#8a6a3a',1,x,y,x,y-22);list.forEach((s,i)=>{const r=i%2,yy=y-20+i*3.4,w=s.length*1.05+3;g.save();g.translate(x,yy);P(['#1d3f7a','#d42a20','#1f8a3a','#7a3fa0','#b06a1a'][i%5],r?[[-w,-1.3],[0,-1.3],[0,1.3],[-w,1.3],[-w-1.4,0]]:[[0,-1.3],[w,-1.3],[w+1.4,0],[w,1.3],[0,1.3]],.3);txt(s,r?-w/2:w/2,.1,1.3,'#fff');g.restore()})}
function squadMarch(x0,n,s=.56,walk=1){for(let i=0;i<n;i++){const x=x0+i*6.4;cad(x,40.4,s,{walk:walk?T*4+i*0:undefined,look:[1,0],mouth:'smile',ph:i,skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1})}}
/* ---- uniform and rank close-ups ---- */
const GOLDB='#e0b84a',NAVYB='#1d2a44';
function wedgeOn(x,y,s){const hx=x,hy=y-33.4*s,r=5.6*s;g.save();g.translate(hx-r*.3,hy-r*.75);g.rotate(-.12);P('#1d3f7a',[[-r*1.05,r*.2],[r*1.0,r*.25],[r*.75,-r*.55],[-r*.9,-r*.45]],.35*s*2);O('#ffcf24',-r*.55,-r*.05,r*.12,0);O('#ffcf24',-r*.25,-r*.05,r*.12,0);g.restore()}
function chev(x,y,w,n,c=GOLDB){for(let i=0;i<n;i++){const yy=y+i*w*.42;P(c,[[x-w,yy-w*.25],[x,yy+w*.35],[x+w,yy-w*.25],[x+w,yy],[x,yy+w*.6],[x-w,yy]],.25)}}
function crownS(x,y,s){P(GOLDB,[[x-2*s,y],[x-2*s,y-1.6*s],[x-1.1*s,y-.8*s],[x,y-2*s],[x+1.1*s,y-.8*s],[x+2*s,y-1.6*s],[x+2*s,y]],.25);BX('#d42a20',x-2*s,y-.3*s,4*s,.6*s,0)}
function propB(x,y,s){g.save();g.translate(x,y);g.rotate(T*.0);for(let k=0;k<2;k++){g.rotate(PI);P(GOLDB,[[-.5*s,0],[.5*s,0],[.9*s,-3.6*s],[-.3*s,-3.9*s]],.25)}O(GOLDB,0,0,.8*s,.25);g.restore()}
function wreathS(x,y,s){for(const sd of[-1,1]){g.strokeStyle='#5f8a3a';g.lineWidth=.8*s;g.beginPath();g.arc(x,y,2.6*s,sd<0?PI*.55:PI*.05,sd<0?PI*.95:PI*.45);g.stroke()}}
function sleeve(x,y,R,kind){O('#3a68a8',x,y,R,.5);g.save();g.globalAlpha=.15;for(let k=0;k<6;k++)L('#000',.2,x-R,y-R+k*R/3,x+R,y-R+k*R/3+R*.4);g.restore();const s=R/7;
 if(kind==='LAC')propB(x,y+R*.15,s*1.6);if(kind==='CPL')chev(x,y-R*.2,R*.55,2);if(kind==='FCPL'){crownS(x,y-R*.35,s*1.3);chev(x,y,R*.5,2)}if(kind==='SGT')chev(x,y-R*.35,R*.55,3);if(kind==='FSGT'){crownS(x,y-R*.45,s*1.2);chev(x,y-R*.1,R*.48,3)}
 if(kind==='WO2'){wreathS(x,y,s*1.6);crownS(x,y+R*.1,s*1.3)}if(kind==='WO1'){P(GOLDB,[[x-R*.35,y-R*.3],[x+R*.35,y-R*.3],[x+R*.35,y+R*.1],[x,y+R*.45],[x-R*.35,y+R*.1]],.3);crownS(x,y-R*.4,s*1.1);maple(x,y,s*.25)}
 if(kind==='AC'){txt('AIR CADET',x,y,R*.16,'#fff')}}
function slipon(x,y,s,kind){/* an officer's slip-on: navy with gold braid */g.save();g.translate(x,y);g.scale(s,s);RR(NAVYB,-3,-8,6,16,1.4,.4);O(GOLDB,0,-6.2,.6,0);
 const B={OCDT:[.3],'2LT':[.6],LT:[1],CAPT:[1,1],MAJ:[1,.5,1],LCOL:[1,1,1],COL:[1,1,1,1]}[kind];if(B){let yy=6;for(const w of B){BX(GOLDB,-3,yy-w,6,w,0);yy-=w+.9}}
 const ML={BGEN:1,MGEN:2,LGEN:3,GEN:4}[kind];if(ML){for(let i=0;i<ML;i++)maple(0,4.4-i*3,.22)}g.restore()}
function bootC(x,y,s,shine=0){g.save();g.translate(x,y);g.scale(s,s);P('#14161c',[[-5,-8],[1,-8],[2,-4],[7,-2],[8,0],[-5,0]],.4);BX('#2a2f36',-5.4,-.6,13.6,1,.3);for(let k=0;k<4;k++)L('#3a4048',.25,-1,-7+k*1.5,1.6,-7+k*1.5);if(shine)al(shine,()=>{O('#fff',4,-2,.9,0);O('rgba(255,255,255,.6)',-2,-4.6,.6,0)});g.restore()}
function hallBG(){BX(lg(0,0,0,40,'#ece4d3','#ddd2bd'),-80,-60,240,101,0);for(let r=0;r<12;r++)for(let c=0;c<40;c++){const x=-60+c*4.6+(r%2)*2.3,y=12+r*2.4;BX('rgba(120,90,50,.07)',x,y,4.3,2.15,0)}
 for(let i=0;i<4;i++){const x=22+i*12;RR('#8c8170',x-.5,14.6,7,7,.6,0);RR('#bfe0f2',x,15,6,6.2,.5,.35);L('#8c8170',.3,x+3,15,x+3,21.2)}L('#6d6658',.35,20,13.4,140,13.4);for(let k=0;k<18;k++){const x=21+k*3.8,sw=sin(T*1.5+k*.7)*.4;P(['#d42a20','#ffffff','#1f6fb5','#ffcf24'][k%4],[[x,13.6],[x+2.6,13.6],[x+1.3+sw,15.8]],.2)}
 BX('rgba(29,63,122,.85)',-60,27,200,1.6,0);BX('#7a5a3c',-60,39.6,200,1,0);BX(lg(0,40,0,60,'#c9945e','#a8743f'),-60,40.6,200,30,0);L('#ffcf24',.35,-60,45,140,45)}

/* ===== a night at a TV studio: one show set per method of instruction ===== */
const GY=40,SW=44;
const SETS=['cartoon','six','puzzle','race','proverb','chart','gd','guided','role','exp','pbl','case','apps1','apps2','crit','talk'];
const SCOL={cartoon:'#2a6fb0',six:'#3a3f6a',puzzle:'#7a3fa0',race:'#d42a20',proverb:'#1d3f7a',chart:'#2f8a3a',gd:'#e2733a',guided:'#1f6fb5',role:'#a0306a',exp:'#e2a83a',pbl:'#3a8a8a',case:'#5a4a3a',apps1:'#2a4a8a',apps2:'#2a4a8a',crit:'#2a2d36',talk:'#6a8a3a'};
const sx=id=>SETS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
function lab(t,x,y,c='#1d3f7a',sz=1.15){pill(t,x,y,c,'#fff',sz)}
const P5=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0','#e2733a'];
function mon(x,y,w,h,on=1){BX('#14161c',x,y,w,h,.35);BX(on?'#2a3a5a':'#1a1d24',x+.6,y+.6,w-1.2,h-1.2,0)}
function cam(x){L('#3a3f4a',.6,x,GY,x-2.4,GY+0);L('#3a3f4a',.5,x,GY-6,x-2.4,GY);L('#3a3f4a',.5,x,GY-6,x+2.4,GY);L('#3a3f4a',.5,x,GY-6,x,GY);BX('#2a2d36',x-3,GY-9.4,6,3.4,.3);O('#14161c',x-3.6,GY-7.7,1.2,.25);O('#d42a20',x+2,GY-9,.35,0)}
function studio(){BX('#14161c',-80,-80,SETS.length*SW+160,200,0);for(let k=0;k<SETS.length*SW/6+30;k++)L('#2a2d36',.4,-80+k*6,-6,-80+k*6,-2);BX('#3a3f4a',-80,-3,SETS.length*SW+160,1,0);BX('#2a2d36',-80,GY,SETS.length*SW+160,30,0);for(let k=0;k<SETS.length*6+20;k++)L('rgba(255,255,255,.06)',.2,-80+k*8,GY+.4,-84+k*8,GY+20)}
let CURID='title';
const ORDERS=['title','why','cartoon','six','puzzle','race','chk1','proverb','chart','gd','guided','role','exp','pbl','case','chk2','apps1','apps2','crit','talk','chk3','end'];
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title','why'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const live=id=>CURID===id;
const SET={
 cartoon(x,st){mon(x+8,8,28,20);const cx=x+22;/* a cartoon on the monitor: the teacher talks, the class drifts */g.save();g.beginPath();g.rect(x+8.6,8.6,26.8,18.8);g.clip();BX('#fbf6ea',x+8.6,8.6,26.8,18.8,0);cad(x+13,26,.28,kc('talk',[1,0],1));BX('#fff',x+16,10,10,5,.2);for(let k=0;k<3;k++)L('#9aa4aa',.2,x+17,11.4+k*1.2,x+25,11.4+k*1.2);
  [x+22,x+27,x+32].forEach((px,i)=>{cad(px,26,.24,kc('flat',[-1,.8],i+2));const q=(T*.5+i/3)%1;al(1-q,()=>txt('z',px+1+q,19-q*3,.9+q*.4,'#1d3f7a'))});g.restore();if(st>=1)lab('SAYING?',x+22,32.6,'#d42a20');if(st>=2)lab('VARY HOW WE TEACH',x+22,36.6,'#2f8a3a')},
 six(x,st){const M=['LECTURE','DEMO','IN-CLASS','PRACTICAL','GAME','FIELD TRIP'];M.forEach((t,i)=>{const mx=x+4+(i%3)*12.4,my=7+floor(i/3)*13,on=st>i;mon(mx,my,11.6,9,on);if(on){BX(P5[i],mx+.6,my+.6,10.4,7.8,0);txt(t,mx+5.8,my+5.4,.9,'#fff')}})},
 puzzle(x,st){BX('#fff',x+6,7,32,24,.35);for(let r=0;r<5;r++)for(let c=0;c<4;c++){const on=st>=2&&r>0&&c>0||st>=1&&(r===0||c===0);BX(on?(r===0||c===0?'#1d3f7a':((r+c)%2?'#ffcf24':'#6ad0ff')):'#e9e4da',x+7+c*7.6,8+r*4.4,7,3.8,.2)}if(st>=1){txt('DESCRIPTION',x+22,10.6,.75,'#fff')}if(st>=3){lab('COLOUR A',x+14,34,'#e2a83a');lab('COLOUR B',x+30,34,'#1f6fb5')}},
 race(x,st){BX('#14161c',x+10,6,24,10,.35);const t=CURID==='race'?floor(W.E*4)%600:184;txt(String(floor(t/60))+':'+String(t%60).padStart(2,'0'),x+22,13.4,4.4,'#ff5a4a');[0,1].forEach(k=>{BX('#8a6238',x+6+k*20,GY-8,12,8,.35);O(k?'#1f6fb5':'#d42a20',x+12+k*20,GY-9,1.6,.3);cad(x+12+k*20,GY-8,.3,kc('grin',[0,0],k+2))});if(st>=3)lab('+30 S PER VISIT',x+22,20,'#d42a20');if(st>=4)lab('LEAST TIME WINS',x+22,24.4,'#2f8a3a')},
 proverb(x,st){const R=[['TELL ME','FORGET','#9aa4aa'],['SHOW ME','MAY REMEMBER','#1f6fb5'],['INVOLVE ME','UNDERSTAND','#2f8a3a']];R.forEach(([a,b,c],i)=>{if(st>i){const px=x+8+i*14;g.save();g.globalAlpha=.18;g.fillStyle='#fff6c0';g.beginPath();g.moveTo(px,-2);g.lineTo(px-6,GY);g.lineTo(px+6,GY);g.closePath();g.fill();g.restore();RR('#fff',px-6,14+i*4,12,6,.4,.3);txt(a,px,17.8+i*4,1,'#14161c');lab(b,px,23.6+i*4,c,.95);cad(px,GY,.3,kc(i===2?'grin':i===1?'smile':'flat',[0,0],i+1))}})},
 chart(x,st){L('#8a6238',.6,x+14,GY,x+18,10);L('#8a6238',.6,x+30,GY,x+26,10);BX('#fff',x+12,8,20,22,.35);['DESCRIPTION','APPLICATIONS','PREP AND DEVELOPMENT','PROS AND CONS'].forEach((t,i)=>{if(st>i){txt(t,x+22,12+i*4.8,.95,P5[i]);L(P5[i],.25,x+14,13.4+i*4.8,x+30,13.4+i*4.8)}});cad(x+36,GY,.32,kc('talk',[-1,0],3))},
 gd(x,st){BX('#c89a5a',x+8,GY-1,28,1,0);for(let k=0;k<5;k++){const a=k/5*TAU+PI/2,px=x+22+cos(a)*10,dep=sin(a);cad(px,GY-1.6+dep*1.4,.28,kc(k===floor(T/2)%5?'talk':'smile',[-cos(a),0],k))}if(st>=1)lab('KNOWLEDGE, OPINIONS, FEELINGS',x+22,12,'#e2733a',1);if(st>=2)lab('SMALL CIRCLE',x+22,16.4,'#1d3f7a',1)},
 guided(x,st){BX('#1d3f7a',x+6,GY-7,16,7,.35);cad(x+14,GY-7,.3,kc('talk',[1,0],1));for(let k=0;k<3;k++)cad(x+28+k*4.6,GY,.26,kc('smile',[-1,0],k+2));const steps=min(st,3);for(let k=0;k<3;k++){const on=k<steps;al(on?1:.25,()=>{BX('#ffcf24',x+20+k*5,22-k*3,5,1,.2)})}L('#5f6873',.4,x+36,20,x+36,12);P('#d42a20',[[x+36,12],[x+39,13],[x+36,14]],.15);if(st>=1)lab('STEP BY STEP',x+24,8,'#1f6fb5');if(st>=3)lab('REVIEW',x+14,15.6,'#2f8a3a')},
 role(x,st){BX('#a0306a',x+4,10,36,1.4,0);for(let k=0;k<6;k++)P('#c0406a',[[x+4+k*6,11.4],[x+10+k*6,11.4],[x+7+k*6,14]],0);cad(x+16,GY,.34,kc('talk',[1,0],1,{c:'#e2733a'}));cad(x+26,GY,.34,kc('smile',[-1,0],3,{c:'#2f8a3a'}));BX('#fff',x+13,GY-10,3,3.6,.2);BX('#fff',x+27,GY-10,3,3.6,.2);
  if(st>=1)lab('REALISTIC ROLES',x+22,18,'#a0306a');if(st>=2){cad(x+37,GY,.28,kc('smile',[-1,0],4,{c:OFF}));lab('DEMONSTRATE',x+36,22.4,'#1d3f7a',.95)}if(st>=3)lab('DEBRIEF',x+10,22.4,'#2f8a3a')},
 exp(x,st){const cx=x+22,cy=21,r=11;for(let k=0;k<4;k++){const a0=-PI/2+k*PI/2,on=st>k;g.fillStyle=on?P5[k]:'#3a3f4a';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,a0,a0+PI/2);g.closePath();g.fill();g.strokeStyle=DARK;g.lineWidth=.35;g.stroke();const am=a0+PI/4;txt(String(k+1),cx+cos(am)*r*.62,cy+sin(am)*r*.62+.6,2,'#fff')}O('#fff',cx,cy,2,.3);const sp=CURID==='exp'?T*1.6:0;L('#14161c',.5,cx,cy,cx+cos(sp)*8,cy+sin(sp)*8);
  const N=['EXPERIENCE','REFLECT','CONCEPT','EXPERIMENT'];if(st>0)lab(N[min(st,4)-1],cx,36,P5[min(st,4)-1],1.2)},
 pbl(x,st){BX('#8a6238',x+10,GY-7,24,1.2,.35);L('#6a4a2a',.6,x+12,GY-6,x+12,GY);L('#6a4a2a',.6,x+32,GY-6,x+32,GY);BX('#c89a5a',x+19,GY-12,6,5,.3);txt('?',x+22,GY-8.4,2.4,'#14161c');for(let k=0;k<5;k++)cad(x+8+k*7,GY,.26,kc(k===2?'talk':'smile',[k<2?1:k>2?-1:0,0],k));if(st>=1)lab('A REALISTIC PROBLEM',x+22,10,'#3a8a8a');if(st>=2)lab('GROUPS OF 5 TO 7',x+22,14.4,'#1d3f7a');if(st>=3){cad(x+40,GY,.3,kc('smile',[-1,0],1,{c:OFF}));bubble(x+38,20,'?')}},
 case(x,st){BX('#c99a62',x+4,6,36,28,.35);const H=['FACTS','ASSUMPTIONS','PROBLEMS','SOLUTIONS'];H.forEach((t,i)=>{const on=st>i;al(on?1:.25,()=>{BX('#fff',x+5+i*8.8,8,8,24,.2);BX(P5[i],x+5+i*8.8,8,8,2.4,0);txt(t,x+9+i*8.8,9.8,.62,'#fff');for(let k=0;k<4;k++)RR('#ffe36a',x+6+i*8.8,12+k*4.6,6,3.6,.2,.15)})})},
 apps1(x,st){guide(x,st,['LECTURE','DEMO','IN-CLASS','PRACTICAL','GAME','FIELD TRIP'])},
 apps2(x,st){guide(x,st,['GROUP TALK','GUIDED','ROLE-PLAY','EXPERIENTIAL','PROBLEM-BASED','CASE STUDY'])},
 crit(x,st){BX('#3a3f4a',x+2,GY-12,40,12,.35);for(let k=0;k<4;k++)mon(x+4+k*9.6,4,8.8,7,1);const C=['OBJECTIVE','CONTENT','CADETS','MATERIALS','COST','YOUR ABILITY'];C.forEach((t,i)=>{const fx=x+6+i*6.4,on=st>i,v=on?sm(clamp(W.SE*2)):0;L('#14161c',.5,fx,GY-10,fx,GY-3);RR(on?P5[i]:'#9aa4aa',fx-1,GY-4-(CURID==='crit'?(i<st?5:0):5)*1,2,1.6,.2,.2);txt(t,fx,GY-1.2,.5,'#fff')});
  if(st>0)lab(C[min(st,6)-1],x+22,17,P5[min(st,6)-1],1.3)},
 talk(x,st){BX('#2f6a3a',x+8,GY-7,28,4,.35);BX('#3f8a4a',x+8,GY-10,28,3,.3);for(let k=0;k<4;k++)cad(x+12+k*6.6,GY-3,.3,kc(k===st-1?'talk':'smile',[k<2?1:-1,0],k));O('#ffcf24',x+40,GY-14,1.6,.3);L('#5f6873',.4,x+40,GY-12.4,x+40,GY);const Q=['FAVOURITE?','IN THIS LESSON?','ANOTHER?','CRITERIA?'];if(st>0)bubble(x+12+(st-1)*6.6,14,Q[min(st,4)-1])}
};
function guide(x,st,M){BX('#14161c',x+4,5,36,32,.35);for(let i=0;i<6;i++){const on=st>i;BX(on?P5[i]:'#2a2d36',x+5,6+i*5,34,4.4,.15);txt(String(i+1),x+7,8.9+i*5,1.2,'#fff');txt(M[i],x+23,8.9+i*5,1.2,on?'#fff':'#6a6f7a')}}
function bubble(x,y,t){const w=t.length*.62+3;g.fillStyle='#fff';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y,w/2,2.4,0,0,TAU);g.fill();g.stroke();P('#fff',[[x-1,y+2],[x-2,y+4],[x+.6,y+2.2]],.25);txt(t,x,y+.5,1,'#14161c')}
function scene(){studio();SETS.forEach(id=>{const x=sx(id),st=stOf(id);BX(SCOL[id],x+1,-1,SW-2,GY+1,.3);BX('rgba(255,255,255,.06)',x+1,-1,SW-2,8,0);g.save();g.beginPath();g.rect(x+1,-1,SW-2,GY+12);g.clip();SET[id](x,st);g.restore();
  /* the lights over each set: on for the live set */const on=live(id)||['title','why','end'].includes(CURID)||(CURID.startsWith('chk')&&ORDERS.indexOf(id)<ORDERS.indexOf(CURID));if(!on)BX('rgba(10,12,18,.55)',x+1,-1,SW-2,GY+1,0);for(let k=0;k<3;k++){BX('#2a2d36',x+8+k*12,-3.4,4,2.4,.25);O(on?'#ffe9a8':'#5f6873',x+10+k*12,-.8,.9,.2)}
  if(live(id)){O('#d42a20',x+SW-5,2.4,1,.2);txt('ON AIR',x+SW-12,3,1,'#ff5a4a')}});
 const cid=SETS.includes(CURID)?CURID:null;if(cid)cam(sx(cid)+SW+1.4+sin(T*.5)*.6)}

const CKT=["LECTURE", "DEMONSTRATION", "DISCUSSION", "ROLE-PLAY", "EXPERIENTIAL", "PROBLEM-BASED", "CASE STUDY", "RIGHT FIT"];
