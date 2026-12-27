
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

/* ===== the control tower: the leader is the controller, team members are aircraft ===== */
const FY=40;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const P5=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0'];
let CURID='title';
const ORDERS=['title','review','why','brain','fast','fa','st','beh','q2','r1','r2','r3','r4','r5','r6','pairs','q3','give','recv','q4','scen','end'];
const at=id=>CURID===id,S_=()=>W.ST;
const RC=[56,28],RR_=11;
function plane(x,y,s=1,a=0,c='#fff'){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);P(c,[[-6,0],[5,-.6],[6.4,0],[5,.6]],.3);P(c,[[-1,0],[1.6,0],[-1.8,-4],[-3,-4]],.25);P(c,[[-1,0],[1.6,0],[-1.8,4],[-3,4]],.25);P(c,[[-5.4,0],[-4.2,0],[-5.8,-1.8]],.2);g.restore()}
function tower(){BX('#2a2d36',-80,-80,320,200,0);
 /* windows: sky, airfield and the approach */BX(lg(0,-14,0,10,'#f2b880','#fbe6c0'),-4,-14,124,24,0);P('#8cc46a',[[-4,4],[120,2],[120,10],[-4,10]],0);BX('#5f6873',10,6,100,2.4,0);for(let k=0;k<12;k++)BX('#fff',12+k*8,7,4,.4,0);
 for(let k=0;k<7;k++){BX('#3a3f4a',-4+k*18,-14,1.4,24,0)}BX('#3a3f4a',-4,-15,124,1.6,0);BX('#3a3f4a',-4,9.6,124,1.6,0);
 /* console */P('#4a5060',[[-4,FY-14],[120,FY-14],[120,FY],[-4,FY]],.3);BX('#5a6070',-4,FY-16,124,2,.3);BX('#3a3f4a',-4,FY,124,20,0);for(let k=0;k<40;k++)O(['#ff5a4a','#5af07a','#ffcf24','#6ad0ff'][k%4],30+(k%10)*1.8+floor(k/10)*0,FY-10+floor(k/10)*1.8,.35+.1*sin(T*3+k),0);[[72,FY-12],[96,FY-12]].forEach(([x,y])=>{BX('#14161c',x,y,12,8,.3);BX('#1d3f7a',x+.6,y+.6,10.8,6.8,0);for(let j=0;j<3;j++)L('#6ad0ff',.2,x+1.4,y+2+j*1.8,x+1.4+6+sin(T+j)*3,y+2+j*1.8)});for(let k=0;k<8;k++)BX('#2a2d36',-4+k*16,-22,10,4,.3);BX('#3a3f4a',-4,-18,124,3,0);
 /* flight strips */BX('#2a2d36',2,FY-30,24,14,.3);for(let k=0;k<6;k++){BX(['#ffcf24','#cfe3f4','#c8f0c0','#ffc8d0','#e6d6f4','#fff'][k],3,FY-29+k*2.2,22,1.8,.15)}
 /* radar scope */O('#14161c',RC[0],RC[1],RR_+1.2,.4);O('#0a2a14',RC[0],RC[1],RR_,0);for(let k=1;k<4;k++){g.strokeStyle='rgba(80,220,120,.35)';g.lineWidth=.15;g.beginPath();g.arc(RC[0],RC[1],k*RR_/4*1.33,0,TAU);g.stroke()}L('rgba(80,220,120,.3)',.15,RC[0]-RR_,RC[1],RC[0]+RR_,RC[1]);L('rgba(80,220,120,.3)',.15,RC[0],RC[1]-RR_,RC[0],RC[1]+RR_);
 const sw=T*1.6;g.fillStyle='rgba(80,220,120,.25)';g.beginPath();g.moveTo(RC[0],RC[1]);g.arc(RC[0],RC[1],RR_,sw-.5,sw);g.closePath();g.fill();L('#5af07a',.25,RC[0],RC[1],RC[0]+cos(sw)*RR_,RC[1]+sin(sw)*RR_)}
