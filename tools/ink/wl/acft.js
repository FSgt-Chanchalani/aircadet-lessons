/* ---- inked side views of real aircraft types, nose to the right, local y 0 = the ground ---- */
const GREY='#9aa3ad',GREY2='#7d8792',CAMO='#5c6a4c',CAMO2='#46543a',SARY='#ffcf24',SARR='#d42a20',CADY='#ffcf24',CADB='#1f4fa8',GLASS='#bfe0f2';
function AC(x,y,s,fn,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);fn();g.restore()}
function blur(x,y,rx,ry){g.save();g.globalAlpha=.45;g.beginPath();g.ellipse(x,y,rx*1.4,ry,0,0,TAU);g.fillStyle='#4d5560';g.fill();g.restore();const q=sin(T*30);L('#3a4048',.35,x,y-ry*q,x,y+ry*q)}
function wheel(x,y=-1.1,r=1.1){O('#22262c',x,y,r,.3);O('#9aa3ad',x,y,r*.4,0)}
function strut(x,y1,y2=-1.1){L(DARK,.45,x,y1,x,y2)}
function rotor(x,y,R){g.save();g.globalAlpha=.25;g.beginPath();g.ellipse(x,y,R,.55,0,0,TAU);g.fillStyle='#4d5560';g.fill();g.restore();const c=cos(T*14);L('#2a2f36',.45,x-R*c,y,x+R*c,y)}
/* airliner / transport family */
function liner(o={}){const b=o.body||'#f2f2f2',t=o.tail||b,h=o.fat?1.5:1,top=-6-2*h,bot=-6+2*h;
 if(o.wing==='low')P(o.wingc||GREY2,[[-5,bot-.6],[5,bot-.6],[-1,bot+1.4],[-8,bot+1.4]],.35);
 P(b,[[-20,-6-1.4*h],[-14,top],[14,top],[18,top+.8*h],[21,-6],[18.6,bot-.5],[12,bot],[-12,bot],[-20,-6+.6*h]],.45);
 if(o.belly)P(o.belly,[[-12,bot-.9],[12,bot-.9],[18.6,bot-.5],[12,bot],[-12,bot]],0);
 if(o.stripe)BX(o.stripe,-17,-6.2,34,.7,0);
 if(o.win)for(let k=0;k<12;k++)O('#3b4a5a',-11+k*2,-6.9,.35,0);
 P('#3b4a5a',[[16.4,top+.7],[18.6,top+1.3],[19.4,-6.4],[16.8,-6.4]],.2);
 if(o.boom){const c=o.boomOn?(sin(T*6)>0?'#ffcf24':b):b;P(c,[[-20,-6.6],[-26,-6.2],[-26,-5.6],[-20,-5.4]],.35)}
 P(t,[[-14,top],[-20.4,top-8],[-17,top-8],[-9,top]],.45);
 if(o.ttail)RR(t,-22,top-8.6,7,1.2,.4,.35);else P(t,[[-17,-6.6],[-22,-7.2],[-21,-5.8],[-15,-5.6]],.35);
 if(o.wing==='high')P(o.wingc||GREY2,[[-4,top+.2],[7,top+.2],[3,top-1.2],[-6,top-1.2]],.35);
 const ne=o.eng||0;for(let k=0;k<(ne>2?2:1);k++){const ex=2-k*5.4,ey=o.wing==='high'?top+.8:bot+.6;
  if(o.prop){RR(o.wingc||GREY2,ex,ey-.9,5.2,1.8,.7,.35);blur(ex+5.6,ey,.4,3.2)}else RR(o.engc||'#d8dce0',ex,ey-1,6,2.2,1,.35)}
 if(!o.fly){strut(-2,bot);strut(15,bot);wheel(-2);wheel(-.2);wheel(15)}}
function herc(){/* CC-130 Hercules: chunky high-wing body, four turboprops, upswept tail, tall fin */
 P(GREY,[[-5,-10.4],[-14,-21],[-18.4,-21],[-19.6,-9]],.45);P(GREY,[[-15,-9.4],[-22.4,-10],[-22,-8.6],[-13,-8.4]],.35);
 P(GREY,[[-20,-9],[-12,-10.6],[13,-10.6],[17,-9.8],[19.6,-7.6],[18.8,-5],[15,-3.6],[-6,-3.6],[-14,-6.6],[-20,-8.2]],.45);
 P('#3b4a5a',[[14.8,-10],[17.4,-9.4],[18.6,-7.8],[15.2,-7.8]],.2);RR(GREY2,-4,-5.4,10,2,1,.35);
 for(const [ex,ey] of [[-1,-10.6],[5,-10]]){RR(GREY2,ex,ey-.4,6.4,2.4,1,.35);blur(ex+7,ey+.8,.55,3.8)}
 RR(GREY2,-4,-12,15,1.4,.6,.4);strut(14,-3.8);wheel(-1);wheel(3.4);wheel(14)}
