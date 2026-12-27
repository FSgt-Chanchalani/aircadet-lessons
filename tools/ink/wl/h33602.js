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
