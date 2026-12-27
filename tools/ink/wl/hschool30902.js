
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

/* ===== a school cut open like a doll house: one bright room per method ===== */
const RW=28,RH=20,WL=1.6,FLR=18.6;
const GRID=[['know','kprep','skill','sprep','music'],['lec','demo','icl','prac','game'],['stn','five','topics','share','lobby']];
const RC={know:'#cfe3f4',kprep:'#ffe9a8',skill:'#d6f0c8',sprep:'#f6d0c8',music:'#e6d6f4',lec:'#ffe9a8',demo:'#cfe3f4',icl:'#e6d6f4',prac:'#f6d0c8',game:'#d6f0c8',stn:'#d6f0c8',five:'#cfe3f4',topics:'#ffe9a8',share:'#f6d0c8',lobby:'#ece4d3'};
function rxy(id){for(let r=0;r<3;r++){const c=GRID[r].indexOf(id);if(c>=0)return [WL+c*(RW+WL),WL+r*(RH+WL)]}return [158,44]}
function fitR([x0,y0,x1,y1],pad=2){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.6);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const fitRoom=id=>{const [x,y]=rxy(id);return fitR([x,y,x+RW,y+RH],2.4)};
const BWID=5*(RW+WL)+WL,BHGT=3*(RH+WL)+WL;
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const tch=(x,m='talk',lk=[1,0])=>cad(x,FLR,.34,kc(m,lk,1));const cdt=(x,m='smile',k=2,lk=[-1,0],s=.28)=>cad(x,FLR,s,kc(m,lk,k));
function desk(x){BX('#a8743f',x-2.4,FLR-4.2,4.8,.8,.25);L('#6a4a2a',.4,x-2,FLR-3.4,x-2,FLR);L('#6a4a2a',.4,x+2,FLR-3.4,x+2,FLR)}
function wb(x,y,w,h){BX('#fff',x,y,w,h,.3);BX('#9aa4aa',x,y+h,w,.5,.2)}
function books(x,y,w){BX('#8a6238',x,y,w,.6,.2);for(let i=0;i<w/1.2;i++)BX(['#d42a20','#1f6fb5','#2f8a3a','#ffcf24','#7a3fa0'][i%5],x+i*1.2+.1,y-3+(i%3)*.4,1,3-(i%3)*.4,.15)}
function rope(x,y,k=0){g.strokeStyle='#c9a46a';g.lineWidth=.45;g.beginPath();g.moveTo(x-2,y);g.bezierCurveTo(x-1,y-2-k,x+1,y+2,x+2,y-.4);g.stroke()}
const lab=(t,x,y,c='#1d3f7a',sz=.85)=>pill(t,x,y,c,'#fff',sz*1.15);
const ROOM={
 know(st){books(1,8,8);books(19,8,8);wb(8.6,2.2,11,6);if(st>=1){['WHO','WHAT','WHEN','WHERE','WHY'].forEach((w,i)=>txt(w,11+((i%3)*3.2),4+floor(i/3)*2.6,.75,'#1d3f7a'))}tch(5);[14,19.6,25].forEach((x,i)=>{desk(x);cdt(x,i===1&&st>=2?'talk':'smile',i+2)});if(st>=2)txt('?',19.6,8.6,1.6,'#d42a20');if(st>=3)lab('QUESTIONS',22,1.6,'#2f8a3a')},
 kprep(st){BX('#a8743f',8,FLR-6,14,1,.3);L('#6a4a2a',.5,9,FLR-5,9,FLR);L('#6a4a2a',.5,21,FLR-5,21,FLR);L('#5f6873',.4,20,FLR-6,19,FLR-10);O('#ffcf24',18.6,FLR-10.4,1.2,.25);tch(4.4,'smile');
  if(st>=1)['LECTURE','DEMO','GAME'].forEach((t,i)=>{g.save();g.translate(11+i*2.6,FLR-8);g.rotate(-.3+i*.3);RR(['#ffe36a','#cfe3f4','#ffc8d0'][i],-1.6,-2.2,3.2,4.4,.2,.2);g.restore()});if(st>=2){books(10,FLR-6.2,5);lab('RESEARCH',14,3,'#1f6fb5')}if(st>=3){O('#fff',24,7,2.6,.3);txt('?',24,8,2,'#d42a20');lab('AIDS',24,12,'#7a3fa0')}},
 skill(st){wb(7,2,14,6);['1','2','3'].forEach((n,i)=>{rope(10+i*4,5.6,i);txt(n,8.6+i*4,3.6,.8,'#d42a20')});tch(5,'talk');rope(8.6,FLR-6.4,1);
  [16,21,26].forEach((x,i)=>{cdt(x,'smile',i+2);if(st>=2)rope(x+1.6,FLR-4.4,i)});if(st>=2)lab('PRACTISE',21,1.6,'#2f8a3a');if(st>=3){L('rgba(212,42,32,.5)',.3,7,FLR-9,16,FLR-7);lab('WATCH',12,10.6,'#d42a20')}},
 sprep(st){wb(3,2,12,6);if(st>=1)['1','2','3'].forEach((n,i)=>{BX('#fff',4+i*3.8,3,3,3,.2);txt(n,5.5+i*3.8,5.1,1,'#1d3f7a')});tch(8,st>=2?'talk':'smile');if(st>=2)lab('REHEARSE',8,10.4,'#1f6fb5');
  [17,21.6,26].forEach((x,i)=>{cdt(x,'smile',i+2);if(st>=3)L('rgba(47,138,58,.5)',.25,x-1,FLR-7.6,10,FLR-6);if(st>=4)rope(x+1.6,FLR-4.4,i)});if(st>=3)lab('ALL CAN SEE',22,2.6,'#2f8a3a');if(st>=4)lab('PRACTISE',22,5.6,'#d42a20')},
 music(){for(let k=0;k<3;k++){O('#d42a20',6+k*7,FLR-2.6,2.4,.3);O('#ffcf24',6+k*7,FLR-2.6,1.2,.2)}BX('#14161c',20,FLR-8,7,8,.3);for(let k=0;k<6;k++)BX('#fff',20.4+k*1.1,FLR-3.2,1,3,.1);const q=(T*.6)%1;al(1-q,()=>txt('♪',14+q*4,8-q*4,1.6,'#7a3fa0'))},
 lec(st){wb(2,2,10,6);for(let k=0;k<3;k++)L('#9cc8ea',.3,3,4+k*1.4,11,4+k*1.4);tch(6,'talk');[15,20,25].forEach((x,i)=>{desk(x);cdt(x,i===2&&st>=1?'talk':'smile',i+2)});if(st>=1){RR('#ffe36a',14.6,2,6,4,.2,.2);txt('ACTIVITY',17.6,4.4,.62,'#14161c')}if(st>=2){lab('NEW SUBJECT',23.8,2.6,'#1f6fb5',.72);lab('REVIEW',24,5.4,'#2f8a3a',.72)}},
 demo(st){tch(6,st===1?'talk':'smile',[1,0]);cdt(18,st>=2?'talk':'smile',3);BX('#a8743f',9,FLR-6,8,1,.3);L('#6a4a2a',.4,10,FLR-5,10,FLR);L('#6a4a2a',.4,16,FLR-5,16,FLR);rope(12.4,FLR-7,0);
  if(st>=2)rope(21,FLR-4.6,1);const L3=['YOU SHOW','THEY DO','YOU WATCH'];L3.forEach((t,i)=>{if(st>i)lab(t,6+i*8.6,2.4,['#1f6fb5','#2f8a3a','#d42a20'][i],.75)});cdt(25,'smile',4)},
 icl(st){[7,20].forEach((x,j)=>{BX('#a8743f',x-4,FLR-4.6,8,.8,.25);BX('#fff',x-3,FLR-5.4,6,.8,.2);for(let k=0;k<3;k++)cdt(x-4+k*4,'smile',j*3+k,[k<1?1:-1,0],.24)});if(st>=1){for(let k=0;k<4;k++)RR(['#ffe36a','#ffc8d0','#c8f0c0','#cfe3f4'][k],2+k*2.6,2,2.2,2.2,.15,.15);lab('GROUP WORK',6,6.4,'#7a3fa0',.72)}
  if(st>=2){BX('#14161c',17,1.6,8,5,.3);BX('#9cc8ea',17.6,2.2,6.8,3.8,0);P('#fff',[[20,3],[22,4.1],[20,5.2]],0);lab('DEBATES, VIDEOS',21,8.2,'#d42a20',.65)}},
 prac(st){BX('#a8743f',3,FLR-5,22,1,.3);L('#6a4a2a',.4,4,FLR-4,4,FLR);L('#6a4a2a',.4,24,FLR-4,24,FLR);[7,14,21].forEach((x,i)=>{cdt(x,'smile',i+1,[0,0],.26)});for(let k=0;k<3;k++){const q=st>=1?1:0;al(q,()=>{P('#fff',[[6+k*7,FLR-6.6],[10+k*7,FLR-6],[6+k*7,FLR-5.4]],.2)})}
  if(st>=1)lab('A PRODUCT',9,2.4,'#d42a20',.75);if(st>=2){lab('A PROCESS',20,2.4,'#1f6fb5',.75);L('#1f6fb5',.3,15,5,25,5);P('#1f6fb5',[[25,4.4],[26,5],[25,5.6]],0)}},
 game(st){BX('#e2a83a',0,FLR-1,RW,1,0);g.strokeStyle='#fff';g.lineWidth=.3;g.beginPath();g.arc(14,FLR-.5,4,PI,TAU);g.stroke();BX('#1d3f7a',9,2,10,5,.3);txt('7 : 5',14,5.2,1.3,'#ffcf24');
  for(let k=0;k<4;k++){const x=4+k*6.6+(k>1?1:0);cdt(x,k%2?'grin':'smile',k+1,[k<2?1:-1,0],.26);O(k<2?'#d42a20':'#1f6fb5',x,FLR-9.6,.6,.15)}if(st>=1)lab('VARIETY',5,4,'#2f8a3a',.72);if(st>=2)lab('SUPPORTS LEARNING',22,8.6,'#d42a20',.65)},
 stn(st){const L4=['DESCRIPTION','PREPARATION','APPLICATIONS','DEVELOPMENT'];L4.forEach((t,i)=>{const x=4+i*6.6,on=st>i||st===0;al(on?1:.3,()=>{BX('#a8743f',x-2.6,FLR-4.4,5.2,.8,.25);cdt(x,'smile',i+1,[0,0],.22);lab(t,x,3+(i%2)*2.6,['#d42a20','#1f6fb5','#2f8a3a','#7a3fa0'][i],.6)})})},
 five(st){wb(2,2,24,11);const I=[['MATERIAL',(x,y)=>books(x-2,y+1.4,4)],['PLACE',(x,y)=>{BX('#8a6238',x-1,y-1.6,2,3.2,.2)}],['RESOURCES',(x,y)=>{BX('#c89a5a',x-1.6,y-1,3.2,2.4,.2)}],['TIME',(x,y)=>{O('#fff',x,y,1.5,.25);L(DARK,.2,x,y,x,y-1);L(DARK,.2,x,y,x+.8,y)}],['CADETS',(x,y)=>{O(CSK[1],x-.8,y,.7,.15);O(CSK[3],x+.8,y,.7,.15)}]];
  I.forEach(([t,f],i)=>{if(st>i){const x=5+i*4.6;f(x,6);txt(t,x,10.6,.55,'#14161c')}});tch(23,'talk',[-1,0])},
 topics(st){[6,13,20].forEach((x,i)=>{desk(x);cdt(x,'smile',i+1,[0,.5]);BX('#fff',x-1.2,FLR-5,2.4,.8,.15)});O('#fff',25,5,2.6,.3);const a=-PI/2+(T*.4)%TAU;L('#d42a20',.3,25,5,25+cos(a)*2,5+sin(a)*2);txt('10 MIN',25,9.6,.7,'#14161c');if(st>=1){BX('#fff',3,1.6,9,7,.25);for(let k=0;k<4;k++)L('#9cc8ea',.2,4,3+k*1.4,11,3+k*1.4)}},
 share(st){BX('#8a6238',2,FLR-2,14,2,.3);BX('#a8743f',6,FLR-6.6,3,4.6,.25);cad(9.6,FLR-2,.32,kc(st>=1?'talk':'smile',[1,0],0));[19,23,27].forEach((x,i)=>cdt(x,'smile',i+2,[-1,0],.26));['MY TOPIC','MY METHOD','MY REASON'].forEach((t,i)=>{if(st>i)lab(t,19+(i%2)*4,2.4+i*2.6,['#1f6fb5','#2f8a3a','#d42a20'][i],.7)})},
 lobby(){BX('#8a6238',10,2,8,FLR-2,.35);BX('#6a4a2a',11,3,6,FLR-3,.25);O('#ffcf24',16,10,.4,.15);BX('#1d3f7a',3,5,5,4,.3);maple(5.5,7,.15);BX('#2f8a3a',21,FLR-4,4,4,.3);O('#3f8a3a',23,FLR-6,2.4,.25)}
};
const ORDERS=['title','why','types','know','kprep','skill','sprep','chk1','stn','lec','demo','icl','prac','game','trip','chk2','five','topics','share','chk3','end'];
const NST={know:3,kprep:3,skill:3,sprep:4,lec:2,demo:3,icl:2,prac:2,game:2,trip:2,stn:4,five:5,topics:1,share:3};
let CURID='title';
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(b<0)return 9;if(a>b||['chk3','end'].includes(CURID))return NST[id]||9;if(a<b)return -1;return W.ST}
function lit(id){if(['title','why','end'].includes(CURID)||id==='music'||id==='lobby')return 1;const s=stOf(id);return s<0?0:1}
function bus(x,y){RR('#ffcf24',x,y-6,14,5.2,.8,.4);for(let k=0;k<4;k++)BX('#bfe0f2',x+1.2+k*3,y-5,2.2,1.8,.25);O(DARK,x+3,y-.6,1.1,.3);O(DARK,x+11,y-.6,1.1,.3);txt('CADETS',x+7,y-2,.9,'#14161c')}
function plane(x,y){P('#fff',[[x-8,y],[x+8,y-.6],[x+9,y+.6],[x-8,y+1.2]],.3);P('#1f6fb5',[[x-1,y],[x+3,y],[x-3,y+5],[x-4.6,y+5]],.3);P('#1f6fb5',[[x-7,y],[x-5,y],[x-7.6,y-3.4]],.3)}
function school(){BX(lg(0,-60,0,70,'#7fc4f0','#cfeaf9'),-80,-80,330,150,0);for(let k=0;k<5;k++){const x=((k*47+T*1.4)%300)-60;O('#fff',x,-16+k*2,2.6,0);O('#fff',x+3,-17+k*2,2.2,0)}
 BX('#8cc46a',-80,BHGT,330,60,0);BX('#5f6873',150,BHGT-.2,100,4,0);
 P('#b0443a',[[-3,0],[BWID+3,0],[BWID/2,-16]],.5);O('#fff',BWID/2,-7,3.2,.4);L(DARK,.3,BWID/2,-7,BWID/2,-9.2);L(DARK,.3,BWID/2,-7,BWID/2+1.6,-7);L('#5f6873',.5,BWID/2+16,-8,BWID/2+16,-20);P('#d42a20',[[BWID/2+16,-20],[BWID/2+22,-19],[BWID/2+16,-17.6]],.2);maple(BWID/2+18.6,-18.8,.12,'#fff');
 BX('#e9dcc0',0,0,BWID,BHGT,.5);
 GRID.forEach((row,r)=>row.forEach(id=>{const [x,y]=rxy(id),st=stOf(id);g.save();g.beginPath();g.rect(x,y,RW,RH);g.clip();BX(RC[id],x,y,RW,RH,0);BX('#c9945e',x,y+FLR,RW,RH-FLR,0);g.translate(x,y);ROOM[id](st<0?0:min(st,9));g.restore();
  if(!lit(id)){BX('rgba(20,26,48,.55)',x,y,RW,RH,0)}else if(id===CURID){const gr=g.createRadialGradient(x+RW/2,y,1,x+RW/2,y,RW*.7);gr.addColorStop(0,'rgba(255,236,160,.35)');gr.addColorStop(1,'rgba(255,236,160,0)');g.fillStyle=gr;g.fillRect(x,y,RW,RH);O('#ffcf24',x+RW/2,y+.8,.8,.2)}
  g.strokeStyle=DARK;g.lineWidth=.45;g.strokeRect(x,y,RW,RH)}));
 /* field trip outside */const tx=158,ty=BHGT,tst=stOf('trip');BX('#9aa4aa',tx-4,ty-14,40,14,0);BX('#5f6873',tx-4,ty-1,40,1,0);plane(tx+24,ty-9+sin(T)*.3);bus(tx+(tst>=1?mix(-14,0,sm(clamp(W.E/2))):-14),ty);L('#5f6873',.5,tx+33,ty,tx+33,ty-12);BX('#fff',tx+28,ty-15,10,4,.3);txt('AIRPORT',tx+33,ty-12.6,.9,'#1d3f7a');
 if(tst>=1&&CURID==='trip')lab('SEE IT IN REAL LIFE',tx+14,ty-22,'#1f6fb5',.9);if(tst>=2&&CURID==='trip'){BX('#fff',tx-2,ty-30,12,7,.3);L('#d42a20',.3,tx,ty-25,tx+4,ty-27,tx+8,ty-25);P('#d42a20',[[tx+8,ty-29],[tx+10,ty-28.4],[tx+8,ty-27.6]],.15);lab('PLAN THE GOAL',tx+20,ty-27,'#d42a20',.85)}}
