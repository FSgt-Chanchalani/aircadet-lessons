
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

/* ===== one big comic page: panels are pencilled, then inked as the lesson reaches them ===== */
const PW=30,PH=22,GU=2,PX0=2,PY0=30;
const ORDERP=['same','pitch','tone','vol','speed','pause','artic','body','face','eye','gest','move','dress','dep','prac','nerv','door','friend'];
const NST={same:1,pitch:2,tone:2,vol:2,speed:3,pause:3,artic:1,body:2,face:3,eye:2,gest:2,move:3,dress:3,dep:4,prac:3,nerv:4,door:3,friend:2};
const PBG=['#ffe9a8','#cfe3f4','#f6d0c8','#d6f0c8','#ffe9a8','#e6d6f4','#cfe3f4','#f6d0c8','#ffe9a8','#d6f0c8','#cfe3f4','#e6d6f4','#f6d0c8','#ffe9a8','#d6f0c8','#cfe3f4','#e6d6f4','#ffe9a8'];
function pxy(i){const r=floor(i/3),c=i%3;return [PX0+c*(PW+GU),PY0+r*(PH+GU)]}
let CUR=-1,CST=0;
function fitP(i){const [x,y]=pxy(i),s=1.9;return [s,x+PW/2+3/s,y+PH/2+.2]}
function fitRows(r0,r1){const s=min(80/(3*PW+2*GU+4),84/((r1-r0+1)*(PH+GU)+4));const y0=PY0+r0*(PH+GU),y1=PY0+(r1+1)*(PH+GU);return [s,PX0+(3*PW+2*GU)/2+2/s,(y0+y1)/2-1]}
/* desk and page */
function desk(){BX(lg(0,-80,0,220,'#b07a48','#8a5a32'),-120,-90,360,330,0);for(let k=0;k<26;k++)L('rgba(60,30,10,.18)',.3,-120,-80+k*12,240,-76+k*12+sin(k)*3);
 BX('rgba(0,0,0,.18)',PX0-1,PY0-30,3*PW+2*GU+4.4,6*(PH+GU)+34,0);BX('#fbf6ea',PX0-2.6,PY0-31.6,3*PW+2*GU+5.2,6*(PH+GU)+33.6,.4);
 /* tools on the desk */g.save();g.translate(PX0+3*PW+2*GU+10,PY0+20);g.rotate(.5);BX('#ffcf24',0,0,2,26,.3);P('#f3d6a8',[[0,26],[2,26],[1,29]],.2);g.restore();
 O('#14161c',PX0+3*PW+2*GU+12,PY0+64,4,.4);O('#2a2d36',PX0+3*PW+2*GU+12,PY0+63,2.6,.2);BX('#fff',PX0-26,PY0+20,12,16,.3);for(let k=0;k<5;k++)L('#9cc8ea',.25,PX0-24,PY0+23+k*2.6,PX0-16,PY0+23+k*2.6)}
function halftone(x,y,w,h,c){g.fillStyle=c;for(let j=0;j<h/1.6;j++)for(let i=0;i<w/1.6;i++){if((i+j)%2)continue;g.beginPath();g.arc(x+i*1.6+.8,y+j*1.6+.8,.22,0,TAU);g.fill()}}
function cap(t,x,y,sz=1.05){const w=t.length*sz*.6+2;RR('#ffcf24',x,y,w,sz*1.9,.15,.3);txt(t,x+w/2,y+sz*1.25,sz,'#14161c')}
function bub(x,y,w,h,tx,ty,t,sz=1.1,o={}){const c=o.c||'#fff';
 if(o.think){O(c,tx,ty,.6,.25);O(c,(tx+x)/2,(ty+y)/2,.9,.25);g.fillStyle=c;g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y,w/2,h/2,0,0,TAU);g.fill();g.stroke()}
 else if(o.burst){const pts=[];for(let k=0;k<22;k++){const a=k/22*TAU,r=(k%2?1:.78);pts.push([x+cos(a)*w/2*r,y+sin(a)*h/2*r])}P(c,[[x-w*.1,y+h*.3],[tx,ty],[x+w*.1,y+h*.3]],.3);P(c,pts,.35)}
 else{P(c,[[x-w*.12,y+h*.3],[tx,ty],[x+w*.08,y+h*.36]],.3);g.fillStyle=c;g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y,w/2,h/2,0,0,TAU);g.fill();g.stroke();BX(c,x-w*.12-.1,y+h*.22,w*.22,h*.16,0)}
 if(t)t.split('|').forEach((l,i,a)=>txt(l,x,y+.4+(i-(a.length-1)/2)*sz*1.2,sz,o.tc||'#14161c'))}
