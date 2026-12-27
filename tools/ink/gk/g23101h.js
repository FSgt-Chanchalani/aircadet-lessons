const {atan2,hypot}=Math,lg=(x0,y0,x1,y1,...cs)=>{const q=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q};
const W={T:0,SE:99};const sm=v=>{v=clamp(v);return v*v*(3-2*v)};const GRN2='#2fbf4f';
/* ---- the comic ink kit from the lesson decks (EO M309.03) ---- */
const K='#14161c',RED='#d42a20',YEL='#ffcf24',BLU='#1f6fb5',WH='#ffffff',GRN='#3a9a4a',UNI='#3a68a8',UNI2='#2f5a94',OFF='#2c3340',CSK=['#f0c09a','#b97a50','#e3a57c','#7d4e30','#f3cfae'],CHR=['#3a2418','#15110f','#7a4a1e','#1c1512','#b5793a'];
const ink=(c,lw)=>{if(c){g.fillStyle=c;g.fill()}if(lw){g.strokeStyle=K;g.lineWidth=lw;g.lineJoin='round';g.stroke()}};
const P=(c,p,lw=.8)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();ink(c,lw)};
const BX=(c,x,y,a,b,lw=.8)=>P(c,[[x,y],[x+a,y],[x+a,y+b],[x,y+b]],lw);
const RR=(c,x,y,a,b,r,lw=.8)=>{g.beginPath();g.roundRect(x,y,a,b,r);ink(c,lw)};
const O=(c,x,y,r,lw=.8,ry)=>{g.beginPath();g.ellipse(x,y,max(0,r),max(0,ry===undefined?r:ry),0,0,TAU);ink(c,lw)};
const L=(c,lw,...p)=>{g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const limb=(c,w,...p)=>{L(K,w+1.3,...p);L(c,w,...p)};
const al=(a,f)=>{const o=g.globalAlpha;g.globalAlpha=o*clamp(a);f();g.globalAlpha=o};
const R=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-floor(x)};
const head=(x,y,r,o={})=>{const sk=o.skin||CSK[0],hr=o.hair||CHR[0],lw=max(.5,r*.13),lk=o.look||[0,0];g.save();g.translate(x,y);
 if(o.long)P(hr,[[-r*1.08,-r*.2],[-r*1.2,r*1.25],[-r*.5,r*1.1],[r*.5,r*1.1],[r*1.2,r*1.25],[r*1.08,-r*.2]],lw);
 O(sk,-r*.98,r*.08,r*.24,lw);O(sk,r*.98,r*.08,r*.24,lw);O(sk,0,0,r,lw);
 g.beginPath();g.moveTo(-r*1.02,-r*.05);g.bezierCurveTo(-r*1.1,-r*1.15,r*1.1,-r*1.15,r*1.02,-r*.05);g.bezierCurveTo(r*.7,-r*.62,-r*.2,-r*.7,-r*1.02,-r*.05);ink(hr,lw);
 const blink=(T*.7+(o.ph||0)*.37)%4<.08,ex=lk[0]*r*.12,ey=lk[1]*r*.1;
 for(const s of[-1,1]){if(blink)L(K,lw,s*r*.38-r*.13,r*.02,s*r*.38+r*.13,r*.02);else{O(WH,s*r*.38,r*.02,r*.19,lw*.7,r*.22);O(K,s*r*.38+ex,r*.04+ey,r*.1,0)}
  const by=o.brow==='up'?-r*.36:-r*.28;L(K,lw,s*r*.22,by,s*r*.55,by-(o.brow==='up'?r*.05:0))}
 O('rgba(230,110,110,.35)',-r*.62,r*.36,r*.14,0);O('rgba(230,110,110,.35)',r*.62,r*.36,r*.14,0);
 const m=o.mouth||'smile',my=r*.48;if(m==='smile'){g.beginPath();g.arc(0,my-r*.1,r*.26,.2,PI-.2);g.strokeStyle=K;g.lineWidth=lw;g.stroke()}
 if(m==='grin'){g.beginPath();g.arc(0,my-r*.12,r*.32,0,PI);g.closePath();ink('#7a1c1c',lw)}if(m==='flat')L(K,lw,-r*.2,my,r*.2,my);
 if(m==='o')O('#7a1c1c',0,my,r*.13,lw);if(m==='talk'){const q=abs(sin(T*9+(o.ph||0)));O('#7a1c1c',0,my,r*(.3-.06*q),lw*.8,r*(.06+.2*q))}g.restore()};
