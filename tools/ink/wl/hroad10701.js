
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
/* ---- warbirds and wartime scenes: inked side views, nose to the right, local y 0 = the ground ---- */
const OD='#5c6a3c',DE='#7a6a48',SKYG='#b9c4b0',RAFB='#1f4fa8',RAFR='#c8302a';
function WB(x,y,s,fn,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);fn();g.restore()}
function roundel(x,y,r){O(RAFB,x,y,r,.2);O('#fff',x,y,r*.66,0);O(RAFR,x,y,r*.36,0)}
function prop2(x,y,r){g.save();g.globalAlpha=.4;g.beginPath();g.ellipse(x,y,.5,r,0,0,TAU);g.fillStyle='#3a4048';g.fill();g.restore();const q=sin(T*30);L('#2a2f36',.4,x,y-r*q,x,y+r*q)}
function camo(pts,c1,c2){P(c1,pts,.45);g.save();g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();for(let k=0;k<5;k++)O(c2,-12+k*6,-4+(k%2)*2,2.4,0);g.restore();P(null,pts,.45)}
function biplane(o={}){const c=o.c||'#c8b58a',n=o.wings||2,gap=2.6;
 P(c,[[-11,-3.4],[-9,-6.6],[-7.6,-6.6],[-6.4,-3.6]],.4);P(c,[[-12,-2.6],[-7,-2.6],[-7,-1.8],[-12,-1.8]],.35);
 P(c,[[-11,-3],[-2,-4.2],[5,-4.4],[7,-3.6],[7,-1],[5,-.4],[-2,-.8],[-11,-2.2]],.45);O('#3a3a3a',7.4,-2.4,1.8,.35);prop2(8.4,-2.4,4);
 for(let i=0;i<n;i++){const wy=-5.2-i*gap+(n===3?1.2:0);RR(c,-2,wy-.5,9,1,.4,.35)}L(DARK,.3,0,-5,0,-5.2-(n-1)*gap);L(DARK,.3,5,-5,5,-5.2-(n-1)*gap);
 O('#2a2f36',-.4,-4.6,.8,0);if(o.seats===2)O('#2a2f36',-5,-4,.8,0);if(o.roundel)roundel(-6,-2.6,1);L(DARK,.4,2,-.6,3,1.6);L(DARK,.4,5,-.6,4,1.6);O('#22262c',3.4,1.8,1,.3);L(DARK,.35,-11,-2,-12,0)}
function fighter(o={}){const c=o.c||OD;const body=[[-14,-3],[-8,-3.6],[2,-4.2],[8,-4],[12,-3],[13,-1.6],[12,-.4],[4,0],[-8,-1],[-14,-2]];
 if(o.hump)body.splice(3,0,[5,-4.8]);camo(body,c,o.c2||DE);if(o.shark){P('#fff',[[12.4,-1.2],[13,-1.6],[11,-.4]],.2);P('#d42a20',[[11,-1.3],[12.6,-1.1],[11.4,-.6]],0);O('#fff',11.2,-2.4,.4,.15)}
 P(o.c||OD,[[-14,-3],[-16,-7.6],[-14,-7.6],[-11,-3.4]],.4);P(c,[[-11,-2.4],[-16.4,-2.6],[-16.4,-1.8],[-11,-1.6]],.3);
 P('#9fc4dc',[[1,-4],[2.4,-5.4],[5.6,-5.2],[6.6,-4]],.3);
 if(o.ellip){g.save();g.beginPath();g.ellipse(2,-.9,6.6,.9,0,0,TAU);g.fillStyle=c;g.fill();g.strokeStyle=K;g.lineWidth=.35;g.stroke();g.restore()}else RR(c,-3,-1.4,10,1.1,.4,.35);
 if(o.stripes){for(let k=0;k<5;k++)BX(k%2?'#14161c':'#fff',-10.4+k*1.1,-3.3,1.1,2.4,0);for(let k=0;k<5;k++)BX(k%2?'#14161c':'#fff',-1+k*1.6,-1.3,1.6,.9,0)}
 if(o.roundel!==false)roundel(-6.4,-2.2,1.2);O('#5f6873',13.4,-2,.9,.3);prop2(14,-2,4.2);if(!o.fly){L(DARK,.4,4,0,4.6,2.4);O('#22262c',4.6,2.6,1,.3);L(DARK,.3,-13,-1.6,-13.4,0)}}
