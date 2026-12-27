const exp=Math.exp,DARK='#2a2f36',CLOUD='#ffffff',CSHADE='#c9d3de';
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
