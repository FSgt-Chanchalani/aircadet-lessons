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
#fin .sum li{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;background:rgba(255,255,255,.12);border-left:6px solid ${C2};padding:clamp(10px,1.6vh,16px) 18px;font-size:clamp(16px,min(1.7vw,2.9vh),26px);line-height:1.25;opacity:0;transform:translateX(-60px)}
#fin .sum li i{font:800 1.25em/1 "Barlow Condensed",sans-serif;font-style:normal;color:${C0};background:${C2};width:1.6em;height:1.6em;display:grid;place-items:center}
#fin .sum li b{color:${C2}}
#fin.on .sum li{animation:finIn .7s cubic-bezier(.2,.9,.3,1) forwards}
#fin .close{margin:0;font-size:clamp(15px,min(1.4vw,2.5vh),22px);opacity:0;max-width:40ch}
#fin .close b{color:${C2}}
#fin.on .close{animation:finFade .8s 2.4s forwards}
#fin .note{margin:0;font-size:clamp(12px,1vw,15px);opacity:0}
#fin.on .note{animation:finFade .8s 2.8s forwards}
#fin .q{position:absolute;right:6vw;top:22vh;width:min(36vw,560px);aspect-ratio:1.25;display:grid;place-items:center;text-align:center;opacity:0;transform:scale(.2) rotate(-10deg)}
#fin.on .q{animation:finPop .9s 1.6s cubic-bezier(.2,1.5,.4,1) forwards}
#fin .q .bb{position:absolute;inset:0;background:#fff;border-radius:50%!important;box-shadow:0 .5vw 0 rgba(0,0,0,.2)}
#fin .q .bb::after{content:"";position:absolute;left:18%;bottom:-9%;width:22%;height:24%;background:#fff;clip-path:polygon(0 0,100% 0,0 100%)}
#fin .q b{position:relative;font:800 clamp(40px,min(6vw,11vh),110px)/.9 "Barlow Condensed",sans-serif;color:${C0};text-transform:uppercase}
#fin .q b em{font-style:normal;color:${C2};display:inline-block}
#fin.on .q b em{animation:finWig 1.6s 2.6s ease-in-out infinite}
#fin.on .q{animation:finPop .9s 1.6s cubic-bezier(.2,1.5,.4,1) forwards,finFloat 4s 2.6s ease-in-out infinite}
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
}
@media (prefers-reduced-motion:reduce){#fin *{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}}`;
d.head.appendChild(st);
const L=d.createElement('div');L.id='fin';L.setAttribute('aria-hidden','true');
const word='The end';
L.innerHTML=`<canvas></canvas><div class="l"><p class="eo">${(d.title||'').replace(/^(EO \S+).*/,'$1')} · Summary</p><h2 class="end">${[...word].map((c,i)=>c===' '?'<span class="sp"></span>':`<span style="animation-delay:${.15+i*.09}s,${1.4+i*.12}s">${c}</span>`).join('')}</h2><ul class="sum">${sum.map((s,i)=>`<li style="animation-delay:${1+i*.35}s"><i>${i+1}</i><span>${s}</span></li>`).join('')}</ul>${close?`<p class="close">${close.innerHTML}</p>`:''}${note?`<p class="note">${note.innerHTML}</p>`:''}</div><div class="q"><div class="bb"></div><b>Any<br>questions<em>?</em></b></div>`;
d.body.appendChild(L);
const cv=L.querySelector('canvas'),g=cv.getContext('2d');let w,h,dpr,wide;
function size(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;wide=w/h>1.05}addEventListener('resize',size);size();
const rgb=x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)],c0=rgb(C0),c1=rgb(C1),c2=rgb(C2);
const COL=[C2,'#ffffff',C1,'#ff7a6a','#7fd38a','#6ab8ff'];
let on=false,t0=0,conf=[],qs=[];
function burst(){conf=[];for(let i=0;i<(RM?0:160);i++){const a=Math.random()*Math.PI-Math.PI,s=6+Math.random()*12;conf.push({x:w*(.2+Math.random()*.6),y:h*.35,vx:Math.cos(a)*s*(.6+Math.random()),vy:Math.sin(a)*s*1.2-4,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:COL[i%COL.length],s:5+Math.random()*7})}}
function frame(ms){const t=ms/1000;requestAnimationFrame(frame);
 const now=!!(sec&&sec.classList.contains('on'));if(now!==on){on=now;L.classList.toggle('on',on);if(on){t0=t;L.querySelectorAll('*').forEach(e=>{e.style.animationName='none';void e.offsetWidth;e.style.animationName=''});burst()}}
 if(!on)return;const E=t-t0;
 g.setTransform(dpr,0,0,dpr,0,0);
 const bg=g.createLinearGradient(0,0,w*.6,h);bg.addColorStop(0,C0);bg.addColorStop(1,C1);g.fillStyle=bg;g.fillRect(0,0,w,h);
 /* slow rays from behind the bubble */
 const cx=wide?w*.74:w*.5,cy=wide?h*.48:h*.78;g.save();g.translate(cx,cy);g.rotate(RM?0:t*.06);for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.fillStyle=`rgba(${c2.join(',')},${i%2?.07:.12})`;g.beginPath();g.moveTo(0,0);g.lineTo(Math.max(w,h)*1.2,-60);g.lineTo(Math.max(w,h)*1.2,60);g.fill()}g.restore();
 /* question marks rising */
 if(!RM&&Math.random()<.08)qs.push({x:cx+(Math.random()-.5)*(wide?w*.34:w*.6),y:h+40,v:40+Math.random()*60,s:20+Math.random()*50,r:(Math.random()-.5)*.6,c:COL[Math.floor(Math.random()*COL.length)],p:Math.random()*6});
 qs=qs.filter(q=>q.y>-80);qs.forEach(q=>{q.y-=q.v/60;g.save();g.translate(q.x+Math.sin(t*1.5+q.p)*14,q.y);g.rotate(q.r+Math.sin(t+q.p)*.2);g.globalAlpha=.55;g.fillStyle=q.c;g.font=`800 ${q.s}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.fillText('?',0,0);g.restore()});g.globalAlpha=1;
 /* hands going up along the bottom, one after another */
 const n=wide?6:5,bw=wide?w*.42:w*.84,bx=wide?w*.48:0;for(let i=0;i<n;i++){const ph=((t*.45+i*.37)%2),up=RM?1:Math.max(0,Math.min(1,ph<1?ph*2.4:(2-ph)*2.4)),x=bx+bw*(i+.5)/n,base=h+10,len=h*(wide?.16:.1)*up,s=wide?w*.012:w*.03;
  g.fillStyle=['#e7b893','#c99a78','#8d5e3c','#f0c8a0'][i%4];g.fillRect(x-s*.6,base-len,s*1.2,len);g.beginPath();g.ellipse(x,base-len-s*.6,s*1.1,s*1.4,0,0,Math.PI*2);g.fill();g.fillRect(x-s*1.05,base-len-s*2.3,s*.42,s*1.6);g.fillRect(x-s*.45,base-len-s*2.7,s*.42,s*2);g.fillRect(x+.15*s,base-len-s*2.6,s*.42,s*1.9);g.fillRect(x+.7*s,base-len-s*2.2,s*.38,s*1.5);
  g.fillStyle=COL[i%COL.length];g.fillRect(x-s*1.1,base-len*.45,s*2.2,len*.45+12)}
 /* confetti */
 conf.forEach(p=>{p.vy+=.25;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;if(p.y>h+20&&E<10){p.y=-20;p.x=Math.random()*w;p.vy=1+Math.random()*2;p.vx=(Math.random()-.5)*2}g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore()});
}
requestAnimationFrame(frame);
})();
