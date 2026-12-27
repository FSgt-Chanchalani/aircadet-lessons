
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
/* ---- aerodynamics world: big inked light aircraft (side, top, front) with moving control surfaces, an airfoil with live airflow, open sky ---- */
const AW='#f4f4f4',AR='#d42a20',HI='#ffcf24',FLOW='#1f6fb5';
function skyBG(mood='day',flow=1,ground=1){const ev=mood==='evening';BX(lg(0,-30,0,60,ev?'#f2b880':'#6fb8ea',ev?'#f7dcae':'#d6eefb'),-80,-60,240,130,0);
 if(!ev)O('#fff3b0',44,-6,3,0);for(let k=0;k<7;k++){const x=(((k*31-T*6*flow)%140)+140)%140-40,y=4+((k*13)%34);al(.95,()=>{O('#fff',x,y,2.6,0);O('#fff',x+2.8,y-.9,2.2,0);O('#fff',x+5.2,y,1.9,0);BX('#fff',x-2,y,9.4,1.8,0)})}
 if(ground){P(ev?'#c9a77a':'#a9c98e',[[-80,52],[-20,50],[40,51],[160,49],[160,70],[-80,70]],0);for(let k=0;k<12;k++){const x=(((k*17-T*2*flow)%200)+200)%200-60;BX('#8fb877',x,51,6,.8,0)}}}
function speedLines(n=6,y0=14,dy=6,sp=1){for(let i=0;i<n;i++){const q=((T*1.2*sp+i*.37)%1);al(.5,()=>L('#fff',.35,60-q*90,y0+i*dy,52-q*90,y0+i*dy))}}
function rot(px,py,a,fn){g.save();g.translate(px,py);g.rotate(a);fn();g.restore()}
function HC(o,k,c){if(o.cols&&o.cols[k])return o.cols[k];return (o.hi&&(o.hi===k||(Array.isArray(o.hi)&&o.hi.includes(k))))?(sin(T*5)>-.3?HI:c):c}
/* side view, nose right, local ground y 5.6. o: elev (+ up), flap (+ down), trim, rud (swing shading), hi, spin */
function bigSide(x,y,s,o={},a=0){g.save();g.translate(x,y);g.rotate(-a);g.scale(s,s);const e=o.elev||0,f=o.flap||0;
 P(HC(o,'fin',AW),[[-15,-3],[-20,-3],[-22.6,-11],[-19.8,-11]],.4);
 const rw=1-.55*abs(sin(o.rud||0));P(HC(o,'rud',AR),[[-22.6,-11],[-22.6-2.2*rw,-10.8],[-20-3*rw,-1.4],[-20,-3]],.4);
 if(o.rud)al(.7,()=>txt(o.rud>0?'▸':'◂',-23,-6.4,1.6,DARK));
 P(AW,[[-20,-2.6],[-12,-3.4],[0,-4.6],[5,-5.8],[11,-5.6],[16,-3.6],[19,-1.4],[19,1],[14,2.4],[0,2.4],[-12,.6],[-20,-.4]],.45);
 P(AR,[[-20,-1.4],[19,-.2],[19,.6],[-20,-.8]],0);P(GLASS,[[4.6,-5.2],[10.6,-5.2],[13.4,-3.4],[4.6,-3.4]],.3);L(DARK,.3,8,-5.2,8,-3.4);
 P(HC(o,'stab',AW),[[-14,-1.4],[-20.4,-1.8],[-20.4,-.6],[-14,-.4]],.35);
 rot(-20.4,-1.2,e,()=>{P(HC(o,'elev',AR),[[0,-.6],[-3.6,-.2],[-3.6,.2],[0,.6]],.35);if(o.trim!==undefined)rot(-3.4,0,o.trim,()=>P(HC(o,'trim',HI),[[0,-.25],[-1.4,0],[0,.25]],.25))});
 if(o.bal)P(HC(o,'bal',AR),[[-20.4,-1.8],[-19.4,-2.2],[-19.4,-.2],[-20.4,-.6]],.3);
 P(HC(o,'wing',AW),[[-2,-6.4],[8,-6.4],[8.8,-5.6],[8,-5],[-2,-5.2]],.4);rot(-2,-5.8,-f,()=>P(HC(o,'flap',AW),[[0,-.55],[-3.4,-.1],[-3.4,.2],[0,.6]],.35));
 L(DARK,.4,4,-5.2,1.6,1.8);if(o.gear!==0){strut(4,2.4,4.4);wheel(4,4.4,1.3);strut(15,2.2,4.6);wheel(15,4.6,1)}
 O('#d8dce0',19.6,-.2,1,.35);if(o.spin!==0)blur(20.2,-.2,.5,5.4);else L(DARK,.6,20.2,-5,20.2,4.6);g.restore()}
