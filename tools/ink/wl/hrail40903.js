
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

/* ===== a model railway layout: every learner rides a different train ===== */
const SW=44,RY=38;
const RS=['why','rel','mean','ret','mem','proc','dps','len','dp1','dp2','crit','strips','styles','dom','survey','try','tips','acts','stations'];
const rx=id=>RS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const VC='#1f6fb5',AC='#d42a20',KC='#2f8a3a';
function loco(x,c='#1d3f7a',kind){BX(c,x,RY-6,9,4.6,.3);BX(c,x+5.4,RY-9,3.6,3.2,.3);BX('#14161c',x+.6,RY-8.4,1.6,2.6,.25);BX('#fff',x+6,RY-8.4,2.4,1.6,.2);for(let k=0;k<3;k++){O('#14161c',x+1.6+k*3,RY-1.2,1.2,.25);O('#9aa4aa',x+1.6+k*3,RY-1.2,.4,0)}
 for(let k=0;k<3;k++){const q=(T*.6+k/3)%1;al(1-q,()=>O('rgba(255,255,255,.85)',x+1.4-q*3,RY-9-q*5,.7+q,.15))}if(kind==='a')for(let k=0;k<2;k++){const q=(T*.8+k/2)%1;al(1-q,()=>txt('♪',x+8+q*3,RY-11-q*3,1.3,AC))}}
function car(x,c,w=8,f){BX(c,x,RY-5.4,w,4,.3);BX('#bfe0f2',x+.8,RY-4.8,w-1.6,1.6,.2);O('#14161c',x+1.6,RY-1.2,.9,.2);O('#14161c',x+w-1.6,RY-1.2,.9,.2);L('#5f6873',.3,x+w,RY-3,x+w+.8,RY-3);if(f)f(x,w)}
function train(x,c,n,kind,cars){loco(x+n*8.8,c,kind);for(let i=0;i<n;i++)car(x+i*8.8,cars?cars[i]:c,8)}
function platform(x,w,sign,c='#1d3f7a'){BX('#c9b98f',x,RY-3,w,3,.3);L('#5f6873',.4,x+w/2,RY-3,x+w/2,RY-12);RR(c,x+w/2-6,RY-16,12,4,.3,.3);txt(sign,x+w/2,RY-13.4,1.1,'#fff')}
function shed(x,c,lab_){BX(c,x,RY-9,9,9,.35);P('#5f6873',[[x-1,RY-9],[x+10,RY-9],[x+4.5,RY-12.4]],.3);BX('#3a2a1c',x+2.6,RY-6,3.8,6,.25);if(lab_)txt(lab_,x+4.5,RY-10,.7,'#fff')}
function signal(x,green){L('#3a3f4a',.6,x,RY,x,RY-12);BX('#14161c',x-1.2,RY-15,2.4,4.4,.3);O(green?'#3a3f4a':'#ff3a2a',x,RY-14,.8,0);O(green?'#3ad05a':'#3a3f4a',x,RY-12,.8,0)}
function tree(x,y,s=1){O('#3f8a4a',x,y-4*s,2.6*s,.3);BX('#6a4a2a',x-.4*s,y-1.6*s,.8*s,1.6*s,.2)}
function layout(){BX(lg(0,-80,0,30,'#8fcaf0','#e8f4fb'),-80,-80,RS.length*SW+160,110,0);BX('#e9e2d0',-80,RY+3,RS.length*SW+160,120,0);for(let k=0;k<RS.length*2+4;k++){P('#9fbf8a',[[-58+k*24,22],[-46+k*24,10+(k%3)*3],[-34+k*24,22]],.25)}BX('#8cc46a',-80,22,RS.length*SW+160,18,0);for(let k=0;k<RS.length*3;k++)tree(-50+k*15+(k%2)*4,RY-4-(k%3),.6+(k%3)*.15);
 BX('#a8743f',-60,RY,RS.length*SW+120,3,.3);for(let k=0;k<RS.length*8;k++)BX('#6a4a2a',-58+k*5.6,RY-.2,1.4,1.4,0);L('#5f6873',.4,-60,RY-.2,RS.length*SW+60,RY-.2)}
