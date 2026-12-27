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
/* ---- the world: one long cross-section of sky over the land: airfield, fields, a mountain range, a lake, a town ---- */
const DARK='#2a2f36',GRASS='#8fbf6a',GRASS2='#6fa257',ROCK='#8a8f86',SNOW='#f4f6f8',WATER='#4a9ad0',CLOUD='#ffffff',CSHADE='#c9d3de',WARM='#ff8a3a',COOL='#3a8ad8',HAZE='rgba(230,225,210,.55)';
const AY=a=>38-a*1.2;/* altitude in thousands of feet to scene y */
function ground(x){/* terrain height (y of the surface) along the section */let y=40;const m=(c,w,h)=>{const d=(x-c)/w;return d*d<1?h*(1-d*d)*(1-d*d):0};y-=m(102,22,30)+m(88,10,10)+m(116,9,12);return y}
function sky(mood,o={}){const dusk=mood==='dusk';
 BX(lg(0,-130,0,40,dusk?'#2a2a52':'#3f8fd6',dusk?'#f6a35e':'#cfeafa'),-120,-130,460,172,0);
 /* the sun */if(!dusk){al(.25,()=>O('#fff6c8',o.sun||-8,-30,9,0));O('#fff3b0',o.sun||-8,-30,4,0)}
 /* far hills and distant clouds on the horizon */g.beginPath();g.moveTo(-120,40);for(let x=-120;x<=340;x+=3)g.lineTo(x,33.5-2.2*sin(x*.07)-1.6*sin(x*.023+1));g.lineTo(340,40);g.closePath();g.fillStyle=dusk?'#6a5a7a':'#a9cfc0';g.fill();
 for(let k=0;k<16;k++){const x=-60+k*26+R(k)*10+((W.T*.3)%26);al(dusk?.35:.6,()=>{O('#fff',x,31.4,1.6,0);O('#fff',x+1.8,30.8,2,0);O('#fff',x+3.6,31.6,1.4,0);BX('#fff',x-1,31.4,6,1.2,0)})}
 for(let k=0;k<5;k++){const bx=((W.T*2.2+k*9+R(k)*30)%120)-20,by=-4+k*2.6+sin(W.T*2+k)*.5,f=sin(W.T*9+k)*.8;L(K,.3,bx-1.2,by-f,bx,by,bx+1.2,by-f)}
 /* land */g.beginPath();g.moveTo(-120,48);for(let x=-120;x<=340;x+=1.5)g.lineTo(x,ground(x));g.lineTo(340,48);g.closePath();g.fillStyle=lg(0,10,0,44,dusk?'#5a6a48':'#7fae5e',dusk?'#3f4a34':GRASS2);g.fill();g.strokeStyle=K;g.lineWidth=.45;g.stroke();
 /* snow on the peak and rock */P(SNOW,[[96,ground(96)],[102,ground(102)],[108,ground(108)],[104,ground(104)+3],[100,ground(100)+3.4]],.3);
 /* the airfield */BX('#8d939a',2,39.4,40,1.2,.3);for(let k=0;k<6;k++)BX('#fff',5+k*6,39.85,3,.3,0);
 BX('#b8bec4',-8,33,10,6.6,.4);P('#8d97a3',[[-9,33],[3,33],[-3,30]],.4);BX('#3a4048',-5.4,35,4.8,4.6,.3);
 /* weather station: hut, mast with anemometer and windsock */BX('#f2f0ea',38,35,6,4.8,.4);P('#d42a20',[[37.4,35],[44.6,35],[41,32.6]],.35);L(DARK,.35,46,39.8,46,28);for(let k=0;k<3;k++){const a=W.T*6+k*TAU/3;L(DARK,.25,46,28,46+cos(a)*1.4,28+sin(a)*.4);O(DARK,46+cos(a)*1.4,28+sin(a)*.4,.3,0)}
 L(DARK,.3,-14,39.8,-14,33);P('#ff7a1a',[[-14,33],[-10.4+sin(W.T*2)*.3,33.6],[-10.4+sin(W.T*2)*.3,34.4],[-14,34.8]],.2);
 /* trees and fields */for(let k=0;k<14;k++){const x=48+k*2.6+R(k)*1.2;O(GRASS2,x,ground(x)-1.6,1.4,.3);L('#6b4a2a',.4,x,ground(x)-.4,x,ground(x))}
 for(let k=0;k<5;k++)BX(k%2?'#c9b15a':'#a7c46a',50+k*5,39.3,4.6,.9,.2);
 /* lake */P(lg(0,38,0,41,'#6ab4e6',WATER),[[126,40],[146,40],[144,41.4],[128,41.4]],.35);for(let k=0;k<4;k++){const x=129+((W.T*1.4+k*4)%14);L('rgba(255,255,255,.7)',.25,x,40.5,x+1.6,40.5)}
 /* town */for(let k=0;k<9;k++){const x=192+k*3,hh=3+R(k+4)*6;BX(['#d8d2c4','#c4ccd4','#e0c9a6'][k%3],x,40-hh,2.6,hh,.3);for(let r=0;r<floor(hh/1.6);r++)BX('#7fb6dd',x+.6,40-hh+.8+r*1.6,1.4,.7,0)}
 if(o.scale!==undefined)altScale(o.scale,o.hiBand)}