/* top view, nose right. o: ailL/ailR (+ = trailing edge down: darker), flap, elev, rud (rad), hi, sw (sweep), plan: 'rect'|'taper'|'ellipse'|'delta', wl winglets, fence */
function bigTop(x,y,s,o={},a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);const sh=v=>v>0?'#b9c0c8':v<0?'#ffffff':AW;
 const pl=o.plan||'rect';let W2;
 if(pl==='taper')W2=[[-2,-22],[3,-22],[7,-3],[7,3],[3,22],[-2,22]];else if(pl==='ellipse'){W2=[];for(let i=0;i<=24;i++){const t=PI*i/24,yy=-22*cos(t),c=sin(t);W2.push([2.5+4.5*c,yy])}for(let i=24;i>=0;i--){const t=PI*i/24;W2.push([2.5-4.5*sin(t),-22*cos(t)])}}else if(pl==='delta')W2=[[-12,-18],[-8,-18],[9,-2],[9,2],[-8,18],[-12,18]];else if(pl==='sweep')W2=[[-10,-22],[-6,-22],[7,-2.6],[7,2.6],[-6,22],[-10,22]];else W2=[[-2,-22],[6,-22],[7,-3],[7,3],[6,22],[-2,22]];
 P(HC(o,'wing',AW),W2,.45);
 if(pl==='rect'||pl==='taper'){for(const sd of[-1,1]){const v=sd<0?o.ailL:o.ailR;P(HC(o,'ail',sh(v||0)),[[-2,sd*12],[.8,sd*12],[.8,sd*21.4],[-2,sd*21.4]],.35);P(HC(o,'flap',o.flap?'#b9c0c8':AW),[[-2,sd*3],[.8,sd*3],[.8,sd*11],[-2,sd*11]],.35);
  if(v)al(.8,()=>txt(v>0?'DOWN':'UP',-.6,sd*16.6,1.1,DARK))}}
 if(o.wl)for(const sd of[-1,1])BX(AR,-2,sd*22-(sd<0?1:0),8,1,.3);if(o.fence)for(const sd of[-1,1])L(DARK,.5,-2.6,sd*9,7.6,sd*9);
 P(AW,[[-22,0],[-16,-1.2],[2,-2.6],[12,-2.4],[18,-1.4],[19.6,0],[18,1.4],[12,2.4],[2,2.6],[-16,1.2]],.45);P(GLASS,[[6,-1.8],[12,-1.8],[13.4,0],[12,1.8],[6,1.8]],.3);
 P(HC(o,'stab',AW),[[-15,-7.6],[-19.4,-7.6],[-19.4,7.6],[-15,7.6]],.4);P(HC(o,'elev',sh(o.elev?-o.elev:0)),[[-19.4,-7.4],[-21.6,-7],[-21.6,7],[-19.4,7.4]],.35);
 L(HC(o,'fin',DARK),.9,-14,0,-20,0);rot(-20,0,o.rud||0,()=>L(HC(o,'rud',AR),1,0,0,-3.4,0));
 O('#d8dce0',19.8,0,.9,.3);if(o.spin!==0){g.save();g.globalAlpha=.4;g.beginPath();g.ellipse(20.6,0,.6,5.6,0,0,TAU);g.fillStyle='#4d5560';g.fill();g.restore()}g.restore()}
/* front view: roll angle a (+ right wing down from the pilot's seat). o.ail: aileron split */
function bigFront(x,y,s,a=0,o={}){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
 P(HC(o,'fin',AW),[[-.6,-3],[.6,-3],[.4,-11],[-.4,-11]],.35);P(AW,[[-7,-3.2],[7,-3.2],[7,-2.2],[-7,-2.2]],.35);
 for(const sd of[-1,1]){P(HC(o,'wing',AW),[[sd*2,-5.6],[sd*22,-6.4],[sd*22,-5.2],[sd*2,-4.8]],.4);if(o.ail){const up=(sd>0)===(o.ail>0);P(HC(o,'ail',AR),[[sd*13,-5.8],[sd*21,-6.2],[sd*21,up?-8:-3.8],[sd*13,up?-7.4:-4]],.3)}}
 L(DARK,.4,-5,-5,-2.4,1.8);L(DARK,.4,5,-5,2.4,1.8);O(AW,0,-1.6,3.4,.45);O(GLASS,0,-3,1.6,.25);
 g.save();g.globalAlpha=.3;O('#4d5560',0,-.6,6,0);g.restore();const pa=T*30;L(DARK,.5,-6*cos(pa),-.6-6*sin(pa),6*cos(pa),-.6+6*sin(pa));O('#d8dce0',0,-.6,.9,.3);
 strut(-3,1.6,4.4);strut(3,1.6,4.4);wheel(-3.4,4.4,1.1);wheel(3.4,4.4,1.1);g.restore()}
