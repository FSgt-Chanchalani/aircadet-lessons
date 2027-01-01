/* finale.js: the last slide of every deck. It makes the end obvious: "The end" drops in letter by letter,
   a three-point summary slides in, and a big "Any questions?" bubble invites questions while question marks
   float up, hands go up and confetti falls. Each lesson supplies its own words and colours in its end slide:
   <section class="slide" data-id="end"><div class="fin" data-pal="#deep,#mid,#accent">
     <ul class="fin-sum"><li>…</li><li>…</li><li>…</li></ul>
     <p class="fin-close">…</p>  <p class="fin-note">(optional, for the instructor)</p></div></section>
   The layer lets clicks and keys through, so the deck's navigation still works. */
(function(){
const d=document,sec=d.querySelector('section.slide[data-id="end"]'),fin=sec&&sec.querySelector('.fin');if(!fin)return;
const pal=(fin.dataset.pal||'#1b2340,#2e3c76,#f2c037').split(',').map(s=>s.trim());
const FX=fin.dataset.fx||'confetti',QP=fin.dataset.q||'tr';
const [C0,C1,C2]=pal,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sum=[...fin.querySelectorAll('.fin-sum li')].map(li=>li.innerHTML),close=fin.querySelector('.fin-close'),note=fin.querySelector('.fin-note');
const st=d.createElement('style');st.textContent=`
.slide[data-id=end] .fin{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
#fin{position:fixed;inset:0;z-index:60;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .6s,visibility 0s .6s;font-family:Barlow,system-ui,sans-serif;color:#fff;overflow:hidden}
#fin.on{opacity:1;visibility:visible;transition:opacity .6s}
#fin canvas{position:absolute;inset:0;width:100%;height:100%}
#fin .l{position:absolute;left:5vw;top:8vh;width:min(48vw,760px);display:flex;flex-direction:column;gap:clamp(10px,2vh,22px)}
#fin .end{margin:0;font:800 clamp(64px,min(11vw,19vh),210px)/.86 "Barlow Condensed",sans-serif;letter-spacing:-.01em;text-transform:uppercase;display:flex;gap:.04em;flex-wrap:wrap}
#fin .end span{display:inline-block;transform:translateY(-120vh) rotate(-8deg);color:${C2};text-shadow:0 .06em 0 rgba(0,0,0,.25)}
#fin .end span.sp{width:.28em}
#fin.on .end span{animation:finDrop .9s cubic-bezier(.2,1.4,.4,1) forwards,finBob 3.2s ease-in-out infinite}
#fin .eo{margin:0;font:600 clamp(13px,1.2vw,17px)/1 "Barlow Condensed",sans-serif;letter-spacing:.22em;text-transform:uppercase;opacity:0}
#fin.on .eo{animation:finFade .6s .3s forwards}
#fin .sum{list-style:none;margin:0;padding:0;display:grid;gap:clamp(8px,1.4vh,14px)}
#fin .sum li{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;background:rgba(255,255,255,.12);border-left:6px solid ${C2};padding:clamp(10px,1.6vh,16px) 18px;font-size:clamp(20px,min(2.2vw,3.8vh),34px);line-height:1.25;opacity:0;transform:translateX(-60px)}
#fin .sum li i{font:800 1.25em/1 "Barlow Condensed",sans-serif;font-style:normal;color:${C0};background:${C2};width:1.6em;height:1.6em;display:grid;place-items:center}
#fin .sum li b{color:${C2}}
#fin.on .sum li{animation:finIn .7s cubic-bezier(.2,.9,.3,1) forwards}
#fin .close{margin:0;font-size:clamp(18px,min(1.8vw,3.2vh),28px);opacity:0;max-width:40ch}
#fin .close b{color:${C2}}
#fin.on .close{animation:finFade .8s 2.4s forwards}
#fin .note{margin:0;font-size:clamp(14px,1.25vw,19px);opacity:0}
#fin.on .note{animation:finFade .8s 2.8s forwards}
#fin .q{position:absolute;right:5vw;top:10vh;width:min(30vw,460px);aspect-ratio:1.3;display:grid;place-items:center;text-align:center;opacity:0;transform:scale(.2) rotate(-10deg)}
#fin.on .q{animation:finPop .9s 1.6s cubic-bezier(.2,1.5,.4,1) forwards}
#fin .q .bb{position:absolute;inset:0;background:#fff;border-radius:50%!important;box-shadow:0 .5vw 0 rgba(0,0,0,.2)}
#fin .q .bb::after{content:"";position:absolute;left:18%;bottom:-9%;width:22%;height:24%;background:#fff;clip-path:polygon(0 0,100% 0,0 100%)}
#fin .q b{position:relative;font:800 clamp(40px,min(6vw,11vh),110px)/.9 "Barlow Condensed",sans-serif;color:${C0};text-transform:uppercase}
#fin .q b em{font-style:normal;color:${C2};display:inline-block}
#fin.on .q b em{animation:finWig 1.6s 2.6s ease-in-out infinite}
#fin.on .q{animation:finPop .9s 1.6s cubic-bezier(.2,1.5,.4,1) forwards,finFloat 4s 2.6s ease-in-out infinite}
#fin .q.sign .bb{border-radius:0!important;background:repeating-linear-gradient(90deg,#8a5a36 0 6px,#7a4e2e 6px 12px);box-shadow:0 .4vw 0 rgba(0,0,0,.3);inset:8% 0 22% 0}
#fin .q.sign .bb::after{left:47%;bottom:-36%;width:6%;height:36%;background:#5a3b26;clip-path:none}
#fin .q.sign b{color:#fff7e0;margin-top:-14%}
#fin .q.cloud .bb{background:#fff;border-radius:50%!important;box-shadow:-7vw 2vw 0 -2vw #fff,7vw 2.5vw 0 -2vw #fff,0 3vw 0 -1vw #fff}
#fin .q.cloud .bb::after{display:none}
#fin .q.screen .bb{border-radius:0!important;background:#081410;border:3px solid ${C2};box-shadow:0 0 30px ${C2}66,inset 0 0 40px ${C2}33}
#fin .q.screen .bb::after{display:none}
#fin .q.screen b{color:${C2};text-shadow:0 0 12px ${C2}}
#fin .q.banner .bb{border-radius:0!important;background:${C2};clip-path:polygon(0 15%,100% 15%,92% 50%,100% 85%,0 85%,8% 50%);box-shadow:none}
#fin .q.banner .bb::after{display:none}
#fin .q.banner b em{color:#fff}#fin .q.banner b{font-size:clamp(30px,min(4.4vw,8vh),80px)}
#fin .q.sign b{font-size:clamp(30px,min(4.4vw,8vh),80px)}
#fin .q.note .bb{border-radius:0!important;background:#fffdf4;transform:rotate(-3deg);box-shadow:4px 6px 0 rgba(0,0,0,.25)}
#fin .q.note .bb::after{left:40%;top:-5%;bottom:auto;width:20%;height:10%;background:rgba(240,220,150,.85);clip-path:none}
#fin .q.note b{transform:rotate(-3deg)}
#fin .qr{position:absolute;right:5vw;bottom:13vh;width:min(15vw,24vh);background:#fff;color:#111;padding:clamp(8px,1vw,14px);opacity:0;transform:translateY(30px) scale(.8);box-shadow:0 .5vw 0 rgba(0,0,0,.25)}
#fin .qr canvas{position:static;display:block;width:100%;height:auto;image-rendering:pixelated}
#fin .qr p{margin:.6em 0 0;max-width:0;min-width:100%;font:600 clamp(15px,min(1.4vw,2.5vh),23px)/1.15 Barlow,system-ui,sans-serif;text-align:center}
#fin .qr p b{display:block;font:800 1.35em/1 "Barlow Condensed",sans-serif;text-transform:uppercase;color:${C0}}
#fin.on .qr{animation:finPop .8s 3s cubic-bezier(.2,1.4,.4,1) forwards}
@keyframes finDrop{to{transform:none}}
@keyframes finBob{0%,100%{translate:0 0}50%{translate:0 -.05em}}
@keyframes finIn{to{opacity:1;transform:none}}
@keyframes finFade{to{opacity:.9}}
@keyframes finPop{to{opacity:1;transform:none}}
@keyframes finFloat{0%,100%{opacity:1;transform:translateY(0)}50%{opacity:1;transform:translateY(-1.2vh) rotate(1deg)}}
@keyframes finWig{0%,100%{transform:rotate(0)}20%{transform:rotate(14deg)}40%{transform:rotate(-10deg)}60%{transform:rotate(6deg)}}
@media (max-aspect-ratio:105/100){
 #fin .l{left:5vw;right:5vw;width:auto;top:5vh}
 #fin .end{font-size:clamp(52px,16vw,90px)}
 #fin .sum li{font-size:clamp(14px,3.8vw,18px);padding:9px 12px}
 #fin .q{right:auto;left:50%;top:auto;bottom:9vh;width:min(70vw,320px);margin-left:calc(min(70vw,320px)/-2)}
 #fin .q b{font-size:clamp(30px,9vw,46px)}
 #fin .qr{display:none}
}
@media (prefers-reduced-motion:reduce){#fin *{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}}`;
d.head.appendChild(st);
const L=d.createElement('div');L.id='fin';L.setAttribute('aria-hidden','true');
const FRF=d.documentElement.lang==='fr',word=FRF?'Fin':'The end';
L.innerHTML=`<canvas></canvas><div class="l"><p class="eo">${(d.title||'').replace(/^((?:EO|OCOM) \S+).*/,'$1')} · ${FRF?'Résumé':'Summary'}</p><h2 class="end">${[...word].map((c,i)=>c===' '?'<span class="sp"></span>':`<span style="animation-delay:${.15+i*.09}s,${1.4+i*.12}s">${c}</span>`).join('')}</h2><ul class="sum">${sum.map((s,i)=>`<li style="animation-delay:${1+i*.35}s"><i>${i+1}</i><span>${s}</span></li>`).join('')}</ul>${close?`<p class="close">${close.innerHTML}</p>`:''}${note?`<p class="note">${note.innerHTML}</p>`:''}</div><div class="q"><div class="bb"></div><b>${FRF?'Des<br>questions':'Any<br>questions'}<em>${FRF?'\u202f':''}?</em></b></div>`;
L.querySelector('.q').classList.add(fin.dataset.qs||'bubble');if(QP==='br')L.querySelector('.q').style.cssText='top:auto;bottom:12vh';if(QP==='tc')L.querySelector('.q').style.cssText='right:24vw;top:6vh;width:min(28vw,420px)';d.body.appendChild(L);
/* QR code: cadets scan it to open this lesson's take-home flashcards and quiz (takehome.html) on their own phones.
   The review game stays on the lesson page for the instructor's big screen. */
try{const id=(d.title.match(/(?:EO|OCOM) ([MC]\d{3}\.\d{2})/)||[])[1],m=/\/lessons\/([^/]+\/[^/]+)\//.exec(location.pathname)||(id&&/^M[1-4]/.test(id)?[0,'level-'+id[1]+'/'+id]:null);if(m&&window.ACLqr&&!fin.hasAttribute('data-noqr')){const url='https://fsgt-chanchalani.github.io/aircadet-lessons/lessons/'+m[1]+(FRF?'/takehome.fr.html':'/takehome.html'),q=ACLqr(url),s=4,c=d.createElement('canvas');c.width=c.height=(q.n+2)*s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';for(let j=0;j<q.n;j++)for(let i=0;i<q.n;i++)if(q.dark(i,j))x.fillRect((i+1)*s,(j+1)*s,s,s);
 const box=d.createElement('div');box.className='qr';box.appendChild(c);const p=d.createElement('p');p.innerHTML=FRF?'<b>À la maison</b>Balayez pour les cartes éclair et le quiz':'<b>Take-home</b>Scan for flashcards and a quiz';box.appendChild(p);if(QP==='br')box.style.cssText='bottom:auto;top:10vh';L.appendChild(box);
 const snap=()=>{const W=Math.min(innerWidth*.17,innerHeight*.26),dp=devicePixelRatio||1,m=Math.max(2,Math.floor(W*dp/(q.n+2)))/dp;c.style.width=c.style.height=m*(q.n+2)+'px';box.style.width='auto'};snap();addEventListener('resize',snap)}}catch(e){}
const cv=L.querySelector('canvas'),g=cv.getContext('2d');let w,h,dpr,wide;
function size(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;wide=w/h>1.05}addEventListener('resize',size);size();
const rgb=x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)],c0=rgb(C0),c1=rgb(C1),c2=rgb(C2);
const COL=[C2,'#ffffff',C1,'#ff7a6a','#7fd38a','#6ab8ff'];
function drawFx(q,t){const s=q.s;g.fillStyle=q.c;g.strokeStyle=q.c;switch(FX){
 case 'leaves':g.beginPath();g.ellipse(0,0,s*.6,s*.28,0,0,Math.PI*2);g.fill();break;
 case 'snow':g.fillStyle='#fff';g.beginPath();g.arc(0,0,s*.18,0,Math.PI*2);g.fill();break;
 case 'rain':g.globalAlpha=.4;g.fillStyle='#cfe6ff';g.fillRect(0,0,1.5,s*1.4);break;
 case 'bubbles':g.globalAlpha=.5;g.lineWidth=1.5;g.strokeStyle='#fff';g.beginPath();g.arc(0,0,s*.4,0,Math.PI*2);g.stroke();break;
 case 'balloons':g.beginPath();g.ellipse(0,0,s*.45,s*.55,0,0,Math.PI*2);g.fill();g.strokeStyle='#ddd';g.lineWidth=1;g.beginPath();g.moveTo(0,s*.55);g.lineTo(0,s*1.6);g.stroke();break;
 case 'lanterns':g.fillStyle='#ffcf6b';g.fillRect(-s*.2,-s*.3,s*.4,s*.6);g.globalAlpha=.25;g.beginPath();g.arc(0,0,s*.9,0,Math.PI*2);g.fill();break;
 case 'sparks':g.fillStyle=Math.random()<.5?'#ffb14a':'#ffe08a';g.beginPath();g.arc(0,0,s*.12,0,Math.PI*2);g.fill();break;
 case 'stars':g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?s*.2:s*.5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();break;
 case 'planes':g.fillStyle='#fff';g.beginPath();g.moveTo(s*.7,0);g.lineTo(-s*.5,-s*.35);g.lineTo(-s*.2,0);g.lineTo(-s*.5,s*.35);g.fill();break;
 case 'feathers':g.beginPath();g.ellipse(0,0,s*.7,s*.16,.4,0,Math.PI*2);g.fill();break;
 case 'qmarks':g.globalAlpha=.55;g.font=`800 ${s}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.fillText('?',0,0);break;
 case 'notes':g.font=`700 ${s}px sans-serif`;g.fillText('\u266a',0,0);break;
 default:g.fillRect(-s/2,-s/4,s,s/2)}}
let on=false,t0=0,conf=[],qs=[];
function burst(){conf=[];for(let i=0;i<(RM?0:160);i++){const a=Math.random()*Math.PI-Math.PI,s=6+Math.random()*12;conf.push({x:w*(.2+Math.random()*.6),y:h*.35,vx:Math.cos(a)*s*(.6+Math.random()),vy:Math.sin(a)*s*1.2-4,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:COL[i%COL.length],s:5+Math.random()*7})}}
function frame(ms){const t=ms/1000;requestAnimationFrame(frame);
 const now=!!(sec&&sec.classList.contains('on'));if(now!==on){on=now;L.classList.toggle('on',on);if(on){t0=t;L.querySelectorAll('*').forEach(e=>{e.style.animationName='none';void e.offsetWidth;e.style.animationName=''});burst()}}
 if(!on)return;const E=t-t0;
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
 const wa=wide?g.createLinearGradient(0,0,w*.62,0):g.createLinearGradient(0,0,0,h*.75);wa.addColorStop(0,`rgba(${c0.join(',')},.9)`);wa.addColorStop(.6,`rgba(${c0.join(',')},.72)`);wa.addColorStop(1,`rgba(${c0.join(',')},0)`);g.fillStyle=wa;g.fillRect(0,0,wide?w*.62:w,wide?h:h*.75);
 /* the lesson's own moving pieces */
 if(!RM&&Math.random()<(FX==='snow'||FX==='rain'?.6:.12))qs.push({x:Math.random()*w,y:FX==='bubbles'||FX==='balloons'||FX==='lanterns'||FX==='qmarks'||FX==='sparks'?h+30:-30,v:(FX==='rain'?500:FX==='snow'?40:50)+Math.random()*60,s:10+Math.random()*(FX==='qmarks'?40:16),r:Math.random()*6,c:COL[Math.floor(Math.random()*COL.length)],p:Math.random()*6});
 qs=qs.filter(q=>q.y>-60&&q.y<h+60);qs.forEach(q=>{const up=FX==='bubbles'||FX==='balloons'||FX==='lanterns'||FX==='qmarks'||FX==='sparks';q.y+=(up?-1:1)*q.v/60;const x=q.x+Math.sin(t*1.3+q.p)*(FX==='rain'?0:18);g.save();g.translate(x,q.y);g.rotate(q.r+Math.sin(t+q.p)*.4);g.globalAlpha=.75;drawFx(q,t);g.restore()});g.globalAlpha=1;
 /* confetti */
 conf.forEach(p=>{p.vy+=.25;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.globalAlpha=Math.max(0,1-E/6);drawFx({s:p.s*2,c:p.c},t);g.restore()});g.globalAlpha=1;
}
requestAnimationFrame(frame);
})();
