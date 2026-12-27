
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
/* ---- inked side views of real aircraft types, nose to the right, local y 0 = the ground ---- */
const GREY='#9aa3ad',GREY2='#7d8792',CAMO='#5c6a4c',CAMO2='#46543a',SARY='#ffcf24',SARR='#d42a20',CADY='#ffcf24',CADB='#1f4fa8',GLASS='#bfe0f2';
function AC(x,y,s,fn,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);fn();g.restore()}
function blur(x,y,rx,ry){g.save();g.globalAlpha=.45;g.beginPath();g.ellipse(x,y,rx*1.4,ry,0,0,TAU);g.fillStyle='#4d5560';g.fill();g.restore();const q=sin(T*30);L('#3a4048',.35,x,y-ry*q,x,y+ry*q)}
function wheel(x,y=-1.1,r=1.1){O('#22262c',x,y,r,.3);O('#9aa3ad',x,y,r*.4,0)}
function strut(x,y1,y2=-1.1){L(DARK,.45,x,y1,x,y2)}
function rotor(x,y,R){g.save();g.globalAlpha=.25;g.beginPath();g.ellipse(x,y,R,.55,0,0,TAU);g.fillStyle='#4d5560';g.fill();g.restore();const c=cos(T*14);L('#2a2f36',.45,x-R*c,y,x+R*c,y)}
/* airliner / transport family */
function liner(o={}){const b=o.body||'#f2f2f2',t=o.tail||b,h=o.fat?1.5:1,top=-6-2*h,bot=-6+2*h;
 if(o.wing==='low')P(o.wingc||GREY2,[[-5,bot-.6],[5,bot-.6],[-1,bot+1.4],[-8,bot+1.4]],.35);
 P(b,[[-20,-6-1.4*h],[-14,top],[14,top],[18,top+.8*h],[21,-6],[18.6,bot-.5],[12,bot],[-12,bot],[-20,-6+.6*h]],.45);
 if(o.belly)P(o.belly,[[-12,bot-.9],[12,bot-.9],[18.6,bot-.5],[12,bot],[-12,bot]],0);
 if(o.stripe)BX(o.stripe,-17,-6.2,34,.7,0);
 if(o.win)for(let k=0;k<12;k++)O('#3b4a5a',-11+k*2,-6.9,.35,0);
 P('#3b4a5a',[[16.4,top+.7],[18.6,top+1.3],[19.4,-6.4],[16.8,-6.4]],.2);
 if(o.boom){const c=o.boomOn?(sin(T*6)>0?'#ffcf24':b):b;P(c,[[-20,-6.6],[-26,-6.2],[-26,-5.6],[-20,-5.4]],.35)}
 P(t,[[-14,top],[-20.4,top-8],[-17,top-8],[-9,top]],.45);
 if(o.ttail)RR(t,-22,top-8.6,7,1.2,.4,.35);else P(t,[[-17,-6.6],[-22,-7.2],[-21,-5.8],[-15,-5.6]],.35);
 if(o.wing==='high')P(o.wingc||GREY2,[[-4,top+.2],[7,top+.2],[3,top-1.2],[-6,top-1.2]],.35);
 const ne=o.eng||0;for(let k=0;k<(ne>2?2:1);k++){const ex=2-k*5.4,ey=o.wing==='high'?top+.8:bot+.6;
  if(o.prop){RR(o.wingc||GREY2,ex,ey-.9,5.2,1.8,.7,.35);blur(ex+5.6,ey,.4,3.2)}else RR(o.engc||'#d8dce0',ex,ey-1,6,2.2,1,.35)}
 if(!o.fly){strut(-2,bot);strut(15,bot);wheel(-2);wheel(-.2);wheel(15)}}
function herc(){/* CC-130 Hercules: chunky high-wing body, four turboprops, upswept tail, tall fin */
 P(GREY,[[-5,-10.4],[-14,-21],[-18.4,-21],[-19.6,-9]],.45);P(GREY,[[-15,-9.4],[-22.4,-10],[-22,-8.6],[-13,-8.4]],.35);
 P(GREY,[[-20,-9],[-12,-10.6],[13,-10.6],[17,-9.8],[19.6,-7.6],[18.8,-5],[15,-3.6],[-6,-3.6],[-14,-6.6],[-20,-8.2]],.45);
 P('#3b4a5a',[[14.8,-10],[17.4,-9.4],[18.6,-7.8],[15.2,-7.8]],.2);RR(GREY2,-4,-5.4,10,2,1,.35);
 for(const [ex,ey] of [[-1,-10.6],[5,-10]]){RR(GREY2,ex,ey-.4,6.4,2.4,1,.35);blur(ex+7,ey+.8,.55,3.8)}
 RR(GREY2,-4,-12,15,1.4,.6,.4);strut(14,-3.8);wheel(-1);wheel(3.4);wheel(14)}
