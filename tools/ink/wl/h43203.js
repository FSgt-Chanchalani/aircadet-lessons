/* ---- the world: the cockpit of a light aircraft at the run-up area, engine running ---- */
const DARK='#2a2f36',STEEL='#8d97a3';const PANEL='#2b2f36',PANEL2='#23262c',GLARE='#17191d',DIAL='#111317',GRN2='#2fbf4f',AMB='#f2b81c',RD='#e2342a',CRM='#f3f1ea',SKY1='#7fc0ec',SKY2='#d8eefa';
const GA={tach:[8,24,8.5],mp:[27,24,8.5],op:[41,13,4.3],ot:[41,24,4.3],cht:[41,35,4.3]};
const ARCS={tach:[[.18,.7,GRN2],[.7,.78,AMB],[.78,.8,RD]],mp:[[.21,.55,GRN2],[.575,.59,RD]],op:[[.35,.7,GRN2],[.2,.35,AMB],[.7,.85,AMB],[.85,.9,RD],[.15,.2,RD]],ot:[[.35,.7,GRN2],[.7,.85,AMB],[.85,.9,RD]],cht:[[.3,.68,GRN2],[.68,.82,AMB],[.82,.86,RD]]};
const NAME={tach:'RPM x100',mp:'MAN PRESS',op:'OIL PRESS',ot:'OIL TEMP',cht:'CHT'};
const ga=v=>-PI*1.25+clamp(v)*PI*1.5;
function gauge(k,v,o={}){const [x,y,r]=GA[k],hi=o.hi;g.save();
 if(hi)al(.5+.3*sin(W.T*4),()=>O('rgba(255,210,80,.0)',x,y,r+1.2,0));
 O('#3a3f47',x,y,r+.9,.5);O(DIAL,x,y,r,.35);if(hi){g.strokeStyle=YEL;g.lineWidth=.55;g.beginPath();g.arc(x,y,r+1.25,0,TAU);g.stroke()}
 (ARCS[k]||[]).forEach(([a0,a1,c])=>{g.strokeStyle=c;g.lineWidth=r*.13;g.beginPath();g.arc(x,y,r*.82,ga(a0),ga(a1));g.stroke()});
 const nt=k==='tach'||k==='mp'?8:5;for(let i=0;i<=nt;i++){const a=ga(i/nt);L(CRM,r*.04+.05,x+cos(a)*r*.62,y+sin(a)*r*.62,x+cos(a)*r*.72,y+sin(a)*r*.72);
  if(k==='tach')txt(String(i*5),x+cos(a)*r*.5,y+sin(a)*r*.5,r*.13,CRM,'center',700);if(k==='mp')txt(String(10+i*3),x+cos(a)*r*.5,y+sin(a)*r*.5,r*.12,CRM,'center',700)}
 txt(NAME[k],x,y+r*.42,r*(k==='tach'||k==='mp'?.12:.17),CRM,'center',700);if(k==='tach'){RR('#000',x-r*.22,y+r*.58,r*.44,r*.16,.1,.1);txt(String(1240+floor(W.T/60)).padStart(5,'0'),x,y+r*.66,r*.11,CRM,'center',700)}
 const a=ga(v)+sin(W.T*7+x)*.008*(o.off?0:1);L('#f4f4f4',r*.06+.1,x-cos(a)*r*.12,y-sin(a)*r*.12,x+cos(a)*r*.78,y+sin(a)*r*.78);O('#555b64',x,y,r*.1,.2);
 g.restore()}
