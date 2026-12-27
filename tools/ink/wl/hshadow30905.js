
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

/* ===== a workshop shadow board: each instructional aid hangs over its painted outline ===== */
const RG={what:[2,2,62,46],must:[64,2,96,46],two:[98,2,150,46],get:[2,50,50,92],show:[52,50,92,92],stations:[94,50,152,92],rotate:[2,96,50,134],share:[52,96,100,134]};
function fitR([x0,y0,x1,y1],pad=3){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.3);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
function shop(){BX('#c9d3d8',-80,-70,330,280,0);for(let k=0;k<30;k++)L('rgba(80,90,100,.12)',.3,-80,-60+k*10,250,-60+k*10);
 [[0,0,64,48],[63,0,34,48],[97,0,56,48]].forEach(([x,y,w,h])=>{BX('#d8b47a',x,y,w,h,.45);g.fillStyle='rgba(90,60,30,.35)';for(let j=1;j<h/3;j++)for(let i=1;i<w/3;i++){g.beginPath();g.arc(x+i*3,y+j*3,.28,0,TAU);g.fill()}});
 BX('#8a6238',-80,48,330,1.4,.3);[92,132].forEach(y=>{BX('#a8743f',-80,y,330,3,.35);for(let k=0;k<34;k++)L('rgba(60,30,10,.3)',.2,-80+k*10,y,-80+k*10,y+3)});BX('#7a8288',-80,135,330,80,0)}
function hook(x,y){L('#5f6873',.5,x,y,x,y+1.6,x+.8,y+2.2)}
const TOOLS={
 handout(x,y){for(let k=0;k<3;k++){BX('#fff',x-4+k*.5,y-5+k*.5,8,10,.25)}for(let k=0;k<5;k++)L('#9cc8ea',.25,x-2.5+1,y-2.6+k*1.6+1,x+2.5+1,y-2.6+k*1.6+1)},
 verbal(x,y){P('#fff',[[x-2,y+2.4],[x-3.4,y+5],[x+.4,y+2.6]],.3);g.fillStyle='#fff';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y-.6,5.2,3.6,0,0,TAU);g.fill();g.stroke();txt('e.g.',x,y,1.6,'#1d3f7a')},
 av(x,y){BX('#5f6873',x-4.6,y-2,9.2,5,.3);O('#cfe3f4',x+2.4,y+.5,1.6,.3);O('#14161c',x+2.4,y+.5,.7,0);BX('#14161c',x-3.6,y-1,3,1,0);L(DARK,.4,x-3,y+3,x-4,y+5);L(DARK,.4,x+3,y+3,x+4,y+5)},
 sim(x,y){BX('#3a4250',x-5,y+1,10,4,.3);BX('#1d3f7a',x-4,y-5,8,5,.3);P('#9cc8ea',[[x-3.4,y-1],[x+3.4,y-2.6],[x+3.4,y-.6],[x-3.4,y-.6]],0);L('#14161c',.7,x+2.6,y+1,x+2.2,y-1.6);O('#d42a20',x+2.2,y-1.8,.6,.2)},
 real(x,y){g.save();g.translate(x,y);g.rotate(.4);P('#a8743f',[[-6,-.8],[-1,-.5],[0,-1],[1,-.5],[6,-.8],[6,.6],[1,.4],[0,1],[-1,.4],[-6,.6]],.3);O('#5f6873',0,0,.8,.2);g.restore()},
 pointer(x,y){L('#8a6238',.6,x-5,y+3,x+5,y-3);O('#d42a20',x+5,y-3,.5,.15)},
 model(x,y){P('#fff',[[x-5,y],[x+5,y],[x+5.6,y+.6],[x-5,y+.8]],.25);P('#d42a20',[[x-1,y-.2],[x+1.4,y-.2],[x-2,y-4.4],[x-3,y-4.4]],.25);P('#d42a20',[[x+3.4,y],[x+5,y],[x+5,y-2.4]],.25)},
 marker(x,y){g.save();g.translate(x,y);g.rotate(-.5);BX('#1f6fb5',-1,-4,2,7,.25);BX('#fff',-1,-1.6,2,1.4,0);BX('#14161c',-.7,3,1.4,1.4,.2);g.restore()},
 sheet(x,y){BX('#fff',x-4,y-5,8,10,.25);for(let k=0;k<4;k++){BX('#fff',x-3,y-3.6+k*2.2,1,1,.15);L('#9cc8ea',.25,x-1.4,y-3.1+k*2.2,x+3,y-3.1+k*2.2)}},
 cards(x,y){for(let k=0;k<3;k++){g.save();g.translate(x+k*.6-.6,y);g.rotate(-.2+k*.2);RR(['#ffe36a','#cfe3f4','#ffc8d0'][k],-3,-2,6,4,.3,.25);g.restore()}}
};
function outline(k,x,y){g.save();g.globalAlpha=.55;g.filter='none';g.translate(x,y);g.scale(1.08,1.08);g.translate(-x,-y);const f=g.fillStyle;/* painted silhouette */g.restore();g.save();al(.35,()=>{g.save();g.translate(.4,.4);paintShape(k,x,y);g.restore()});g.restore()}
function paintShape(k,x,y){const C='#7a2a1a';const save=[O,BX,P,L,RR];/* silhouette: draw tool in one colour */const w=window;const o={O:w.O,BX:w.BX,P:w.P,L:w.L,RR:w.RR};}
function shadowTool(k,x,y,state,lab){/* state 0 outline only, 1 lifted (current), 2 hung */
 g.save();g.globalAlpha=.32;g.fillStyle='#7a2a1a';g.beginPath();const S=SIL[k];g.ellipse(x,y,S[0],S[1],S[2],0,TAU);g.fill();g.restore();hook(x,y-S[1]-1.6);
 if(state>0){const dy=state===1?-1.6+sin(T*2.4)*.5:0;g.save();g.translate(0,dy);if(state===1){g.save();g.globalAlpha=.25;g.fillStyle='#000';g.beginPath();g.ellipse(x+.8,y+1.2-dy,S[0],S[1]*.9,S[2],0,TAU);g.fill();g.restore()}TOOLS[k](x,y);g.restore()}
 if(lab&&state>0)pill(lab,x,y+S[1]+2.2,state===1?'#d42a20':'#14161c','#fff',1.05)}