function globemaster(){liner({body:GREY2,tail:GREY2,wing:'high',ttail:1,eng:4,fat:1,engc:'#6b747e'})}
function polaris(){liner({body:'#f2f2f2',belly:'#b8c0c8',wing:'low',eng:2,win:1,stripe:'#3a4a5a'})}
function b737(){liner({body:'#f4f4f4',tail:'#2aa59a',belly:'#2aa59a',wing:'low',eng:2,win:1})}
function a320(){liner({body:'#f4f4f4',tail:'#1d1f24',belly:'#b8c0c8',wing:'low',eng:2,win:1,stripe:'#d42a20'})}
function aurora(on){liner({body:GREY,wing:'low',eng:4,prop:1,boom:1,boomOn:on})}
/* light aircraft family */
function light(o={}){const b=o.body||'#f4f4f4',w=o.wingc||b;
 if(o.hull){P(o.belly||SARR,[[-9,-3.4],[6,-3.4],[10,-2],[7,-.4],[-6,-1.6]],.4)}
 P(b,[[-10,-4.4],[-4,-4.8],[2,-5.6],[6.6,-5.2],[9,-4],[9,-2.4],[6,-1.8],[-4,-2.8],[-10,-3.8]],.45);
 if(o.stripe)P(o.stripe,[[-10,-4],[9,-3.3],[9,-2.7],[-10,-3.6]],0);
 BX(GLASS,1.4,-5,4.4,1.6,.25);if(o.rear)BX(GLASS,-2.4,-4.8,2.6,1.4,.25);
 P(o.tail||b,[[-10,-4.4],[-12,-9],[-9.6,-9],[-6.4,-4.6]],.4);P(o.tail||b,[[-9,-4.2],[-12.6,-4.6],[-12.6,-3.6],[-9,-3.6]],.3);
 if(o.wing==='low')RR(w,-1,-2.8,9,1.1,.5,.3);else{RR(w,-1.6,-6.8,10,1.2,.5,.35);L(DARK,.35,4.6,-5.6,2.6,-2.8)}
 if(o.twin){RR(w,3,-6.6,4.4,1.6,.7,.3);blur(7.8,-5.8,.35,2.6)}else{O('#d8dce0',9.3,-3.2,.8,.3);blur(9.8,-3.2,.35,3.4)}
 if(o.fly)return;if(o.hull){O(DARK,8,-.9,.3,0);return}
 if(o.tdrag){strut(5,-2,-1);wheel(5,-1);wheel(-9.6,-.5,.5);L(DARK,.3,-9.6,-.5,-10,-3.8)}else{strut(6,-2);strut(0,-2.4);wheel(6,-.9,.9);wheel(0,-.9,.9)}}
function cessna172(){light({body:'#f4f4f4',stripe:'#d42a20',tail:'#f4f4f4'})}
function piper(){light({wing:'low',body:'#f4f4f4',stripe:'#1f4fa8'})}
function twinotter(){light({body:GREY,twin:1})}
function waterbomber(){light({body:SARY,belly:SARR,hull:1,twin:1,tail:SARY})}
function scout(){light({body:CADY,stripe:CADB,tail:CADB,tdrag:1})}
function birddog(){light({body:CADY,stripe:CADB,tail:CADB,tdrag:1,rear:1})}
function c182(){light({body:CADY,stripe:CADB,tail:CADB})}
function glider233(fly){/* two-seat training glider: long thin high wing */P(CADY,[[-13,-3.6],[-4,-4.2],[3,-5],[7,-4.2],[8.4,-3],[6,-2],[-4,-2.4],[-13,-3.2]],.4);BX(GLASS,1.6,-4.8,4,1.4,.25);
 P(CADB,[[-13,-3.6],[-14.6,-8.4],[-12.6,-8.4],[-10,-3.8]],.4);RR(CADY,-4,-6.4,15,1,.5,.35);L(DARK,.3,3,-5.4,1.6,-3);P(CADB,[[-4,-6.4],[2,-6.4],[2,-5.4],[-4,-5.4]],0);if(!fly){wheel(2,-.9,.9);L(DARK,.3,2,-1.6,2,-2.2);O(DARK,11,-5.6,.3,0)}}
