/* ---- the world: the squadron's indoor air rifle range ---- */
const exp=Math.exp,DARK='#2a2f36',STEEL='#8d97a3',WOOD='#9a6a3a',WOOD2='#7a4f28',BLK='#1b1d22',MAT='#5c6b5a',LINE='#d42a20',WALLR='#e9e4da',WALLR2='#d8d1c4',GLASSB='#7fc4f0';
function rangeRoom(mood,o={}){/* scene units: firing line at x = o.fl (default 21), targets at x 44, floor 40.6 */const fl=o.fl===undefined?21:o.fl,night=mood==='night';
 BX(lg(0,-60,0,40,night?'#3a3848':WALLR,night?'#4a4458':WALLR2),-60,-60,180,101,0);
 /* block wall courses */for(let r=0;r<20;r++){const y=-30+r*3.4;L(night?'rgba(255,255,255,.05)':'rgba(90,80,60,.1)',.25,-60,y,120,y);for(let k=0;k<20;k++)L(night?'rgba(255,255,255,.04)':'rgba(90,80,60,.08)',.25,-60+k*8+(r%2)*4,y,-60+k*8+(r%2)*4,y+3.4)}
 /* ceiling lights */for(let k=0;k<6;k++){const x=-30+k*16;BX('#f5f3e8',x-3,-24,6,1,.3);al(.1,()=>P('#fffbe0',[[x-3,-23],[x+3,-23],[x+8,40],[x-8,40]],0))}
 /* wall details: a clock, a safety-glasses sign, lane numbers */O('#fff',22,-14,2.4,.4);L(K,.3,22,-14,22+cos(W.T*.1)*1.6,-14+sin(W.T*.1)*1.6);L(K,.4,22,-14,22,-15.6);
 BX('#1f6fb5',6,-17,7,7,.35);BX('#7fc4f0',7,-14.6,2.2,1.2,.2);BX('#7fc4f0',9.8,-14.6,2.2,1.2,.2);L('#fff',.3,9.2,-14,9.8,-14);
 if(o.lanes){BX('#f5f7f9',fl-9,-4,5,5,.35);txt('1',fl-6.5,-1.4,3.4,K)}
 /* range light and flag */O(o.cease?'#3a2020':(W.T%1.4<.7?'#ff3a2a':'#9a2a20'),36,-16,1,.3);txt(o.cease?'CEASE FIRE':'RANGE ACTIVE',36,-13.4,1.3,DARK,'center',700);
 /* backstop and target frames */if(!o.close){BX(BLK,44.6,-6,20,46.6,.4);for(let k=0;k<12;k++)L('#2c2f36',.3,45.4+k*1.6,-6,45.4+k*1.6,40.6)}
 if(o.targets!==false&&!o.close){L(STEEL,.4,44,6,44,40.6);target(44,o.ty||10,o.tz||1,o.hits||0)}
 /* floor, lane line, firing line */BX(night?'#4a4650':'#b9b0a0',-60,40.6,180,8,0);L('rgba(255,255,255,.5)',.3,-60,44,120,44);
 if(!o.close){BX(LINE,fl-.5,40.6,1,8,0);txt('FIRING LINE',fl,46.6,1.1,'#fff','center',700)}
 if(o.mat!==false)BX(MAT,fl-26,39.4,26,1.2,.3)}
