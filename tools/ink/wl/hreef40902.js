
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

/* ===== a coral reef journey: a place where learning can thrive ===== */
const SW=44,SB=40;
const RS=['env','light','colour','move','threat','safe','keep','process','stress','kinds','good','breathe','bad','talk','plan','signal','types1','types2','reinforce','engage','trans'];
const rx=id=>RS.indexOf(id)*SW;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.15){pill(t,x,y,c,'#fff',sz*1.2)}
const FC=['#ff8a3a','#ffcf24','#3ab0e0','#e85a9a','#7ad06a','#a88ad8','#ff5a4a'];
function fish(x,y,s=1,c='#ff8a3a',d=1,m='smile',o={}){g.save();g.translate(x,y);g.scale(d*s*1.2,s*1.2);const w=sin(T*6+x)*.2;P(c,[[-2.6,0],[-4.4,-1.6+w],[-4.4,1.6+w]],.3);g.fillStyle=c;g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(0,0,3,1.9,0,0,TAU);g.fill();g.stroke();if(o.stripe){L('#fff',.5,-.4,-1.7,-.4,1.7);L(DARK,.15,-.9,-1.6,-.9,1.6)}O('#fff',1.6,-.5,.6,.15);O(DARK,1.8,-.5,.3,0);
 if(m==='smile'){g.strokeStyle=DARK;g.lineWidth=.2;g.beginPath();g.arc(2.1,.4,.5,.2,PI*.8);g.stroke()}else if(m==='o')O(DARK,2.4,.5,.3,0);else L(DARK,.2,1.8,.6,2.6,.6);g.restore()}
function school(cx,cy,n,spread,calm=1,k0=0){for(let i=0;i<n;i++){const a=i*2.4+k0,r=spread*(.3+.7*((i*37)%10)/10),x=cx+cos(a+T*.2*calm)*r,y=cy+sin(a*1.3+T*.25*calm)*r*.5;fish(x,y,.5,FC[(i+k0)%7],cos(a+T*.2*calm+PI/2)>0?1:-1)}}
function turtle(x,y,s=1,m='smile'){g.save();g.translate(x,y);g.scale(s,s);P('#6aa04a',[[-4,1],[-6,3],[-3,2]],.25);P('#6aa04a',[[3,1],[5,3.4],[2,2]],.25);g.fillStyle='#5a8a3a';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(0,0,4.4,2.8,0,PI,TAU);g.fill();g.stroke();BX('#8ac06a',-4.4,0,8.8,.8,.25);for(let k=0;k<3;k++)O('#7aa84a',-2.4+k*2.4,-1.2,.8,.15);O('#8ac06a',5.4,-.6,1.6,.3);O(DARK,6,-.9,.25,0);if(m==='smile'){g.strokeStyle=DARK;g.lineWidth=.2;g.beginPath();g.arc(5.8,-.2,.6,.2,PI*.8);g.stroke()}g.restore()}
function coral(x,y,c,h=6){for(let k=0;k<3;k++){const a=-PI/2+(k-1)*.5;L(c,1.2,x,y,x+cos(a)*h*.7,y+sin(a)*h);O(c,x+cos(a)*h*.7,y+sin(a)*h,.9,.25)}}
function kelp(x,y,h){const p=[];for(let i=0;i<=8;i++)p.push(x+sin(T*1.4+i*.7+x)*1.2,y-i*h/8);L('#3a8a4a',.9,...p)}
function bubbles(x,y,n=4){for(let k=0;k<n;k++){const q=(T*.4+k/n)%1;al(1-q*.6,()=>{g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=.2;g.beginPath();g.arc(x+sin(q*6+k)*1.2,y-q*18,.4+q*.4,0,TAU);g.stroke()})}}
function shark(x,y,s=1,d=1){g.save();g.translate(x,y);g.scale(d*s,s);P('#7a8a9a',[[-9,0],[-12,-3],[-12,3]],.3);g.fillStyle='#8a9aaa';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(0,0,9,2.8,0,0,TAU);g.fill();g.stroke();P('#7a8a9a',[[-1,-2.6],[2,-6],[3,-2.6]],.3);O(DARK,6,-.6,.35,0);L(DARK,.25,5,1,8,1);g.restore()}
function puffer(x,y,r,c='#ffcf24',m='o'){g.fillStyle=c;g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.stroke();if(r>2.4)for(let k=0;k<12;k++){const a=k/12*TAU;L(DARK,.2,x+cos(a)*r,y+sin(a)*r,x+cos(a)*(r+.8),y+sin(a)*(r+.8))}O('#fff',x+r*.4,y-r*.3,r*.22,.15);O(DARK,x+r*.45,y-r*.3,r*.1,0);if(m==='o')O(DARK,x+r*.7,y+r*.2,r*.12,0)}
function sea(){BX(lg(0,-50,0,50,'#3ab0e0','#0d3a6a'),-80,-80,RS.length*SW+160,170,0);for(let k=0;k<RS.length*3+10;k++){const x=-60+k*16;g.save();g.globalAlpha=.08;g.fillStyle='#fff';g.beginPath();g.moveTo(x,-8);g.lineTo(x+4,-8);g.lineTo(x+12,SB);g.lineTo(x+6,SB);g.closePath();g.fill();g.restore()}
 BX('rgba(255,255,255,.25)',-80,-9,RS.length*SW+160,.6,0);P('#e9d6a8',[[-80,SB],[RS.length*SW+80,SB],[RS.length*SW+80,SB+30],[-80,SB+30]],0);for(let k=0;k<RS.length*5;k++)O('#d8c08a',-60+k*9.3,SB+2+(k%3),.4,0);
 for(let k=0;k<RS.length*2;k++){const x=k*22+6;coral(x,SB,['#ff8a8a','#ffb05a','#e85a9a','#c0a0f0'][k%4],5+(k%3));kelp(x+11,SB,10+(k%4)*2)}}