/* airfoil section, chord 30, leading edge left (air comes from the left). o: aoa, sym, flap, slat, slot, spoiler, stall, thick */
function foilPts(o){const t=o.thick||.13,c=o.sym?0:.05,up=[],lo=[];for(let i=0;i<=30;i++){const xx=i/30,yt=5*t*(.2969*Math.sqrt(xx)-.126*xx-.3516*xx*xx+.2843*xx*xx*xx-.1036*Math.pow(xx,4)),yc=c*4*xx*(1-xx);up.push([-15+30*xx,-(yc+yt)*30]);lo.push([-15+30*xx,-(yc-yt)*30])}return up.concat(lo.reverse())}
function airfoil(x,y,s,o={}){const a=o.aoa||0;
 /* the air: streamlines, faster dots above */
 for(let i=-3;i<=3;i++){if(!i)continue;const y0=i*3.2,pts=[];const SP=o.span||32;for(let k=0;k<=40;k++){const xx=-SP+k*SP/20;let dy=0;const near=exp(-((xx/14)*(xx/14)));dy=(i<0?-1:1)*near*(3.2/(abs(i)+.6))*(o.sym&&!a?1:i<0?1.25:.7);if(xx>14)dy+=(xx-14)*a*.55*(o.stall&&i<0?0:1);const yy=y0+dy-(xx<14?xx*0:0)+xx*(-a*.0);pts.push([x+xx*s,y+(yy+xx*a*.12)*s])}
  g.strokeStyle=i<0?'rgba(31,111,181,.55)':'rgba(31,111,181,.35)';g.lineWidth=.3;g.beginPath();pts.forEach(([px,py],k)=>k?g.lineTo(px,py):g.moveTo(px,py));g.stroke();
  const n=i<0?6:4,sp=i<0?1.6:1;for(let m=0;m<n;m++){const q=((T*.22*sp+m/n)%1),idx=q*40,k0=floor(idx),f=idx-k0;if(k0<40){const [x1,y1]=pts[k0],[x2,y2]=pts[k0+1];O(FLOW,mix(x1,x2,f),mix(y1,y2,f),.38*s,0)}}}
 if(o.stall)for(let k=0;k<4;k++){const q=(T*.3+k/4)%1,cx=x+(2+q*22)*s,cy=y+(-4-q*3)*s;g.strokeStyle='rgba(212,42,32,.7)';g.lineWidth=.35;g.beginPath();g.arc(cx,cy,1.6*s,T*5+k,T*5+k+4.4);g.stroke()}
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);P(HC(o,'foil','#e9edf1'),foilPts(o),.5);
 if(o.flap)rot(9,0,o.flap,()=>P(HC(o,'flap',AR),[[0,-1],[6.6,0],[0,1]],.4));
 if(o.slat)P(HC(o,'slat',AR),[[-16.6,-1.4],[-14.8,-2.8],[-12,-3],[-14.6,-1.8],[-15.6,.4]],.35);
 if(o.slot){g.strokeStyle='#cfeaf9';g.lineWidth=.6;g.beginPath();g.moveTo(-13.6,1.4);g.quadraticCurveTo(-12.6,-1,-11,-3.2);g.stroke()}
 if(o.spoiler)rot(1,-2.9,-.6,()=>P(HC(o,'spoiler',AR),[[0,-.3],[7,-.3],[7,.3],[0,.3]],.3));
 g.restore()}
