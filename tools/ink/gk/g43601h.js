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
const DARK='#2a2f36',CLOUD='#ffffff',CSHADE='#c9d3de';
function blob(C,base,shade=CSHADE){/* a cloud as one inked shape: outline pass, then fill pass, flat base, shaded underside */
 g.save();if(base!==undefined){g.beginPath();g.rect(-500,-500,1200,base+500);g.clip()}
 C.forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.strokeStyle=K;g.lineWidth=.9;g.stroke()});
 C.forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=CLOUD;g.fill()});
 if(base!==undefined)C.forEach(([x,y,r],i)=>{if(y<base-r*1.1&&i%2===0){g.beginPath();g.arc(x,y,r*.8,PI*.55,PI*.95);g.strokeStyle='rgba(120,140,165,.55)';g.lineWidth=.45;g.stroke()}});
 if(base!==undefined){const hh=max(...C.map(c=>base-(c[1]-c[2])));g.beginPath();g.rect(-500,base-hh*.22,1200,hh);g.clip();C.forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r-.45,0,TAU);g.fillStyle=shade;g.fill()})}
 g.restore();if(base!==undefined){const xs=C.filter(c=>c[1]+c[2]>base).map(c=>[c[0]-sqrt(max(0,c[2]*c[2]-(base-c[1])**2)),c[0]+sqrt(max(0,c[2]*c[2]-(base-c[1])**2))]);if(xs.length)L(K,.9,min(...xs.map(v=>v[0])),base,max(...xs.map(v=>v[1])),base)}}
const sqrt=Math.sqrt;
function stra(x0,x1,y,th=2.4,c='#dde3ea'){/* stratus: a flat grey layer with a soft lumpy top */g.beginPath();g.moveTo(x0,y+th/2);for(let x=x0;x<=x1;x+=1)g.lineTo(x,y-th/2+sin(x*.6+W.T*.6)*.25);g.lineTo(x1,y+th/2);g.closePath();ink(c,.35)}
/* ---- the world: a flight west from a prairie airfield into the Rockies, and the jet stream far above ---- */
const MTN='#7d8a7a',MTN2='#5f6d5e',SNOWC='#f4f6f8',WINDC='#1f6fb5',WARMC='#ff8a3a',COLDC='#3a8ad8';
function terrain(x){/* surface y along the route: prairie, foothills, two big ridges */let y=40;const m=(c,w,h)=>{const d=(x-c)/w;return d*d<1?h*(1-d*d)*(1-d*d):0};y-=m(72,14,6)+m(100,20,32)+m(140,18,26)+m(168,12,14);return y}
function land(mood,o={}){const night=mood==='night',dusk=mood==='dusk';
 BX(lg(0,-130,0,40,night?'#0d1430':dusk?'#2f2d5a':'#4a96dc',night?'#2a3560':dusk?'#f3a160':'#d3ecfa'),-120,-130,460,172,0);
 if(night){O('#fff7d8',30,-14,3,.3);for(let k=0;k<40;k++)O('#fff',-20+R(k)*220,-30+R(k+3)*40,.18,0)}else if(!dusk){al(.25,()=>O('#fff6c8',-6,-20,8,0));O('#fff3b0',-6,-20,3.4,0)}
 if(!night&&o.clouds!==false)for(let i=0;i<5;i++){const cx=-40+((W.T*1.1+i*40)%240);al(.85,()=>{O('#fff',cx,-10+i*3,3.2,0,1.2);O('#fff',cx+2.6,-10.6+i*3,2.4,0,1)})}
 /* far range */g.beginPath();g.moveTo(-120,40);for(let x=-120;x<=340;x+=3)g.lineTo(x,30-6*abs(sin(x*.05))-3*abs(sin(x*.13+1)));g.lineTo(340,40);g.closePath();g.fillStyle=night?'#2a3350':dusk?'#6a5a7a':'#a9c3d6';g.fill();
 /* the route's land */g.beginPath();g.moveTo(-120,48);for(let x=-120;x<=340;x+=1.2)g.lineTo(x,terrain(x));g.lineTo(340,48);g.closePath();g.fillStyle=lg(0,4,0,44,night?'#3a4a3a':MTN,night?'#26332a':'#6fa257');g.fill();g.strokeStyle=K;g.lineWidth=.45;g.stroke();
 for(const [c,w] of[[100,7],[140,6]]){g.beginPath();for(let x=c-w;x<=c+w;x+=.8)g.lineTo(x,terrain(x));for(let x=c+w;x>=c-w;x-=.8)g.lineTo(x,terrain(x)+3.4*(1-abs(x-c)/w));g.closePath();g.fillStyle=SNOWC;g.fill()}
 for(let k=0;k<30;k++){const x=50+k*6.4+R(k)*3,y=terrain(x);if(y>24){O(night?'#22301f':'#3f6f3a',x,y-1.8,1.3,.25,2);L('#5a3a1a',.4,x,y-.2,x,y)}}
 /* prairie airfield */BX('#8d939a',-6,39.4,42,1.2,.3);for(let k=0;k<6;k++)BX('#fff',-3+k*6,39.85,3,.3,0);BX('#c4ccd4',-14,33,9,6.6,.4);P('#8d97a3',[[-15,33],[-4,33],[-9.5,30]],.4);
 BX('#f2f0ea',38,35,6,4.8,.4);P('#d42a20',[[37.4,35],[44.6,35],[41,32.6]],.35);
 if(o.sock!==false)sock(46,o.sock||1)}