let CURID='title';
const ORDERS=['title','why','env','light','colour','move','threat','safe','keep','process','q1','stress','kinds','good','breathe','bad','talk','q2','plan','signal','types1','types2','reinforce','engage','trans','q3','end'];
function stOf(id){const a=ORDERS.indexOf(CURID),b=ORDERS.indexOf(id);if(a>b||['end','title','why'].includes(CURID))return 9;if(a<b)return 0;return W.ST}
const RF={
 env(x,st){BX('rgba(255,255,255,.12)',x+2,6,19,32,0);BX('rgba(255,236,160,.12)',x+23,6,19,32,0);for(let k=0;k<4;k++)coral(x+5+k*4,SB,['#ff8a8a','#ffb05a','#e85a9a','#c0a0f0'][k],7);P('#a89a8a',[[x+3,SB],[x+8,SB-8],[x+14,SB-6],[x+20,SB]],.3);school(x+32,20,8,7,1);if(st>=1)lab('PHYSICAL',x+12,10,'#e2733a');if(st>=2)lab('EMOTIONAL',x+32,10,'#1f6fb5')},
 light(x,st){if(st>=1)for(let k=0;k<4;k++){g.save();g.globalAlpha=.22+.06*sin(T*2+k);g.fillStyle='#fff6c0';g.beginPath();g.moveTo(x+6+k*9,-8);g.lineTo(x+10+k*9,-8);g.lineTo(x+14+k*9,SB);g.lineTo(x+8+k*9,SB);g.closePath();g.fill();g.restore()}school(x+22,22,6,6);if(st>=2){for(let k=0;k<3;k++)bubbles(x+8+k*12,SB,5);L('rgba(255,255,255,.6)',.4,x+4,14,x+12,13,x+20,14.6,x+28,13);lab('COOL, FRESH',x+30,30,'#1f6fb5')}if(st>=1)lab('BRIGHT, NATURAL',x+14,8,'#e2a83a')},
 colour(x,st){const CC=['#ffcf24','#ffb070','#e9d6a8','#f6f0e0'];if(st>=1)CC.forEach((c,i)=>{g.fillStyle=c;g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x+8+i*9,SB-3,4,3,0,PI,TAU);g.fill();g.stroke()});if(st>=1)lab('YELLOW, LIGHT ORANGE, BEIGE',x+22,30,'#e2a83a',1);
  if(st>=2){const sp=sm(clamp((W.SE||9)/2));school(x+14,16,4,3.4,1,0);school(x+30,16,4,3.4,1,3);lab('FLEXIBLE: BIG TO SMALL GROUPS',x+22,8,'#1d3f7a',1)}else school(x+22,16,8,7)},
 move(x,st){const k=st>=1?T*3:0;for(let i=0;i<3;i++){const a=k+i*2.1;fish(x+10+i*10+cos(a)*3,18+sin(a)*3,.8,FC[i],-sin(a)>0?1:-1,'smile')}if(st>=1)lab('STRETCH, BREATHE',x+20,8,'#2f8a3a');if(st>=2){bubbles(x+38,SB,6);lab('WATER',x+36,28,'#1f6fb5')}if(st>=3){g.fillStyle='rgba(255,236,160,.85)';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x+22,30,4,3,0,0,TAU);g.fill();g.stroke();txt('20%',x+22,31,1.6,'#14161c');lab('BRAIN ENERGY',x+22,36,'#e2733a',.95)}},
 threat(x,st){const sc=st===1;shark(sc?x+22+sin(T)*2:x+52,14,1,-1);if(sc){for(let i=0;i<8;i++){const a=i/8*TAU,r=6+((T*6)%6);fish(x+22+cos(a)*r,26+sin(a)*r*.5,.5,FC[i%7],cos(a)>0?1:-1,'o')}lab('FIGHT OR FLIGHT',x+22,34,'#d42a20')}else{school(x+20,24,9,7,.6);if(st>=2)lab('RELAXED ALERTNESS',x+22,34,'#2f8a3a')}},
 safe(x,st){turtle(x+10,14,1.1);if(st>=1){O('#ffe9a8',x+38,4,3,.3)}if(st>=2)for(let i=0;i<6;i++)fish(x+20+(i%3)*6,22+floor(i/3)*5,.6,FC[i],1);if(st>=3){O('#fff',x+34,30,1.4,.25);L(DARK,.2,x+32.6,30,x+35.4,30);fish(x+30,30,.6,'#e85a9a',1);fish(x+38,30,.6,'#3ab0e0',-1)}if(st>=4){fish(x+12,32,.4,'#7ad06a',1);fish(x+15,31,.6,'#ffcf24',-1);lab('SUPPORT',x+14,37,'#2f8a3a',.95)}
  const L4=['POSITIVE','FRIENDLY','FUN','SUPPORT'];if(st>0&&st<4)lab(L4[st-1],x+28,8,'#1d3f7a')},
 keep(x,st){fish(x+14,20,1.2,'#ff8a3a',1,'smile',{stripe:1});if(st>=1){O('#fff',x+28,12,1.4,.25);txt('👁',x+28,12.6,1.3,'#14161c');lab('MANY SENSES',x+28,8,'#7a3fa0',.95)}if(st>=2){bub(x+24,22,'NICE TURN!');}if(st>=3){fish(x+34,24,.8,'#3ab0e0',-1);star(x+34,18,.8)}if(st>=4){for(let k=0;k<4;k++)L('rgba(255,255,255,.5)',.4,x+4+k*10,34,x+10+k*10,34);lab('CLEAR ROUTINES',x+22,37,'#2f8a3a',.95)}},
 process(x,st){P('#e9d6a8',[[x+8,10],[x+14,10],[x+11,16]],.3);P('#e9d6a8',[[x+11,16],[x+8,22],[x+14,22]],.3);const q=(T*.3)%1;P('#d8b47a',[[x+9+q*2,10.4+q*4],[x+13-q*2,10.4+q*4],[x+11,15.6]],0);if(st>=1)lab('STOP. ASK.',x+11,26,'#d42a20');if(st>=2){fish(x+26,20,.8,FC[1],1);fish(x+34,20,.8,FC[2],-1);fish(x+26,30,.8,FC[3],1);fish(x+34,30,.8,FC[4],-1);lab('TALK IT OVER',x+30,10,'#1f6fb5')}},
 stress(x,st){const r=st>=1?3+sin(T*2)*.4+2:2;puffer(x+22,20,r);if(st>=1)lab('REAL OR IMAGINED',x+22,32,'#d42a20')},
 kinds(x,st){if(st>=1){for(let k=0;k<3;k++)L('rgba(255,255,255,.6)',.4,x+2,14+k*2,x+18,14+k*2);fish(x+12+sin(T*2)*2,15,.9,'#7ad06a',1,'smile');lab('EUSTRESS',x+11,24,'#2f8a3a')}if(st>=2){puffer(x+32,17,4.4,'#ffcf24');lab('DISTRESS',x+32,26,'#d42a20')}},
 good(x,st){g.strokeStyle='#e85a9a';g.lineWidth=1.2;g.beginPath();g.arc(x+12,SB,8,PI,TAU);g.stroke();if(st>=1){const q=(T*.6)%1;fish(x+4+q*16,SB-sin(q*PI)*12,.7,'#ffcf24',1);lab('JUST BEYOND',x+12,26,'#e2733a')}if(st>=2)fish(x+26+sin(T*3)*3,14,.7,'#3ab0e0',1);if(st>=3){P('#f0d0b0',[[x+32,SB],[x+40,SB],[x+38,SB-5]],.3);for(let k=0;k<3;k++){const q=(T*.5+k/3)%1;al(1-q,()=>txt('♪',x+36+q*3,SB-6-q*8,1.4,'#7a3fa0'))}lab('MUSIC',x+36,24,'#7a3fa0')}if(st>=4){turtle(x+24,4,.8);bubbles(x+28,8,3);lab('BREATHE',x+24,10,'#1f6fb5')}},
 breathe(x,st){turtle(x+22,22,2);const ph=(T*.4)%1,inn=ph<.5;if(st>=3)for(let k=0;k<3;k++){const q=((T*.4)+k/3)%1;al(1-q,()=>O('rgba(255,255,255,.6)',x+36+(inn?6-q*6:q*6),20-q*2,.5+q*.5,0))}
  const S5=['SIT COMFORTABLY','HANDS ON CHEST AND BELLY','IN THROUGH THE NOSE','OUT THROUGH THE MOUTH','REPEAT'];if(st>0)lab(S5[min(st,5)-1],x+22,34,'#1f6fb5',1.2);if(st>=2){O('rgba(255,255,255,.35)',x+22,20,6+sin(T*2.5)*.8,0)}},
 bad(x,st){if(st>=1){L('#8a6a3a',.5,x+8,SB,x+8,26);BX('#fff',x+3,20,10,6,.3);L('#d42a20',.3,x+5,24,x+8,22,x+11,24);lab('EXPECTATIONS',x+8,16,'#1d3f7a',.95)}if(st>=2){P('#f0d0b0',[[x+16,SB],[x+24,SB],[x+22,SB-6],[x+18,SB-6]],.3);O('#fff',x+20,SB-6,1,.2);lab('RESOURCES',x+20,28,'#2f8a3a',.95)}if(st>=3){P('#e9d6a8',[[x+30,12],[x+36,12],[x+33,18]],.3);P('#e9d6a8',[[x+33,18],[x+30,24],[x+36,24]],.3);lab('1 MIN PER YEAR OF AGE',x+33,8,'#e2733a',.9)}if(st>=4){fish(x+36,32,.7,'#7ad06a',1);lab('RELAX',x+30,36,'#7a3fa0',.95)}},
 talk(x,st){for(let i=0;i<6;i++){const a=i/6*TAU,hold=i===floor(T/3)%6&&st>=2;fish(x+22+cos(a)*10,22+sin(a)*6,.7,FC[i],cos(a)>0?-1:1,hold?'o':'smile');if(hold){O('#f0d0b0',x+22+cos(a)*7,22+sin(a)*4.2,.8,.2)}}if(st>=1)lab('A CIRCLE',x+22,8,'#1d3f7a');if(st>=2)lab('ONE AT A TIME',x+22,34,'#e2733a');if(st>=3)lab('ANYONE MAY PASS',x+22,12,'#2f8a3a',.95)},
 plan(x,st){const P5c=['SIGNALS','CORRECTING','REINFORCEMENT','ENGAGING','DISTRACTIONS'];P5c.forEach((t,i)=>{const on=st>i,cx=x+6+i*8,op=on?.9:0;P('#f0d0b0',[[cx-3.4,SB],[cx+3.4,SB],[cx+2.4,SB-2]],.3);g.save();g.translate(cx,SB-2);g.rotate(-op);P('#f6e0c8',[[-3.4,0],[3.4,0],[2.4,-2.4],[-2.4,-2.4]],.3);g.restore();if(on){O('#fff',cx,SB-2.4,.9,.2);pill(t,cx,SB-8-(i%2)*3.4,'#1d3f7a','#fff',.8)}})},
 signal(x,st){school(x+12,26,6,4,0.2);const S6=['HIGH FIVE','LIGHTS','SONG','RHYTHM','WHISTLE'];if(st>=1)fish(x+12,14,.9,'#ffcf24',1,'smile');if(st>=2){g.save();g.globalAlpha=.25+.25*(floor(T*3)%2);g.fillStyle='#fff6c0';g.fillRect(x+1,-8,SW-2,48);g.restore()}if(st>=3){P('#f0d0b0',[[x+30,SB],[x+38,SB],[x+36,SB-5]],.3);txt('♪',x+38,SB-8,1.6,'#7a3fa0')}if(st>=4)for(let k=0;k<3;k++)O('#fff',x+28+k*3,14+sin(T*6+k),.6,.2);if(st>=5)lab('WHISTLE',x+34,22,'#1f6fb5');if(st>0)lab(S6[min(st,5)-1],x+22,8,'#e2733a');lab('STOP, LOOK, WAIT',x+14,34,'#14161c',.95)},
 types1(x,st){const T4=[['QUICK','MORE ADVANCED WORK',(px,py)=>{fish(px+sin(T*5)*2,py,.8,'#3ab0e0',1)}],['QUIET','ENCOURAGE',(px,py)=>{for(let k=0;k<5;k++)L('#e85a9a',.6,px-2+k,py+3,px-2+k+sin(T*2+k),py-1);fish(px,py+.6,.5,'#ffcf24',1)}],['HELPFUL','TALK IN PRIVATE',(px,py)=>fish(px,py,.6,'#7ad06a',1,'smile',{stripe:1})],['MONOPOLIZER','YES OR NO',(px,py)=>{fish(px,py,1.1,'#ff5a4a',1,'o');bub(px+5,py-4,'...!')}]];T4.forEach(([a,b,f],i)=>{const on=st>i||st===0;const px=x+8+(i%2)*20,py=12+floor(i/2)*14;al(on?1:.25,()=>{f(px,py);lab(a,px+6,py+5,'#1d3f7a',.85)})})},
 types2(x,st){const T3=[['CRITICAL',(px,py)=>{P('#ff5a4a',[[px-3,py],[px+3,py],[px+2,py-2],[px-2,py-2]],.3);L('#ff5a4a',.5,px-3,py-1,px-5,py-3);L('#ff5a4a',.5,px+3,py-1,px+5,py-3)}],['KNOW IT ALL',(px,py)=>{O('#a88ad8',px,py-1,2.4,.3);for(let k=0;k<4;k++)L('#a88ad8',.6,px-1.6+k,py+1,px-2+k*1.4,py+4);O('#fff',px-.8,py-1.4,.6,.2);O('#fff',px+.8,py-1.4,.6,.2)}],['DISTRACTER',(px,py)=>{const a=T*3;fish(px+cos(a)*2,py+sin(a)*1.4,.8,'#3ab0e0',-sin(a)>0?1:-1)}]];T3.forEach(([a,f],i)=>{const on=st>i||st===0,px=x+8+i*13,py=20;al(on?1:.25,()=>{f(px,py);lab(a,px,py+7,'#1d3f7a',.85)})})},
 reinforce(x,st){turtle(x+12,20,1.2);fish(x+30,22,.9,'#ffcf24',-1);if(st>=1)bub(x+18,10,'TRY IT LIKE THIS');if(st>=2)lab('SPECIFIC, CONSISTENT',x+22,32,'#1d3f7a',.95);if(st>=3){bub(x+34,14,'I DO IT THIS WAY');}},
 engage(x,st){if(st>=1){for(let k=0;k<4;k++){BX(['#ffcf24','#3ab0e0','#e85a9a','#7ad06a'][k],x+4+(k%2)*5,SB-10+floor(k/2)*5,4.6,4.6,.3)}lab('JIGSAW',x+9,SB-13,'#e2733a',.9)}if(st>=2){for(let k=0;k<4;k++)fish(x+18+k*4.4,20,.5,FC[k],1);const q=(T*.4)%1;O('#fff',x+18+q*13,19,.5,.15);lab('INFORMATION CHAIN',x+25,14,'#1f6fb5',.85)}if(st>=3){BX('#8a6238',x+34,SB-5,7,5,.35);BX('#ffcf24',x+35,SB-6,5,1,.2);star(x+37.5,SB-8,.8);lab('SCAVENGER HUNT',x+37,26,'#2f8a3a',.85)}},
 trans(x,st){L('rgba(255,255,255,.5)',.5,x+2,30,x+42,26);const Q=['TALK?','ATTENTION?','PURPOSE?','MOVE?','BEHAVIOUR?'];Q.forEach((t,i)=>{const on=st>i||st===0;const px=x+5+i*8.4;al(on?1:.25,()=>{L('#8a6a3a',.4,px,SB,px,30-i*.8);RR('#fff',px-3.6,26-i*.8-3,7.2,3,.3,.25);txt(t,px,25-i*.8,.65,'#14161c')})});const q=(T*.12)%1;school(x+4+q*36,16,4,2.4,1)}
};
function bub(x,y,t){const w=t.length*.62+3;g.fillStyle='#fff';g.strokeStyle=DARK;g.lineWidth=.3;g.beginPath();g.ellipse(x,y,w/2,2.4,0,0,TAU);g.fill();g.stroke();P('#fff',[[x-1,y+2],[x-2,y+4],[x+.6,y+2.2]],.25);txt(t,x,y+.5,1,'#14161c')}
function reef(){sea();RS.forEach(id=>{const x=rx(id);g.save();g.beginPath();g.rect(x,-10,SW,60);g.clip();RF[id](x,stOf(id));g.restore()});
 /* the guide turtle swims with the camera */if(['title','why','end'].includes(CURID)){school(30,10,10,10);turtle(16+sin(T*.6)*4,6,1.2)}}

const CKR=["LIGHT AND AIR", "COLOUR", "MOVE", "SAFE", "PROCESSING", "EUSTRESS", "SIGNALS", "FEEDBACK"];
