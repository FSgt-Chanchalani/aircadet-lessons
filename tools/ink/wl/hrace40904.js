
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

/* ===== a race weekend at the circuit: practice laps and pit stops, then the finish line ===== */
const SW=44,GY=38;
const RS=['why','of','limits','cco','for','tools','can','soup','plan','targets','methods','instr','instru'];
const rx=id=>RS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const P5=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0'];
function racecar(x,y,c='#d42a20',n=7){P(c,[[x-7,y-1],[x+5,y-1.4],[x+8,y-.6],[x+8,y+.6],[x-7,y+.8]],.3);BX(c,x-8,y-3,2,3,.25);BX('#14161c',x-9,y-3.6,4,.8,.2);O('#14161c',x-4.6,y+1,1.6,.3);O('#14161c',x+4.4,y+1,1.6,.3);O('#9aa4aa',x-4.6,y+1,.6,0);O('#9aa4aa',x+4.4,y+1,.6,0);O('#fff',x-1,y-1.6,1.4,.25);O(c,x-1,y-1.6,.9,0);txt(String(n),x+2,y+.2,1,'#fff')}
function track(){BX(lg(0,-60,0,30,'#7fc4f0','#d6eefb'),-80,-80,RS.length*SW+160,110,0);for(let k=0;k<6;k++){const x=((k*71+T*1.2)%(RS.length*SW+80))-40;O('#fff',x,-20+k*3,2.6,0);O('#fff',x+3,-21+k*3,2.2,0)}
 /* grandstand along the back */for(let k=0;k<RS.length;k++){const x=k*SW;BX('#9aa4aa',x,12,SW,10,.3);for(let r=0;r<3;r++)for(let i=0;i<14;i++)O(['#d42a20','#1f6fb5','#ffcf24','#2f8a3a','#fff'][(i+r+k)%5],x+2+i*3,14+r*3,.7,0);BX('#5f6873',x,10,SW,2,.25)}
 BX('#8cc46a',-80,22,RS.length*SW+160,10,0);BX('#5f6873',-80,GY-6,RS.length*SW+160,8,0);for(let k=0;k<RS.length*12;k++)BX(k%2?'#d42a20':'#fff',-80+k*4,GY+1.8,4,.8,0);for(let k=0;k<RS.length*8;k++)BX('#fff',-76+k*6,GY-2.4,3,.3,0);BX('#8cc46a',-80,GY+2.6,RS.length*SW+160,40,0)}