/* jets */
function hornet(){P(GREY2,[[-6,-2.6],[4,-2.6],[-2,-.8],[-9,-.8]],.3);P(GREY,[[-14,-3.6],[-6,-4],[6,-4.4],[16,-2.8],[6,-1.8],[-14,-2]],.45);O(GLASS,7,-4.4,1.6,.25);BX(GREY,5,-4.4,4,.6,0);
 P(GREY2,[[-10,-3.8],[-14,-9],[-12,-9],[-7,-3.8]],.35);P(GREY,[[-12,-3.8],[-16,-9.6],[-14,-9.6],[-9,-3.8]],.4);strut(10,-2);strut(-4,-1.8);wheel(10,-.9,.9);wheel(-4,-.9,.9)}
function tutor(){P('#f4f4f4',[[-11,-3.4],[-4,-4],[5,-4.4],[11,-2.8],[5,-1.8],[-11,-2.2]],.45);P('#d42a20',[[-11,-3],[11,-2.9],[11,-2.6],[-11,-2.5]],0);O(GLASS,4,-4.4,1.8,.25);BX('#f4f4f4',2.4,-4.4,4,.6,0);
 P('#d42a20',[[-9,-3.6],[-11.6,-8.4],[-9.4,-8.4],[-6,-3.8]],.4);RR('#d42a20',-13,-9,6,1,.4,.3);RR('#1f4fa8',-3,-2.6,8,1,.4,.3);strut(7,-2);strut(-3,-2);wheel(7,-.9,.9);wheel(-3,-.9,.9)}
function harvard2(){P('#f4f4f4',[[-10,-3.4],[-4,-4],[5,-4.6],[9,-3.8],[10,-2.4],[5,-1.8],[-10,-2.2]],.45);P('#1f4fa8',[[-10,-2.8],[10,-2.8],[10,-2.4],[5,-1.8],[-10,-2.2]],0);P(GLASS,[[-1,-4.2],[0,-5.8],[5,-5.6],[6,-4.6]],.3);L(DARK,.3,2.4,-5.7,2.4,-4.4);
 P('#1f4fa8',[[-8,-3.6],[-11,-8.6],[-9,-8.6],[-5,-3.8]],.4);RR('#f4f4f4',-2,-2.4,9,1,.4,.3);O('#d8dce0',10.4,-3,.8,.3);blur(10.8,-3,.35,3.4);strut(6,-2);strut(-1,-2);wheel(6,-.9,.9);wheel(-1,-.9,.9)}
/* helicopters */
function heli(o={}){const b=o.body||CAMO;
 P(b,[[-5,-5.6],[-17,-5.4],[-17,-4.6],[-5,-3.4]],.4);P(o.fin||b,[[-15.6,-5.2],[-18,-8.6],[-16.4,-8.6],[-14.6,-5.2]],.35);g.save();g.globalAlpha=.3;O('#4d5560',-17.2,-6.4,2,0);g.restore();
 P(b,[[-5,-7],[3,-7.4],[7,-6],[8.6,-3.6],[7,-2],[-5,-2.4]],.45);P(GLASS,[[4,-6.6],[6.8,-5.8],[8,-3.8],[5,-3.8]],.25);BX(GLASS,-2,-5.6,3,2,.25);
 if(o.band)BX(o.band,-5,-4.6,12.4,.9,0);BX(b,-1.6,-8.4,4.6,1.4,.35);L(DARK,.5,.6,-8.4,.6,-9.6);rotor(.6,-9.8,14);
 if(o.wheels){strut(5,-2);strut(-3,-2.2);wheel(5,-.9,.9);wheel(-3,-.9,.9)}else{L(DARK,.6,-5,-.4,7,-.4);L(DARK,.35,-3,-.4,-3,-2.4);L(DARK,.35,4,-.4,4,-2)}}
function griffon(){heli({body:CAMO})}
function cyclone(){heli({body:GREY,wheels:1})}
function cormorant(){heli({body:SARY,fin:SARR,band:SARR,wheels:1})}
function chinook(){P(CAMO,[[-15,-6.6],[10,-7],[13.6,-4.6],[12,-1.8],[-15,-1.8]],.45);P(GLASS,[[9.6,-6.6],[12.6,-5],[12.6,-4],[9.6,-4]],.25);for(let k=0;k<5;k++)BX(GLASS,-8+k*3.4,-5.6,1.6,1.4,.2);
 P(CAMO2,[[-15,-6.6],[-15,-11],[-11,-11],[-9,-6.8]],.4);BX(CAMO2,6,-8.6,4,1.8,.35);rotor(-13,-11.6,11);rotor(8,-9.2,11);strut(8,-1.8);strut(-11,-1.8);wheel(8,-.9,.9);wheel(-11,-.9,.9);wheel(-8.4,-.9,.9)}