function vortex(x,y,r,dir=1){for(let k=0;k<3;k++){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.35;g.beginPath();const ph=T*4*dir+k*2.1;for(let u=0;u<=20;u++){const t=u/20,rr=r*(.3+t),an=ph+t*5;const px=x-t*8,py=y+rr*sin(an)*.45;u?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}}
function axisLine(x1,y1,x2,y2,c,lab,lx,ly){g.setLineDash([1,.6]);L(c,.45,x1,y1,x2,y2);g.setLineDash([]);if(lab)pill(lab,lx??x2,ly??y2,c,'#fff',1.5)}
function curl(x,y,r,a0,a1,c){g.strokeStyle=c;g.lineWidth=.6;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke();const ex=x+r*cos(a1),ey=y+r*sin(a1),tx=-sin(a1),ty=cos(a1);P(c,[[ex+tx*1.4,ey+ty*1.4],[ex-ty*.8,ey+tx*.8],[ex+ty*.8,ey-tx*.8]],0)}
function forceA(x1,y1,x2,y2,c,lab,lx,ly){arrowR(x1,y1,x2,y2,c,.8);if(lab)pill(lab,lx??x2,ly??y2,c,'#fff',1.5)}
function birdApron(){BX('#a3a8ad',-80,-60,240,130,0);for(let k=0;k<12;k++)BX('#ffcf24',-60+k*12,45,6,.6,0);L('#ffcf24',.6,-80,9,160,9);for(let k=0;k<20;k++)BX('#9aa0a6',-70+k*9,-60,.3,130,0)}
function pedals(x,y,s,push){/* rudder pedals seen from the pilot's seat */g.save();g.translate(x,y);g.scale(s,s);BX('#3b3f48',-12,4,24,3,.4);for(const sd of[-1,1]){const dn=push===sd?1.6:0;L(DARK,.8,sd*5,4,sd*5,-2+dn);RR(push===sd?HI:'#5f6873',sd*5-2.6,-4+dn,5.2,3,.6,.4);txt(sd<0?'LEFT':'RIGHT',sd*5,9,1.6,DARK)}g.restore()}
function stick(x,y,s,dx,dy){/* control column: dx side, dy back (+) */g.save();g.translate(x,y);g.scale(s,s);RR('#3b3f48',-5,6,10,2.4,.6,.4);L(DARK,1.2,0,6,dx*3,-6+dy*2.4);RR('#14161c',dx*3-3,-7+dy*2.4,6,1.6,.6,.3);g.restore()}
function fan(x,y,s,on=1){g.save();g.translate(x,y);g.scale(s,s);RR('#5f6873',-1,4,2,8,.4,.35);RR('#3b3f48',-5,11.4,10,2,.6,.35);g.strokeStyle=DARK;g.lineWidth=.45;g.beginPath();g.arc(0,0,5.4,0,TAU);g.stroke();
 for(let k=0;k<3;k++){const a=T*(on?14:0)+k*TAU/3;P('#a9d3ec',[[0,0],[4.6*cos(a-.3),4.6*sin(a-.3)],[4.6*cos(a+.3),4.6*sin(a+.3)]],.3)}O('#5f6873',0,0,1,.3);g.restore()}
function balloon(x,y,c){g.save();g.beginPath();g.ellipse(x,y,3.2,4,0,0,TAU);g.fillStyle=c;g.fill();g.strokeStyle=K;g.lineWidth=.4;g.stroke();g.restore();O('#fff',x-1.2,y-1.6,.6,0)}
function airDots(x1,y1,x2,y2,n=5,sp=1){for(let m=0;m<n;m++){const q=((T*.4*sp+m/n)%1);O(FLOW,mix(x1,x2,q),mix(y1,y2,q),.4,0)}}
/* ---- blueprint world: the wing-design drawing board, white ink on blueprint blue ---- */
const BPB='#1b4f8f',BPW='#eaf4ff',BPY='#ffd54a',BPR='#ff8a7a';
function bpSheet(){BX(BPB,-80,-60,240,130,0);for(let i=-40;i<=80;i+=2){const b=i%10===0;L(b?'rgba(234,244,255,.16)':'rgba(234,244,255,.07)',b?.2:.12,i,-60,i,70)}for(let j=-60;j<=70;j+=2){const b=j%10===0;L(b?'rgba(234,244,255,.16)':'rgba(234,244,255,.07)',b?.2:.12,-80,j,160,j)}
 g.strokeStyle='rgba(234,244,255,.5)';g.lineWidth=.3;g.strokeRect(6,8,42,40);BX('rgba(234,244,255,.05)',36,43,12,5,0);g.strokeRect(36,43,12,5);L('rgba(234,244,255,.5)',.2,36,45.5,48,45.5);L('rgba(234,244,255,.5)',.2,42,43,42,48)}
function bl(pts,close=1,w=.4,c=BPW,dash){g.strokeStyle=c;g.lineWidth=w;if(dash)g.setLineDash(dash);g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(close)g.closePath();g.stroke();if(dash)g.setLineDash([])}
function bfill(pts,c){g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
function btxt(s,x,y,z=1.5,c=BPW){txt(s,x,y,z,c)}
function dim(x1,y1,x2,y2,lab,c=BPY,off=1.6,tc=BPB){const a=atan2(y2-y1,x2-x1),nx=-sin(a)*off,ny=cos(a)*off;L(c,.25,x1,y1,x1+nx*1.2,y1+ny*1.2);L(c,.25,x2,y2,x2+nx*1.2,y2+ny*1.2);const ax=x1+nx,ay=y1+ny,bx=x2+nx,by=y2+ny;L(c,.3,ax,ay,bx,by);
 for(const [px,py,d] of[[ax,ay,1],[bx,by,-1]])bfill([[px,py],[px+d*cos(a)*1.2-sin(a)*.45,py+d*sin(a)*1.2+cos(a)*.45],[px+d*cos(a)*1.2+sin(a)*.45,py+d*sin(a)*1.2-cos(a)*.45]],c);if(lab)pill(lab,(ax+bx)/2+nx*1.4,(ay+by)/2+ny*1.4,c,tc,1.4)}
function tf(pts,x,y,s,a=0){const c=cos(a),sn=sin(a);return pts.map(([px,py])=>[x+(px*c-py*sn)*s,y+(px*sn+py*c)*s])}
function bpFoil(x,y,s,o={}){const a=o.aoa||0,F=tf(foilPts(o),x,y,s,a);if(o.fill)bfill(F,o.fill);bl(F,1,o.w||.45,o.c||BPW);
 if(o.chord){const A=tf([[-15,0],[15,0]],x,y,s,a);bl(A,0,.3,BPY,[1,.6])}
 if(o.flap){const hx=9,F2=foilPts(o).filter(p=>p[0]>=hx);const R=F2.map(([px,py])=>{const dx=px-hx,dy=py;return [hx+dx*cos(o.flap)-dy*sin(o.flap),dy*cos(o.flap)+dx*sin(o.flap)]});bl(tf(R,x,y,s,a),1,.45,BPY)}
 if(o.slat)bl(tf([[-16.8,-1.2],[-15,-2.8],[-12,-3.1],[-14.4,-1.7],[-15.6,.6]],x,y,s,a),1,.45,BPY);
 if(o.slot)bl(tf([[-13.4,1.6],[-12.6,-.6],[-11,-3]],x,y,s,a),0,.6,BPY);
 if(o.spoil)bl(tf([[1,-2.9],[1+7*cos(-.6),-2.9+7*sin(-.6)]],x,y,s,a),0,.7,BPY);
 if(o.brake)bl(tf([[3,-2.6],[3,-8],[3.6,-8],[3.6,-2.6]],x,y,s,a),1,.45,BPY)}
function bpFlow(x,y,s,o={}){/* thin streamlines with moving dots, turbulent eddies where o.turb starts */const a=o.aoa||0;for(let i=-3;i<=3;i++){if(!i)continue;const pts=[];for(let k=0;k<=30;k++){const xx=-22+k*44/30;let yy=i*3.2+(i<0?-1:1)*exp(-((xx/13)*(xx/13)))*(3.2/(abs(i)+.6));if(xx>14)yy+=(xx-14)*a*.5;pts.push([x+xx*s,y+(yy+xx*a*.1)*s])}
 bl(pts,0,.2,'rgba(234,244,255,.45)');for(let m=0;m<4;m++){const q=((T*.25*(i<0?1.5:1)+m/4)%1),k=floor(q*30),f=q*30-k;if(k<30)O(BPW,mix(pts[k][0],pts[k+1][0],f),mix(pts[k][1],pts[k+1][1],f),.32*s,0)}}
 if(o.turb!==undefined)for(let k=0;k<4;k++){const q=(T*.3+k/4)%1,cx=x+mix(o.turb,15,q)*s,cy=y+(-3.4-q*2)*s;g.strokeStyle=BPR;g.lineWidth=.3;g.beginPath();g.arc(cx,cy,1.3*s,T*5+k,T*5+k+4.4);g.stroke()}}
const PLAN={rect:[[-2,-22],[6,-22],[6,22],[-2,22]],ellipse:null,delta:[[-12,-18],[-8,-18],[9,0],[-8,18],[-12,18]],taper:[[-2,-22],[3,-22],[7,0],[3,22],[-2,22]],glider:[[0,-26],[3,-26],[4,0],[3,26],[0,26]],stubby:[[-4,-12],[6,-12],[6,12],[-4,12]],sweep:[[-10,-22],[-6,-22],[7,-2.6],[7,2.6],[-6,22],[-10,22]]};
function planPts(k){if(k==='ellipse'){const W=[];for(let i=0;i<=24;i++){const t=PI*i/24;W.push([2.5+4.5*sin(t),-22*cos(t)])}for(let i=24;i>=0;i--){const t=PI*i/24;W.push([2.5-4.5*sin(t),-22*cos(t)])}return W}return PLAN[k]}
function bpPlan(x,y,s,k,o={}){/* top view, nose right */const F=[[-22,0],[-16,-1.2],[2,-2.6],[12,-2.4],[18,-1.4],[19.6,0],[18,1.4],[12,2.4],[2,2.6],[-16,1.2]];bl(tf(F,x,y,s),1,.4);bl(tf([[-15,-7.6],[-20,-7.6],[-20,7.6],[-15,7.6]],x,y,s),1,.35);
 const Wp=planPts(k);if(o.hi)bfill(tf(Wp,x,y,s),'rgba(255,213,74,'+(.25+.15*sin(T*4))+')');bl(tf(Wp,x,y,s),1,.5,o.hi?BPY:BPW)}
function bpSide(x,y,s,inc=.06){const F=[[-20,-2.6],[-12,-3.4],[0,-4.6],[5,-5.8],[11,-5.6],[16,-3.6],[19,-1.4],[19,1],[14,2.4],[0,2.4],[-12,.6],[-20,-.4]];bl(tf(F,x,y,s),1,.4);bl(tf([[-15,-3],[-20,-3],[-22.6,-11],[-19.8,-11]],x,y,s),1,.35);
 bl(tf([[-26,0],[24,0]],x,y,s),0,.3,BPW,[1.2,.8]);bpFoil(x+3*s,y-5.4*s,s*.36,{aoa:-inc,chord:1})}
function pencil(x,y,a=-.7){g.save();g.translate(x,y);g.rotate(a);P('#ffcf24',[[0,0],[1.4,-.7],[9,-.7],[9,.7],[1.4,.7]],.25);P('#f3d9b0',[[0,0],[1.4,-.7],[1.4,.7]],.2);O('#14161c',.2,0,.25,0);BX('#e88a8a',9,-.7,1.6,1.4,.2);g.restore()}
function trace(pts,per=4){/* a pencil travelling along a drawn outline */const n=pts.length;let tot=0;const seg=[];for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];const l=hypot(b[0]-a[0],b[1]-a[1]);seg.push(l);tot+=l}let d=((T%per)/per)*tot;for(let i=0;i<n;i++){if(d<=seg[i]){const a=pts[i],b=pts[(i+1)%n],f=d/seg[i];pencil(mix(a[0],b[0],f),mix(a[1],b[1],f));return}d-=seg[i]}}
/* ---- flight instruments: an inked cockpit with a working six-pack, the pitot-static system and the gyros ---- */
const FACE='#16191e',TICK='#eef2f6',NEED='#ffffff',PANEL='#2b3038',HY='#ffcf24';
function state(){const b=.32*sin(T*.35),p=.06*sin(T*.27);return{bank:b,pitch:p,spd:105+12*sin(T*.3),alt:3200+260*sin(T*.18),vs:470*cos(T*.18),hdg:(T*7)%360,turn:b*1.6,ball:.15*sin(T*.5)}}
function ring(x,y,r,on){O(FACE,x,y,r,.5);g.strokeStyle='#5f6873';g.lineWidth=.5;g.beginPath();g.arc(x,y,r+.5,0,TAU);g.stroke();if(on){g.strokeStyle=HY;g.lineWidth=.6+.25*sin(T*5);g.beginPath();g.arc(x,y,r+1.2,0,TAU);g.stroke()}}
function needle(x,y,r,a,w=.45,c=NEED){L(c,w,x,y,x+r*cos(a),y+r*sin(a));O(c,x,y,r*.09,0)}
function ticks(x,y,r,a0,a1,n,len=.12,w=.25){for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n);L(TICK,w,x+r*cos(a),y+r*sin(a),x+r*(1-len)*cos(a),y+r*(1-len)*sin(a))}}
function arcC(x,y,r,a0,a1,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke()}
const A0=-PI*1.25+PI/2,ASPAN=PI*1.7;/* airspeed dial: 0 at the bottom left, clockwise */
function spdA(v){return -PI/2-PI*.85+ASPAN*min(1,v/200)+PI*.0}
function asi(x,y,r,s,o={}){ring(x,y,r,o.on);const W=[spdA(40),spdA(85)],G=[spdA(50),spdA(128)],Y=[spdA(128),spdA(160)];const hi=o.hi;
 const d=k=>hi&&hi!==k?.35:1;g.globalAlpha=d('w');arcC(x,y,r*.82,W[0],W[1],'#ffffff',r*.07);g.globalAlpha=d('g');arcC(x,y,r*.9,G[0],G[1],'#3fbf5a',r*.09);g.globalAlpha=d('y');arcC(x,y,r*.9,Y[0],Y[1],'#ffcf24',r*.09);g.globalAlpha=d('r');L('#e23a2a',r*.08,x+r*.98*cos(spdA(160)),y+r*.98*sin(spdA(160)),x+r*.72*cos(spdA(160)),y+r*.72*sin(spdA(160)));g.globalAlpha=1;
 ticks(x,y,r,spdA(0),spdA(200),20);if(r>7)for(let v=0;v<=200;v+=40){const a=spdA(v);txt(String(v),x+r*.6*cos(a),y+r*.6*sin(a),r*.14,TICK)}txt('KNOTS',x,y+r*.42,r*.11,'#9aa3ad');needle(x,y,r*.85,spdA(s.spd))}
