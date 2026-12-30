/* world.js: one long world for a lesson deck. Every slide is its own scene placed along the world;
   the camera flies from scene to scene (zooming out on the way), the sky changes mood, and the words
   sit on a soft wash of the sky's colour on the left (on a phone, under the scene).
   Use with deck.js:  World.init({moods, scenes, deco, traveller, inkLight, inkDark});
   A scene is {m:'mood', z:1, dy:0, d(){...}}. Inside d(), draw in scene units: about 100 wide and 80 tall,
   centred on x=0, ground at y=W.GY (28), sky upward (negative y). Read W.E (seconds since the slide opened),
   W.ST (current step), W.SE (seconds since the step changed), W.T (clock). Helpers live on W. */
(function(){
const W=window.W={};
const cv=document.getElementById('c'),g=cv.getContext('2d');W.g=g;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;W.RM=RM;
const TAU=Math.PI*2,PI=Math.PI,{sin,cos,abs,max,min,floor}=Math;
const clamp=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,p)=>a+(b-a)*p,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
Object.assign(W,{TAU,PI,clamp,mix,smooth,ease});
let sd=11;const rnd=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
W.R=Array.from({length:600},()=>[rnd(),rnd(),rnd(),rnd(),rnd()]);
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const css=(a,o)=>o===undefined?`rgb(${a[0]|0},${a[1]|0},${a[2]|0})`:`rgba(${a[0]|0},${a[1]|0},${a[2]|0},${o})`;
const mixc=(a,b,p)=>[mix(a[0],b[0],p),mix(a[1],b[1],p),mix(a[2],b[2],p)];
Object.assign(W,{rgb,css,mixc});
let w,h,dpr,base,wide;
function resize(){dpr=min(devicePixelRatio||1,2);if(innerWidth*innerHeight*dpr*dpr>6e6)dpr=Math.sqrt(6e6/(innerWidth*innerHeight));w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;wide=w/h>1.05;W.wide=wide;base=wide?min(w*.62/100,h*.84/80):min(w*.98/88,h*.5/95);
 /* phone: the picture fills the top, the words start right under it */
 PB=wide?0:min(h*.62,h*.055+95*base);document.documentElement.style.setProperty('--sceneb',PB+'px');fitText()}
/* phone: shrink the words of a slide until they fit the space under the picture */
let PB=0;
function fitText(){if(wide)return;const sl=document.querySelector('section.slide.on .col');document.querySelectorAll('section.slide .col').forEach(c=>{if(c!==sl)c.style.removeProperty('--pf')});if(!sl)return;const need=()=>{let m=0;for(const e of sl.children){if(e.offsetParent!==sl)continue;m=Math.max(m,e.offsetTop+e.offsetHeight)}return m};let f=1;sl.style.setProperty('--pf',f);for(let k=0;k<12&&need()>sl.clientHeight+2&&f>.62;k++){f-=.04;sl.style.setProperty('--pf',f.toFixed(2))}}
W.fitText=fitText;
{const st=document.createElement('style');st.textContent=`@media (max-aspect-ratio:105/100){
 section.slide .col{top:calc(var(--sceneb) + 1.5vh)!important;bottom:calc(5.5vh + 14px)!important;height:auto!important;max-height:none!important;left:5vw!important;right:5vw!important;width:auto!important;overflow:hidden!important;justify-content:flex-start!important}
 section.slide .col h1{font-size:calc(var(--pf,1)*clamp(30px,8.6vw,46px))!important}
 section.slide .col h2{font-size:calc(var(--pf,1)*clamp(27px,7.8vw,42px))!important}
 section.slide .col p,section.slide .col li{font-size:calc(var(--pf,1)*clamp(17px,5vw,25px))!important}
 section.slide .col p.k{font-size:calc(var(--pf,1)*clamp(13px,3.6vw,17px))!important}
 section.slide .col .qc .q{font-size:calc(var(--pf,1)*clamp(19px,5.4vw,26px))!important}
 section.slide .col .qc .ans{font-size:calc(var(--pf,1)*clamp(16px,4.6vw,22px))!important}
 section.slide .col p.s{font-size:calc(var(--pf,1)*clamp(13px,3.6vw,17px))!important}
}`;document.head.appendChild(st)}
addEventListener('resize',resize);resize();

/* drawing kit, in scene units; SA is the scene's alpha */
let SA=1,ZS=1;
W.al=a=>{g.globalAlpha=clamp(SA*a)};
W.dot=(c,x,y,r)=>{if(r<=0)return;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
W.ell=(c,x,y,a,b,r=0)=>{if(a<=0||b<=0)return;g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
W.poly=(c,p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};
W.line=(c,lw,...p)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
W.box=(c,x,y,a,b)=>{if(a<=0||b<=0)return;g.fillStyle=c;g.fillRect(x,y,a,b)};
W.frame=(c,lw,x,y,a,b)=>{g.strokeStyle=c;g.lineWidth=lw;g.strokeRect(x,y,a,b)};
W.lg=(x0,y0,x1,y1,...s)=>{const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
W.rg=(x,y,r,...s)=>{const q=g.createRadialGradient(x,y,0,x,y,r);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
W.cyc=(d,o=0)=>((W.E+o)%d)/d;
/* text keeps a readable size on screen whatever the zoom */
W.fpx=s=>max(wide?14:11.5,s*ZS);
W.txt=(s,x,y,z,c,o={})=>{const f=W.fpx(z);g.save();g.translate(x,y);g.scale(1/ZS,1/ZS);g.font=`${o.wt||700} ${f}px ${o.body?'Barlow':'"Barlow Condensed"'},sans-serif`;g.textAlign=o.a||'center';g.textBaseline='middle';g.fillStyle=c||'#fff';g.fillText(s,0,f*.04);g.restore()};
/* a label on a plate; returns its width in scene units */
W.pill=(s,x,y,o={})=>{const f=W.fpx(o.z||2.8);g.save();g.translate(x,y);g.scale(1/ZS,1/ZS);g.font=`700 ${f}px "Barlow Condensed",sans-serif`;const tw=g.measureText(s).width,pw=tw+f*.9,ph=f*1.45;const ax=o.a==='left'?0:o.a==='right'?-pw:-pw/2;g.fillStyle=o.bg||'#14202e';g.fillRect(ax,-ph/2,pw,ph);g.fillStyle=o.fg||'#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(s,ax+pw/2,f*.05);g.restore();return pw/ZS};
/* simple people: a cadet seen from the side; o.c uniform colour, o.lean, o.walk (phase), o.arm (raise 0..1), o.hat */
W.person=(x,y,s,o={})=>{const c=o.c||'#2b4f86',k=s/10,ph=o.walk;g.save();g.translate(x,y);g.rotate(o.lean||0);const leg=ph===undefined?0:sin(ph)*k*2.2;g.lineCap='round';
 W.line('#1d2433',k*1.5,0,-k*4,leg,0);W.line('#1d2433',k*1.5,0,-k*4,-leg,0);W.box(c,-k*1.6,-k*8.2,k*3.2,k*4.6);
 const ar=o.arm||0;W.line(c,k*1.2,k*.8,-k*7.6,k*.8+cos(-PI/2*ar+PI*.42)*k*3.6,-k*7.6+sin(-PI/2*ar+PI*.42)*k*3.6);
 W.dot(o.skin||'#e7b893',0,-k*9.6,k*1.45);if(o.hat!==0){W.box(o.hc||'#1c2c4a',-k*1.6,-k*11.2,k*3.2,k*.9)}g.lineCap='butt';g.restore()};

let fitAt=-2,O={},ids=[],N=0,L=[],MV=[],moods={},cam=null,from=null,t0=0,cur=-1,step=0,stepT=0,ent=[],dirn=1,last=0;const DUR=RM?1:2100;
const GY=28,GAP=240;W.GY=GY;W.GAP=GAP;
const land=x=>{const d=abs(((x+GAP/2)%GAP+GAP)%GAP-GAP/2),m=smooth(56,100,d);return GY-m*(3+3.5*sin(x*.047)+2.5*sin(x*.019+1))};W.land=land;
const decoPos=[];
function moodVec(m){return[...m.sky,...m.hill,...m.ground,m.deco||'#2f6a4a'].map(rgb).flat().concat([m.stars||0])}
W.init=function(opts){O=opts;ids=[...document.querySelectorAll('section.slide')].map(s=>s.dataset.id);N=ids.length;
 moods={};for(const k in O.moods)moods[k]={v:moodVec(O.moods[k]),dk:O.moods[k].dk?1:0};
 L=ids.map((k,i)=>({id:k,x:i*GAP,y:0,z:1,m:Object.keys(O.moods)[0],...(O.scenes[k]||{})}));
 MV=moods[L[0].m].v.slice();
 for(let i=0;i<N;i++)for(let k=0;k<8;k++)decoPos.push([i*GAP+mix(62,178,(k+rnd()*.8)/8),3+rnd()*5,floor(rnd()*4)]);
 ent=Array(N).fill(0);requestAnimationFrame(frame)};
const nSteps=i=>{const e=document.querySelectorAll('section.slide')[i];return +e.dataset.steps||new Set([...e.querySelectorAll('[data-s]')].map(x=>x.dataset.s)).size};
const tgt=i=>{const s=L[i];return{x:s.x,y:s.y+(s.dy||0),z:s.z}};
const mc=i=>[MV[i*3],MV[i*3+1],MV[i*3+2]];W.mc=i=>css(mc(i));
function frame(ms){const t=ms/1000;T_(t);requestAnimationFrame(frame)}
function T_(t){const dt=min(.05,max(0,t-last));last=t;W.T=t;
 const D=window.Deck;if(D&&D.i!==cur&&D.i>=0){const nw=D.i;if(cur<0||RM){cam=tgt(nw)}else{from={...cam};t0=t;dirn=nw>cur?1:-1}cur=nw;ent[cur]=t;stepT=t;step=D.step}
 if(D&&D.step!==step){step=D.step;stepT=t}
 if(!wide&&cur!==fitAt){fitAt=cur;setTimeout(fitText,30);setTimeout(fitText,700)}
 if(cur<0)return;
 const tg=tgt(cur);let tp=1;
 if(from){const p=tp=clamp((t-t0)*1000/DUR),e=ease(p),d=Math.hypot(tg.x-from.x,tg.y-from.y),l0=Math.log(from.z),l1=Math.log(tg.z),lf=Math.log(clamp(150/(d+1),.06,.5)),lo=min(l0,l1);let lz=mix(l0,l1,e);if(lf<lo)lz+=(lf-lo)*sin(PI*e);cam={x:mix(from.x,tg.x,e),y:mix(from.y,tg.y,e),z:Math.exp(lz)};if(p>=1)from=null}else cam=tg;
 const c2=RM||from?cam:{...cam,x:cam.x+sin(t*.23)*.6,y:cam.y+cos(t*.19)*.4};
 const mt=moods[L[cur].m],k=1-Math.exp(-dt*(RM?30:2.4));for(let i=0;i<MV.length;i++)MV[i]+=(mt.v[i]-MV[i])*k;
 document.body.classList.toggle('dk',!!mt.dk);
 const zs=c2.z*base,ox=wide?w*.66:w/2-12*zs,oy=wide?h*.76-28*zs:h*.055+44*zs;ZS=zs;W.ZS=zs;
 const X=v=>ox+(v-c2.x)*zs,Y=v=>oy+(v-c2.y)*zs;
 g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;SA=1;
 const hz=Y(GY);{const q=g.createLinearGradient(0,0,0,clamp(hz,h*.5,h*1.2));q.addColorStop(0,css(mc(0)));q.addColorStop(.55,css(mc(1)));q.addColorStop(1,css(mc(2)));g.fillStyle=q;g.fillRect(0,0,w,h)}
 const st=MV[24];if(st>.02){for(let i=0;i<90;i++){const s=W.R[i+300],px=((s[0]*w-c2.x*base*.05)%w+w)%w,py=s[1]*h*.7;g.fillStyle='#fff';g.globalAlpha=st*(.3+.7*s[2])*(.6+.4*sin(t*(1+s[3])+i));g.fillRect(px,py,1.2+s[3]*1.3,1.2+s[3]*1.3)}g.globalAlpha=1}
 const pz=base*Math.pow(c2.z,.45);
 if(hz<h+80*pz){for(let j=0;j<2;j++){const pf=j?.55:.3,A=j?9:17;g.fillStyle=css(mc(3+j));g.beginPath();g.moveTo(0,h);for(let sx=0;sx<=w+8;sx+=8){const v=(sx-ox)/pz+c2.x*pf;g.lineTo(sx,hz-pz*A*(.42+.3*sin(v*.045+j*2)+.2*sin(v*.107+j)+.08*sin(v*.23)))}g.lineTo(w,h);g.fill()}
  g.fillStyle=W.lg(0,hz,0,hz+30*zs,css(mc(5)),css(mc(6)));g.beginPath();g.moveTo(0,h+2);for(let sx=0;sx<=w+6;sx+=6)g.lineTo(sx,Y(land((sx-ox)/zs+c2.x)));g.lineTo(w,h+2);g.fill();
  if(O.deco)for(const q of decoPos){const px=X(q[0]);if(px<-60||px>w+60)continue;g.save();g.translate(px,Y(land(q[0]))+1);g.scale(zs,zs);O.deco(q[1],q[2],css(mc(7)));g.restore()}}
 for(let i=0;i<N;i++){const s=L[i],sx=X(s.x),sy=Y(s.y),r=150*zs;if(sx<-r||sx>w+r)continue;const dd=abs(i-cur);if(dd>1&&!from)continue;
  SA=clamp(smooth(.14,.38,c2.z)*(i===cur?1:from?1:clamp(1-dd)));if(SA<.01)continue;
  W.E=max(0,t-ent[i]);W.ST=i===cur?step:(i<cur?nSteps(i):0);W.SE=i===cur?(RM?99:t-stepT):99;W.cur=i===cur;
  g.save();g.translate(sx,sy);g.scale(zs,zs);g.globalAlpha=SA;try{s.d()}catch(e){console.error(e)}g.restore();g.globalAlpha=1;g.setLineDash([]);g.lineCap='butt'}
 SA=1;g.globalAlpha=1;
 /* the words sit on a soft wash of the sky's own colour */
 const m=mc(1);if(wide){g.fillStyle=W.lg(0,0,w*.47,0,css(m,.86),css(m,.72),css(m,0));g.fillRect(0,0,w*.47,h)}else{const b=PB;g.fillStyle=W.lg(0,b-h*.05,0,b+h*.04,css(m,0),css(m,.97));g.fillRect(0,b-h*.05,w,h*.09+1);g.fillStyle=css(m,.97);g.fillRect(0,b+h*.04,w,h)}
 /* the lesson's traveller leads the way between stops */
 if(from&&!RM&&O.traveller){const p=tp,e=p*p*(3-2*p),s=min(w,h)*.16,x=dirn>0?mix(-s,w+s,e):mix(w+s,-s,e),y=h*(.5-.14*sin(PI*p));g.save();g.globalAlpha=min(1,sin(PI*p)*2);ZS=1;O.traveller(x,y,s,dirn,p);g.restore();g.globalAlpha=1}
}
})();