function bomber(o={}){const c=o.c||'#3a3a36',c2=o.c2||OD;const deep=o.lib?1.6:1;
 for(const sd of[0,1])P(sd?c2:c,[[-17.6+sd*.6,-4*deep],[-19+sd*.6,-11],[-16.6+sd*.6,-11],[-15.6+sd*.6,-4*deep]],.4);RR(c,-20,-5*deep,6,1.2,.4,.3);
 P(c2,[[-18,-3.6*deep],[-8,-4.4*deep],[10,-4.6*deep],[16,-3.6*deep],[18,-1.6],[16,.2],[8,.8],[-10,0],[-18,-2]],.45);if(c!==c2)P(c,[[-18,-1.8],[-10,.2],[8,.8],[16,.2],[18,-1.4],[-18,-1.4]],0);
 P('#9fc4dc',[[o.lanc?6:8,-4.6*deep],[o.lanc?7:9,-6],[13,-5.6],[14.6,-4.2*deep]],.3);if(o.lanc)O('#9fc4dc',17,-2.2,1.2,.3);
 const wy=o.lib?-4.6*deep:-1.8;RR(c2,-5,wy-.6,14,1.4,.5,.35);for(let k=0;k<2;k++){const ex=3+k*5.4;RR(c2,ex,wy+.2,5,1.8,.7,.3);prop2(ex+5.4,wy+1.1,3)}
 if(o.roundel!==false)roundel(-8,-1.8,1.3);if(!o.fly){L(DARK,.5,5,.6,5.6,4);O('#22262c',5.6,4.3,1.3,.35);O('#22262c',-16,-.6,.7,.3)}}
const WW={tri:()=>biplane({wings:3,c:'#26282c',roundel:1}),bris:()=>biplane({wings:2,seats:2,c:'#b9a374',roundel:1}),lib:()=>bomber({lib:1,c:'#c9ced4',c2:'#6f7a64'}),kit:()=>fighter({shark:1,c:'#7a6a48',c2:'#5c6a3c'}),
 hur:()=>fighter({hump:1}),spit:()=>fighter({ellip:1}),spit9:()=>fighter({ellip:1,stripes:1}),hali:()=>bomber({c:'#22252a',c2:'#4a4f3c'}),lanc:()=>bomber({lanc:1,c:'#1c1e22',c2:'#4f5640'})};
const WWW={tri:20,bris:20,lib:40,kit:30,hur:30,spit:30,spit9:30,hali:40,lanc:40};
function war(k,x,y,w,a=0,fly){WB(x,y,w/WWW[k],()=>{const f=WW[k];f()},a)}
/* scenes */
function field1918(mood='day'){outdoors(mood);for(let k=0;k<2;k++){const x=42+k*7;P('#d8cfb4',[[x-3,40.4],[x,34],[x+3,40.4]],.4);L(DARK,.3,x,34,x,33)}windsock(8,40.4)}
function ocean(mood='day'){const ev=mood==='evening';BX(lg(0,-30,0,30,ev?'#e8a070':'#7fa8c8',ev?'#f6d2a4':'#d4e2ea'),-80,-60,240,92,0);BX(lg(0,30,0,52,'#3f6f95','#2a4f70'),-80,30,240,30,0);for(let k=0;k<20;k++){const x=((k*13+T*2)%120)-40,y=31+((k*7)%14);L('rgba(255,255,255,.5)',.25,x,y,x+2,y)}}
function ship(x,y,s,kind='cargo'){g.save();g.translate(x,y);g.scale(s,s);const bob=sin(T*1.2+x)*.3;g.translate(0,bob);
 if(kind==='cargo'){P('#4a4f56',[[-10,-2],[10,-2],[8,1],[-8,1]],.4);BX('#c9ced4',-4,-5,6,3,.35);L(DARK,.5,6,-2,6,-7);L(DARK,.5,-7,-2,-7,-6);BX('#2a2f36',-1,-7,1.6,2,.2)}
 else if(kind==='corvette'){P('#7d8792',[[-8,-1.6],[9,-1.6],[7,.8],[-7,.8]],.4);BX('#9aa3ad',-2,-4,4,2.4,.35);L(DARK,.4,1,-4,1,-7)}else if(kind==='lc'){P('#6f7a64',[[-4,-1.6],[4,-1.6],[3.6,.6],[-3.6,.6]],.35);BX('#5c6a3c',-4,-2.6,1,1,.2)}
 g.restore();for(let k=0;k<3;k++){const q=(T*.5+k/3)%1;al(1-q,()=>L('rgba(255,255,255,.7)',.3,x-10*s-q*6,y+1*s,x-9*s-q*6,y+1*s))}}