function att(x,y,r,s,o={}){ring(x,y,r,o.on);g.save();g.beginPath();g.arc(x,y,r*.94,0,TAU);g.clip();g.translate(x,y);g.rotate(-s.bank);const py=s.pitch*r*2.4;BX('#3d8fd6',-r*2,-r*2+py,r*4,r*2,0);BX('#8a5a2e',-r*2,py,r*4,r*2,0);L('#fff',r*.05,-r*2,py,r*2,py);
 for(const k of[-2,-1,1,2])L('#fff',r*.03,-r*.18*abs(k),py-k*r*.18,r*.18*abs(k),py-k*r*.18);g.restore();ticks(x,y,r,-PI/2-PI/3,-PI/2+PI/3,6,.14,.3);
 L('#ff8a1a',r*.08,x-r*.55,y,x-r*.18,y);L('#ff8a1a',r*.08,x+r*.18,y,x+r*.55,y);O('#ff8a1a',x,y,r*.06,0);g.save();g.translate(x,y);g.rotate(-s.bank);P('#fff',[[0,-r*.94],[-r*.06,-r*.8],[r*.06,-r*.8]],0);g.restore()}
function alti(x,y,r,s,o={}){ring(x,y,r,o.on);ticks(x,y,r,-PI/2,PI*1.5,50,.08,.15);ticks(x,y,r,-PI/2,PI*1.5,10,.16,.3);if(r>5)for(let i=0;i<10;i++){const a=-PI/2+i*TAU/10;txt(String(i),x+r*.68*cos(a),y+r*.68*sin(a),r*.17,TICK)}
 BX('#0b0d10',x+r*.32,y-r*.1,r*.42,r*.2,0);if(r>7)txt(o.baro||'29.92',x+r*.53,y,r*.1,'#cfd6dd');needle(x,y,r*.55,-PI/2+TAU*((s.alt/1000)%10)/10,r*.08);needle(x,y,r*.85,-PI/2+TAU*((s.alt%1000)/1000),r*.05)}