function target(x,y,s=1,hits=0){/* a card target: rings and a black bull */g.save();g.translate(x,y);g.scale(s,s);BX('#f6f4ee',-.6,-4.4,1.2,8.8,.3);for(let r=4;r>0;r--)O(r<=2?BLK:'#f6f4ee',0,0,r,.12,r*1);for(let k=0;k<hits;k++)O('#e8e0c8',(R(k)-.5)*1.6,(R(k+5)-.5)*1.6,.25,0);g.restore()}
function face(x,y,r,s=1){/* a big target face, seen front-on */g.save();g.translate(x,y);g.scale(s,s);BX('#f6f4ee',-r*1.2,-r*1.2,r*2.4,r*2.4,.4);for(let k=5;k>0;k--){O(k<=3?BLK:'#f6f4ee',0,0,r*k/5,.18);if(k>1)txt(String(6-k+5),r*(k-.5)/5*.0+r*(k-.5)/5,0,r*.07,k<=3?'#fff':K,'center',700)}g.restore()}
/* the cadet air rifle, side view, muzzle right. o: bolt 'rear'|'fwd', catchOn, pump 'closed'|'part'|'open', rod (safety rod in), hi part name */
function rifle(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);const H=c=>o.hi===c;
 /* pump lever, hinged at the front, under the barrel */const pa=o.pump==='open'?.75:o.pump==='part'?.16:0;g.save();g.translate(36,1.5);g.rotate(-pa);P(H('pump')?YEL:WOOD2,[[0,0],[-16,0],[-16,1.3],[0,1.4]],.35);g.restore();
 P(H('stock')?YEL:WOOD,[[0,-1.6],[11,-1],[13,0],[12.4,2.4],[10,2.6],[2,5],[0,5]],.4);BX(BLK,-.6,-1.8,.8,7,.25);
 BX(DARK,12,-1.4,9,2.6,.35);BX(DARK,20,-.7,19.4,1.6,.3);BX(DARK,38,-2.1,1.6,1.6,.2);BX(DARK,15,-2.6,1.6,1.2,.25);O(null,15.8,-2.6,.4,.15);
 /* feed track with the red tip of the safety rod */BX('#555b64',16,-1.2,4,.6,.15);if(o.rod){BX(LINE,17.6,-1.15,1,.5,0);L('#d6d0c4',.5,39.6,0,43,0);L(LINE,.9,43,-1.6,43,1.6)}
 /* bolt */const bx=o.bolt==='rear'?12.6:16.8;BX(H('bolt')?YEL:'#9aa3ad',bx,-1.8,4.4,1,.25);L(K,.35,bx+.6,-1.8,bx-.2,-3.6);O(H('bolt')?YEL:'#c9ced4',bx-.2,-3.8,.7,.2);
 /* trigger guard, trigger and the safety catch just in front of it */g.strokeStyle=K;g.lineWidth=.45;g.beginPath();g.moveTo(12.4,1.2);g.quadraticCurveTo(13.8,4.6,16.4,1.2);g.stroke();L(K,.45,14,1.2,13.6,3.2);
 BX(H('catch')?YEL:'#3a3f47',15.4,1,1.6,.9,.2);if(o.catchOn===false)BX(LINE,15.9,1.05,.6,.8,0);
 g.restore()}
/* a cadet lying prone, side view, facing right; feet left. Rifle shouldered (unless o.noRifle). o.glasses: safety glasses */
function prone(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);const sk=o.skin||CSK[0],hr=o.hair||CHR[0],b=sin(W.T*1.6+x)*.06,RS=.52;
 O('rgba(0,0,0,.15)',-4,.4,16,0,.8);
 /* legs: the left leg straight back, the right knee bent out */limb('#22396a',2.6,-6.4,-1.4,-12.4,-1,-18,-.9);limb('#26406e',2.6,-6.4,-1.8,-11,-2.6,-16.6,-1.6);O(K,-18.8,-1.6,1.1,.2,1.7);O(K,-17.4,-2.4,1.1,.2,1.6);
 /* far arm (right): elbow on the mat, hand on the grip */const gx=1.4+12.8*RS,gy=-5.4+b+1.4*RS;if(!o.noRifle)limb(UNI2,1.6,0,-3.8,.6,-1,gx-.8,gy+.6);
 /* torso, lying almost flat */P(UNI,[[-7.4,-3.6],[1.6,-5.6+b],[3,-3],[-7,-.2]],.45);L(YEL,.5,-1.2,-4.6,-.6,-1.4);
 if(!o.noRifle)rifle(1.2,-5.4+b,RS,o.r||{bolt:'fwd',catchOn:true,pump:'closed'});
 if(!o.noRifle)O(sk,gx-.8,gy+.6,.95,.3);
 head(4.4,-8+b,2.4,{skin:sk,hair:hr,look:[1,0],mouth:o.mouth||'flat',long:o.long,ph:x});if(o.glasses!==false){BX('rgba(127,196,240,.6)',4.6,-8.7,2.8,1.2,.25)}
 /* near arm (left): elbow on the mat under the rifle, hand under the fore-end */if(o.noRifle){limb(UNI,2,2,-3.6,6,-.6,8.6,-.4);O(sk,9,-.6,1,.3)}else{const fx=1.2+22*RS;limb(UNI,1.6,2.2,-3.9,6.6,-1.1,fx,-4.1+b);O(sk,fx+.2,-4.3+b,1,.3)}
 g.restore()}
function rso(x,s,o={}){cad(x,40.4,s,{c:OFF,mouth:o.mouth||'talk',look:[1,-.2],R:o.R,L:o.L,ph:7,skin:CSK[3],hair:CHR[1]})}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function board(s,x,y,w=20,z=3){BX('#f5f7f9',x-w/2,y-z*1.4,w,z*2.8,.45);txt(s,x,y,z,K)}
function badge(n,x,y,c=LINE){O(c,x,y,1.3,.3);txt(String(n),x,y+.1,1.5,'#fff')}