function lin(x,y,c=1){/* listener at a desk, seen from the side */return cad(x,y,.42,c)}
const CC=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
function inst(x,y,m='talk',lk=[1,0],o={}){cad(x,y,.4,Object.assign(CC(m,lk,1),o))}
function pupil(x,y,m='smile',k=2,lk=[-1,0],o={}){cad(x,y,.34,Object.assign(CC(m,lk,k),o))}
function lineGraph(x,y,w,f,c='#d42a20'){const p=[];for(let i=0;i<=24;i++){const q=i/24;p.push(x+q*w,y-f(q))}L(c,.5,...p)}
function chk(x,y){O('#2f8a3a',x,y,1.1,.25);L('#fff',.35,x-.5,y,x-.1,y+.45,x+.6,y-.45)}
function noP(x,y,r=1.6){g.strokeStyle='#d42a20';g.lineWidth=.45;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();L('#d42a20',.45,x-r*.7,y-r*.7,x+r*.7,y+r*.7)}
/* the panels: local coords, panel is 30 x 22, floor at 19.6 */
const FL=19.6;
const PANEL={
 same(st){cap('SAME WORD, NEW VOICE',1,1);inst(6,FL,'talk',[1,0]);pupil(25,FL,'smile',3);
  const B=[['Good job.',{}],['Good job?',{c:'#e6d6f4'}],['GOOD JOB!',{burst:1,c:'#ffe9a8'}]];if(st>=1)B.forEach(([t,o],i)=>bub(12+i*5.8,6.6+i*2.6,9.6,4,8.4,9.6,t,.95,o))},
 pitch(st){cap('PITCH',1,1);inst(6,FL);pupil(25,FL,st>=2?'grin':'flat',3);BX('#fff',10.8,4,13,9,.3);
  if(st>=1){lineGraph(11.6,11,11.4,q=>2+(st>=2?3.4*sin(q*TAU*1.5+T*2)+3.6:0));pill('HIGH',22,5.4,'#1d3f7a','#fff',.75);pill('LOW',22,11.6,'#1d3f7a','#fff',.75)}if(st>=2)pill('CHANGE IT UP',17.3,15,'#d42a20','#fff',.8)},
 tone(st){cap('TONE',1,1);inst(6,FL,'talk');const mono=st<2;pupil(25,FL,mono?'flat':'smile',4,[-1,mono?.8:0]);
  if(st>=1){BX('#fff',10.8,4,13,8,.3);lineGraph(11.6,8.4,11.4,q=>mono?0:1.8*sin(q*TAU*2+T*3),mono?'#5f6873':'#2f8a3a');pill(mono?'MONOTONE':'WARM',17.3,13.6,mono?'#5f6873':'#2f8a3a','#fff',.85)}
  if(st===1)for(let k=0;k<3;k++){const q=(T*.5+k/3)%1;al(1-q,()=>txt('z',27+q*2,8-q*4,1+q,'#1d3f7a'))}},
 vol(st){cap('VOLUME',1,1);if(st>=2)for(let k=0;k<5;k++)L('#9a8f7a',.3,22+k*1.6,4+((k*3+floor(T*6))%5),23+k*1.6,6+((k*3+floor(T*6))%5));
  inst(6,FL,st>=2?'grin':'talk');pupil(25,FL,'smile',2);if(st===1)bub(13,9,7,3.4,9,11,'psst...',.8);if(st>=2){bub(15,8.4,13,6,9.4,11,'LISTEN UP!',1.25,{burst:1,c:'#ffe9a8'});pill('BEAT THE NOISE',16,16.4,'#d42a20','#fff',.8)}},
 speed(st){cap('SPEED',1,1);inst(6,FL,'talk');const s=st;
  if(s===1){bub(15,8,12,4,9,10.6,'toofasttoofast!',.9);pupil(25,FL,'flat',3);for(let k=0;k<3;k++){const a=T*4+k*2.1;O('#ffcf24',25+cos(a)*2,7+sin(a)*.6,.3,0)}}
  if(s===2){bub(15,8,12,4,9,10.6,'too...  slow...',.9);pupil(25,FL,'flat',3,[-1,.8]);txt('z',27.5,6+sin(T*2)*.4,1.2,'#1d3f7a')}
  if(s>=3){bub(15,8,12,4,9,10.6,'Every word clear.',.9);pupil(25,FL,'grin',3);chk(27,6)}if(s===0)pupil(25,FL,'smile',3)},
 pause(st){cap('PAUSE',1,1);inst(6,FL,st>=1?'smile':'talk');if(st>=1)bub(13,8,6,3.4,9,10.6,'. . .',1.2);pupil(25,FL,'smile',3);
  if(st>=1)bub(22,6,6,4,24.4,10,'',1,{think:1});if(st>=1){g.save();g.translate(22,6);g.rotate(T);for(let k=0;k<6;k++)L(DARK,.4,0,0,cos(k*PI/3)*1.2,sin(k*PI/3)*1.2);g.restore();O('#ffcf24',22,6,.5,.2)}
  if(st>=2)bub(27.4,3.6,3,3,26,6,'?',1.2);if(st>=3){star(17,14.4,1.4);pill('NEW!',17,16.8,'#d42a20','#fff',.8)}},
 artic(st){cap('ARTICULATION',1,1);inst(6,FL,'talk');pupil(25,FL,'smile',4);if(st>=1){bub(16.4,8,13,5,9,10.6,'EACH. WORD.|CLEAR.',1);for(let k=0;k<3;k++)O('#2f8a3a',13+k*3.4,13.6,.4,.15)}},
 body(st){cap('MORE THAN WORDS',1,1);inst(9,FL,'smile',[1,0]);if(st>=1){L('#1f6fb5',.4,13,9,15,8);L('#1f6fb5',.4,13,11,15.4,11);pill('BODY LANGUAGE',21,7,'#1f6fb5','#fff',.8)}
  if(st>=2){for(let k=0;k<3;k++)star(4+k*2.4,6+k*1.4+sin(T*3+k)*.3,.6);pill('DRESS AND DEPORTMENT',19,12,'#d42a20','#fff',.75)}},
 face(st){cap('FACIAL EXPRESSIONS',1,1);cad(15,47,1.3,CC(st>=3?'grin':'smile',[0,0],1));if(st>=1){pill('EYES',6,9,'#1f6fb5','#fff',.8);pill('EYEBROWS',24,7,'#1f6fb5','#fff',.8);pill('MOUTH',24,15,'#1f6fb5','#fff',.8)}
  if(st>=2)pill('MATCH YOUR TONE',8,15,'#2f8a3a','#fff',.8);if(st>=3)pill('SMILE',15,3.6,'#d42a20','#fff',.85)},
 eye(st){cap('EYE CONTACT',1,1);inst(4.6,FL,'talk',[1,0]);const n=4,cur=floor(T/2.4)%n;for(let k=0;k<n;k++){const x=12+k*5,y=FL-(k%2)*1.6;pupil(x,y,'smile',k,[-1,0])}
  if(st>=1){const x=12+cur*5;L('rgba(212,42,32,.7)',.35,7,10.4,x,FL-7.6-(cur%2)*1.6);pill('LEFT TO RIGHT',23,2.2,'#1d3f7a','#fff',.75)}if(st>=2)pill('2 TO 3 SECONDS',20,20.8,'#d42a20','#fff',.75)},
 gest(st){cap('GESTURES',1,1);inst(9,FL,'smile');if(st>=1){for(let k=0;k<3;k++){const a=-.6+k*.6+sin(T*2)*.1;L('#1f6fb5',.35,13+cos(a)*1.4,9+sin(a)*1.4,13+cos(a)*2.8,9+sin(a)*2.8)}pill('NATURAL',18,6,'#2f8a3a','#fff',.8)}
  if(st>=2){BX('#f2c79c',21.4,12,4,1.4,.25);BX('#f2c79c',20.4,11.6,1.6,2.6,.25);noP(23,12.8,2.6);pill('NO POINTING',23,17,'#d42a20','#fff',.75)}},
 move(st){cap('MOVEMENT',1,1);const x=st>=2?10+sin(T*5)*6:10+sin(T*.8)*3;inst(x,FL,'talk');pupil(26,FL,st>=2?'flat':'smile',2);
  if(st>=1)pill('CLOSER, AWAY, SIDE TO SIDE',15,4.4,'#1d3f7a','#fff',.7);if(st>=2){L('rgba(212,42,32,.6)',.3,4,17,8,15,12,17,16,15);pill('TOO MUCH',15,8,'#d42a20','#fff',.75)}if(st>=3)pill('HANDS OUT OF POCKETS',15,11.6,'#2f8a3a','#fff',.7)},
 dress(st){cap('DRESS',1,1);inst(8,FL,'grin',[1,0]);for(let k=0;k<3;k++)star(4+k*4,5+sin(T*2+k)*.4,.5);
  ['CLEAN','WELL PRESSED','RIGHT FOR THE EVENT'].forEach((t,i)=>{if(st>i){chk(15.4,6+i*4);txt(t,22,6.4+i*4,.85,'#14161c')}})},
 dep(st){cap('DEPORTMENT',1,1);inst(6,FL,'smile',[1,0]);const I=[['PREPARED',(x,y)=>{BX('#fff',x-1.2,y-1.4,2.4,2.8,.25);L('#9cc8ea',.2,x-.8,y-.4,x+.8,y-.4)}],['ON TIME',(x,y)=>{O('#fff',x,y,1.4,.25);L(DARK,.25,x,y,x,y-1);L(DARK,.25,x,y,x+.8,y)}],['CONFIDENT',(x,y)=>star(x,y,1.2)],['INTERESTED',(x,y)=>{O('#ffcf24',x,y,1.3,.25);txt('!',x,y+.5,1.3,'#14161c')}]];
  I.forEach(([t,f],i)=>{if(st>i){const x=15+(i%2)*8,y=6+floor(i/2)*7;f(x,y);txt(t,x,y+2.8,.75,'#14161c')}})},
 prac(st){cap('PRACTISE',1,1);inst(6,FL,'talk',[1,0]);for(let k=0;k<3;k++){BX('#8a6238',16+k*4.4,FL-3.6,3,.6,.25);L('#8a6238',.3,16.4+k*4.4,FL-3,16.4+k*4.4,FL);L('#8a6238',.3,18.6+k*4.4,FL-3,18.6+k*4.4,FL);BX('#8a6238',18.4+k*4.4,FL-7,.5,4,.2)}
  if(st>=1)bub(14,7,8,3.4,9,10,'Aloud!',.9);if(st>=2)pill('STANDING',23,6,'#1d3f7a','#fff',.8);if(st>=3){RR('#fff',18,9,4.4,3,.2,.25);txt('INTRO',20.2,10.9,.65,'#14161c');RR('#fff',23.6,9,4.4,3,.2,.25);txt('END',25.8,10.9,.65,'#14161c')}},
 nerv(st){cap('CONTROL NERVOUSNESS',1,1);inst(5.4,FL,st>=4?'grin':'smile',[1,0]);const I=[['KNOW THE ROOM',(x,y)=>{BX('#fff',x-1.4,y-1.4,2.8,2.8,.25);BX('#8a6238',x-.5,y-.6,1,2,.15)}],['ORGANIZE',(x,y)=>{for(let k=0;k<3;k++)BX(['#ffcf24','#cfe3f4','#fff'][k],x-1.4,y-1+k*.7,2.8,.7,.15)}],['TEST',(x,y)=>{BX('#5f6873',x-1.4,y-.9,2.8,1.8,.25);O('#9cc8ea',x+.6,y,.5,.15)}],['REHEARSE',(x,y)=>bub(x,y,3,2,x-1,y+1.4,'',1)]];
  I.forEach(([t,f],i)=>{if(st>i){const x=14.4+(i%2)*8.4,y=6.4+floor(i/2)*7;f(x,y);txt(t,x,y+2.8,.72,'#14161c');chk(x+2.4,y-1.6)}})},
 door(st){cap('AT THE DOOR',1,1);BX('#8a6238',19,4,8,FL-4,.35);BX('#6a4a2a',20,5,6,FL-5,.25);O('#ffcf24',25,12,.4,.15);const x=st>=2?mix(12,21,sm(clamp(W.SE/2))):12;inst(x,FL,st>=2?'grin':'smile',[1,0]);
  if(st>=1){const q=(T*.6)%1;al(1-q,()=>O('rgba(255,255,255,.9)',x+2.8+q*2,8-q*2,.8+q,.15));pill('DEEP BREATH',8,5.6,'#1f6fb5','#fff',.75)}if(st>=3)pill('DIAPHRAGM',8,9,'#2f8a3a','#fff',.75)},
 friend(st){cap('A FRIENDLY FACE',1,1);inst(4.6,FL,st>=2?'grin':'talk',[1,0]);for(let k=0;k<4;k++){const fr=k===2;pupil(12+k*5,FL-(k%2)*1.6,fr&&st>=1?'grin':'flat',k,[-1,0])}
  if(st>=1){L('rgba(47,138,58,.8)',.4,7,10.4,22,FL-9);star(22,FL-12.2+sin(T*3)*.3,.9)}if(st>=2)pill('CONFIDENCE',20,20.8,'#2f8a3a','#fff',.8)}
};
function panel(i){const id=ORDERP[i],[x,y]=pxy(i);const state=i<CUR?2:i===CUR?1:0;
 const draw=(st)=>{g.save();g.beginPath();g.rect(x,y,PW,PH);g.clip();BX(PBG[i],x,y,PW,PH,0);halftone(x,y,PW,PH,'rgba(20,22,28,.06)');BX('#fff',x,y+FL+.2,PW,PH-FL,0);g.translate(x,y);PANEL[id](st);g.restore()};
 if(state===2){draw(NST[id]);g.strokeStyle=DARK;g.lineWidth=.7;g.strokeRect(x,y,PW,PH);return}
 /* pencil version */al(.28,()=>draw(NST[id]));g.strokeStyle='rgba(31,111,181,.6)';g.lineWidth=.25;g.strokeRect(x+.2,y-.15,PW,PH);g.strokeRect(x-.15,y+.2,PW,PH);
 if(state===1){const p=sm(clamp(W.E/1.1));g.save();g.beginPath();g.rect(x,y,PW*p,PH);g.clip();draw(CST);g.restore();if(p>.02){g.strokeStyle=DARK;g.lineWidth=.7;g.beginPath();g.moveTo(x+PW*p,y);g.lineTo(x,y);g.lineTo(x,y+PH);g.lineTo(x+PW*p,y+PH);g.stroke();if(p>=1)g.strokeRect(x,y,PW,PH)}
  /* the inking brush rides the edge, then rests by the panel */const bx=p<1?x+PW*p:x+PW+1.6,by=p<1?y+PH*(.5+.4*sin(T*6)):y+PH-4+sin(T*2)*.4;g.save();g.translate(bx,by);g.rotate(.6);BX('#14161c',-.5,-9,1,8,.2);BX('#c9a46a',-.6,-12,1.2,3.4,.2);P('#14161c',[[-.5,-1],[.5,-1],[0,.6]],.1);g.restore()}}