function altScale(x,hi){/* an altitude ruler with the height family bands */const B=[[0,6.5,'LOW'],[6.5,23,'MIDDLE'],[16.5,45,'HIGH']];
 L(DARK,.4,x,AY(0),x,AY(45));[0,6.5,16.5,23,45].forEach(a=>{L(DARK,.3,x-.8,AY(a),x+.8,AY(a));txt(a===0?'0 ft':(a*1000).toLocaleString('en-CA').replace(/,/g,' ')+' ft',x-1.4,AY(a),1.25,DARK,'right',700)});
 if(hi)B.forEach(([a0,a1,n],i)=>{if(hi.includes(n)){al(.22,()=>BX(['#2fa24f','#1f6fb5','#9a4ad8'][i],x+1,AY(a1),3+i*1.2,AY(a0)-AY(a1),0));BX(['#2fa24f','#1f6fb5','#9a4ad8'][i],x+1+i*1.2,AY(a1),1,AY(a0)-AY(a1),0)}})}
/* ---- clouds ---- */
function blob(C,base,shade=CSHADE){/* a cloud as one inked shape: outline pass, then fill pass, flat base, shaded underside */
 g.save();if(base!==undefined){g.beginPath();g.rect(-500,-500,1200,base+500);g.clip()}
 C.forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.strokeStyle=K;g.lineWidth=.9;g.stroke()});
 C.forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=CLOUD;g.fill()});
 if(base!==undefined)C.forEach(([x,y,r],i)=>{if(y<base-r*1.1&&i%2===0){g.beginPath();g.arc(x,y,r*.8,PI*.55,PI*.95);g.strokeStyle='rgba(120,140,165,.55)';g.lineWidth=.45;g.stroke()}});
 if(base!==undefined){const hh=max(...C.map(c=>base-(c[1]-c[2])));g.beginPath();g.rect(-500,base-hh*.22,1200,hh);g.clip();C.forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r-.45,0,TAU);g.fillStyle=shade;g.fill()})}
 g.restore();if(base!==undefined){const xs=C.filter(c=>c[1]+c[2]>base).map(c=>[c[0]-sqrt(max(0,c[2]*c[2]-(base-c[1])**2)),c[0]+sqrt(max(0,c[2]*c[2]-(base-c[1])**2))]);if(xs.length)L(K,.9,min(...xs.map(v=>v[0])),base,max(...xs.map(v=>v[1])),base)}}
const sqrt=Math.sqrt;
function puff(x,y,r){blob([[x,y,r]])}
function cu(x,base,w,h,ph=0){/* cumulus: flat base, a cauliflower heap of distinct bulges that boil slowly */const C=[],n=max(2,Math.round(h/(w*.36)));
 for(let j=0;j<n;j++){const f=j/(n-1||1),y=base-(j+.5)*h/(n+.4),rw=w*(1-f*.55),m=max(1,Math.round(rw/(w*.36))+(j===0?1:0)),r=min(rw/(m+.2)*.62,h/n*.85)+w*.03;
  for(let i=0;i<m;i++){const fx=m>1?x-rw/2+r+i*(rw-2*r)/(m-1):x,bt=sin(W.T*.8+i*1.7+j*2.3+ph)*.35,jx=(R(i*7+j*13+ph*3)-.5)*r*.5,jy=(R(i*11+j*5+ph)-.5)*r*.5;C.push([fx+jx+bt*.3,y+jy,r*(.92+R(i+j*3)*.2)+bt*.25])}}
 C.push([x+sin(W.T*.5+ph)*.3+(R(ph+9)-.5)*w*.1,base-h+w*.13,w*.15]);blob(C,base)}
function cb(x,base,top,w=16){/* cumulonimbus: a tower to an anvil, rain below */const C=[];for(let k=0;k<7;k++){const yy=base-w*.26-k*(base-top-6)/7,sw=sin(k*1.7+W.T*.4)*w*.06;C.push([x-w*.17+sw,yy,w*.27],[x+w*.17+sw,yy-1,w*.26])}
 C.push([x-w*.9,top+2.4,2.4],[x-w*.3,top+2,3.2],[x+w*.4,top+2,3.4],[x+w*1.1,top+2.6,2.6]);blob(C,base,'#9aa6b4');P(CLOUD,[[x-w*1.15,top+1],[x+w*1.3,top+1],[x+w*1.2,top+3.4],[x-w*1.05,top+3.4]],.5);
 for(let k=0;k<9;k++){const q=(W.T*1.5+k/9)%1;L('rgba(80,110,160,.6)',.3,x-w/2+1+k*w/9,base+.6+q*5,x-w/2+.5+k*w/9,base+1.8+q*5)}}