/* a cadet: feet at (x,y), 40 units tall at s=1. L and R are hand positions; pl4 adds sergeant chevrons; c=OFF is an officer */
const cad=(x,y,s,o={})=>{const c=o.c||UNI,ph=o.walk,sk=o.skin||CSK[0];g.save();g.translate(x,y);g.scale(s,s);const st=ph===undefined?0:sin(ph)*4;
 const bob=ph===undefined?sin(T*2+x)*.25:-abs(cos(ph))*.8,leg=c===OFF?'#232833':'#26406e';
 O('rgba(0,0,0,.18)',0,.2,8,0,1.4);limb(leg,3.6,-2.2,-14,-2.2-st*.5,-7,-2.4-st,-1.4);limb(leg,3.6,2.2,-14,2.2+st*.5,-7,2.4+st,-1.4);O(K,-2.9-st,-.8,2.6,0,1.4);O(K,2.9+st,-.8,2.6,0,1.4);g.translate(0,bob);
 const arm=(sx,h)=>{const ax=sx*5.2,ay=-25.6,d=hypot(h[0]-ax,h[1]-ay),a=atan2(h[1]-ay,h[0]-ax),l=7.4,k=min(1,d/(2*l)),b=Math.acos(k)*(h[1]>-18?-sx:sx),ex=ax+cos(a+b)*l,ey=ay+sin(a+b)*l,hx=d>2*l?ax+cos(a)*2*l:h[0],hy=d>2*l?ay+sin(a)*2*l:h[1];limb(c,3.2,ax,ay,ex,ey,hx,hy);
  if(o.pl4&&sx<0){g.save();g.translate((ax+ex)/2,(ay+ey)/2);g.rotate(atan2(ey-ay,ex-ax));for(let i=0;i<3;i++)L(YEL,.55,-1.2+i*.9,-1.3,-.4+i*.9,0,-1.2+i*.9,1.3);g.restore()}O(sk,hx,hy,1.9,.6)};
 const Lh=o.L||[-6.4,-11.6],Rh=o.R||[6.4,-11.6];
 P(c,[[-6,-27.4],[6,-27.4],[5.6,-13],[-5.6,-13]],.9);P('#cfe2f5',[[-2.6,-27.6],[2.6,-27.6],[0,-22]],.5);P(K,[[-.7,-27],[.7,-27],[.9,-23.4],[0,-22.2],[-.9,-23.4]],0);L(K,.5,0,-22,0,-13.2);for(let i=0;i<3;i++)O(c===OFF?'#d9c27a':YEL,-1.1,-20.6+i*2.5,.55,.25);BX(c===OFF?'#1b1f27':'#26406e',-5.8,-16.2,11.6,1.8,.5);O(YEL,0,-15.3,1,.35);
 arm(-1,Lh);arm(1,Rh);if(o.hold)o.hold();
 head(0,-33.4,5.6,{...o,skin:sk});g.restore()};

