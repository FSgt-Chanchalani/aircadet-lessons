/* ---- the world: one long cross-section of sky over the land: airfield, fields, a mountain range, a lake, a town ---- */
const exp=Math.exp,DARK='#2a2f36',GRASS='#8fbf6a',GRASS2='#6fa257',ROCK='#8a8f86',SNOW='#f4f6f8',WATER='#4a9ad0',CLOUD='#ffffff',CSHADE='#c9d3de',WARM='#ff8a3a',COOL='#3a8ad8',HAZE='rgba(230,225,210,.55)';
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
function rn(i){const x=sin(i*127.1)*43758.5;return x-floor(x)}
const CA='rgba(70,130,220,.22)',WA='rgba(255,150,60,.26)';
function surf(x){return x>=50&&x<=92?40:40-(x>96&&x<124?9*Math.pow(sin((x-96)/28*PI),2):0)}
function frontLine(pts,kind){g.strokeStyle=kind==='cold'?'#1f5fd0':kind==='warm'?'#d42a20':'#8a3fc0';g.lineWidth=.8;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
function xworld(){BX(lg(0,-10,0,40,'#5aa8e6','#d6eefb'),-60,-60,520,102,0);
 /* the ground: continental land, the sea, hills, land */g.beginPath();g.moveTo(-60,60);for(let x=-60;x<=460;x+=1)g.lineTo(x,surf(x));g.lineTo(460,60);g.closePath();g.fillStyle='#9fbf7a';g.fill();g.strokeStyle=K;g.lineWidth=.45;g.stroke();
 BX('#c9b37a',-60,40,110,20,0);P(lg(0,40,0,46,'#5aa8e6','#2f7fc0'),[[50,40],[92,40],[92,60],[50,60]],0);for(let k=0;k<6;k++){const x=52+((T*1.2+k*7)%38);L('rgba(255,255,255,.7)',.25,x,41,x+2,41)}
 /* continental air: dry, a few small clouds */cu(18,16,6,3,1);cu(36,12,5,2.6,2);
 /* maritime air: low cloud and fog over the sea */stra(52,90,34,3,'#dde3ea');al(.5,()=>stra(52,90,38.6,1.6,'rgba(240,244,248,.9)'));
 /* stable layer and unstable cumulus */stra(124,140,26,2.4,'#d4dbe3');stra(126,142,22,1.8,'#dde3ea');cu(144,24,8,10,3);cu(153,22,6,8,4);
 /* COLD FRONT at x 172: cold air undercuts steeply from the west */P(CA,[[100,40.2],[172,40.2],[168,32],[163,22],[160,14],[140,19],[120,25],[100,29]],0);P(WA,[[172,40.2],[212,40.2],[290,6],[160,6],[160,14],[163,22],[168,32]],0);frontLine([[172,40],[168,32],[163,22],[160,14]],'cold');cb(178,30,12,9);
 /* WARM FRONT at x 212: warm air slides gently up over the cold air ahead */P(CA,[[212,40.2],[300,40.2],[300,6],[290,6]],0);frontLine([[212,40],[290,6]],'warm');stra(212,226,36.6,2.6,'#c4ccd6');stra(214,234,28,8,'#a9b4c0');alst(236,252,22);stra(254,270,14.6,1.2,'rgba(255,255,255,.85)');ci(282,9,10);
 /* OCCLUSION at x 330: the warm air is lifted off the ground: a trowal aloft */P(CA,[[300,40.2],[360,40.2],[360,26],[300,26]],0);P(WA,[[318,26],[334,10],[350,26]],0);frontLine([[318,26],[334,10],[350,26]],'occ');frontLine([[334,26],[338,40]],'occ');stra(320,348,30,3,'#c4ccd6');
 /* UPPER FRONT at x 380: a front riding over a dome of cold air */P(CA,[[362,40.2],[402,40.2],[398,30],[382,27],[366,30]],0);frontLine([[370,22],[396,10]],'warm');ac(388,16,12);
 /* towns along the way */for(const tx of[8,140,205,310,412])for(let k=0;k<4;k++)BX(['#d8d2c4','#c4ccd4','#e0c9a6'][k%3],tx+k*1.6,surf(tx)-2-k%2,1.3,2+k%2,.2)}
function flyer(cx,y=19){plane(cx+4+sin(T*.6)*1.4,y+sin(T*.8)*.6,.9,0)}
function lb(t,x,y,c='#14161c'){pill(t,x,y,c,'#fff',1.6)}
function tank(st){/* the warm and cold water demonstration */const x=28,y=28,Lx=x-13.4,R=x+13.4,C=x,Tp=y-9.4,B=y+9.4,M=y;BX('rgba(255,255,255,.85)',x-14,y-10,28,20,.4);const q=st>=3?min(1,(T%6)/3):0,e=4*q*(1-q);
 P('rgba(70,130,220,.75)',[[Lx,B],[Lx,mix(Tp,M,q)],[mix(C,R,q)-e*6,mix(Tp,M,q)],[mix(C,R,q),B]],0);P('rgba(255,120,60,.6)',[[mix(C,Lx,q)+e*6,mix(B,M,q)],[mix(C,Lx,q),Tp],[R,Tp],[R,mix(B,M,q)]],0);
 if(st<3)BX('#5f6873',x-.6,y-10.4,1.2,20.4,.3);lb(st>=4?'COLD UNDERCUTS':'COLD',x-7,y+13,'#1f5fd0');lb(st>=4?'WARM RISES':'WARM',x+7,y+13,'#d42a20')}
function mapCard(cx,f){/* a forecaster's weather map */const x=cx,y=27;BX('#f4f1e6',x-17,y-15,34,30,.45);P('#cfe3c0',[[x-14,y-10],[x-4,y-13],[x+8,y-11],[x+13,y-4],[x+12,y+8],[x+2,y+12],[x-9,y+10],[x-14,y+2]],.35);f(x,y)}
function symLine(x0,y0,x1,y1,kind){const c=kind==='cold'?'#1f5fd0':kind==='warm'?'#d42a20':'#8a3fc0';L(kind==='stat'?'#1f5fd0':c,.6,x0,y0,x1,y1);const n=4,a=atan2(y1-y0,x1-x0);for(let i=0;i<n;i++){const f=(i+.5)/n,px=mix(x0,x1,f),py=mix(y0,y1,f);
 const k=kind==='stat'?(i%2?'warm':'cold'):kind==='occ'?(i%2?'warm':'cold'):kind,cc=kind==='occ'?'#8a3fc0':k==='cold'?'#1f5fd0':'#d42a20',sd=kind==='stat'&&k==='warm'?1:-1;
 if(k==='cold')P(cc,[[px-cos(a)*.9,py-sin(a)*.9],[px+cos(a)*.9,py+sin(a)*.9],[px+sin(a)*1.4*-sd*-1,py-cos(a)*1.4*-sd*-1]].map(([u,v])=>[u,v]),0);else{g.fillStyle=cc;g.beginPath();g.arc(px,py,.9,a+(sd<0?PI:0),a+(sd<0?TAU:PI));g.fill()}}}