function vsi(x,y,r,s,o={}){ring(x,y,r,o.on);ticks(x,y,r,PI-PI*.9,PI+PI*.9,18);if(r>7){txt('UP',x+r*.3,y-r*.42,r*.13,TICK);txt('DN',x+r*.3,y+r*.42,r*.13,TICK);txt('0',x-r*.7,y,r*.15,TICK)}needle(x,y,r*.85,PI+PI*.9*Math.max(-1,Math.min(1,s.vs/2000)))}
function headi(x,y,r,s,o={}){ring(x,y,r,o.on);g.save();g.translate(x,y);g.rotate(-s.hdg*PI/180);for(let i=0;i<36;i++){const a=i*TAU/36;L(TICK,i%3?.15:.3,r*.92*sin(a),-r*.92*cos(a),r*(i%3?.84:.78)*sin(a),-r*(i%3?.84:.78)*cos(a))}
 ['N','E','S','W'].forEach((c,i)=>{g.save();g.rotate(i*PI/2);txt(c,0,-r*.62,r*.18,i?TICK:'#ffcf24');g.restore()});g.restore();P('#ff8a1a',[[x,y-r*.4],[x+r*.08,y],[x+r*.32,y+r*.08],[x+r*.08,y+r*.12],[x+r*.06,y+r*.3],[x-r*.06,y+r*.3],[x-r*.08,y+r*.12],[x-r*.32,y+r*.08],[x-r*.08,y]],0);L('#ff8a1a',r*.04,x,y-r*.95,x,y-r*.8)}