function pill(s,x,y,c=K,fg='#fff',z=2.2){g.font=`700 ${z}px "Barlow Condensed",sans-serif`;const w=g.measureText(s).width+z*1.4;RR(c,x-w/2,y-z*.95,w,z*1.6,z*.8,.35);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y-z*.12)}
function card(s,x,y,w,c=WH,fg=K,z=1.9){RR(c,x-w/2,y-z*1.2,w,z*2.4,.6,.45);g.font=`700 ${z}px "Barlow Condensed",sans-serif`;g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)}
function tick(x,y,s=1,c=GRN){O(c,x,y,1.4*s,.4);L('#fff',.5*s,x-.6*s,y,x-.1*s,y+.5*s,x+.7*s,y-.5*s)}
function star(x,y,r,c=YEL){g.beginPath();for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,rr=k%2?r*.45:r;g.lineTo(x+cos(a)*rr,y+sin(a)*rr)}g.closePath();ink(c,.4)}
function bubble(s,x,y,z=1.7){g.font=`700 ${z}px "Barlow Condensed",sans-serif`;const w=g.measureText(s).width+z*1.6;RR(WH,x-w/2,y-z*1.1,w,z*2.2,z*.7,.45);P(WH,[[x-1,y+z*1.05],[x+1,y+z*1.05],[x-.6,y+z*2]],.45);g.fillStyle=K;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)}
function txt(s,x,y,z,c=K,a='center',w=800){g.fillStyle=c;g.font=`${w} ${z}px "Barlow Condensed",sans-serif`;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)}
/* ---- the world: an Air Cadet gliding site: the field, the flight line, tow plane, winch and gliders in the sky ---- */
const DARK='#2a2f36',STEEL='#8d97a3',WT='#d42a20',LF='#2fa24f',TH='#1f6fb5',DG='#f08a1a',GLY='#f5c518',SKYA='#5aa6e0',SKYB='#d6eefa';
const FC={weight:WT,lift:LF,thrust:TH,drag:DG};
function gfield(mood,o={}){/* scene units, ground at y 40.6 unless o.air (sky only) */const dusk=mood==='dusk';
 BX(lg(0,-80,0,40,dusk?'#2f2d5a':SKYA,dusk?'#f3a160':SKYB),-120,-120,360,170,0);
 for(let i=0;i<5;i++){const cx=-40+((W.T*1.2+i*28)%150);al(dusk?.5:.95,()=>{O('#fff',cx,-12+i*5,3.4,.0,1.3);O('#fff',cx+3,-12.8+i*5,2.6,0,1.1);O('#fff',cx-2.6,-11.6+i*5,2,0,1)})}
 if(o.air)return;
 g.beginPath();g.moveTo(-120,40);for(let x=-120;x<=240;x+=3)g.lineTo(x,34-2.4*sin(x*.06)-1.4*sin(x*.021+1));g.lineTo(240,40);g.closePath();g.fillStyle=dusk?'#5b5a78':'#a3cbb8';g.fill();
 BX(lg(0,36,0,48,dusk?'#55663f':'#8fbf6a',dusk?'#3e4a2e':'#6fa257'),-120,38.6,360,12,0);L(K,.45,-120,38.6,240,38.6);
 BX('#cfd9b0',-120,39.8,360,1.4,0);for(let k=0;k<24;k++)BX('#fff',-100+k*14,40.3,6,.3,0);
 if(o.hangar!==false){BX('#c4ccd4',-14,30,14,8.6,.45);P('#9aa3ad',[[-15,30],[1,30],[-7,26.4]],.45);BX('#3a4048',-11,32.4,8,6.2,.3)}
 L(DARK,.3,40,38.6,40,31);P('#ff7a1a',[[40,31],[43.4+sin(W.T*2)*.3,31.6],[43.4+sin(W.T*2)*.3,32.4],[40,33]],.2)}
function farrow(x,y,ang,len,kind,lab,z=1.6){/* a force arrow in its own colour */const c=FC[kind]||kind;g.save();g.translate(x,y);g.rotate(ang);L(c,1.1,0,0,len,0);P(c,[[len+2.2,0],[len-.6,-1.6],[len-.6,1.6]],.25);g.restore();if(lab){const lx=x+cos(ang)*(len+4.6),ly=y+sin(ang)*(len+4.6);pill(lab,lx,ly,c,'#fff',z)}}
/* the glider, side view, nose right: long thin wings seen edge-on, high T tail; a = pitch (+ nose up) */
function glider(x,y,s,a=0,o={}){g.save();g.translate(x,y);g.rotate(-a);g.scale(s,s);
 P(GLY,[[-13,-.6],[-12.6,-5.4],[-10.4,-5.4],[-9.6,-.8]],.35);BX(GLY,-14.6,-5.8,5.6,.8,.3);
 P('#fbfbf6',[[-13,-.6],[-2,-1.6],[5,-1.8],[9,-.8],[9.6,.4],[5,1.6],[-4,1.2],[-13,.4]],.45);RR('#a9d3ec',2.4,-2.6,5,1.6,.8,.3);L(WT,.5,-12,0,8,0);
 if(o.spoil)P(DARK,[[-2,-1.6],[0,-3.2],[1,-3],[-.6,-1.6]],.25);
 BX(o.wing?'#fff59a':'#e9e6dc',-2.6,-1.9,6,.9,.3);O(DARK,1.6,1.9,.6,.2);g.restore()}
/* the glider seen from the front, its long wings spread */
function gliderFront(x,y,s){g.save();g.translate(x,y);g.scale(s,s);P('#e9e6dc',[[-24,-.6],[24,-1.6],[24,-.6],[-24,.4]],.35);O('#fbfbf6',0,0,1.8,.4);O('#a9d3ec',0,-.6,1,.2);P(GLY,[[-.3,-1.8],[.3,-1.8],[.2,-6],[-.2,-6]],.25);L(GLY,.6,-3,-6,3,-6);g.restore()}
/* the tow plane, nose right */
function towplane(x,y,s,a=0){g.save();g.translate(x,y);g.rotate(-a);g.scale(s,s);P(WT,[[-8,-.6],[-8.6,-3.8],[-6.8,-3.8],[-5.6,-.8]],.3);P('#f2f0ea',[[-8,-.8],[3,-1.6],[6,-.6],[6,.8],[3,1.4],[-8,.4]],.4);RR('#a9d3ec',.6,-2.4,2.6,1.2,.5,.25);BX('#e6e1d6',-2,-2.2,6,.8,.3);
 BX(DARK,6,-.8,.7,1.6,.2);const pa=W.T*30;L('rgba(40,40,45,.7)',.5,6.8,-3*cos(pa),6.8,3*cos(pa));L(DARK,.3,0,1.2,-.6,3);O(DARK,-.6,3.3,.5,.15);g.restore()}