function uboat(x,y){const r=sin(T*.7)*.5;P('#3a4048',[[x-7,y+r],[x+7,y+r],[x+6,y+1+r],[x-6,y+1+r]],.35);BX('#3a4048',x-1,y-1.6+r,2.4,1.6,.3);L(DARK,.3,x,y-1.6+r,x,y-3+r)}
function england(mood='day'){outdoors(mood);for(let k=0;k<10;k++)P(['#a7c46a','#c9b15a','#8fbf6a'][k%3],[[-20+k*8,24],[-12+k*8,24],[-10+k*8,26],[-18+k*8,26]],.2)}
function contrail(x0,y0,x1,y1){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.8;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,y0-6,x1,y1);g.stroke()}
function cenotaph(x,y=40.4,s=1){g.save();g.translate(x,y);g.scale(s,s);BX('#d8d4c8',-6,-2,12,2,.4);BX('#e4e0d4',-3,-18,6,16,.4);P('#e4e0d4',[[-3.6,-18],[3.6,-18],[2.6,-20],[-2.6,-20]],.4);
 for(let k=0;k<3;k++)L('#b8b4a8',.25,-2.2,-15+k*4,2.2,-15+k*4);g.restore()}
function wreath(x,y,r=1.6){g.strokeStyle='#3f7a4a';g.lineWidth=r*.5;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();for(let k=0;k<6;k++){const a=k*TAU/6;O('#d42a20',x+r*cos(a),y+r*sin(a),r*.24,0)}}
function poppy(x,y,r=1){for(let k=0;k<4;k++){const a=k*PI/2+.4;O('#d42a20',x+r*.45*cos(a),y+r*.45*sin(a),r*.6,0)}O('#14161c',x,y,r*.3,0)}
function beach(mood='day'){ocean(mood);P('#d8c48a',[[20,32],[80,30],[80,52],[30,52]],.4);for(let k=0;k<4;k++)BX('#b8a46a',34+k*10,33,4,1,.2)}
function across(k,y,w,sp=4,ph=0,a=0){const x=10+((T*sp+ph)%46);al(max(0,min(1,(x-10)/5,(56-x)/5)),()=>war(k,x,y,w,a,1))}
/* ---- the squadron open house: numbered stations around the drill hall, each with a poster icon ---- */
function icon(k,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);const C=(c,a,b,r)=>O(c,a,b,r,.3);
 switch(k){case 'cit':maple(0,0,.35);break;case 'com':P('#d42a20',[[0,2.4],[-2.6,-.2],[-1.6,-2],[0,-.8],[1.6,-2],[2.6,-.2]],.3);break;case 'lead':BX('#d42a20',-2.4,-1,4.8,2,.3);txt('★',0,.1,1.6,'#ffcf24');break;
  case 'fit':P('#1f6fb5',[[-2.6,1],[-2.6,-.4],[0,-1.4],[2.6,.2],[2.6,1]],.3);break;case 'sport':C('#fff',0,0,2.2);L(DARK,.25,-2.2,0,2.2,0);L(DARK,.25,0,-2.2,0,2.2);break;case 'mark':C('#fff',0,0,2.4);C('#14161c',0,0,1.4);C('#d42a20',0,0,.5);break;
  case 'gck':P('#1d3f7a',[[-2.6,1],[2.6,1.2],[1.8,-1],[-2,-.8]],.3);O('#ffcf24',-1,0,.3,0);break;case 'drill':L('#8a6a3a',.4,-1.6,2.4,-1.6,-2.4);P('#d42a20',[[-1.6,-2.4],[2,-1.6],[-1.6,-.8]],.25);break;
  case 'instr':BX('#8a6a3a',-1.6,-.4,3.2,2.6,.3);L(DARK,.4,0,-.4,1.6,-2.6);break;case 'cf':maple(0,0,.25);L('#1d3f7a',.6,-3,0,-1,0);L('#1d3f7a',.6,1,0,3,0);break;case 'hist':biplane&&WB(0,1,.18,()=>biplane({wings:2,c:'#c8b58a'}));break;
  case 'pof':P('#e9edf1',[[-2.8,0],[-1.6,-1],[1.6,-.8],[2.8,0],[1.6,.4],[-1.6,.4]],.3);L('#2fa24f',.4,0,-1,0,-2.6);break;case 'prop':for(let i=0;i<2;i++){g.rotate(PI+T*.6*0);P('#5f6873',[[-.3,0],[.3,0],[.6,-2.4],[-.2,-2.6]],.25)}C('#9aa3ad',0,0,.5);break;
  case 'met':C('#fff',-.8,0,1.2);C('#fff',.6,-.4,1.4);C('#fff',1.6,.2,1);break;case 'nav':C('#f6f1e2',0,0,2.3);P('#d42a20',[[0,-2],[.5,0],[-.5,0]],0);P('#14161c',[[0,2],[.5,0],[-.5,0]],0);break;
  case 'aero':P('#e9edf1',[[0,-2.8],[1,-.8],[1,1.6],[-1,1.6],[-1,-.8]],.3);P('#d42a20',[[-1,1.6],[-1.8,2.6],[-1,.6]],0);P('#d42a20',[[1,1.6],[1.8,2.6],[1,.6]],0);break;case 'aerodrome':BX('#d8d2c4',-.6,-1,1.2,3.4,.2);BX('#9fd4f2',-1.6,-2.4,3.2,1.4,.2);break;
  case 'maint':L('#5f6873',.7,-2,2,1.4,-1.4);O('#5f6873',1.6,-1.6,.9,.2);break;case 'surv':P('#3f7a4a',[[-2.4,1.6],[0,-1.8],[2.4,1.6]],.3);break;case 'radio':BX('#3b3f48',-1.6,-1,3.2,2.6,.3);L(DARK,.3,1,-1,1.8,-2.6);break;
  case 'bia':L('#1f6fb5',.5,-2.6,1.6,2.6,1.6);C('#fff',1,-1,1);break;case 'sim':BX('#2a2f36',-2.4,-1.6,4.8,3,.3);BX('#7fc4f0',-2,-1.2,4,2,0);break;case 'tour':BX('#ffcf24',-2.6,-1,5.2,2.2,.3);O(DARK,-1.6,1.4,.5,0);O(DARK,1.6,1.4,.5,0);break;
  case 'spk':BX('#8a6a3a',-1,0,2,2.4,.3);O(CSK[2],0,-1.4,1,.3);break;case 'sar':P('#ffcf24',[[-2.6,.6],[2.6,.6],[1.8,-1],[-2,-1]],.3);L(DARK,.4,-2.6,-1.6,2.6,-1.6);break;case 'rocket':P('#e9edf1',[[0,-2.8],[1,-.8],[1,1.6],[-1,1.6],[-1,-.8]],.3);break;default:txt('?',0,0,2,'#14161c')}
 g.restore()}