function globemaster(){liner({body:GREY2,tail:GREY2,wing:'high',ttail:1,eng:4,fat:1,engc:'#6b747e'})}
function polaris(){liner({body:'#f2f2f2',belly:'#b8c0c8',wing:'low',eng:2,win:1,stripe:'#3a4a5a'})}
function b737(){liner({body:'#f4f4f4',tail:'#2aa59a',belly:'#2aa59a',wing:'low',eng:2,win:1})}
function a320(){liner({body:'#f4f4f4',tail:'#1d1f24',belly:'#b8c0c8',wing:'low',eng:2,win:1,stripe:'#d42a20'})}
function aurora(on){liner({body:GREY,wing:'low',eng:4,prop:1,boom:1,boomOn:on})}
/* light aircraft family */
function light(o={}){const b=o.body||'#f4f4f4',w=o.wingc||b;
 if(o.hull){P(o.belly||SARR,[[-9,-3.4],[6,-3.4],[10,-2],[7,-.4],[-6,-1.6]],.4)}
 P(b,[[-10,-4.4],[-4,-4.8],[2,-5.6],[6.6,-5.2],[9,-4],[9,-2.4],[6,-1.8],[-4,-2.8],[-10,-3.8]],.45);
 if(o.stripe)P(o.stripe,[[-10,-4],[9,-3.3],[9,-2.7],[-10,-3.6]],0);
 BX(GLASS,1.4,-5,4.4,1.6,.25);if(o.rear)BX(GLASS,-2.4,-4.8,2.6,1.4,.25);
 P(o.tail||b,[[-10,-4.4],[-12,-9],[-9.6,-9],[-6.4,-4.6]],.4);P(o.tail||b,[[-9,-4.2],[-12.6,-4.6],[-12.6,-3.6],[-9,-3.6]],.3);
 if(o.wing==='low')RR(w,-1,-2.8,9,1.1,.5,.3);else{RR(w,-1.6,-6.8,10,1.2,.5,.35);L(DARK,.35,4.6,-5.6,2.6,-2.8)}
 if(o.twin){RR(w,3,-6.6,4.4,1.6,.7,.3);blur(7.8,-5.8,.35,2.6)}else{O('#d8dce0',9.3,-3.2,.8,.3);blur(9.8,-3.2,.35,3.4)}
 if(o.fly)return;if(o.hull){O(DARK,8,-.9,.3,0);return}
 if(o.tdrag){strut(5,-2,-1);wheel(5,-1);wheel(-9.6,-.5,.5);L(DARK,.3,-9.6,-.5,-10,-3.8)}else{strut(6,-2);strut(0,-2.4);wheel(6,-.9,.9);wheel(0,-.9,.9)}}
function cessna172(){light({body:'#f4f4f4',stripe:'#d42a20',tail:'#f4f4f4'})}
function piper(){light({wing:'low',body:'#f4f4f4',stripe:'#1f4fa8'})}
function twinotter(){light({body:GREY,twin:1})}
function waterbomber(){light({body:SARY,belly:SARR,hull:1,twin:1,tail:SARY})}
function scout(){light({body:CADY,stripe:CADB,tail:CADB,tdrag:1})}
function birddog(){light({body:CADY,stripe:CADB,tail:CADB,tdrag:1,rear:1})}
function c182(){light({body:CADY,stripe:CADB,tail:CADB})}
function glider233(fly){/* two-seat training glider: long thin high wing */P(CADY,[[-13,-3.6],[-4,-4.2],[3,-5],[7,-4.2],[8.4,-3],[6,-2],[-4,-2.4],[-13,-3.2]],.4);BX(GLASS,1.6,-4.8,4,1.4,.25);
 P(CADB,[[-13,-3.6],[-14.6,-8.4],[-12.6,-8.4],[-10,-3.8]],.4);RR(CADY,-4,-6.4,15,1,.5,.35);L(DARK,.3,3,-5.4,1.6,-3);P(CADB,[[-4,-6.4],[2,-6.4],[2,-5.4],[-4,-5.4]],0);if(!fly){wheel(2,-.9,.9);L(DARK,.3,2,-1.6,2,-2.2);O(DARK,11,-5.6,.3,0)}}
/* jets */
function hornet(){P(GREY2,[[-6,-2.6],[4,-2.6],[-2,-.8],[-9,-.8]],.3);P(GREY,[[-14,-3.6],[-6,-4],[6,-4.4],[16,-2.8],[6,-1.8],[-14,-2]],.45);O(GLASS,7,-4.4,1.6,.25);BX(GREY,5,-4.4,4,.6,0);
 P(GREY2,[[-10,-3.8],[-14,-9],[-12,-9],[-7,-3.8]],.35);P(GREY,[[-12,-3.8],[-16,-9.6],[-14,-9.6],[-9,-3.8]],.4);strut(10,-2);strut(-4,-1.8);wheel(10,-.9,.9);wheel(-4,-.9,.9)}