function stra(x0,x1,y,th=2.4,c='#dde3ea'){/* stratus: a flat grey layer with a soft lumpy top */g.beginPath();g.moveTo(x0,y+th/2);for(let x=x0;x<=x1;x+=1)g.lineTo(x,y-th/2+sin(x*.6+W.T*.6)*.25);g.lineTo(x1,y+th/2);g.closePath();ink(c,.35)}
function ci(x,y,w){/* cirrus: thin wispy hooks */for(let k=0;k<5;k++){g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=.7;g.beginPath();const yy=y+k*1.3,dx=sin(W.T*.3+k)*.4;g.moveTo(x-w/2+dx,yy);g.quadraticCurveTo(x+dx,yy-1.4,x+w/2+dx,yy-2.2+k*.3);g.stroke()}}
function cc(x,y,w){/* cirrocumulus: rows of tiny puffs */for(let r=0;r<3;r++)for(let k=0;k<w/2;k++)O('#fff',x-w/2+k*2+r*1+sin(W.T*.3)*.3,y+r*1.5,.7,.2)}
function ac(x,y,w){/* altocumulus: rows of rounded puffs, each a small flat-based cloud */for(let r=0;r<2;r++)for(let k=0;k<w/4.4;k++){const px=x-w/2+k*4.4+r*2.2+sin(W.T*.4+k)*.2,py=y+r*3.4;blob([[px-.9,py-.5,1.2],[px+.7,py-.7,1.3],[px,py-1.5,1.1]],py+.3)}}
function alst(x0,x1,y){stra(x0,x1,y,2,'#c4ccd6');al(.3,()=>BX('#fff',x0+2,y-.8,x1-x0-4,.4,0))}
/* ---- air parcels, arrows, a little aircraft ---- */
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function parcel(x,y,r,warm,lab){/* a bubble of air with a thermometer */al(.75,()=>O(warm?'rgba(255,150,90,.35)':'rgba(90,150,230,.35)',x,y,r,0));g.setLineDash([.8,.6]);O(null,x,y,r,.3);g.setLineDash([]);BX('#fff',x-.4,y-2,.8,3.4,.15);O(warm?WARM:COOL,x,y+1.6,.7,.15);BX(warm?WARM:COOL,x-.2,y-(warm?1.6:0),.4,warm?3.2:1.6,0);if(lab)txt(lab,x,y-r-1.2,1.3,DARK,'center',700)}
function plane(x,y,s,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);P('#fff',[[-5,-.5],[4,-.6],[5.4,0],[4,.6],[-5,.5]],.3);P('#d42a20',[[-4.6,-.4],[-5.8,-2.4],[-4.8,-2.4],[-3.6,-.5]],.25);P('#fff',[[-1,0],[1.2,0],[.2,1.6],[-.6,1.6]],.25);RR('#7fb6dd',1.4,-1.1,2,.7,.3,.15);g.restore()}
function station(x){/* the weather station board for checks */BX('#f5f7f9',x-10,16,20,12,.45);txt('QUICK CHECK',x,22,3,K);L(DARK,.5,x-8,28,x-8,39.6);L(DARK,.5,x+8,28,x+8,39.6)}

const CK=['WARM AIR RISES','IT COOLS','SATURATION','CLOUD BASE','CUMULUS','GROWING','TOWERING','CUMULONIMBUS'];
function bay(P,bad,done,age){/* the team's thermal over the airfield: each level lifts the parcel and builds the cloud */sky('day');const n=floor(P+.001);
 for(let k=0;k<4;k++){const q=(W.T*.6+k/4)%1;arrowR(16+k*4,39-q*8,16+k*4,36-q*8,WARM,.6)}
 if(n>=3&&n<8)cu(22,24,10+n*1.6,3+n*3.2);if(n>=8)cb(22,26,-4,14);
 const py=bad?mix(36-min(n,3)*4,38,clamp(age/1.2)):36-min(n,3)*4;if(n<4||bad)parcel(22,py,3,!bad);}