function splash(mode){const x=PX0,y=PY0-28,w=3*PW+2*GU,h=26;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();BX('#cfe3f4',x,y,w,h,0);halftone(x,y,w,h,'rgba(20,22,28,.06)');
 hallBG&&0;BX('#ece4d3',x,y,w,h*.78,0);for(let k=0;k<6;k++)BX('#bfe0f2',x+6+k*15,y+3,8,7,.3);BX('#c9945e',x,y+h*.78,w,h*.22,0);
 RR('#1d3f7a',x+w*.2-1,y+5,14,9,.3,.3);for(let k=0;k<3;k++)L('#fff',.3,x+w*.2+1,y+8+k*2,x+w*.2+10,y+8+k*2);
 const tk=mode==='end';inst(x+w*.2+17,y+21,tk?'grin':'talk',[1,0]);for(let k=0;k<6;k++)pupil(x+w*.5+k*6.2,y+21-(k%2)*1.4,tk?'grin':'smile',k,[-1,0]);
 if(mode==='why'){bub(x+w*.36,y+7,14,4.6,x+w*.29,y+10,'Speak well,|teach well!',.95)}if(tk)for(let k=0;k<5;k++)star(x+w*.55+k*7,y+5+sin(T*3+k)*.6,.9);g.restore();g.strokeStyle=DARK;g.lineWidth=.7;g.strokeRect(x,y,w,h)}
function page(){desk();splash(PAGEMODE);for(let i=0;i<ORDERP.length;i++)panel(i)}
let PAGEMODE='title';