function sock(x,str=1,gust=0){/* the windsock: streams out with the wind speed */L(K,.35,x,39.8,x,30.6);const flap=sin(W.T*(6+gust*8))*.5*(1+gust),len=6*clamp(str,.2,1);P('#ff7a1a',[[x,30.6],[x+len,31.4+(1-str)*3+flap],[x+len,32.4+(1-str)*3+flap],[x,33.2]],.25);for(let k=1;k<3;k++){const t=k/3;BX('#fff',x+len*t-.3,30.6+(31.4+(1-str)*3+flap-30.6)*t,.6,2.6-(.8*t),0)}}
function wind(x,y,len,ang=0,c=WINDC,w=.7){g.save();g.translate(x,y);g.rotate(ang);L(c,w,0,0,len,0);P(c,[[len+w*2.6,0],[len-w,-w*2],[len-w,w*2]],0);g.restore()}
function flow(y,x0,x1,sp=1,c='rgba(255,255,255,.9)'){for(let k=0;k<6;k++){const q=(W.T*.5*sp+k/6)%1,x=x0+q*(x1-x0);L(c,.45,x,y,x+2.4,y)}}
function mapPanel(x,y,w,h,f,lab){/* a weather-map inset: isobars and wind */BX('#f5f2e8',x-w/2,y-h/2,w,h,.45);g.save();g.beginPath();g.rect(x-w/2,y-h/2,w,h);g.clip();g.translate(x,y);f(w,h);g.restore();if(lab)txt(lab,x,y-h/2-1.6,1.3,DARK,'center',700)}
function isobars(w,h){for(let k=-2;k<=2;k++){g.strokeStyle='rgba(60,70,90,.6)';g.lineWidth=.3;g.beginPath();for(let i=0;i<=20;i++){const xx=-w/2+i*w/20,yy=k*h*.18+sin(i*.3)*1.2;i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}txt('L',0,h*.42,2.2,'#d42a20');txt('H',0,-h*.42,2.2,WINDC)}
function plane(x,y,s,a=0,c='#fff'){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);P(c,[[-5,-.5],[4,-.6],[5.4,0],[4,.6],[-5,.5]],.3);P('#d42a20',[[-4.6,-.4],[-5.8,-2.4],[-4.8,-2.4],[-3.6,-.5]],.25);P(c,[[-1,0],[1.2,0],[.2,1.6],[-.6,1.6]],.25);RR('#7fb6dd',1.4,-1.1,2,.7,.3,.15);g.restore()}
function airliner(x,y,s,dir=1){g.save();g.translate(x,y);g.scale(s*dir,s);P('#f4f4f4',[[-9,-.8],[7,-.9],[9.6,0],[7,.9],[-9,.8]],.35);P('#1f6fb5',[[-8.4,-.7],[-10.6,-4],[-9,-4],[-6.6,-.8]],.3);P('#e0e0e0',[[-2,.2],[3,.2],[-.6,3],[-2.6,3]],.3);for(let k=0;k<7;k++)O('#7fb6dd',-5+k*1.8,-.3,.25,0);g.restore()}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function board(s,x,y,w=20,z=3){BX('#f5f7f9',x-w/2,y-z*1.4,w,z*2.8,.45);txt(s,x,y,z,K);L(DARK,.5,x-w/2+2,y+z*1.4,x-w/2+2,39.6);L(DARK,.5,x+w/2-2,y+z*1.4,x+w/2-2,39.6)}
function crowd(xs,s=.62,o={}){xs.forEach((x,i)=>cad(x,39.8,s,{mouth:'smile',ph:i,skin:CSK[(i+2)%5],hair:CHR[(i+1)%5],long:i%2===0,look:[1,-.4],...o}))}
const se=()=>W.SE||0,cyc=p=>(W.T%p)/p,GOOD='#2fa24f';
const AY=a=>38-a*1.2;
function hi(o={}){/* high altitude: deep sky, the land far below, an altitude ruler */BX(lg(0,-40,0,40,'#1d4f9a','#bfe2f8'),-120,-130,460,172,0);g.beginPath();g.moveTo(-120,40);for(let x=-120;x<=340;x+=3)g.lineTo(x,36-3*abs(sin(x*.07))-2*abs(sin(x*.19)));g.lineTo(340,48);g.lineTo(-120,48);g.closePath();g.fillStyle='#8aa38a';g.fill();g.strokeStyle=K;g.lineWidth=.35;g.stroke();
 const x=45;L(DARK,.4,x,AY(0),x,AY(45));[0,15,20,30,40].forEach(a=>{L(DARK,.3,x-.8,AY(a),x+.8,AY(a));txt(a?(a*1000).toLocaleString('en-CA').replace(/,/g,' ')+' ft':'0 ft',x-1.4,AY(a),1.2,a>=20?'#fff':DARK,'right',700)})}
