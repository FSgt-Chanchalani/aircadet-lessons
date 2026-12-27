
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

/* ===== a winter carnival on a frozen lake ===== */
const GY=40;
const RX={why:0,rule:40,interest:80,comp:120,emph:160,part:200,acc:240,conf:280,icepac:320,stations:372,rotate:372,share:436};
function fitR([x0,y0,x1,y1],pad=2){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const fitX=(x,w=40)=>fitR([x+3,15,x+w-3,46],1);
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const cdt=(x,m='smile',k=2,lk=[0,0],s=.34)=>cad(x,GY,s,kc(m,lk,k,{c:['#d42a20','#1f6fb5','#2f8a3a','#7a3fa0','#e2733a'][k%5]}));
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz)}
function iceB(x,y,w,h,letter,glow=0){BX('rgba(190,228,250,.85)',x,y,w,h,.35);BX('rgba(255,255,255,.5)',x+.6,y+.6,w*.3,h*.2,0);L('rgba(255,255,255,.7)',.25,x+w*.7,y+h*.2,x+w*.85,y+h*.6);if(glow)O('rgba(255,236,160,'+(.35*glow)+')',x+w/2,y+h/2,max(w,h)*.8,0);if(letter)txt(letter,x+w/2,y+h*.68,h*.62,'#1d3f7a')}
function pine(x,y,s){P('#2f6a4a',[[x,y-9*s],[x-3*s,y-3*s],[x+3*s,y-3*s]],.25);P('#2f6a4a',[[x,y-6*s],[x-4*s,y],[x+4*s,y]],.25);P('#fff',[[x,y-9*s],[x-1.4*s,y-6.4*s],[x+1.4*s,y-6.4*s]],0);BX('#6a4a2a',x-.5*s,y,s,1.6*s,.2)}
function lake(){BX(lg(0,-50,0,30,'#1b2550','#6b5a9a'),-80,-80,640,112,0);for(let k=0;k<40;k++)O('#fff',-60+k*13.7,-40+((k*7)%11)*2.6,.18+(k%3)*.06,0);
 O('#f4f0d8',300,-28,4,0);for(let k=0;k<3;k++){g.strokeStyle=['rgba(80,220,160,.25)','rgba(120,180,255,.2)','rgba(200,120,255,.15)'][k];g.lineWidth=2.4;g.beginPath();for(let i=0;i<=40;i++){const x=-60+i*16,y=-30+k*4+sin(i*.5+T*.4+k)*3;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 P('#3a4a70',[[-80,26],[-40,18],[0,22],[60,16],[120,21],[200,15],[280,20],[360,14],[440,19],[520,15],[560,22],[560,30],[-80,30]],0);for(let k=0;k<60;k++)pine(-70+k*10.3,29,.5+((k*3)%4)*.12);
 BX('#eef4fa',-80,29,640,60,0);BX('rgba(170,214,240,.6)',-80,GY+1.2,640,8,0);for(let k=0;k<50;k++)L('rgba(255,255,255,.8)',.2,-70+k*12,GY+3+(k%3)*1.5,-64+k*12,GY+2.4+(k%3)*1.5);
 for(let k=0;k<64;k++){const x=-60+k*9;L('#5f6873',.15,x,10,x+9,11.4+sin(k)*.4)}for(let k=0;k<64;k++){O(['#ffcf24','#ff6a5a','#6ad0ff','#8cf06a'][k%4],-60+k*9+4.5,11.4+(k%2)*.3,.45+.15*sin(T*3+k),0)}}
function swan(x,y,u){/* ice swan under a cloth that lifts */g.save();g.translate(x,y);BX('rgba(190,228,250,.9)',-6,-2,12,2,.3);P('rgba(200,236,252,.92)',[[-5,-2],[4,-2],[6,-5],[3,-6],[-3,-5]],.3);L('rgba(200,236,252,1)',1.4,2,-5,2.6,-10,1,-12);O('rgba(200,236,252,1)',1,-12,1.2,.3);P('#ffcf24',[[0,-12.4],[-1.6,-12],[0,-11.6]],.15);g.restore();
 if(u<1){const lift=u*14;P('#d42a20',[[x-7,y-lift*.2],[x+7,y-lift*.2],[x+5,y-13-lift],[x-5,y-13-lift]],.3)}}
function tent(x,c,lab_){P(c,[[x-6,GY],[x+6,GY],[x,GY-10]],.35);P('#fff',[[x-1.6,GY],[x+1.6,GY],[x,GY-4]],.2);L('#5f6873',.3,x,GY-10,x,GY-12);P(c,[[x,GY-12],[x+2.4,GY-11.4],[x,GY-10.8]],.15);if(lab_)lab(lab_,x,GY-14.6,c,1)}
function judge(x){BX('#8a6238',x-7,GY-5,14,1,.3);L('#6a4a2a',.5,x-6,GY-4,x-6,GY);L('#6a4a2a',.5,x+6,GY-4,x+6,GY)}
const ORDERS=['title','why','rule','interest','comp','emph','part','acc','conf','icepac','chk1','stations','rotate','share','chk2','end'];
let CURID='title';
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||CURID==='end'||CURID==='title')return 9;if(a<b)return 0;return W.ST}
function carnival(){lake();const s=stOf;
 /* gate */L('#8a6238',1,6,GY,6,GY-16);L('#8a6238',1,30,GY,30,GY-16);g.strokeStyle='#d42a20';g.lineWidth=1.6;g.beginPath();g.arc(18,GY-14,12.4,PI*1.05,PI*1.95);g.stroke();for(let k=0;k<7;k++){const a=PI*1.1+k*.13*PI;O(['#ffcf24','#6ad0ff'][k%2],18+cos(a)*12.4,GY-14+sin(a)*12.4,.5,0)}
 const ws=s('why');[0,1,2].forEach(k=>cdt(13+k*5,ws>=1?'grin':'smile',k,[1,0]));if(ws>=2||CURID==='why'&&0)0;cad(32,GY,.4,kc('talk',[-1,0],1));if(ws>=1&&CURID==='why')lab('YOUR CLASS',18,17,'#1d3f7a');if(ws>=2&&CURID==='why')lab('YOUR JOB',30,21,'#d42a20');
 /* rule board and six plain blocks */const rs=s('rule');L('#8a6238',.8,52,GY,52,GY-12);BX('#fff',44,GY-22,16,10,.35);txt('A BASIC TRUTH',52,GY-18.6,1.05,'#14161c');txt('YOU ACT ON',52,GY-15.6,1.05,'#14161c');for(let k=0;k<6;k++)al(rs>=2?1:.35,()=>iceB(62+(k%3)*5,GY-5-floor(k/3)*5,4.6,4.6,''));if(rs>=2)lab('SIX GUIDELINES',69,GY-15,'#2f8a3a');
 /* interest: the ice swan */const is=s('interest');swan(100,GY,is>=2?1:is===1?.25:0);[0,1].forEach(k=>cdt(88+k*24,is>=2?'grin':'smile',k+2,[k?-1:1,0]));if(is>=1&&is<2)txt('?',88,GY-14,2,'#ffcf24');if(is>=2)for(let k=0;k<5;k++)star(94+k*3,GY-18+sin(T*3+k)*1.2,.6);if(CURID==='interest'){['AROUSE','CREATE','MAINTAIN'].forEach((t,i)=>{if(is>i)lab(t,108,16.4+i*3.2,['#d42a20','#2f8a3a','#1f6fb5'][i])})}
 /* comprehension: build on what they know */const cs=s('comp');iceB(126,GY-6,12,6,'');txt('WHAT THEY KNOW',132,GY-2.2,.8,'#1d3f7a');if(cs>=1){iceB(128,GY-11,8,5,'');iceB(129.5,GY-15,5,4,'')}cdt(140.6,'smile',3,[-1,0]);
  if(cs>=2){const w=sin(T*3)*.08;g.save();g.translate(152,GY);g.rotate(w);for(let k=0;k<6;k++)iceB(-2.4+((k%2)*.8),-4-k*4,4.6,4,'');g.restore();noX(152,GY-14);lab('NOT TOO MUCH, TOO SOON',146,17,'#d42a20',1)}
 /* emphasis */const es=s('emph');cad(170,GY,.4,kc('talk',[1,0],1));if(es>=1){P('#e2733a',[[172.6,GY-9],[176,GY-11],[176,GY-6],[172.6,GY-8]],.25);for(let k=0;k<3;k++)L('#ffcf24',.3,177+k*1.2,GY-10.4+k*.4,178+k*1.2,GY-11-k*.8);lab('VOICE',176,GY-16,'#d42a20')}
  if(es>=2){L('#8a6238',.6,186,GY,186,GY-8);BX('#fff',181,GY-16,10,8,.3);iceB(183,GY-14,6,4,'');lab('TRAINING AIDS',186,GY-19,'#1f6fb5',1)}if(es>=3){iceB(192,GY-6,6,6,'');cdt(196.4,'grin',2,[-1,0],.3);lab('ACTIVITIES',194,18,'#2f8a3a',1)}
  for(let k=0;k<2;k++){g.save();g.globalAlpha=.18;g.fillStyle='#fff6c0';g.beginPath();g.moveTo(166+k*30,-2);g.lineTo(176+k*14-6,GY);g.lineTo(176+k*14+6,GY);g.closePath();g.fill();g.restore()}
 /* participation */const ps=s('part');for(let k=0;k<3;k++){const x=208+k*9+(ps>=2?sin(T*2+k)*3:0);cdt(x,ps>=2?'grin':'smile',k+1,[0,0],.34);if(ps>=1){O('#fff',x+2,GY-15,1.8,.25);txt(['?','!','★'][k],x+2,GY-14.4,1.4,'#1d3f7a')}}if(CURID==='part'){if(ps>=1)lab('MINDS',212,17,'#7a3fa0');if(ps>=2)lab('BODIES',228,17,'#2f8a3a')}
 /* accomplishment: the toboggan hill */const as=s('acc');P('#fff',[[244,GY],[262,GY-14],[268,GY-14],[278,GY]],.35);P('#dde9f2',[[262,GY-14],[268,GY-14],[278,GY],[270,GY]],0);for(let k=0;k<3;k++)L('rgba(31,111,181,.3)',.25,247+k*3,GY-.5,262+k*1.4,GY-13.5);pine(276,GY,.6);pine(281,GY,.5);{const q=(T*.3)%1;const x=mix(268,282,q);if(as>=2)0;BX('#d42a20',x-2,GY-1-0,4,.8,.2)}L('#8a6238',.5,265,GY-14,265,GY-20);P('#d42a20',[[265,GY-20],[269,GY-19],[265,GY-18]],.15);
  const q=as>=1?sm(clamp((W.E%4)/3)):0;cad(mix(250,264,as>=1?1:0),GY-(as>=1?14:0)-0,.3,kc(as>=2?'grin':'smile',[1,0],4,{c:'#e2733a'}));if(as>=2)for(let k=0;k<3;k++)star(260+k*4,GY-26+sin(T*3+k),.7);if(CURID==='acc'&&as>=2)lab('SATISFIED',254,17,'#2f8a3a')
 /* confirmation: judges' table */const fs=s('conf');judge(298);cad(294,GY,.36,kc('smile',[1,0],1,{c:OFF}));cad(302,GY,.36,kc('smile',[1,0],3,{c:OFF}));cdt(312,'smile',2,[-1,0]);if(fs>=1){for(let k=0;k<2;k++){L('#8a6238',.3,294+k*8,GY-13,294+k*8,GY-16);BX('#fff',292+k*8,GY-21,4,5,.25);chkM(294+k*8,GY-18.4)}}if(fs>=2){O('#2f8a3a',312,GY-15,1.4,.25);L('#fff',.35,311.4,GY-15,311.8,GY-14.5,312.6,GY-15.6);lab('BOTH FIND OUT',304,17,'#2f8a3a')}
 /* ICEPAC */const ic=s('icepac');'ICEPAC'.split('').forEach((c,i)=>{const on=ic>i;iceB(324+i*7.6,GY-9,7,9,c,on&&CURID==='icepac'&&ic===i+1?1:0);if(!on&&CURID==='icepac')BX('rgba(20,26,48,.35)',324+i*7.6,GY-9,7,9,0)});
  if(CURID==='icepac'){const W6=['INTEREST','COMPREHENSION','EMPHASIS','PARTICIPATION','ACCOMPLISHMENT','CONFIRMATION'];if(ic>0)lab(W6[ic-1],347,20,'#1d3f7a',1.4)}
 /* six station tents */const ss=s('stations');const TC=['#d42a20','#1f6fb5','#2f8a3a','#7a3fa0','#e2733a','#1d3f7a'];for(let k=0;k<6;k++){const x=378+k*9.6;tent(x,TC[k],'');txt(String(k+1),x,GY-5.6,1.4,'#fff')}
  if(CURID==='stations'&&ss>=2)['LEADER','RECORDER','READER'].forEach((t,i)=>{cdt(384+i*12,'smile',i,[0,0],.3);lab(t,384+i*12,GY-20+(i%2)*3,['#d42a20','#1f6fb5','#2f8a3a'][i],.95)});
  if(CURID==='rotate'){const rs2=W.ST;if(rs2>=1){BX('#fff',378,15,7,9,.3);for(let k=0;k<4;k++)L('#9cc8ea',.2,379,17+k*1.6,384,17+k*1.6)}if(rs2>=2){O('#fff',420,19,4,.3);const a=-PI/2+(T*.5)%TAU;L('#d42a20',.35,420,19,420+cos(a)*3,19+sin(a)*3);txt('5 MIN',420,25.4,1,'#fff')}if(rs2>=3){g.strokeStyle='#ffcf24';g.lineWidth=.6;g.beginPath();g.ellipse(402,GY-4,30,4,0,PI*.1,PI*1.9);g.stroke();P('#ffcf24',[[402+30*cos(PI*1.9)-1,GY-4+4*sin(PI*1.9)-1.4],[402+30*cos(PI*1.9)+1.6,GY-4+4*sin(PI*1.9)],[402+30*cos(PI*1.9)-.6,GY-4+4*sin(PI*1.9)+1.2]],0);lab('CLOCKWISE',402,26,'#14161c')}}
 /* share: the bonfire circle */const hs=s('share');fireC(456,GY);for(let k=0;k<5;k++){const x=442+k*7+(k>=2?3:0);if(k===2)continue;cdt(x,hs>=1&&k===1?'talk':'grin',k,[x<456?1:-1,0],.32)}if(CURID==='share'){if(hs>=1)lab('READ OUT',448,18,'#1f6fb5');if(hs>=2)lab('ADD WHAT IS DIFFERENT',458,22,'#2f8a3a',1)}
 if(CURID==='end')for(let k=0;k<5;k++){const q=(T*.5+k/5)%1,x=60+k*90,y=-8-q*14;al(1-q,()=>{for(let j=0;j<10;j++){const a=j/10*TAU;L(['#ffcf24','#ff6a5a','#6ad0ff','#8cf06a','#fff'][k],.3,x,y,x+cos(a)*q*8,y+sin(a)*q*8)}})}}
function noX(x,y){g.strokeStyle='#d42a20';g.lineWidth=.6;g.beginPath();g.arc(x,y,5,0,TAU);g.stroke();L('#d42a20',.6,x-3.5,y-3.5,x+3.5,y+3.5)}
function chkM(x,y){L('#2f8a3a',.4,x-1,y,x-.2,y+.8,x+1.2,y-1)}
function fireC(x,y){for(let k=0;k<3;k++)L('#6a4a2a',.8,x-3+k*3,y,x+3-k*3,y-1.6);const f=sin(T*8)*.4;P('#ff6a2a',[[x-2.6,y-1],[x,y-7+f],[x+2.6,y-1]],.25);P('#ffcf24',[[x-1.4,y-1],[x,y-4.4-f],[x+1.4,y-1]],0);for(let k=0;k<3;k++){const q=(T*.8+k/3)%1;al(1-q,()=>O('#ffcf24',x+sin(k*3+q*4)*1.4,y-7-q*8,.25,0))}}
