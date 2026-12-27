/* ---- flight instruments: an inked cockpit with a working six-pack, the pitot-static system and the gyros ---- */
const FACE='#16191e',TICK='#eef2f6',NEED='#ffffff',PANEL='#2b3038',HY='#ffcf24';
function state(){const b=.32*sin(T*.35),p=.06*sin(T*.27);return{bank:b,pitch:p,spd:105+12*sin(T*.3),alt:3200+260*sin(T*.18),vs:470*cos(T*.18),hdg:(T*7)%360,turn:b*1.6,ball:.15*sin(T*.5)}}
function ring(x,y,r,on){O(FACE,x,y,r,.5);g.strokeStyle='#5f6873';g.lineWidth=.5;g.beginPath();g.arc(x,y,r+.5,0,TAU);g.stroke();if(on){g.strokeStyle=HY;g.lineWidth=.6+.25*sin(T*5);g.beginPath();g.arc(x,y,r+1.2,0,TAU);g.stroke()}}
function needle(x,y,r,a,w=.45,c=NEED){L(c,w,x,y,x+r*cos(a),y+r*sin(a));O(c,x,y,r*.09,0)}
function ticks(x,y,r,a0,a1,n,len=.12,w=.25){for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n);L(TICK,w,x+r*cos(a),y+r*sin(a),x+r*(1-len)*cos(a),y+r*(1-len)*sin(a))}}
function arcC(x,y,r,a0,a1,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke()}
const A0=-PI*1.25+PI/2,ASPAN=PI*1.7;/* airspeed dial: 0 at the bottom left, clockwise */
function spdA(v){return -PI/2-PI*.85+ASPAN*min(1,v/200)+PI*.0}
function asi(x,y,r,s,o={}){ring(x,y,r,o.on);const W=[spdA(40),spdA(85)],G=[spdA(50),spdA(128)],Y=[spdA(128),spdA(160)];const hi=o.hi;
 const d=k=>hi&&hi!==k?.35:1;g.globalAlpha=d('w');arcC(x,y,r*.82,W[0],W[1],'#ffffff',r*.07);g.globalAlpha=d('g');arcC(x,y,r*.9,G[0],G[1],'#3fbf5a',r*.09);g.globalAlpha=d('y');arcC(x,y,r*.9,Y[0],Y[1],'#ffcf24',r*.09);g.globalAlpha=d('r');L('#e23a2a',r*.08,x+r*.98*cos(spdA(160)),y+r*.98*sin(spdA(160)),x+r*.72*cos(spdA(160)),y+r*.72*sin(spdA(160)));g.globalAlpha=1;
 ticks(x,y,r,spdA(0),spdA(200),20);if(r>7)for(let v=0;v<=200;v+=40){const a=spdA(v);txt(String(v),x+r*.6*cos(a),y+r*.6*sin(a),r*.14,TICK)}txt('KNOTS',x,y+r*.42,r*.11,'#9aa3ad');needle(x,y,r*.85,spdA(s.spd))}
function att(x,y,r,s,o={}){ring(x,y,r,o.on);g.save();g.beginPath();g.arc(x,y,r*.94,0,TAU);g.clip();g.translate(x,y);g.rotate(-s.bank);const py=s.pitch*r*2.4;BX('#3d8fd6',-r*2,-r*2+py,r*4,r*2,0);BX('#8a5a2e',-r*2,py,r*4,r*2,0);L('#fff',r*.05,-r*2,py,r*2,py);
 for(const k of[-2,-1,1,2])L('#fff',r*.03,-r*.18*abs(k),py-k*r*.18,r*.18*abs(k),py-k*r*.18);g.restore();ticks(x,y,r,-PI/2-PI/3,-PI/2+PI/3,6,.14,.3);
 L('#ff8a1a',r*.08,x-r*.55,y,x-r*.18,y);L('#ff8a1a',r*.08,x+r*.18,y,x+r*.55,y);O('#ff8a1a',x,y,r*.06,0);g.save();g.translate(x,y);g.rotate(-s.bank);P('#fff',[[0,-r*.94],[-r*.06,-r*.8],[r*.06,-r*.8]],0);g.restore()}
function alti(x,y,r,s,o={}){ring(x,y,r,o.on);ticks(x,y,r,-PI/2,PI*1.5,50,.08,.15);ticks(x,y,r,-PI/2,PI*1.5,10,.16,.3);if(r>5)for(let i=0;i<10;i++){const a=-PI/2+i*TAU/10;txt(String(i),x+r*.68*cos(a),y+r*.68*sin(a),r*.17,TICK)}
 BX('#0b0d10',x+r*.32,y-r*.1,r*.42,r*.2,0);if(r>7)txt(o.baro||'29.92',x+r*.53,y,r*.1,'#cfd6dd');needle(x,y,r*.55,-PI/2+TAU*((s.alt/1000)%10)/10,r*.08);needle(x,y,r*.85,-PI/2+TAU*((s.alt%1000)/1000),r*.05)}
