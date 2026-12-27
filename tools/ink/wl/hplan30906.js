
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

const CKP=["COLLECT", "CONSIDER", "SELECT", "ARRANGE", "MASTER", "ROOM", "INTRODUCTION", "CONCLUSION"];
