/* ---- the world: the squadron classroom: a whiteboard, windows, a bulletin board, cadets at their desks ---- */
const exp=Math.exp,DARK='#2a2f36',STEEL='#8d97a3',MK=['#1f4fa8','#d42a20','#1f8a3a','#14161c'],WALLC='#e8e2d4',WALLC2='#d8d0bf',FLOORC='#b9a98c';
function room(mood,o={}){/* scene units: board x 6..42, y -15..11; floor from y 30 */const ev=mood==='evening';
 BX(lg(0,-60,0,30,ev?'#4a4458':WALLC,ev?'#3c3848':WALLC2),-60,-60,180,92,0);L(ev?'rgba(255,255,255,.08)':'rgba(90,70,40,.15)',.4,-60,22,120,22);
 /* windows */for(const wx of[-28,-14]){BX(lg(0,-14,0,12,ev?'#f0a46a':'#9fd4f2',ev?'#ffd9a0':'#dff2fb'),wx,-14,11,24,.45);L(ev?'#3a3440':'#8a7d68',.5,wx+5.5,-14,wx+5.5,10);L(ev?'#3a3440':'#8a7d68',.5,wx,-2,wx+11,-2);const cx=wx+((W.T*.8)%14)-2;al(.8,()=>{g.save();g.beginPath();g.rect(wx,-14,11,24);g.clip();O('#fff',cx,-9,1.8,0,.8);g.restore()})}
 /* clock and bulletin board */O('#fff',-9.5,-16.8,1.6,.35);L(K,.3,-9.5,-16.8,-9.5+cos(W.T*.1)*1.1,-16.8+sin(W.T*.1)*1.1);L(K,.35,-9.5,-16.8,-9.5,-17.9);
 if(o.bulletin!==false){BX('#a87a4a',-4,-16,8,12,.4);for(let k=0;k<4;k++)BX(['#fff7a8','#bfe3ff','#ffd1d1','#c9f0c9'][k],-3.2+(k%2)*3.6,-15+floor(k/2)*5.4,3,4,.2)}
 /* whiteboard */BX('#a9b2bc',5,-16,38,28.4,.5);BX(o.screen?'#f4f6f8':'#ffffff',6,-15,36,26.4,.3);BX('#8d97a3',8,11.4,32,1.2,.3);for(let k=0;k<3;k++)BX(MK[k],10+k*3,10.6,2.4,.8,.15);
 if(o.board){g.save();g.beginPath();g.rect(6,-15,36,26.4);g.clip();o.board();g.restore()}
 /* floor */BX(ev?'#5a5048':FLOORC,-60,30,180,20,0);L('rgba(0,0,0,.15)',.3,-60,30,120,30);for(let k=0;k<12;k++)L('rgba(0,0,0,.08)',.3,-60+k*15,30,-70+k*18,50)}
function btxt(s,x,y,z=3,c=MK[0],a='center'){g.fillStyle=c;g.font=`700 ${z}px "Barlow Condensed",sans-serif`;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)}
function bline(c,w,...p){g.lineCap='round';L(c,w,...p)}
/* a cadet seen from behind, at a desk in the foreground: shoulders and the back of the head */
function back(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);const hr=o.hair||CHR[0],sk=o.skin||CSK[0];
 if(o.hand){const hy=-16-sin(W.T*3+x)*.6;limb(UNI,2.2,o.hand>0?3.6:-3.6,-7,o.hand>0?5.4:-5.4,hy);O(sk,o.hand>0?5.4:-5.4,hy-1,1.3,.35)}
 P(UNI,[[-6,0],[-5.4,-6.6],[-2.4,-8],[2.4,-8],[5.4,-6.6],[6,0]],.5);O(sk,0,-9,1.4,.35);
 if(o.long)P(hr,[[-3.6,-11],[3.6,-11],[3.4,-6.4],[-3.4,-6.4]],.4);O(hr,0,-11.4,3.6,.45);O('rgba(255,255,255,.12)',-1,-12.6,1.2,0);g.restore()}
function desks(list,y=46){/* the back row of desks with cadets */list.forEach(([x,s,o],i)=>back(x,y-4,s||1,{hair:CHR[(i+1)%5],skin:CSK[(i+2)%5],long:i%2===1,...(o||{})}));BX('#b48a5a',-60,y-2.4,180,3,.4)}
function teacher(x,s=.78,o={}){cad(x,31,s,{mouth:o.mouth||'talk',look:o.look||[-.4,0],pl4:o.pl4!==false,R:o.R,L:o.L,ph:3,skin:o.skin||CSK[1],hair:o.hair||CHR[2],long:o.long})}
function officer(x,s=.78,o={}){cad(x,31,s,{c:OFF,mouth:o.mouth||'smile',look:o.look||[-.4,0],R:o.R,L:o.L,ph:5,skin:o.skin||CSK[3],hair:o.hair||CHR[1]})}
function stander(x,s=.7,o={}){cad(x,31,s,{mouth:'smile',look:[0,0],ph:x,skin:CSK[(floor(x)%5+5)%5],hair:CHR[(floor(x*3)%5+5)%5],...o})}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function tickB(x,y,c=MK[2]){bline(c,.7,x-1,y,x-.2,y+.9,x+1.4,y-1)}
function sheet(x,y,w=6,h=8,a=0){g.save();g.translate(x,y);g.rotate(a);BX('#fff',-w/2,-h/2,w,h,.3);for(let k=0;k<4;k++)L('#b8c4d0',.2,-w/2+.8,-h/2+1.6+k*1.6,w/2-.8,-h/2+1.6+k*1.6);g.restore()}
function badge(n,x,y,c='#d42a20'){O(c,x,y,1.3,.3);txt(String(n),x,y+.1,1.5,'#fff')}