let CURID='title';
const ORDERS=['title','why','rel','mean','ret','mem','proc','chk1','dps','len','dp1','dp2','crit','strips','chk2','styles','dom','survey','try','chk3','tips','acts','stations','chk4','end'];
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const pax=(x,k,m='smile',lk=[0,0])=>cad(x,RY-3,.26,kc(m,lk,k));
const RF={
 why(x,st){platform(x+2,40,'ALL ABOARD','#1d3f7a');pax(x+8,1);pax(x+14,2,'grin');pax(x+20,3);if(st>=1||CURID==='why'){train(x+24,'#1d3f7a',1,'')}},
 rel(x,st){L('#8a6a3a',.5,x+10,RY,x+10,RY-14);P('#ffcf24',[[x+10,RY-14],[x+18,RY-14],[x+19,RY-13],[x+18,RY-12],[x+10,RY-12]],.3);txt('WHY?',x+14,RY-12.6,1.1,'#14161c');if(st>=1)lab('THEY DECIDE',x+14,8,'#1d3f7a');
  if(st>=2){car(x+22,'#2f8a3a',8,(cx,w)=>{BX('#c89a5a',cx+1,RY-8,6,2.6,.25)});car(x+31,'#d42a20',8,(cx,w)=>{for(let k=0;k<4;k++)BX('#c89a5a',cx+.6+(k%2)*3.4,RY-8-floor(k/2)*2.6-2,3,2.4,.2)});noX(x+35,RY-11,3);lab('LESS IS MORE',x+30,12,'#2f8a3a')}},
 mean(x,st){const L3=[['REFLECT','#1f6fb5'],['RELATE','#2f8a3a'],['APPLY','#d42a20']];if(st>=1){BX('#9cc8ea',x+2,RY-4,12,4,.25);L('rgba(255,255,255,.8)',.3,x+3,RY-2,x+12,RY-2)}if(st>=2){BX('#e9dcc0',x+16,RY-8,4,8,.3);BX('#d8c8a8',x+21,RY-10,4,10,.3);P('#b0443a',[[x+15,RY-8],[x+21,RY-8],[x+18,RY-11]],.25)}if(st>=3){P('#5f6873',[[x+30,RY],[x+30,RY-8],[x+34,RY-12],[x+42,RY-12],[x+42,RY]],.35);BX('#14161c',x+33,RY-7,7,7,0)}L3.forEach(([t,c],i)=>{if(st>i)lab(t,x+8+i*13,10+i*3,c)})},
 ret(x,st){train(x+4,'#7a3fa0',2,'');O('#fff',x+33,RY-15,5,.35);const v=st>=2?.9:st>=1?.5:.1,a=PI*.75+v*PI*1.5;for(let k=0;k<10;k++){const b=PI*.75+k/9*PI*1.5;L(DARK,.2,x+33+cos(b)*4,RY-15+sin(b)*4,x+33+cos(b)*4.6,RY-15+sin(b)*4.6)}L('#d42a20',.45,x+33,RY-15,x+33+cos(a+sin(T*4)*.03)*3.6,RY-15+sin(a)*3.6);if(st>=1)lab('REMEMBER IT LATER',x+20,6,'#7a3fa0');if(st>=2)lab('SAY IT AND DO IT: 90%',x+33,10,'#2f8a3a',1)},
 mem(x,st){const C4=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a'];for(let i=0;i<4;i++){const on=st>i;al(on?1:.3,()=>shed(x+2+i*10.4,C4[i],''))}if(st>=1)lab('STORED IN DIFFERENT PLACES',x+22,8,'#1d3f7a',1);if(st>=4){O('#ff5a7a',x+22,14,1.6,.3);txt('♥',x+22,15,2,'#fff');lab('STRONG EMOTIONS',x+22,19,'#d42a20',1)}},
 proc(x,st){signal(x+30,st>=2&&(T%4>2));train(x+4,'#1d3f7a',1,'');O('#fff',x+12,10,4,.35);const a=-PI/2+(T*.3)%TAU;L('#d42a20',.35,x+12,10,x+12+cos(a)*3,10+sin(a)*3);if(st>=1)lab('1 MIN PER YEAR OF AGE',x+18,17,'#e2733a',1);if(st>=2)lab('TIME TO THINK',x+34,8,'#2f8a3a')},
 dps(x,st){[['DP 1 · 12–14','#e2a83a'],['DP 2 · 15–16','#1f6fb5'],['DP 3 · 17–18','#7a3fa0']].forEach(([t,c],i)=>{if(st>i){platform(x+1+i*14,12.6,t,c);pax(x+5+i*14,i);pax(x+10+i*14,i+2)}})},
 len(x,st){[1,2,4].forEach((n,i)=>{if(st>i){const y=0;g.save();g.translate(0,-i*9);train(x+4,['#e2a83a','#1f6fb5','#7a3fa0'][i],n,'');g.restore();lab(['SAME LESSON','2 TO 3 LESSONS','4 OR MORE'][i],x+36,RY-6-i*9,['#e2a83a','#1f6fb5','#7a3fa0'][i],.9)}})},
 dp1(x,st){platform(x+2,40,'DP 1','#e2a83a');for(let k=0;k<4;k++)pax(x+6+k*5,k,k===1?'talk':'smile');cad(x+30,RY-3,.32,kc('smile',[-1,0],1,{c:OFF}));const T4=['CONCRETE','SUPERVISION','ACTIVE','"ME"'];T4.forEach((t,i)=>{if(st>i)lab(t,x+8+(i%2)*14,6+floor(i/2)*4,'#e2a83a',1)})},
 dp2(x,st){platform(x+2,40,'DP 2','#1f6fb5');for(let k=0;k<4;k++)pax(x+6+k*5,k+1,k===2?'talk':'smile');const T4=['TO ABSTRACT','THINKING SKILLS','FAIRNESS','FIT IN?'];T4.forEach((t,i)=>{if(st>i)lab(t,x+10+(i%2)*16,6+floor(i/2)*4,'#1f6fb5',1)})},
 crit(x,st){BX('#3a3f4a',x+4,RY-14,36,14,.4);const C4=['ACTIVE','STRUCTURE','CHOICE','GOALS'];C4.forEach((t,i)=>{const lx=x+9+i*8.6,on=st>i,ang=on?(i===0?0:sin(T*1.5+i)*.5):-.5;L('#9aa4aa',.5,lx,RY-4,lx+sin(ang)*6,RY-4-cos(ang)*6);O(on?['#d42a20','#1f6fb5','#2f8a3a','#e2a83a'][i]:'#5f6873',lx+sin(ang)*6,RY-4-cos(ang)*6,1,.25);txt(t,lx,RY-1.6,.65,'#fff')});lab('DP 1  ⇄  DP 2',x+22,8,'#14161c')},
 strips(x,st){BX('#8a6238',x+4,4,36,30,.35);BX('#c99a62',x+5,5,34,28,.2);txt('DP 1',x+13,9,1.6,'#e2a83a');txt('DP 2',x+31,9,1.6,'#1f6fb5');L('#14161c',.3,x+22,6,x+22,32);const n=st>=4?6:st>=3?3:st>=1?1:0;for(let k=0;k<n;k++)BX('#fff',x+7+(k%2)*18,12+floor(k/2)*5,12,3,.2)},
 styles(x,st){if(st>=1){g.save();g.translate(0,-18);train(x+2,VC,1,'');O('#fff',x+6,RY-8,1,.25);O(DARK,x+6.2,RY-8,.4,0);g.restore();lab('VISUAL',x+34,RY-22,VC)}if(st>=2){g.save();g.translate(0,-9);train(x+2,AC,1,'a');g.restore();lab('AUDITORY',x+34,RY-13,AC)}if(st>=3){BX(KC,x+4,RY-4,10,3,.3);O('#14161c',x+6,RY-1,1,.25);O('#14161c',x+12,RY-1,1,.25);const q=sin(T*4)*1.6;L('#5f6873',.5,x+9,RY-4,x+9,RY-8);L('#5f6873',.5,x+6+q,RY-8,x+12-q,RY-8);pax(x+5,2,'grin');pax(x+13,3,'grin');lab('KINAESTHETIC',x+34,RY-4,KC)}},
 dom(x,st){train(x+4,VC,2,'',[VC,AC]);car(x+4+2*8.8,KC);g.save();g.translate(x+34,12);g.fillStyle='#fff';g.strokeStyle=DARK;g.lineWidth=.35;g.beginPath();g.ellipse(0,0,5,3,0,0,TAU);g.fill();g.stroke();O(VC,0,0,2,.25);O(DARK,0,0,.8,0);g.restore();if(st>=1)lab('MOST LEARN BY SEEING',x+22,22,VC);if(st>=2)lab('TEACH ALL THREE WAYS',x+18,6,'#14161c')},
 survey(x,st){BX('#b0443a',x+4,RY-14,12,14,.35);BX('#bfe0f2',x+6,RY-12,8,5,.25);txt('TICKETS',x+10,RY-15,.8,'#fff');if(st>=1){BX('#fff',x+18,RY-14,8,10,.3);for(let k=0;k<4;k++){BX('#fff',x+19,RY-12.4+k*2,1,1,.15);L('#9cc8ea',.2,x+20.6,RY-12+k*2,x+25,RY-12+k*2)}}if(st>=2){['V','A','K'].forEach((t,i)=>{O([VC,AC,KC][i],x+31+i*4,10,1.6,.3);txt(t,x+31+i*4,10.8,1.4,'#fff')})}if(st>=3)[VC,AC,KC].forEach((c,i)=>{pax(x+30+i*4.6,i,'smile');BX(c,x+28.4+i*4.6,RY-3.4,3.2,.6,0)})},
 try(x,st){BX('#a8743f',x+4,RY-6,36,1.2,.3);L('#6a4a2a',.6,x+6,RY-5,x+6,RY);L('#6a4a2a',.6,x+38,RY-5,x+38,RY);
  if(st>=1){P('#fff',[[x+7,RY-7],[x+15,RY-7],[x+13,RY-9],[x+9,RY-9]],.25);P('#fff',[[x+11,RY-9],[x+11,RY-13],[x+13,RY-9]],.2);lab('HEAR IT',x+11,RY-17,AC,1);txt('♪',x+14,RY-15,1.2,AC)}if(st>=2){P('#7ad06a',[[x+18,RY-7],[x+26,RY-7],[x+22,RY-11]],.25);O('#fff',x+21,RY-9.4,.4,.1);O('#fff',x+23,RY-9.4,.4,.1);const j=abs(sin(T*3))*2;g.save();g.translate(0,-j);g.restore();lab('SEE IT',x+22,RY-17,VC,1)}
  if(st>=3){P('#ffcf24',[[x+29,RY-7],[x+37,RY-7],[x+33,RY-12]],.25);L(DARK,.2,x+33,RY-12,x+33,RY-7);lab('WATCH AND DO',x+33,RY-17,KC,1)}},
 tips(x,st){const TL=[['SEATS TO SEE',VC],['DISCUSSION',AC],['HANDS-ON',KC]];TL.forEach(([t,c],i)=>{const on=st>i;al(on?1:.3,()=>{car(x+2+i*12,c,11);lab(t,x+7.5+i*12,RY-10-i*3,c,.95)})});loco(x+38,'#1d3f7a','')},
 acts(x,st){[['DP 1','#e2a83a',['VERY STRUCTURED','LOTS OF PLAY','SHORT']],['DP 2','#1f6fb5',['REASONS','SOME CHOICE','2 TO 3 LESSONS']]].forEach(([t,c,L3],i)=>{if(st>i){const bx=x+3+i*20;BX('#14161c',bx,6,18,22,.35);BX(c,bx,6,18,4,0);txt(t,bx+9,9,1.4,'#fff');L3.forEach((l,j)=>txt(l,bx+9,14.6+j*4.4,.9,'#ffcf24'))}})},
 stations(x,st){O('#a8743f',x+22,RY-5,12,.4);O('#8a6238',x+22,RY-5,8,.3);const a=CURID==='stations'?T*.3:0;g.save();g.translate(x+22,RY-5);g.rotate(a);BX('#5f6873',-9,-.6,18,1.2,.2);g.restore();
  for(let i=0;i<4;i++){const on=st>i;const bx=x+4+i*10;al(on?1:.3,()=>{shed(bx,['#d42a20','#1f6fb5','#2f8a3a','#e2a83a'][i],String(i+1))})}}
};
function noX(x,y,r){g.strokeStyle='#d42a20';g.lineWidth=.5;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();L('#d42a20',.5,x-r*.7,y-r*.7,x+r*.7,y+r*.7)}
function scene(){layout();RS.forEach(id=>{const x=rx(id);g.save();g.beginPath();g.rect(x,-20,SW,62);g.clip();RF[id](x,stOf(id));g.restore()});
 /* a train runs the whole layout in wide views */if(['title','end'].includes(CURID)||CURID.startsWith('chk')){const q=(T*3)%(RS.length*SW);train(q-30,'#1d3f7a',2,'',[VC,AC])}}

const CKR3=["RELEVANT", "MEANINGFUL", "RETENTION", "PROCESSING", "DP 1", "DP 2", "STYLES", "TIPS"];