function lightplane(x,y,s,a=0){/* a powered light aircraft, nose right */towplane(x,y,s,a)}
function rope(x1,y1,x2,y2){g.strokeStyle='#5a4a3a';g.lineWidth=.25;g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo((x1+x2)/2,(y1+y2)/2+1.2,x2,y2);g.stroke()}
function winch(x){/* the winch truck at the far end of the field */BX('#3a5a8a',x-5,33,10,5.4,.4);BX('#2a3f62',x+2,30,4,3.4,.35);O(DARK,x-3,38.6,1.3,.3);O(DARK,x+3,38.6,1.3,.3);O('#9aa3ad',x-2,34.6,1.6,.3)}
function energyBar(x,y,v,lab='ENERGY'){BX('#ffffff',x-1.6,y-14,3.2,14,.4);BX(LF,x-1.2,y-.4-13.2*clamp(v),2.4,13.2*clamp(v),0);txt(lab,x,y+1.8,1.2,DARK,'center',700)}
function chute(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.arc(0,-8,7,PI,0);g.closePath();ink('#ff7a1a',.45);for(let k=0;k<4;k++){g.beginPath();g.arc(-5.25+k*3.5,-8,1.75,PI,0);ink(k%2?'#fff':'#ff7a1a',.3)}for(const sx of[-7,-3.5,3.5,7])L(DARK,.2,sx,-8,0,0);cad(0,7,.18,{look:[0,-1],mouth:'o',L:[-6,-30],R:[6,-30]});g.restore()}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function board(s,x,y,w=20,z=3){BX('#f5f7f9',x-w/2,y-z*1.4,w,z*2.8,.45);txt(s,x,y,z,K);L(DARK,.5,x-w/2+2,y+z*1.4,x-w/2+2,38.6);L(DARK,.5,x+w/2-2,y+z*1.4,x+w/2-2,38.6)}
function crowd(xs,s=.66,o={}){xs.forEach((x,i)=>cad(x,38.8,s,{mouth:'smile',ph:i,skin:CSK[(i+1)%5],hair:CHR[(i+3)%5],long:i%2===1,look:[1,-.4],...o}))}
function dpath(pts,c='rgba(40,50,70,.5)'){g.setLineDash([1.2,1]);g.strokeStyle=c;g.lineWidth=.4;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.setLineDash([])}
function badge(n,x,y,c=WT){O(c,x,y,1.3,.3);txt(String(n),x,y+.1,1.5,'#fff')}

const CK=['WEIGHT','DRAG','THRUST','LIFT','GLIDE RATIO','RISING AIR','EQUILIBRIUM','CLOUD BASE'];
function bay(PN,bad,done,age){/* the team's glider climbing in a thermal: each right answer lifts it one level */gfield('day');const n=PN,y=34-n*4.2,a=W.T*.9;
 al(.22,()=>P('#ffb07a',[[10,38.6],[34,38.6],[38,-8],[6,-8]],0));for(let k=0;k<5;k++){const q=(W.T*.5+k/5)%1;arrowR(12+k*5,38-q*40,12+k*5,35.6-q*40,'#ff8a3a',.5)}
 const gx=22+cos(a)*8,gy=y-sin(a)*1.2+(bad?min(1,age)*3:0);glider(gx,gy,.75,bad?-.25:0);
 if(bad){farrow(gx,gy+2,PI/2,6,'weight','')}else if(abs(PN-floor(PN+.001))>.02||done){farrow(gx,gy-2,-PI/2,6,'lift','')}
 for(let k=1;k<=8;k++){L('rgba(40,50,70,.35)',.2,44,34-k*4.2,46.4,34-k*4.2)}if(done){O('#fff',22,-9.4,5,.4,2);O('#fff',27,-10.4,4,.4,1.8);O('#fff',17,-9,3.6,.4,1.6)}}