function hallwall(x0=-40,x1=260){BX(lg(0,0,0,40,'#ece4d3','#ddd2bd'),x0-40,-60,x1-x0+80,101,0);for(let r=0;r<12;r++)for(let c=0;c<70;c++){const x=x0+c*4.6+(r%2)*2.3,y=12+r*2.4;BX('rgba(120,90,50,.07)',x,y,4.3,2.15,0)}BX('#7a5a3c',x0-40,39.6,x1-x0+80,1,0);BX(lg(0,40,0,60,'#c9945e','#a8743f'),x0-40,40.6,x1-x0+80,30,0)}
function booth(x,n,k,lab,on=1){al(on?1:.35,()=>{RR('#fff',x-4,18,8,9,.6,.4);icon(k,x,22.6,1);RR('#1d3f7a',x-4.6,27.4,9.2,2.6,.4,.3);txt(lab,x,28.7,.85,'#fff');BX('#8a6238',x-4.6,33,9.2,1,.3);L('#8a6238',.5,x-3.6,34,x-3.6,40.4);L('#8a6238',.5,x+3.6,34,x+3.6,40.4);O('#ffcf24',x-3.6,17.4,1.4,.3);txt(String(n),x-3.6,17.5,1.2,'#14161c')})}
function walkers(x,n=3){for(let i=0;i<n;i++)cad(x+i*3.4,40.4,.3,{mouth:'smile',look:[0,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i,walk:T*3+i})}

const ZC={r:'#d42a20',b:'#1f6fb5',g:'#2f8a3a'};
const STOPS=[[100,'spk','r'],[101,'cit','r'],[102,'com','r'],[103,'lead','r'],[107,'gck','r'],[108,'drill','r'],[104,'fit','b'],[105,'sport','b'],[106,'mark','b'],[120,'cf','g'],[121,'tour','g'],[129,'radio','g'],[130,'pof','g'],[140,'rocket','g'],[160,'aerodrome','g'],[170,'maint','g'],[190,'surv','g']];
const SXs=[];{let x=82,z='r';STOPS.forEach(s=>{if(s[2]!==z){x+=6;z=s[2]}SXs.push(x);x+=7.4})}
const FP=230,HUTX=256;
const OPTS=['BANDS','DRILL TEAMS','SPORTS TEAMS','INTEREST CLUBS','GROUND SCHOOL','BIATHLON','MARKSMANSHIP','TRIPS AND TOURS','SPECIAL EVENTS'];
function fitAB(a,b){const s=min(80/(b-a),2.2);return [s,(a+b)/2+2/s,10+42/s]}
function land(){BX(lg(0,-40,0,30,'#7fc4f0','#cfeaf9'),-60,-80,360,110,0);O('#fff3b0',150,-22,3.4,0);
 for(let k=0;k<9;k++){const x=((k*37+T*1.2)%320)-40,y=-20+(k%4)*3;O('#fff',x,y,2.6,0);O('#fff',x+2.6,y-.8,2.2,0);O('#fff',x+5,y,2,0)}
 const H=[];for(let k=0;k<=36;k++)H.push([-60+k*10,13+((k*7)%5)]);P('#9fbf8a',[...H,[300,24],[-60,24]],0);
 BX(lg(0,20,0,48,GRASS,GRASS2),-60,21.6,360,30,0);
 BX('#5f6873',-60,40.4,360,4.8,0);for(let k=0;k<74;k++)BX('#fff',-58+k*5,42.6,2.4,.35,0);BX('#9a8f7a',-60,40,360,.6,0)}
function zoneDeco(){const zs={r:[SXs[0],SXs[5]],b:[SXs[6],SXs[8]],g:[SXs[9],SXs[16]]};const N={r:'CADET LIFE',b:'ACTIVE',g:'AIR AND SPACE'};
 for(const z in zs){const [a,b]=zs[z];BX(ZC[z],a-4,39.4,b-a+8,.9,0)}
 for(let i=0;i<5;i++){const x=SXs[0]+i*8+2;BX('#fff',x-1.4,19.6,2.8,2,.2);P('#d42a20',[[x-1.8,19.6],[x+1.8,19.6],[x,18]],.2)}
 [SXs[6]+3,SXs[8]-2].forEach(x=>{L('#fff',.4,x-1.6,21.6,x-1.6,18.6,x+1.6,18.6,x+1.6,21.6)});
 windsock(SXs[12]+3.4,22);g.save();g.translate(SXs[11]+((T*2)%30),15+sin(T)*.6);gliderS(0,0,.28);g.restore()}
function sign(i,on=1){const [n,k,z]=STOPS[i],x=SXs[i];al(on?1:.3,()=>{L('#8a6a3a',.6,x,32.4,x,40.4);RR('#fff',x-3.2,23.4,6.4,6.4,.5,.35);BX(ZC[z],x-3.2,23.4,6.4,1,0);icon(k,x,26.9,.6);pill(String(n),x,31.2,ZC[z],'#fff',1.1)})}
function signs(lit){for(let i=0;i<STOPS.length;i++)sign(i,lit(i))}
function busAt(x){g.save();g.translate(x,44.6);g.scale(.42,.42);bus(0,0);g.restore()}
function drive(a){busAt(mix(a-16,a-7,sm(clamp(W.E/1.6))))}
function mapB(lit){L('#8a6a3a',.7,23,32,23,40.4);L('#8a6a3a',.7,43,32,43,40.4);RR('#fff',20.6,11.6,24.8,21,.6,.4);RR('#1d3f7a',20.6,11.6,24.8,3,.6,.3);txt('YEAR ONE',33,13.5,1.4,'#ffcf24');
 const pos=[];for(let i=0;i<6;i++)pos.push([23.6+i*3.9,18.4]);for(let i=0;i<3;i++)pos.push([42.2-i*3.9*1.6,23.6]);for(let i=0;i<8;i++)pos.push([23.6+i*2.66,29]);
 for(let i=0;i<16;i++){const [a,b]=pos[i],[c,d]=pos[i+1];L('#c9c2b2',.5,a,b,c,d)}
 pos.forEach(([x,y],i)=>{const z=STOPS[i][2],on=lit(i);O(on?ZC[z]:'#fff',x,y,1.1,.25);txt(String(STOPS[i][0]),x,y+2.2,.78,'#14161c')})}
function finger(){L('#8a6a3a',1,FP,40.4,FP,7.4);O('#8a6a3a',FP,7.2,.7,.2);const st=W.ST;
 OPTS.forEach((s,i)=>{if(st!==0&&i>=st)return;const r=i%2,yy=9.6+i*3.2,w=s.length*.95+2.6;g.save();g.translate(FP,yy);P(['#1d3f7a','#d42a20','#1f8a3a','#7a3fa0','#b06a1a'][i%5],r?[[-w,-1.2],[0,-1.2],[0,1.2],[-w,1.2],[-w-1.3,0]]:[[0,-1.2],[w,-1.2],[w+1.3,0],[w,1.2],[0,1.2]],.3);txt(s,r?-w/2:w/2,.1,1.15,'#fff');g.restore()})}
function hq(){hut(HUTX,40.4,18,'OUR SQUADRON');BX('#8a6a3a',HUTX+21,28,9,7,.35);BX('#f3ecd8',HUTX+21.6,28.6,7.8,5.8,.2);for(let k=0;k<3;k++)RR(['#ffcf24','#cfe3f4','#d6f0c8'][k],HUTX+22.2+k*2.5,29.6,2,2.4,.2,.15);L('#8a6a3a',.5,HUTX+22,35,HUTX+22,40.4);L('#8a6a3a',.5,HUTX+29,35,HUTX+29,40.4)}
function world(){land();zoneDeco();mapB(()=>1);signs(()=>1);finger0();hq()}
function finger0(){L('#8a6a3a',1,FP,40.4,FP,7.4);O('#8a6a3a',FP,7.2,.7,.2)}