function bgHall(){}
function frame(ms){const now=ms/1000,dt=min(.05,lt?now-lt:.016);lt=now;T=now;W.T=now;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#cfeafa';g.fillRect(0,0,w,h);{const sc=max(w/96,h/62);g.save();g.translate(w*.5,h*.6);g.scale(sc,sc);g.translate(-22,-10);sky('day');cu(10,26,16,12);cu(32,20,14,10,2);ci(20,-8,18);g.restore();g.fillStyle='rgba(30,50,80,.3)';g.fillRect(0,0,w,h)}bgHall();
 const G=TeamGame;if(G.phase&&G.phase!=='menu'&&G.teams.length){const qh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--qh'))||170;
  let ax,ay,aw,ah;if(wide){ax=w*.5;aw=w*.47;ay=h*.07;ah=h*.86}else{ax=w*.03;aw=w*.94;ay=h*.02+qh+10;const ob=document.getElementById('opts').offsetHeight||document.getElementById('task').offsetHeight||200;ah=max(120,h-h*.03-ob-10-ay)}
  const n=G.teams.length,rh=ah/n;
  G.teams.forEach((t,i)=>{const sc2=t.score||0,tgt=min(N,max(0,sc2/STEP));pos[i]+=(tgt-pos[i])*(1-exp(-dt*1.8));const act=n===2&&G.cur===i&&G.phase==='q',Pp=pos[i],f=fx.filter(e=>e.team===i).pop(),age=f?T-f.t:9,bad=f&&!f.ok&&age<1.6,done=floor(tgt+.001)>=N,col=i===0?RED:BLU;
   const x0=ax+6,y0=ay+rh*i+6,Wd=aw-12,Hd=rh-12;g.save();g.beginPath();g.roundRect(x0,y0,Wd,Hd,10);g.clip();
   g.fillStyle='#1d2026';g.fillRect(x0,y0,Wd,Hd);
   const cw=Wd*.64,u=min(cw/54,Hd/50);g.save();g.beginPath();g.rect(x0,y0,cw,Hd);g.clip();g.translate(x0+cw/2,y0+Hd/2);g.scale(u,u);g.translate(-22,-11);bay(Pp,bad,done,age);g.restore();
   /* the checklist on the team's kneeboard */const kx=x0+cw+Wd*.02,kw=Wd*.32,ky=y0+Hd*.16,kh=Hd*.8;g.fillStyle='#f5f1e6';g.beginPath();g.roundRect(kx,ky,kw,kh,6);g.fill();g.fillStyle='#8d97a3';g.fillRect(kx+kw/2-14,ky-5,28,9);
   const lh=kh/(N+.6),fs2=max(9,min(15,lh*.52));g.font=`700 ${fs2}px "Barlow Condensed",sans-serif`;g.textBaseline='middle';g.textAlign='left';
   for(let k=0;k<N;k++){const yy=ky+lh*(k+.8),on=k<floor(Pp+.001);g.strokeStyle=on?GRN2:'#8a8070';g.lineWidth=1.6;g.beginPath();g.arc(kx+12,yy,fs2*.45,0,TAU);g.stroke();if(on){g.beginPath();g.moveTo(kx+12-fs2*.25,yy);g.lineTo(kx+12-fs2*.05,yy+fs2*.22);g.lineTo(kx+12+fs2*.3,yy-fs2*.25);g.stroke()}g.fillStyle=on?'#1f6b2f':'#5a5448';g.fillText(CK[k],kx+12+fs2*.9,yy)}
   if(bad){const fz=max(14,min(Hd*.09,Wd*.035)),s2='SINKS BACK';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.globalAlpha=min(1,(1.6-age)*2);g.fillStyle=K;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84);g.globalAlpha=1}
   if(done){const fz=max(14,min(Hd*.09,Wd*.035)),s2='CLOUD FORMED';g.font=`800 ${fz}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(s2).width;g.fillStyle=col;g.fillRect(x0+Wd*.32-tw/2-12,y0+Hd*.84-fz*.7,tw+24,fz*1.4);g.fillStyle='#fff';g.fillText(s2,x0+Wd*.32,y0+Hd*.84)}
   g.restore();g.strokeStyle=act?col:'rgba(20,22,28,.35)';g.lineWidth=act?3:1.5;g.beginPath();g.roundRect(x0+.5,y0+.5,Wd-1,Hd-1,10);g.stroke();
   const fs=max(12,min(17,Hd*.07));g.font=`700 ${fs}px "Barlow Condensed",sans-serif`;g.textBaseline='top';const lab=(n===2?t.name:'Your team').toUpperCase()+(act?'  ·  YOUR CALL':''),r2=min(N,floor(tgt+.001))+' / '+N+' LEVELS';
   g.textAlign='left';const lw=g.measureText(lab).width;g.fillStyle=act?col:K;g.fillRect(x0+8,y0+8,lw+12,fs*1.4);g.fillStyle='#fff';g.fillText(lab,x0+14,y0+8+fs*.2);
   g.textAlign='right';const rw=g.measureText(r2).width;g.fillStyle=K;g.fillRect(x0+Wd-rw-20,y0+8,rw+12,fs*1.4);g.fillStyle=YEL;g.fillText(r2,x0+Wd-14,y0+8+fs*.2)});}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