let CURID='title';
const ORDERS=['title','why','of','limits','cco','for','tools','can','soup','chk1','plan','targets','methods','instr','instru','chk2','end'];
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const pcrew=(x,k,m='smile',lk=[0,0],c='#e2733a')=>cad(x,GY+2.4,.3,kc(m,lk,k,{c}));
function board(x,y,w,h,title,c='#14161c'){BX(c,x,y,w,h,.35);BX('#ffcf24',x,y,w,2.6,0);txt(title,x+w/2,y+1.9,1,'#14161c')}
const RF={
 why(x,st){for(let k=0;k<3;k++)racecar(x+10+k*12,GY-2,P5[k],k+1);if(st>=1)lab('KNOW YOUR TOOLS',x+14,6,'#1d3f7a');if(st>=2)lab('VARY THE METHOD',x+30,6,'#2f8a3a')},
 for(x,st){const q=(T*.25)%1;racecar(x+4+q*36,GY-2,'#1f6fb5',4);board(x+4,0,16,9,'PRACTICE');if(st>=1)lab('DURING PRACTICE',x+30,2,'#1f6fb5');if(st>=2){for(let k=0;k<3;k++)BX(k===1?'#d42a20':'#2f8a3a',x+6+k*4.4,4,3.6,3.6,.2);lab('WEAK AREAS',x+30,6,'#d42a20')}if(st>=3){pcrew(x+38,1,'talk',[-1,0]);lab('FEEDBACK',x+38,26,'#2f8a3a')}},
 tools(x,st){BX('#3a3f4a',x+2,GY-12,40,6,.35);const T4=[['WORKSHEETS',(px,py)=>{BX('#fff',px-2,py-2.6,4,5.2,.25);for(let k=0;k<3;k++)L('#9cc8ea',.2,px-1.4,py-1.4+k*1.4,px+1.4,py-1.4+k*1.4)}],['CHECKLISTS',(px,py)=>{BX('#8a6238',px-2.4,py-3,4.8,6,.25);BX('#fff',px-1.8,py-2.4,3.6,4.8,.15);for(let k=0;k<3;k++)L('#2f8a3a',.25,px-1.4,py-1.4+k*1.4,px-.9,py-.9+k*1.4,px-.2,py-1.8+k*1.4)}],['ACTIVITIES',(px,py)=>{for(let k=0;k<3;k++)P('#e2733a',[[px-3+k*2.4,py+2],[px-1.4+k*2.4,py+2],[px-2.2+k*2.4,py-1]],.2)}],['QUESTIONS',(px,py)=>{O('#fff',px,py,2.4,.3);txt('?',px,py+.8,2.2,'#d42a20')}]];
  T4.forEach(([t,f],i)=>{const on=st>i;al(on?1:.25,()=>{f(x+7+i*10,GY-16);lab(t,x+7+i*10,GY-21-(i%2)*3.4,P5[i],.8)})});pcrew(x+40,2,'smile',[-1,0])},
 can(x,st){racecar(x+22,GY-2,'#1f6fb5',4);const C4=[['FIX',(cx)=>{pcrew(cx,1,'smile',[1,0]);L('#9aa4aa',.6,cx+1.6,GY-6,cx+4,GY-4)}],['PLAN',(cx)=>{pcrew(cx,2,'talk',[1,0]);BX('#fff',cx-3,GY-12,4,3,.2)}],['FEEDBACK',(cx)=>{pcrew(cx,3,'talk',[-1,0]);O('#14161c',cx+1,GY-9,.6,.15)}],['REINFORCE',(cx)=>{pcrew(cx,4,'grin',[-1,0]);star(cx,GY-14,.9)}]];
  C4.forEach(([t,f],i)=>{const cx=[x+6,x+12,x+34,x+40][i];if(st>i){f(cx);lab(t,cx,[6,10,6,10][i],P5[i],.95)}})},
 soup(x,st){BX('#fff',x+4,8,36,2,.3);for(let k=0;k<6;k++)P(k%2?'#d42a20':'#fff',[[x+4+k*6,10],[x+10+k*6,10],[x+7+k*6,12.4]],.2);L('#8a6a3a',.5,x+5,10,x+5,GY+2);L('#8a6a3a',.5,x+39,10,x+39,GY+2);BX('#a8743f',x+6,GY-6,14,1.4,.3);O('#9aa4aa',x+12,GY-8,3,.35);for(let k=0;k<3;k++){const q=(T*.5+k/3)%1;al(1-q,()=>O('rgba(255,255,255,.8)',x+11+k,GY-11-q*5,.6+q,.1))}
  cad(x+9,GY+2.4,.34,kc(st>=1?'grin':'smile',[1,0],1,{c:'#fff'}));BX('#fff',x+7.4,GY-12.6,3.2,1.6,.2);if(st>=1)lab('THE COOK: FORMATIVE',x+12,15,'#2f8a3a',.95);if(st>=2){BX('#a8743f',x+24,GY-5,16,1.2,.3);pcrew(x+27,2,'grin',[0,0],'#1f6fb5');pcrew(x+33,3,'smile',[0,0],'#7a3fa0');pcrew(x+38,4,'grin',[0,0],'#2f8a3a');lab('THE GUESTS: SUMMATIVE',x+32,19,'#d42a20',.95)}},
 of(x,st){for(let r=0;r<4;r++)for(let i=0;i<2;i++)BX((r+i)%2?'#14161c':'#fff',x+20+i*2,GY-6+r*2,2,2,0);L('#5f6873',.7,x+18,GY-6,x+18,0);L('#5f6873',.7,x+26,GY-6,x+26,0);BX('#14161c',x+17,-2,10,3,.3);const w=sin(T*6)*.4;for(let r=0;r<3;r++)for(let i=0;i<4;i++)BX((r+i)%2?'#14161c':'#fff',x+29+i*1.6,2+r*1.6+w*(i/4),1.6,1.6,0);racecar(x+6+(st>=1?sm(clamp(W.E/2))*24:0),GY-2,'#d42a20',7);
  const L4=['AT THE END','SUMMATIVE','A TEST OR QUIZ','REPORTS PROGRESS'];L4.forEach((t,i)=>{if(st>i||i===0&&st>=1)0});if(st>=1)lab('AT THE END',x+10,6,'#d42a20');if(st>=2)lab('SUMMATIVE',x+36,10,'#1d3f7a');if(st>=3)lab('TEST OR QUIZ: REPORTS PROGRESS',x+22,-6,'#14161c',.9)},
 limits(x,st){board(x+4,-2,20,22,'RESULTS');for(let k=0;k<5;k++){txt(String(k+1),x+6.4,3.4+k*3.4,1,'#ffcf24');BX('#2a2d36',x+8,2+k*3.4,14,2.4,0)}BX('#ffcf24',x+30,GY-10,8,4,.3);P('#ffcf24',[[x+31,GY-10],[x+37,GY-10],[x+36,GY-15],[x+32,GY-15]],.3);O('#ffcf24',x+34,GY-17,2,.3);if(st>=1)lab('MASTERY',x+34,6,'#2f8a3a');if(st>=2)lab('LITTLE ADVICE',x+34,10,'#e2a83a');if(st>=3)lab('CAN MISS IDEAS',x+34,14,'#d42a20')},
 cco(x,st){board(x+4,-2,36,22,'SEASON');for(let k=0;k<6;k++){BX('#2a2d36',x+6+k*5.6,3,4.6,14,0);txt(String(k+1),x+8.3+k*5.6,6,1,'#fff')}if(st>=1){P('#d42a20',[[x+8,8],[x+11,9],[x+8,10]],.2);lab('PO OR CRITICAL EO',x+12,26,'#d42a20',.9)}if(st>=2){for(let r=0;r<2;r++)for(let i=0;i<2;i++)BX((r+i)%2?'#14161c':'#fff',x+36+i*1.4,9+r*1.4,1.4,1.4,0);lab('END OF PHASE',x+34,26,'#1d3f7a',.9)}if(st>=3){for(let k=0;k<6;k++)star(x+8.3+k*5.6,13,.8);lab('EVERY CHANCE',x+22,30,'#2f8a3a',.9)}},
 plan(x,st){BX('#fff',x+6,-2,32,24,.35);L('#1f6fb5',.3,x+8,14,x+16,6,x+24,12,x+32,4);const P4=['PURPOSE','WHEN','INSTRUMENTS','TARGETS AND METHODS'];P4.forEach((t,i)=>{if(st>i){RR(P5[i],x+8,1+i*5,22,4,.3,.25);txt(t,x+19,3.9+i*5,1,'#fff')}});pcrew(x+40,1,'talk',[-1,0])},
 targets(x,st){const T5=['KNOWLEDGE','REASONING','SKILLS','PRODUCTS','ATTITUDE'];T5.forEach((t,i)=>{const gx=x+4+i*8.4,on=st>i;al(on?1:.25,()=>{L('#5f6873',.4,gx,GY-6,gx,4);L('#5f6873',.4,gx+6,GY-6,gx+6,4);BX(P5[i],gx,2,6,3.4,.25);txt(t,gx+3,4.3,.62,'#fff')})});racecar(x+4+min(st,5)*8.4,GY-2,'#1f6fb5',4)},
 methods(x,st){const M4=['SELECTED','WRITTEN','PERFORMANCE','PERSONAL'];M4.forEach((t,i)=>{const on=st>i;al(on?1:.25,()=>{BX('#14161c',x+4+i*10,4+i*0,8,GY-10,.3);BX(P5[i],x+4+i*10,4,8,3,0);txt(t,x+8+i*10,6.2,.62,'#fff');for(let k=0;k<4;k++)txt(String((k*7+i*3)%10)+'.'+String(k),x+8+i*10,11+k*4,1,'#ffcf24')})})},
 instr(x,st){board(x+4,0,36,20,'WEEKEND');['PREPARATION','CONDUCT','POST'].forEach((t,i)=>{if(st>i){BX(P5[i],x+6,5+i*5,32,4,.2);txt(t,x+22,7.8+i*5,1.2,'#fff')}})},
 instru(x,st){if(st>=1){BX('#fff',x+3,0,18,16,.3);for(let r=0;r<4;r++)for(let c=0;c<4;c++)BX(['#ffe36a','#cfe3f4','#c8f0c0','#ffc8d0'][c],x+4+c*4,1+r*3.6,3.6,3.2,.1);lab('RUBRIC',x+12,19,'#1d3f7a')}if(st>=2){BX('#8a6238',x+24,0,8,12,.3);BX('#fff',x+25,1,6,10,.15);for(let k=0;k<4;k++)L('#2f8a3a',.25,x+25.6,2.6+k*2,x+26.2,3.2+k*2,x+27,2+k*2);pcrew(x+28,1);lab('ONE CADET',x+28,16,'#2f8a3a')}if(st>=3){BX('#8a6238',x+34,0,8,12,.3);BX('#fff',x+35,1,6,10,.15);for(let k=0;k<3;k++)pcrew(x+34+k*3,k+2,'smile',[0,0],'#7a3fa0');lab('A GROUP',x+38,16,'#7a3fa0')}}
};
function scene(){track();RS.forEach(id=>{const x=rx(id);g.save();g.beginPath();g.rect(x,-12,SW,60);g.clip();RF[id](x,stOf(id));g.restore()});if(['title','end'].includes(CURID)||CURID.startsWith('chk')){const q=(T*8)%(RS.length*SW+40);racecar(q-20,GY-2,'#d42a20',7);racecar(q-44,GY-2,'#1f6fb5',4)}}

const CKR4=["OF LEARNING", "FOR LEARNING", "TOOLS", "FEEDBACK", "PLAN", "TARGETS", "METHODS", "RUBRICS"];