function screws(x,y,w,h){for(const [a,b] of[[x+.8,y+.8],[x+w-.8,y+.8],[x+.8,y+h-.8],[x+w-.8,y+h-.8]])O('#4a4f58',a,b,.35,.12)}
function cockpit(mood,o={}){/* scene units: windshield y<6, glareshield 6–8.4, panel below; throttle quadrant bottom middle */
 const dusk=mood==='dusk',off=o.off;
 /* outside: the run-up area at the end of the runway */BX(lg(0,-40,0,6,dusk?'#3a3456':SKY1,dusk?'#f2a25e':SKY2),-60,-40,180,46,0);
 for(let i=0;i<4;i++){const cx=-40+((W.T*1.1+i*30)%120);al(dusk?.5:.9,()=>{O('#fff',cx,-14+i*2.6,3.2,0,1.3);O('#fff',cx+2.6,-14.8+i*2.6,2.4,0,1.1)})}
 BX(dusk?'#5e6a4a':'#8fbf6a',-60,-2,180,8,0);P(dusk?'#6b6f76':'#9aa0a6',[[8,6],[36,6],[26,-2],[18,-2]],0);for(let k=0;k<5;k++)BX('#fff',21.6,-1.4+k*1.6,.8,.9,0);
 L(YEL,.35,15,2.4,29,2.4);L(YEL,.35,15,3.2,29,3.2);
 {const q=(W.T*.05)%1,px=-20+q*90;g.save();g.translate(px,-3.4-max(0,q-.5)*12);BX('#fff',-2,-.3,4,.6,0);BX('#fff',-.4,-.9,.8,1.8,0);g.restore()}
 /* windsock */L('#666',.25,42,-2,42,-7);P('#ff7a1a',[[42,-7],[45.2+sin(W.T*2)*.3,-6.5],[45.2+sin(W.T*2)*.3,-5.7],[42,-5.4]],.15);
 /* the cowling and the propeller */P('#e9e6dd',[[4,8],[40,8],[34,3.4],[10,3.4]],.45);L('#d42a20',.6,9,5.4,35,5.4);
 if(!off){al(.16,()=>O('#6a6f78',22,-4,11,0,10));const a=W.T*40;L('rgba(40,40,45,.6)',1,22-cos(a)*11,-4-sin(a)*.6,22+cos(a)*11,-4+sin(a)*.6)}else{L(DARK,1.1,22-2,-12,22+2,4);O(DARK,22,-4,.9,.3)}O('#d9d9d9',22,-4,1.4,.4);
 /* window frame */L('#1a1c20',1.4,-6,-40,0,8);L('#1a1c20',1.4,50,-40,44,8);
 /* glareshield and panel */BX(GLARE,-60,6,180,2.6,.4);BX(PANEL,-60,8.4,180,40,0);for(let k=0;k<8;k++)L('rgba(255,255,255,.03)',.3,-60,10+k*4,120,10+k*4);
 BX(PANEL2,0,13,35,22.4,.3);screws(0,13,35,22.4);BX(PANEL2,36.2,7.8,9.6,32.6,.3);screws(36.2,7.8,9.6,32.6);
 /* a row of switches along the bottom */for(let k=0;k<5;k++){BX('#3a3f47',-1+k*2.4,37.2,1.4,2,.15);L('#ccc',.35,-.3+k*2.4,38.2,-.3+k*2.4,36.6)}
 /* throttle quadrant: throttle (black), propeller (blue), mixture (red) */const lv=o.lev||{};BX('#1e2126',13.4,36.6,13,8,.35);
 [['thr','#111',16],['prop','#2c62b5',20],['mix','#d42a20',24]].forEach(([n,c,x])=>{const p=lv[n]===undefined?.75:lv[n],ty=42-p*5;BX('#555',x-.25,ty,.5,44-ty,0);O(c,x,ty,1.15,.3);if(o.lab)txt(n==='thr'?'THROTTLE':n==='prop'?'PROP':'MIXTURE',x,45.4,.8,CRM,'center',700)});
 if(o.hand!==false){/* the cadet pilot's hand on the throttle, blue sleeve with the cuff */const p=lv.thr===undefined?.75:lv.thr,ty=42-p*5;P('#3a68a8',[[0,48],[7,48],[14.6,ty+2.2],[13.2,ty-.6]],.4);P('#2f5a94',[[12,ty+2.6],[14.8,ty+1.6],[14.2,ty-1.2],[11.6,ty-.2]],.3);O(CSK[0],16,ty,1.5,.35)}
 /* gauges */const V=o.v||{};Object.keys(GA).forEach(k=>{const dim=o.dim&&o.dim.includes(k);al(dim?.35:1,()=>gauge(k,V[k]===undefined?{tach:off?0:.42,mp:off?.66:.5,op:off?0:.55,ot:off?.15:.5,cht:off?.12:.48}[k]:V[k],{hi:o.hi===k||(o.hi&&o.hi.includes&&o.hi.includes(k)),off}))});
 /* annunciator lights */const wl=o.warn;O(wl&&W.T%1<.5?RD:'#4a2020',38,9.8,.6,.2);O('#1f3a22',40,9.8,.6,.2);O('#3a3420',42,9.8,.6,.2)}
function kneeboard(s,x,y,w=14,h=9){/* a cadet's kneeboard card clipped to the glareshield */RR('#f5f1e6',x-w/2,y-h/2,w,h,.4,.4);BX('#8d97a3',x-2,y-h/2-.8,4,1.6,.3);for(let k=0;k<3;k++)L('rgba(0,0,0,.2)',.25,x-w/2+1.4,y+1+k*1.4,x+w/2-1.4,y+1+k*1.4);txt(s,x,y-1.8,w>13?2.6:2.2,K)}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function inset(x,y,w,h,f){/* a small round-cornered picture card */RR('#fff',x-w/2,y-h/2,w,h,.5,.3);g.save();g.beginPath();g.rect(x-w/2+.4,y-h/2+.4,w-.8,h-.8);g.clip();f();g.restore()}
function cyl(x,y,s,o={}){/* a tiny cylinder cutaway for the insets */g.save();g.translate(x,y);g.scale(s,s);BX('#c3cad2',-3,-4,6,8,.3);BX('#7d8792',-2.6,o.py||1,5.2,2,.25);if(o.fire)al(.7+.3*sin(W.T*20),()=>BX(o.fire,-2.6,-3.6,5.2,(o.py||1)+3.4,0));if(o.glow)for(let k=0;k<3;k++)al(.5+.5*sin(W.T*6+k),()=>O('#ffb030',-1.6+k*1.6,-3,.45,0));BX(DARK,-3.4,-5,6.8,1.1,.25);g.restore()}