function vsi(x,y,r,s,o={}){ring(x,y,r,o.on);ticks(x,y,r,PI-PI*.9,PI+PI*.9,18);if(r>7){txt('UP',x+r*.3,y-r*.42,r*.13,TICK);txt('DN',x+r*.3,y+r*.42,r*.13,TICK);txt('0',x-r*.7,y,r*.15,TICK)}needle(x,y,r*.85,PI+PI*.9*Math.max(-1,Math.min(1,s.vs/2000)))}
function headi(x,y,r,s,o={}){ring(x,y,r,o.on);g.save();g.translate(x,y);g.rotate(-s.hdg*PI/180);for(let i=0;i<36;i++){const a=i*TAU/36;L(TICK,i%3?.15:.3,r*.92*sin(a),-r*.92*cos(a),r*(i%3?.84:.78)*sin(a),-r*(i%3?.84:.78)*cos(a))}
 ['N','E','S','W'].forEach((c,i)=>{g.save();g.rotate(i*PI/2);txt(c,0,-r*.62,r*.18,i?TICK:'#ffcf24');g.restore()});g.restore();P('#ff8a1a',[[x,y-r*.4],[x+r*.08,y],[x+r*.32,y+r*.08],[x+r*.08,y+r*.12],[x+r*.06,y+r*.3],[x-r*.06,y+r*.3],[x-r*.08,y+r*.12],[x-r*.32,y+r*.08],[x-r*.08,y]],0);L('#ff8a1a',r*.04,x,y-r*.95,x,y-r*.8)}
function turnc(x,y,r,s,o={}){ring(x,y,r,o.on);L(TICK,.3,x-r*.86,y,x-r*.7,y);L(TICK,.3,x+r*.86,y,x+r*.7,y);for(const sd of[-1,1]){const a=sd*.32;L(TICK,.3,x+sd*r*.86*cos(a),y+r*.86*sin(a),x+sd*r*.7*cos(a),y+r*.7*sin(a))}if(r>7){txt('L',x-r*.62,y+r*.42,r*.14,TICK);txt('R',x+r*.62,y+r*.42,r*.14,TICK)}
 g.save();g.translate(x,y);g.rotate(s.turn*.6);L('#fff',r*.08,-r*.62,0,r*.62,0);O('#fff',0,0,r*.1,0);L('#fff',r*.06,0,0,0,-r*.18);g.restore();
 g.strokeStyle='#c9ced4';g.lineWidth=r*.16;g.beginPath();g.arc(x,y-r*.6,r*1.08,PI*.37,PI*.63);g.stroke();const ba=PI/2-s.ball*.8;O('#14161c',x+r*1.08*cos(ba),y-r*.6+r*1.08*sin(ba),r*.07,0);L('#14161c',.15,x-r*.12,y+r*.42,x-r*.12,y+r*.55);L('#14161c',.15,x+r*.12,y+r*.42,x+r*.12,y+r*.55)}
const INST={asi,att,alti,turnc,headi,vsi},SIX=['asi','att','alti','turnc','headi','vsi'];
function sixpack(x,y,sp,r,o={}){const s=o.s||state();SIX.forEach((k,i)=>{const ix=x+(i%3-1)*sp,iy=y+floor(i/3)*sp;const on=o.hi&&(o.hi===k||(Array.isArray(o.hi)&&o.hi.includes(k)));al(o.hi&&!on?.45:1,()=>INST[k](ix,iy,r,s,{on}))})}
function cockpitBG(mood='day',s){s=s||state();const ev=mood==='evening';g.save();g.beginPath();g.rect(-80,-60,240,82);g.clip();g.translate(28,16);g.rotate(-s.bank);const py=s.pitch*40;BX(lg(0,-40,0,0,ev?'#e8945a':'#5aa8e6',ev?'#ffd29a':'#cfe9fa'),-120,-80+py,240,80,0);BX(ev?'#6a5a4a':'#7aa860',-120,py,240,80,0);
 for(let k=0;k<6;k++){const cx=((k*29-T*5)%120+120)%120-60;O('#fff',cx,-12+py+(k%3)*3,2.2,0);O('#fff',cx+2.4,-12.6+py+(k%3)*3,1.8,0)}for(let k=0;k<8;k++)BX(ev?'#5a4a3a':'#5f8f4a',((k*23-T*3)%140+140)%140-70,py+2+(k%3)*2.6,6,.8,0);g.restore();
 /* windscreen frame and glare shield */P(PANEL,[[-80,20],[160,20],[160,70],[-80,70]],0);P('#1d2127',[[-80,19],[160,19],[160,22.6],[-80,22.6]],0);for(let k=0;k<4;k++)O('#4a515c',8+k*14,46.6,.4,0)}
function pitotTube(x,y,s,heat){g.save();g.translate(x,y);g.scale(s,s);BX('#9aa3ad',-1,-4,2,4,.3);RR(heat?'#ff7a3a':'#c9ced4',-1,-5,9,2,.6,.35);O('#14161c',8,-4,.5,0);g.restore()}
function gyroRotor(x,y,r,tilt=0,spin=1,frame=0){g.save();g.translate(x,y);g.rotate(frame);g.strokeStyle='#5f6873';g.lineWidth=.6;g.beginPath();g.arc(0,0,r*1.3,0,TAU);g.stroke();L('#5f6873',.6,-r*1.3,0,r*1.3,0);g.restore();g.save();g.translate(x,y);g.rotate(tilt);
 g.beginPath();g.ellipse(0,0,r,r*.32,0,0,TAU);g.fillStyle='#c9a548';g.fill();g.strokeStyle=K;g.lineWidth=.45;g.stroke();for(let k=0;k<6;k++){const a=T*8*spin+k*TAU/6;O('#7a5a20',r*.8*cos(a),r*.26*sin(a),.3,0)}L(DARK,.6,0,-r*1.1,0,r*1.1);g.restore()}
