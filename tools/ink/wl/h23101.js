/* ---- the world: an Air Cadet gliding site: the field, the flight line, tow plane, winch and gliders in the sky ---- */
const exp=Math.exp,DARK='#2a2f36',STEEL='#8d97a3',WT='#d42a20',LF='#2fa24f',TH='#1f6fb5',DG='#f08a1a',GLY='#f5c518',SKYA='#5aa6e0',SKYB='#d6eefa';
const FC={weight:WT,lift:LF,thrust:TH,drag:DG};
function gfield(mood,o={}){/* scene units, ground at y 40.6 unless o.air (sky only) */const dusk=mood==='dusk';
 BX(lg(0,-80,0,40,dusk?'#2f2d5a':SKYA,dusk?'#f3a160':SKYB),-120,-120,360,170,0);
 for(let i=0;i<5;i++){const cx=-40+((W.T*1.2+i*28)%150);al(dusk?.5:.95,()=>{O('#fff',cx,-12+i*5,3.4,.0,1.3);O('#fff',cx+3,-12.8+i*5,2.6,0,1.1);O('#fff',cx-2.6,-11.6+i*5,2,0,1)})}
 if(o.air)return;
 g.beginPath();g.moveTo(-120,40);for(let x=-120;x<=240;x+=3)g.lineTo(x,34-2.4*sin(x*.06)-1.4*sin(x*.021+1));g.lineTo(240,40);g.closePath();g.fillStyle=dusk?'#5b5a78':'#a3cbb8';g.fill();
 BX(lg(0,36,0,48,dusk?'#55663f':'#8fbf6a',dusk?'#3e4a2e':'#6fa257'),-120,38.6,360,12,0);L(K,.45,-120,38.6,240,38.6);
 BX('#cfd9b0',-120,39.8,360,1.4,0);for(let k=0;k<24;k++)BX('#fff',-100+k*14,40.3,6,.3,0);
 if(o.hangar!==false){BX('#c4ccd4',-14,30,14,8.6,.45);P('#9aa3ad',[[-15,30],[1,30],[-7,26.4]],.45);BX('#3a4048',-11,32.4,8,6.2,.3)}
 L(DARK,.3,40,38.6,40,31);P('#ff7a1a',[[40,31],[43.4+sin(W.T*2)*.3,31.6],[43.4+sin(W.T*2)*.3,32.4],[40,33]],.2)}
function farrow(x,y,ang,len,kind,lab,z=1.6){/* a force arrow in its own colour */const c=FC[kind]||kind;g.save();g.translate(x,y);g.rotate(ang);L(c,1.1,0,0,len,0);P(c,[[len+2.2,0],[len-.6,-1.6],[len-.6,1.6]],.25);g.restore();if(lab){const lx=x+cos(ang)*(len+4.6),ly=y+sin(ang)*(len+4.6);pill(lab,lx,ly,c,'#fff',z)}}
/* the glider, side view, nose right: long thin wings seen edge-on, high T tail; a = pitch (+ nose up) */
function glider(x,y,s,a=0,o={}){g.save();g.translate(x,y);g.rotate(-a);g.scale(s,s);
 P(GLY,[[-13,-.6],[-12.6,-5.4],[-10.4,-5.4],[-9.6,-.8]],.35);BX(GLY,-14.6,-5.8,5.6,.8,.3);
 P('#fbfbf6',[[-13,-.6],[-2,-1.6],[5,-1.8],[9,-.8],[9.6,.4],[5,1.6],[-4,1.2],[-13,.4]],.45);RR('#a9d3ec',2.4,-2.6,5,1.6,.8,.3);L(WT,.5,-12,0,8,0);
 if(o.spoil)P(DARK,[[-2,-1.6],[0,-3.2],[1,-3],[-.6,-1.6]],.25);
 BX(o.wing?'#fff59a':'#e9e6dc',-2.6,-1.9,6,.9,.3);O(DARK,1.6,1.9,.6,.2);g.restore()}