function jetband(core=1){/* a ribbon of fast wind, west to east */al(.28,()=>{g.beginPath();g.moveTo(-10,AY(40));for(let x=-10;x<=50;x+=2)g.lineTo(x,AY(40)+sin(x*.08)*1.2);for(let x=50;x>=-10;x-=2)g.lineTo(x,AY(20)+sin(x*.08)*1.2);g.closePath();g.fillStyle='#ffffff';g.fill()});
 for(let r=0;r<5;r++){const y=AY(22+r*4),sp=r===2?2.4:r===1||r===3?1.6:1;for(let k=0;k<6;k++){const q=(W.T*.35*sp+k/6+r*.13)%1;wind(-8+q*52,y+sin((q*52)*.08)*1.2,2+sp*1.4,0,r===2&&core?'#d42a20':'#1f6fb5',.5)}}}
function ridgeFlow(sp=1,wave=1){/* streamlines over the ridge at x 100 and the lee waves */for(let r=0;r<4;r++){const y0=6+r*4.6;g.strokeStyle='rgba(31,111,181,.65)';g.lineWidth=.4;g.beginPath();for(let x=70;x<=150;x+=1){const d=x-100,bump=-(1-r*.22)*14*exp(-d*d/180),lee=x>104?wave*(1-r*.15)*3.4*sin((x-104)*.32)*exp(-(x-104)*.012):0;const y=y0+bump+lee;x===70?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();const q=(W.T*.3*sp+r*.2)%1,x=70+q*80,d=x-100,y=y0-(1-r*.22)*14*exp(-d*d/180)+(x>104?wave*(1-r*.15)*3.4*sin((x-104)*.32)*exp(-(x-104)*.012):0);O(WINDC,x,y,.5,0)}}
function chk(){land('day');board('QUICK CHECK',16,14,20,3);crowd([4,9.6])}

const CK=['AIRFIELD','PRAIRIE','FOOTHILLS','FIRST RIDGE','VALLEY','SECOND RIDGE','LEE WAVES','DESTINATION'];
function bay(PN,bad,done,age){/* the team's flight west over the Rockies: each right answer flies one leg */const px=10+PN*20,b=bad?sin(age*30)*1.6*max(0,1.4-age):sin(W.T*1.5)*.3;g.save();g.translate(-(px-22),0);land('day',{sock:1});
 for(let k=0;k<=8;k++){const x=10+k*20;g.setLineDash([.8,.8]);L('rgba(40,50,70,.4)',.25,x,terrain(x),x,-8);g.setLineDash([])}
 const py=min(terrain(px)-8,6)+b;plane(px,py,1.1,0);for(let k=0;k<4;k++){const q=(W.T*.8+k/4)%1;L('rgba(255,255,255,.85)',.4,px-6-q*10,py+(R(k)-.5)*4,px-4-q*10,py+(R(k)-.5)*4)}g.restore()}
function bgHall(){}
function frame(ms){const now=ms/1000,dt=min(.05,lt?now-lt:.016);lt=now;T=now;W.T=now;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#c6e4f8';g.fillRect(0,0,w,h);{const sc=max(w/96,h/62);g.save();g.translate(w*.5,h*.6);g.scale(sc,sc);g.translate(-22,-10);land('day');g.restore();g.fillStyle='rgba(30,36,44,.45)';g.fillRect(0,0,w,h)}bgHall();
 const G=TeamGame;if(G.phase&&G.phase!=='menu'&&G.teams.length){const qh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--qh'))||170;
  let ax,ay,aw,ah;if(wide){ax=w*.5;aw=w*.47;ay=h*.07;ah=h*.86}else{ax=w*.03;aw=w*.94;ay=h*.02+qh+10;const ob=document.getElementById('opts').offsetHeight||document.getElementById('task').offsetHeight||200;ah=max(120,h-h*.03-ob-10-ay)}
  const n=G.teams.length,rh=ah/n;
  G.teams.forEach((t,i)=>{const sc2=t.score||0,tgt=min(N,max(0,sc2/STEP));pos[i]+=(tgt-pos[i])*(1-exp(-dt*1.8));const act=n===2&&G.cur===i&&G.phase==='q',Pp=pos[i],f=fx.filter(e=>e.team===i).pop(),age=f?T-f.t:9,bad=f&&!f.ok&&age<1.6,done=floor(tgt+.001)>=N,col=i===0?RED:BLU;
   const x0=ax+6,y0=ay+rh*i+6,Wd=aw-12,Hd=rh-12;g.save();g.beginPath();g.roundRect(x0,y0,Wd,Hd,10);g.clip();
   g.fillStyle='#1d2026';g.fillRect(x0,y0,Wd,Hd);
   const cw=Wd*.64,u=min(cw/50,Hd/50);g.save();g.beginPath();g.rect(x0,y0,cw,Hd);g.clip();g.translate(x0+cw/2,y0+Hd/2);g.scale(u,u);g.translate(-22,-14);bay(Pp,bad,done,age);g.restore();
   /* the checklist on the team's kneeboard */const kx=x0+cw+Wd*.02,kw=Wd*.32,ky=y0+Hd*.16,kh=Hd*.8;g.fillStyle='#f5f1e6';g.beginPath();g.roundRect(kx,ky,kw,kh,6);g.fill();g.fillStyle='#8d97a3';g.fillRect(kx+kw/2-14,ky-5,28,9);
   const lh=kh/(N+.6),fs2=max(9,min(15,lh*.52));g.font=`700 ${fs2}px "Barlow Condensed",sans-serif`;g.textBaseline='middle';g.textAlign='left';
   for(let k=0;k<N;k++){const yy=ky+lh*(k+.8),on=k<floor(Pp+.001);g.strokeStyle=on?GRN2:'#8a8070';g.lineWidth=1.6;g.beginPath();g.arc(kx+12,yy,fs2*.45,0,TAU);g.stroke();if(on){g.beginPath();g.moveTo(kx+12-fs2*.25,yy);g.lineTo(kx+12-fs2*.05,yy+fs2*.22);g.lineTo(kx+12+fs2*.3,yy-fs2*.25);g.stroke()}g.fillStyle=on?'#1f6b2f':'#5a5448';g.fillText(CK[k],kx+12+fs2*.9,yy)}
   if(bad){const fz=max(14,min(Hd*.09,Wd*.035)),s2='TURBULENCE';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.globalAlpha=min(1,(1.6-age)*2);g.fillStyle=K;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84);g.globalAlpha=1}
   if(done){const fz=max(14,min(Hd*.09,Wd*.035)),s2='ARRIVED';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.fillStyle=col;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84)}
   g.restore();g.strokeStyle=act?col:'rgba(20,22,28,.35)';g.lineWidth=act?3:1.5;g.beginPath();g.roundRect(x0+.5,y0+.5,Wd-1,Hd-1,10);g.stroke();
   const fs=max(12,min(17,Hd*.07));g.font=`700 ${fs}px "Barlow Condensed",sans-serif`;g.textBaseline='top';const lab=(n===2?t.name:'Your team').toUpperCase()+(act?'  ·  YOUR CALL':''),r2=min(N,floor(tgt+.001))+' / '+N+' LEGS';
   g.textAlign='left';const lw=g.measureText(lab).width;g.fillStyle=act?col:K;g.fillRect(x0+8,y0+8,lw+12,fs*1.4);g.fillStyle='#fff';g.fillText(lab,x0+14,y0+8+fs*.2);
   g.textAlign='right';const rw=g.measureText(r2).width;g.fillStyle=K;g.fillRect(x0+Wd-rw-20,y0+8,rw+12,fs*1.4);g.fillStyle=YEL;g.fillText(r2,x0+Wd-14,y0+8+fs*.2)});}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