function tutor(){P('#f4f4f4',[[-11,-3.4],[-4,-4],[5,-4.4],[11,-2.8],[5,-1.8],[-11,-2.2]],.45);P('#d42a20',[[-11,-3],[11,-2.9],[11,-2.6],[-11,-2.5]],0);O(GLASS,4,-4.4,1.8,.25);BX('#f4f4f4',2.4,-4.4,4,.6,0);
 P('#d42a20',[[-9,-3.6],[-11.6,-8.4],[-9.4,-8.4],[-6,-3.8]],.4);RR('#d42a20',-13,-9,6,1,.4,.3);RR('#1f4fa8',-3,-2.6,8,1,.4,.3);strut(7,-2);strut(-3,-2);wheel(7,-.9,.9);wheel(-3,-.9,.9)}
function harvard2(){P('#f4f4f4',[[-10,-3.4],[-4,-4],[5,-4.6],[9,-3.8],[10,-2.4],[5,-1.8],[-10,-2.2]],.45);P('#1f4fa8',[[-10,-2.8],[10,-2.8],[10,-2.4],[5,-1.8],[-10,-2.2]],0);P(GLASS,[[-1,-4.2],[0,-5.8],[5,-5.6],[6,-4.6]],.3);L(DARK,.3,2.4,-5.7,2.4,-4.4);
 P('#1f4fa8',[[-8,-3.6],[-11,-8.6],[-9,-8.6],[-5,-3.8]],.4);RR('#f4f4f4',-2,-2.4,9,1,.4,.3);O('#d8dce0',10.4,-3,.8,.3);blur(10.8,-3,.35,3.4);strut(6,-2);strut(-1,-2);wheel(6,-.9,.9);wheel(-1,-.9,.9)}
/* helicopters */
function heli(o={}){const b=o.body||CAMO;
 P(b,[[-5,-5.6],[-17,-5.4],[-17,-4.6],[-5,-3.4]],.4);P(o.fin||b,[[-15.6,-5.2],[-18,-8.6],[-16.4,-8.6],[-14.6,-5.2]],.35);g.save();g.globalAlpha=.3;O('#4d5560',-17.2,-6.4,2,0);g.restore();
 P(b,[[-5,-7],[3,-7.4],[7,-6],[8.6,-3.6],[7,-2],[-5,-2.4]],.45);P(GLASS,[[4,-6.6],[6.8,-5.8],[8,-3.8],[5,-3.8]],.25);BX(GLASS,-2,-5.6,3,2,.25);
 if(o.band)BX(o.band,-5,-4.6,12.4,.9,0);BX(b,-1.6,-8.4,4.6,1.4,.35);L(DARK,.5,.6,-8.4,.6,-9.6);rotor(.6,-9.8,14);
 if(o.wheels){strut(5,-2);strut(-3,-2.2);wheel(5,-.9,.9);wheel(-3,-.9,.9)}else{L(DARK,.6,-5,-.4,7,-.4);L(DARK,.35,-3,-.4,-3,-2.4);L(DARK,.35,4,-.4,4,-2)}}
function griffon(){heli({body:CAMO})}
function cyclone(){heli({body:GREY,wheels:1})}
function cormorant(){heli({body:SARY,fin:SARR,band:SARR,wheels:1})}
function chinook(){P(CAMO,[[-15,-6.6],[10,-7],[13.6,-4.6],[12,-1.8],[-15,-1.8]],.45);P(GLASS,[[9.6,-6.6],[12.6,-5],[12.6,-4],[9.6,-4]],.25);for(let k=0;k<5;k++)BX(GLASS,-8+k*3.4,-5.6,1.6,1.4,.2);
 P(CAMO2,[[-15,-6.6],[-15,-11],[-11,-11],[-9,-6.8]],.4);BX(CAMO2,6,-8.6,4,1.8,.35);rotor(-13,-11.6,11);rotor(8,-9.2,11);strut(8,-1.8);strut(-11,-1.8);wheel(8,-.9,.9);wheel(-11,-.9,.9);wheel(-8.4,-.9,.9)}
const TYPES={herc,globemaster,polaris,b737,a320,aurora,cessna172,piper,twinotter,waterbomber,scout,birddog,c182,glider233,hornet,tutor,harvard2,griffon,cyclone,cormorant,chinook};
const WIDE={herc:43,globemaster:42,polaris:42,b737:42,a320:42,aurora:48,chinook:30,griffon:34,cyclone:34,cormorant:34,hornet:32,tutor:25,harvard2:22,glider233:26,cessna172:22,piper:22,twinotter:22,waterbomber:22,scout:22,birddog:22,c182:22};
function park(k,x,y,w,a){/* draw type k centred at x on ground y, about w scene units long */const s=w/(WIDE[k]||30);AC(x,y,s,()=>TYPES[k](a))}
function apron(mood='day'){outdoors(mood);BX('#a3a8ad',-80,29,220,22,0);BX('#b4b9be',-80,29,220,1.2,0);for(let k=0;k<14;k++)BX('#ffcf24',-60+k*10,37.2,5,.5,0);
 /* crowd line at the back of the apron */L('#d8dce0',.35,-80,29,140,29);for(let k=0;k<20;k++){L(DARK,.3,-60+k*7,29,-60+k*7,26.6)}L('#e8eaec',.4,-80,26.8,140,26.8)}
function flyby(k,y,sp,w,ph=0){const q=((T*sp+ph)%1);park(k,mix(6,80,q),y+5,w);return q}