function blip(x,y,lab_){O('#5af07a',x,y,.6,0);if(lab_)txt(lab_,x+3.4,y-1,.7,'#5af07a')}
function controller(x,m='talk'){cad(x,FY+3,.42,kc(m,[-1,0],1,{c:'#1d3f7a'}));g.strokeStyle='#14161c';g.lineWidth=.4;g.beginPath();g.arc(x,FY+3-13.6,2.6,PI*1.1,PI*1.9);g.stroke();O('#14161c',x-2.4,FY+3-12.4,.7,.2)}
function bub(x,y,t,o={}){const lines=t.split('|'),w=o.w||max(...lines.map(l=>l.length))*.74+3,h=lines.length*1.9+2.2;g.fillStyle=o.c||'#fff';g.strokeStyle=DARK;g.lineWidth=.3;RR(o.c||'#fff',x-w/2,y-h/2,w,h,1,.3);P(o.c||'#fff',[[x+(o.tx||-1)*w*.2,y+h/2-.2],[x+(o.tx||-1)*w*.3,y+h/2+2],[x+(o.tx||-1)*w*.1,y+h/2-.2]],.25);lines.forEach((l,i)=>txt(l,x,y+.7+(i-(lines.length-1)/2)*1.9,1.2,o.tc||'#14161c'));if(o.no){L('#d42a20',.5,x-w/2,y-h/2,x+w/2,y+h/2);L('#d42a20',.5,x-w/2,y+h/2,x+w/2,y-h/2)}if(o.yes){O('#2f8a3a',x+w/2,y-h/2,1.4,.25);L('#fff',.35,x+w/2-.6,y-h/2,x+w/2-.1,y-h/2+.6,x+w/2+.7,y-h/2-.6)}}
/* the training corner of the tower cab, where the ground rules happen */
const TX=84;
function trainee(pose,k=3){if(pose==='boots')cad(TX+14,FY+3,.4,kc('flat',[0,1],k,{c:'#2f8a3a'}));else if(pose==='slouch'){g.save();g.translate(TX+14,FY+3);g.rotate(-.18);cad(0,0,.4,kc('flat',[0,0],k,{c:'#2f8a3a'}));g.restore();BX('#5a6070',TX+16.6,FY-16,1.6,19,.3)}else if(pose==='late'){BX('#8a6238',TX+18,FY-15,7,18,.35);cad(TX+16,FY+3,.4,kc('flat',[-1,0],k,{c:'#2f8a3a'}))}else if(pose==='team'){for(let i=0;i<3;i++){cad(TX+10+i*5,FY+3,.36,kc('smile',[-1,0],k+i,{c:'#2f8a3a'}));BX('#5a3a1a',TX+8.6+i*5,FY+2.2,2.8,.8,.15)}}else cad(TX+14,FY+3,.4,kc('smile',[-1,0],k,{c:'#2f8a3a'}))}
const RULES={r1:['boots','PAY ATTENTION.','YOU SHOULD BE|LOOKING HERE.'],r2:['slouch',"DON'T BE LAZY.",'STAND UP|STRAIGHT.'],r3:['late','YOU ARE LATE A LOT.','YOU HAVE BEEN LATE THREE|TIMES IN THE PAST TWO MONTHS.'],r4:['team','EVERYONE NEEDS TO|WORK ON THEIR BOOTS.',"OUR TEAM'S BOOTS ARE NOT|MEETING INSPECTION STANDARD."],r5:['plain','I WANT TO TALK TO YOU|ABOUT THAT ACTIVITY.',"I THOUGHT YOUR ACTIVITY WENT|WELL, BUT LET'S HAVE A CHAT|ABOUT MAKING IT EVEN BETTER."]};
function scene(){tower();const s=S_();
 /* traffic in the window and on the scope */const q=(T*.04)%1;plane(mix(130,20,q),mix(-10,4.6,q),.7,.06);plane(mix(-10,130,(q+.5)%1),-8,.5,0);
 [[RC[0]+5,RC[1]-4,'AC1'],[RC[0]-6,RC[1]+3,'AC2'],[RC[0]+2,RC[1]+7,'AC3']].forEach(([x,y,l],i)=>blip(x+sin(T*.3+i)*.6,y,l));
 controller(74,['why','fast','fa','st','beh','give'].includes(CURID)||CURID.startsWith('r')&&s>=1?'talk':'smile');
 if(at('review')){['ANSWER','REPLY','REVISION','EVALUATE'].forEach((t,i)=>lab(t,14+i*0,FY-34+i*0,P5[i],.0001));const R4=['ANSWER','REPLY','REVISE','EVALUATE'];R4.forEach((t,i)=>lab(t,10+i*13,-18,P5[i],1))}
 if(at('why'))lab('AN ESSENTIAL LEADER SKILL',56,-18,'#1d3f7a');
 if(at('brain')){for(let k=0;k<6;k++){txt(['BEFORE','DURING','AFTER','?','?','?'][k],14,FY-27.6+k*2.2,.75,'#14161c')}lab('WHEN?',14,FY-34,'#d42a20',1.3)}
 if(at('fast')){const F4=['FREQUENT','ACCURATE','SPECIFIC','TIMELY'];F4.forEach((t,i)=>{if(s>i)lab(t,RC[0]+(i%2?14:-14),RC[1]-8+floor(i/2)*12,P5[i],1)})}
 if(at('fa')||at('st')){const drift=(s>=1)?sin(T*.8)*2.4:5;const bx=RC[0]+drift,by=RC[1]-2;L('rgba(255,207,36,.7)',.3,RC[0]-9,RC[1]+6,RC[0]+0,RC[1]-2,RC[0]+0,RC[1]-10);blip(bx,by,'AC1');
  if(at('fa')){if(s>=1)bub(76,-10,'AC1, TURN LEFT|A LITTLE MORE',{tx:-1});if(s>=2)lab('TRUTHFUL, FACTS',40,-18,'#1f6fb5',1)}if(at('st')){if(s>=1)bub(76,-10,'AC1, HEADING 270,|DESCEND NOW',{tx:-1});if(s>=2)lab('RIGHT AFTER THE ACTION',40,-18,'#2f8a3a',1)}}
 if(at('beh')){bub(88,-6,'YOU ARE NO GOOD.',{no:1,tx:-1});bub(88,2,'CHECK YOUR HEADING.',{yes:1,tx:-1})}
 const r=RULES[CURID];if(r){trainee(r[0]);bub(TX+2,FY-24,r[1],{no:s>=2,tx:1,c:'#fff'});if(s>=2)bub(TX+2,FY-36,r[2],{yes:1,tx:1,c:'#e8f8e8'})}
 if(at('r6')){trainee('plain');BX('#fff',TX-8,FY-38,16,20,.3);for(let k=0;k<7;k++){const keep=k<2;txt(keep?'MAJOR POINT '+(k+1):'minor point',TX,FY-34.6+k*2.6,keep?.95:.75,keep?'#2f8a3a':'#9aa4aa');if(!keep&&s>=2)L('#d42a20',.25,TX-6,FY-35+k*2.6,TX+6,FY-35+k*2.6)}if(s>=2)lab('ONE OR TWO POINTS',TX,FY-16,'#2f8a3a',1)}
 if(at('pairs')){trainee('plain',2);cad(TX+6,FY+3,.4,kc('talk',[1,0],4,{c:'#2f8a3a'}));lab('TAKE TURNS',TX+10,FY-22,'#1d3f7a')}
 if(at('give')){const G5=['PLAN','EXAMPLES','DISCUSS','MOTIVATE','FOLLOW UP'];G5.forEach((t,i)=>{const wx=110-i*20,wy=-12+i*3.6;O(s>i?P5[i]:'#9aa4aa',wx,wy,1,.25);if(s>i)lab(t,wx,wy-3.4,P5[i],.9)});const p=min(s,5)/5;plane(mix(124,24,p),mix(-14,6,p),.8,.08)}
 if(at('recv')||at('q4')||at('end')){/* the cockpit on approach */BX('#3a3f4a',124,-16,44,56,.4);BX(lg(0,-14,0,10,'#f2b880','#fbe6c0'),126,-14,40,22,0);BX('#8cc46a',126,4,40,4,0);P('#5f6873',[[140,8],[152,8],[150,4],[142,4]],0);BX('#2a2d36',124,8,44,10,.3);for(let k=0;k<4;k++){O('#fff',130+k*9,13,2.4,.3);L('#d42a20',.3,130+k*9,13,130+k*9+cos(T+k)*2,13+sin(T+k)*2)}cad(160,40,.42,kc('smile',[0,-.3],2,{c:'#2f8a3a'}));
  if(at('recv')){const R5=['A LEARNING CHANCE','LISTEN ACTIVELY','ASK FOR MORE','BE HONEST','STAY OPEN-MINDED'];R5.forEach((t,i)=>{if(s>i)lab(t,140,21+i*3.8,P5[i],.85)})}}
 if(at('scen')){for(let k=0;k<4;k++){g.save();g.translate(14+k*9,FY-8);g.rotate(-.1+k*.07);BX('#fff',-3.6,-2.6,7.2,5.2,.25);for(let j=0;j<3;j++)L('#9cc8ea',.2,-2.6,-1.2+j*1.2,2.6,-1.2+j*1.2);g.restore()}lab('YOUR SCENARIO',30,FY-20,'#7a3fa0')}
 if(at('end'))for(let k=0;k<4;k++)star(40+k*14,-6+sin(T*3+k),1)}