function turnc(x,y,r,s,o={}){ring(x,y,r,o.on);L(TICK,.3,x-r*.86,y,x-r*.7,y);L(TICK,.3,x+r*.86,y,x+r*.7,y);for(const sd of[-1,1]){const a=sd*.32;L(TICK,.3,x+sd*r*.86*cos(a),y+r*.86*sin(a),x+sd*r*.7*cos(a),y+r*.7*sin(a))}if(r>7){txt('L',x-r*.62,y+r*.42,r*.14,TICK);txt('R',x+r*.62,y+r*.42,r*.14,TICK)}
 g.save();g.translate(x,y);g.rotate(s.turn*.6);L('#fff',r*.08,-r*.62,0,r*.62,0);O('#fff',0,0,r*.1,0);L('#fff',r*.06,0,0,0,-r*.18);g.restore();
 g.strokeStyle='#c9ced4';g.lineWidth=r*.16;g.beginPath();g.arc(x,y-r*.6,r*1.08,PI*.37,PI*.63);g.stroke();const ba=PI/2-s.ball*.8;O('#14161c',x+r*1.08*cos(ba),y-r*.6+r*1.08*sin(ba),r*.07,0);L('#14161c',.15,x-r*.12,y+r*.42,x-r*.12,y+r*.55);L('#14161c',.15,x+r*.12,y+r*.42,x+r*.12,y+r*.55)}