/* the glider seen from the front, its long wings spread */
function gliderFront(x,y,s){g.save();g.translate(x,y);g.scale(s,s);P('#e9e6dc',[[-24,-.6],[24,-1.6],[24,-.6],[-24,.4]],.35);O('#fbfbf6',0,0,1.8,.4);O('#a9d3ec',0,-.6,1,.2);P(GLY,[[-.3,-1.8],[.3,-1.8],[.2,-6],[-.2,-6]],.25);L(GLY,.6,-3,-6,3,-6);g.restore()}
/* the tow plane, nose right */
function towplane(x,y,s,a=0){g.save();g.translate(x,y);g.rotate(-a);g.scale(s,s);P(WT,[[-8,-.6],[-8.6,-3.8],[-6.8,-3.8],[-5.6,-.8]],.3);P('#f2f0ea',[[-8,-.8],[3,-1.6],[6,-.6],[6,.8],[3,1.4],[-8,.4]],.4);RR('#a9d3ec',.6,-2.4,2.6,1.2,.5,.25);BX('#e6e1d6',-2,-2.2,6,.8,.3);
 BX(DARK,6,-.8,.7,1.6,.2);const pa=W.T*30;L('rgba(40,40,45,.7)',.5,6.8,-3*cos(pa),6.8,3*cos(pa));L(DARK,.3,0,1.2,-.6,3);O(DARK,-.6,3.3,.5,.15);g.restore()}
function lightplane(x,y,s,a=0){/* a powered light aircraft, nose right */towplane(x,y,s,a)}
function rope(x1,y1,x2,y2){g.strokeStyle='#5a4a3a';g.lineWidth=.25;g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo((x1+x2)/2,(y1+y2)/2+1.2,x2,y2);g.stroke()}
function winch(x){/* the winch truck at the far end of the field */BX('#3a5a8a',x-5,33,10,5.4,.4);BX('#2a3f62',x+2,30,4,3.4,.35);O(DARK,x-3,38.6,1.3,.3);O(DARK,x+3,38.6,1.3,.3);O('#9aa3ad',x-2,34.6,1.6,.3)}
function energyBar(x,y,v,lab='ENERGY'){BX('#ffffff',x-1.6,y-14,3.2,14,.4);BX(LF,x-1.2,y-.4-13.2*clamp(v),2.4,13.2*clamp(v),0);txt(lab,x,y+1.8,1.2,DARK,'center',700)}
function chute(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.arc(0,-8,7,PI,0);g.closePath();ink('#ff7a1a',.45);for(let k=0;k<4;k++){g.beginPath();g.arc(-5.25+k*3.5,-8,1.75,PI,0);ink(k%2?'#fff':'#ff7a1a',.3)}for(const sx of[-7,-3.5,3.5,7])L(DARK,.2,sx,-8,0,0);cad(0,7,.18,{look:[0,-1],mouth:'o',L:[-6,-30],R:[6,-30]});g.restore()}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function board(s,x,y,w=20,z=3){BX('#f5f7f9',x-w/2,y-z*1.4,w,z*2.8,.45);txt(s,x,y,z,K);L(DARK,.5,x-w/2+2,y+z*1.4,x-w/2+2,38.6);L(DARK,.5,x+w/2-2,y+z*1.4,x+w/2-2,38.6)}
function crowd(xs,s=.66,o={}){xs.forEach((x,i)=>cad(x,38.8,s,{mouth:'smile',ph:i,skin:CSK[(i+1)%5],hair:CHR[(i+3)%5],long:i%2===1,look:[1,-.4],...o}))}
function dpath(pts,c='rgba(40,50,70,.5)'){g.setLineDash([1.2,1]);g.strokeStyle=c;g.lineWidth=.4;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.setLineDash([])}
function badge(n,x,y,c=WT){O(c,x,y,1.3,.3);txt(String(n),x,y+.1,1.5,'#fff')}