function bgHall(){}
function frame(ms){const now=ms/1000,dt=min(.05,lt?now-lt:.016);lt=now;T=now;W.T=now;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#bfe0f6';g.fillRect(0,0,w,h);{const sc=max(w/96,h/62);g.save();g.translate(w*.5,h*.6);g.scale(sc,sc);g.translate(-22,-10);gfield('day');glider(22,10,1.4,0);g.restore();g.fillStyle='rgba(30,36,44,.45)';g.fillRect(0,0,w,h)}bgHall();
 const G=TeamGame;if(G.phase&&G.phase!=='menu'&&G.teams.length){const qh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--qh'))||170;
  let ax,ay,aw,ah;if(wide){ax=w*.5;aw=w*.47;ay=h*.07;ah=h*.86}else{ax=w*.03;aw=w*.94;ay=h*.02+qh+10;const ob=document.getElementById('opts').offsetHeight||document.getElementById('task').offsetHeight||200;ah=max(120,h-h*.03-ob-10-ay)}
  const n=G.teams.length,rh=ah/n;
  G.teams.forEach((t,i)=>{const sc2=t.score||0,tgt=min(N,max(0,sc2/STEP));pos[i]+=(tgt-pos[i])*(1-exp(-dt*1.8));const act=n===2&&G.cur===i&&G.phase==='q',Pp=pos[i],f=fx.filter(e=>e.team===i).pop(),age=f?T-f.t:9,bad=f&&!f.ok&&age<1.6,done=floor(tgt+.001)>=N,col=i===0?RED:BLU;
   const x0=ax+6,y0=ay+rh*i+6,Wd=aw-12,Hd=rh-12;g.save();g.beginPath();g.roundRect(x0,y0,Wd,Hd,10);g.clip();
   g.fillStyle='#1d2026';g.fillRect(x0,y0,Wd,Hd);
   const cw=Wd*.64,u=min(cw/48,Hd/48);g.save();g.beginPath();g.rect(x0,y0,cw,Hd);g.clip();g.translate(x0+cw/2,y0+Hd/2);g.scale(u,u);g.translate(-22,-14);bay(Pp,bad,done,age);g.restore();
   /* the checklist on the team's kneeboard */const kx=x0+cw+Wd*.02,kw=Wd*.32,ky=y0+Hd*.16,kh=Hd*.8;g.fillStyle='#f5f1e6';g.beginPath();g.roundRect(kx,ky,kw,kh,6);g.fill();g.fillStyle='#8d97a3';g.fillRect(kx+kw/2-14,ky-5,28,9);
   const lh=kh/(N+.6),fs2=max(9,min(15,lh*.52));g.font=`700 ${fs2}px "Barlow Condensed",sans-serif`;g.textBaseline='middle';g.textAlign='left';
   for(let k=0;k<N;k++){const yy=ky+lh*(k+.8),on=k<floor(Pp+.001);g.strokeStyle=on?GRN2:'#8a8070';g.lineWidth=1.6;g.beginPath();g.arc(kx+12,yy,fs2*.45,0,TAU);g.stroke();if(on){g.beginPath();g.moveTo(kx+12-fs2*.25,yy);g.lineTo(kx+12-fs2*.05,yy+fs2*.22);g.lineTo(kx+12+fs2*.3,yy-fs2*.25);g.stroke()}g.fillStyle=on?'#1f6b2f':'#5a5448';g.fillText(CK[k],kx+12+fs2*.9,yy)}
   if(bad){const fz=max(14,min(Hd*.09,Wd*.035)),s2='SINKING';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.globalAlpha=min(1,(1.6-age)*2);g.fillStyle=K;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84);g.globalAlpha=1}
   if(done){const fz=max(14,min(Hd*.09,Wd*.035)),s2='CLOUD BASE';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.fillStyle=col;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84)}
   g.restore();g.strokeStyle=act?col:'rgba(20,22,28,.35)';g.lineWidth=act?3:1.5;g.beginPath();g.roundRect(x0+.5,y0+.5,Wd-1,Hd-1,10);g.stroke();
   const fs=max(12,min(17,Hd*.07));g.font=`700 ${fs}px "Barlow Condensed",sans-serif`;g.textBaseline='top';const lab=(n===2?t.name:'Your team').toUpperCase()+(act?'  ·  YOUR CALL':''),r2=min(N,floor(tgt+.001))+' / '+N+' LEVELS';
   g.textAlign='left';const lw=g.measureText(lab).width;g.fillStyle=act?col:K;g.fillRect(x0+8,y0+8,lw+12,fs*1.4);g.fillStyle='#fff';g.fillText(lab,x0+14,y0+8+fs*.2);
   g.textAlign='right';const rw=g.measureText(r2).width;g.fillStyle=K;g.fillRect(x0+Wd-rw-20,y0+8,rw+12,fs*1.4);g.fillStyle=YEL;g.fillText(r2,x0+Wd-14,y0+8+fs*.2)});}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