const INST={asi,att,alti,turnc,headi,vsi},SIX=['asi','att','alti','turnc','headi','vsi'];
function sixpack(x,y,sp,r,o={}){const s=o.s||state();SIX.forEach((k,i)=>{const ix=x+(i%3-1)*sp,iy=y+floor(i/3)*sp;const on=o.hi&&(o.hi===k||(Array.isArray(o.hi)&&o.hi.includes(k)));al(o.hi&&!on?.45:1,()=>INST[k](ix,iy,r,s,{on}))})}
function cockpitBG(mood='day',s){s=s||state();const ev=mood==='evening';g.save();g.beginPath();g.rect(-80,-60,240,82);g.clip();g.translate(28,16);g.rotate(-s.bank);const py=s.pitch*40;BX(lg(0,-40,0,0,ev?'#e8945a':'#5aa8e6',ev?'#ffd29a':'#cfe9fa'),-120,-80+py,240,80,0);BX(ev?'#6a5a4a':'#7aa860',-120,py,240,80,0);
 for(let k=0;k<6;k++){const cx=((k*29-T*5)%120+120)%120-60;O('#fff',cx,-12+py+(k%3)*3,2.2,0);O('#fff',cx+2.4,-12.6+py+(k%3)*3,1.8,0)}for(let k=0;k<8;k++)BX(ev?'#5a4a3a':'#5f8f4a',((k*23-T*3)%140+140)%140-70,py+2+(k%3)*2.6,6,.8,0);g.restore();
 /* windscreen frame and glare shield */P(PANEL,[[-80,20],[160,20],[160,70],[-80,70]],0);P('#1d2127',[[-80,19],[160,19],[160,22.6],[-80,22.6]],0);for(let k=0;k<4;k++)O('#4a515c',8+k*14,46.6,.4,0)}
function pitotTube(x,y,s,heat){g.save();g.translate(x,y);g.scale(s,s);BX('#9aa3ad',-1,-4,2,4,.3);RR(heat?'#ff7a3a':'#c9ced4',-1,-5,9,2,.6,.35);O('#14161c',8,-4,.5,0);g.restore()}
function gyroRotor(x,y,r,tilt=0,spin=1,frame=0){g.save();g.translate(x,y);g.rotate(frame);g.strokeStyle='#5f6873';g.lineWidth=.6;g.beginPath();g.arc(0,0,r*1.3,0,TAU);g.stroke();L('#5f6873',.6,-r*1.3,0,r*1.3,0);g.restore();g.save();g.translate(x,y);g.rotate(tilt);
 g.beginPath();g.ellipse(0,0,r,r*.32,0,0,TAU);g.fillStyle='#c9a548';g.fill();g.strokeStyle=K;g.lineWidth=.45;g.stroke();for(let k=0;k<6;k++){const a=T*8*spin+k*TAU/6;O('#7a5a20',r*.8*cos(a),r*.26*sin(a),.3,0)}L(DARK,.6,0,-r*1.1,0,r*1.1);g.restore()}