const TYPES={herc,globemaster,polaris,b737,a320,aurora,cessna172,piper,twinotter,waterbomber,scout,birddog,c182,glider233,hornet,tutor,harvard2,griffon,cyclone,cormorant,chinook};
const WIDE={herc:43,globemaster:42,polaris:42,b737:42,a320:42,aurora:48,chinook:30,griffon:34,cyclone:34,cormorant:34,hornet:32,tutor:25,harvard2:22,glider233:26,cessna172:22,piper:22,twinotter:22,waterbomber:22,scout:22,birddog:22,c182:22};
function park(k,x,y,w,a){/* draw type k centred at x on ground y, about w scene units long */const s=w/(WIDE[k]||30);AC(x,y,s,()=>TYPES[k](a))}
function apron(mood='day'){outdoors(mood);BX('#a3a8ad',-80,29,220,22,0);BX('#b4b9be',-80,29,220,1.2,0);for(let k=0;k<14;k++)BX('#ffcf24',-60+k*10,37.2,5,.5,0);
 /* crowd line at the back of the apron */L('#d8dce0',.35,-80,29,140,29);for(let k=0;k<20;k++){L(DARK,.3,-60+k*7,29,-60+k*7,26.6)}L('#e8eaec',.4,-80,26.8,140,26.8)}
function flyby(k,y,sp,w,ph=0){const q=((T*sp+ph)%1);park(k,mix(6,80,q),y+5,w);return q}
const GY=38.6;
function tower(x){BX('#d8d2c4',x-2.2,GY-14,4.4,14,.45);P('#5f6873',[[x-4.6,GY-14],[x+4.6,GY-14],[x+3.8,GY-18],[x-3.8,GY-18]],.45);BX('#9fd4f2',x-3.6,GY-17.6,7.2,3,.3);P('#3b3f48',[[x-5,GY-18],[x+5,GY-18],[x+3.8,GY-19.2],[x-3.8,GY-19.2]],.4);L(DARK,.4,x,GY-19.2,x,GY-21.4);O('#d42a20',x,GY-21.8,.45,0)}
function shed(x,w=26,lab){BX('#b8bec4',x-w/2,GY-16,w,16,.45);P('#8d97a3',[[x-w/2-1,GY-16],[x+w/2+1,GY-16],[x,GY-21]],.45);BX('#3a4048',x-w/2+3,GY-11,w-6,11,.3);if(lab)txt(lab,x,GY-17.6,1.3,'#fff')}
function terminal(x){BX('#e8e2d6',x-14,GY-12,28,12,.45);BX('#9fd4f2',x-12,GY-10,24,5,.3);for(let k=0;k<6;k++)L('#8d97a3',.3,x-12+k*4.8,GY-10,x-12+k*4.8,GY-5);BX('#5f6873',x-15,GY-13.4,30,1.4,.3);BX('#5f6873',x-2,GY-4,4,4,.3)}
function worker(x,vest,o={}){cad(x,GY+1.8,.34,{mouth:'smile',look:[o.look??1,0],skin:CSK[o.sk??2],hair:CHR[o.h??1],ph:o.ph??0,c:o.c,long:o.long,R:o.R});if(vest)P('#ffcf24',[[x-1.9,GY+1.8-.34*27],[x+1.9,GY+1.8-.34*27],[x+1.8,GY+1.8-.34*15],[x-1.8,GY+1.8-.34*15]],.2)}
function cart(x){BX('#5f6873',x-3,GY-2.4,6,2,.3);for(let k=0;k<3;k++)RR(['#d42a20','#1f6fb5','#2f8a3a'][k],x-2.6+k*1.8,GY-4.4,1.6,2,.3,.2);O(DARK,x-2,GY-.2,.6,0);O(DARK,x+2,GY-.2,.6,0)}
function airport(){outdoors('day');g.save();g.translate(220,0);outdoors('day');g.restore();BX('#a3a8ad',-80,29,400,22,0);for(let k=0;k<30;k++)BX('#ffcf24',-60+k*10,37.2,5,.5,0);
 shed(22,24,'ASSEMBLY');P('#e9edf1',[[14,GY-7],[30,GY-7],[32,GY-5.6],[30,GY-4],[14,GY-4]],.35);L(DARK,.3,16,GY-4,16,GY);L(DARK,.3,28,GY-4,28,GY);
 shed(62,24,'MAINTENANCE');park('cessna172',62,GY,13);
 terminal(102);park('b737',142,GY,26);cart(130);BX('#5f6873',133,GY-5,6,.8,.3);
 tower(180);BX('#5f6873',200,GY-.6,60,1.2,0);for(let k=0;k<6;k++)BX('#fff',202+k*9,GY-.2,5,.4,0)}