const SIL={handout:[5,6,0],verbal:[5.6,4.4,0],av:[5.4,4.2,0],sim:[5.6,5.6,0],real:[6.4,2.4,.4],pointer:[6,1.6,-.55],model:[6,3,0],marker:[2,4.6,-.5],sheet:[4.6,5.6,0],cards:[4.4,3.4,0]};
function tag(x,y,t,on,c){al(on,()=>{L('#5f6873',.25,x,y-4,x,y-2.4);hook(x,y-5.4);P(c,[[x-7,y-2.4],[x+7,y-2.4],[x+7,y+2.4],[x-7,y+2.4],[x-8.4,y]],.3);O('#fff',x-6.6,y,.5,.15);txt(t,x+.6,y+.45,1.15,'#fff')})}
function bench(x,y,w){BX('#a8743f',x,y,w,2,.35);L('#6a4a2a',.8,x+1.4,y+2,x+1.4,y+9.6);L('#6a4a2a',.8,x+w-1.4,y+2,x+w-1.4,y+9.6)}
function box(x,y){BX('#c89a5a',x-5,y-7,10,7,.35);P('#b0843f',[[x-5,y-7],[x+5,y-7],[x+3.6,y-9],[x-6.4,y-9]],.3);L('#8a6238',.6,x,y-7,x,y)}
function stationT(x,y,n,lab,f,on){al(on,()=>{bench(x-6,y,12);f(x,y-1);L('#8a6a3a',.4,x,y-7,x,y-12.6);RR('#fff',x-5.4,y-19,10.8,6.4,.4,.3);txt(String(n),x,y-15.6,1.8,'#d42a20');txt(lab,x,y-13.4,.9,'#14161c')})}
let CURID='title';
const ORDERS=['title','why','what','must','get','two','chk','show','stations','rotate','share','end'];
const NSTEP={what:5,must:3,get:0,two:2,show:0,stations:5,rotate:3,share:0};
function vis(id,i){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['chk','end','title','why'].includes(CURID))return 2;if(a<b)return 0;if(!NSTEP[id])return 1;return W.ST>i+1?2:W.ST===i+1?1:0}
function wall(){shop();
 /* what counts */const A=[['handout','HANDOUTS'],['verbal','VERBAL SUPPORT'],['av','AUDIOVISUAL'],['sim','SIMULATORS'],['real','REAL EQUIPMENT']];
 A.forEach(([k,l],i)=>shadowTool(k,12+(i%3)*19+(i>=3?9.5:0),13+floor(i/3)*20,vis('what',i),l));
 /* must */['RELEVANT','SUPPORTS LEARNING','SUITS THE CADETS'].forEach((t,i)=>{const v=vis('must',i);tag(80,11+i*12,t,v?1:.15,['#2f8a3a','#1f6fb5','#7a3fa0'][i]);if(v===1)O('rgba(255,207,36,.35)',80,11+i*12,8,0)});
 /* two kinds */const v2=[vis('two',0),vis('two',1)];BX('rgba(255,255,255,.35)',99,2,24,6,0);txt('TRAINING AIDS',111,5.4,1.25,'#14161c');BX('rgba(255,255,255,.35)',125,2,26,6,0);txt('LEARNING AIDS',138,5.4,1.25,'#14161c');L('#14161c',.4,124,2,124,46);
 [['pointer','POINTER'],['marker','MARKER'],['av','PROJECTOR']].forEach(([k,l],i)=>shadowTool(k,111,15+i*11.5,v2[0]?2:0,v2[0]?l:''));[['sheet','WORKSHEET'],['model','MODEL'],['cards','FLASHCARDS']].forEach(([k,l],i)=>shadowTool(k,138,15+i*11.5,v2[1]?2:0,v2[1]?l:''));
 if(v2[0]===1||v2[0]===2)al(v2[0]===1?1:0,()=>cad(102,46,.32,kc('talk',[1,0],1)));if(v2[1]===1)cad(146,46,.3,kc('smile',[-1,0],3));
 /* where they come from */BX('#d8b47a',4,54,24,16,.4);g.fillStyle='rgba(90,60,30,.35)';for(let j=1;j<5;j++)for(let i=1;i<8;i++){g.beginPath();g.arc(4+i*3,54+j*3,.28,0,TAU);g.fill()}L('#8a6238',.7,7,57,7,66);P('#9aa4aa',[[7,57],[11,57],[11,64],[7,66]],.25);L('#5f6873',.4,15,57,18,66);L('#5f6873',.4,18,57,15,66);O('#d42a20',15,57,.7,.2);O('#d42a20',18,57,.7,.2);BX('#ffcf24',21,56,1.6,12,.25);for(let k=0;k<5;k++)L(DARK,.15,21,57+k*2.2,22,57+k*2.2);L('#14161c',.6,25,57,25,64);BX('#d42a20',24.2,64,1.6,3,.2);bench(4,82.4,26);const gv=vis('get',0);cad(10,92,.4,kc(gv?'smile':'flat',[1,0],2));TOOLS.model(20,81);TOOLS.marker(26,80);for(let k=0;k<3;k++)BX('#e9dcc0',14+k*3,80.6,2.4,1.8,.2);if(gv){pill('MADE HERE',17,66,'#2f8a3a','#fff',1.3);pill('OR BOUGHT',41,72,'#1f6fb5','#fff',1.3)}box(41,92);txt('AIDS',41,88,1.1,'#14161c');BX('#c9b98f',36,57,10,8,.3);for(let k=0;k<3;k++)L('#8a6a3a',.2,37,59+k*2,45,59+k*2)
 /* show as well as tell */const sv=vis('show',0);L('#6a4a2a',.6,62,92,66,62);L('#6a4a2a',.6,82,92,78,62);BX('#fff',60,54,26,18,.35);if(sv){g.save();g.beginPath();g.rect(60.4,54.4,25.2,17.2);g.clip();BX('#cfe3f4',60.4,54.4,25.2,17.2,0);g.save();g.translate(73+sin(T)*1.4,63);g.scale(1.4,1.4);TOOLS.model(0,0);g.restore();g.restore()}
  else for(let k=0;k<6;k++)L('#9aa4aa',.3,62,57+k*2.4,84,57+k*2.4);cad(56,91.6,.34,kc('talk',[1,0],4));if(sv){BX('#fff',87,76,4.6,6,.25);for(let k=0;k<5;k++)L('#9aa4aa',.18,87.6,77+k*1,90.8,77+k*1);txt('1000',89.3,85,.8,'#5f6873')}
 /* five stations */const ST=[['AIDS','handout'],['VERBAL','verbal'],['AUDIOVISUAL','av'],['SIMULATORS','sim'],['SELECT','sheet']];ST.forEach(([l,k],i)=>{const v=vis('stations',i);stationT(100+i*11.6,82,i+1,l,(x,y)=>{g.save();g.translate(x,y-3);g.scale(.5,.5);TOOLS[k](0,0);g.restore()},v?1:.2);if(v===1)O('rgba(255,207,36,.3)',100+i*11.6,74,6,0)});
 /* rotate */BX('#8a6238',3,98,24,12,.35);BX('#c99a62',4,99,22,10,.2);for(let k=0;k<3;k++){BX('#fff',6+k*7,100.4,5,7,.2);for(let j=0;j<3;j++)L('#9cc8ea',.15,6.6+k*7,102+j*1.6,10.4+k*7,102+j*1.6)}const r=k=>vis('rotate',k);['LEADER','RECORDER','READER'].forEach((t,i)=>{cad(8+i*7,131.6,.34,kc(r(0)?'smile':'flat',[1,0],i+1));if(r(0))pill(t,8+i*7,113.4-(i%2)*2.6,['#d42a20','#1f6fb5','#2f8a3a'][i],'#fff',.85)});
  if(r(1)){BX('#8a6238',29,107,9,12,.3);TOOLS.sheet(33.5,114)}if(r(2)){O('#fff',43,106,5,.35);for(let k=0;k<12;k++){const a=k/12*TAU;L(DARK,.2,43+cos(a)*4.2,106+sin(a)*4.2,43+cos(a)*4.7,106+sin(a)*4.7)}const a=-PI/2+(T*.3)%TAU;L('#d42a20',.4,43,106,43+cos(a)*3.6,106+sin(a)*3.6);txt('8 MIN',43,113.6,1,'#14161c');g.strokeStyle='#2f8a3a';g.lineWidth=.45;g.beginPath();g.arc(43,106,6.6,-.6,1.4);g.stroke();P('#2f8a3a',[[43+cos(1.4)*6.6-1,106+sin(1.4)*6.6],[43+cos(1.4)*6.6+.6,106+sin(1.4)*6.6+.2],[43+cos(1.4)*6.6,106+sin(1.4)*6.6-1.4]],0)}
 /* share */const shv=vis('share',0);BX('#fff',60,100,16,11,.3);TOOLS.sheet(68,105.6);cad(80,131.6,.4,kc(shv?'talk':'smile',[-1,0],0));for(let k=0;k<3;k++)cad(88+k*4.4,131.6,.3,kc('smile',[-1,0],k+2));if(shv){P('#fff',[[74,114],[78,118],[77,113]],.3);g.fillStyle='#fff';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(70,115,6,3,0,0,TAU);g.fill();g.stroke();txt('WE FOUND...',70,115.4,1,'#14161c')}}
