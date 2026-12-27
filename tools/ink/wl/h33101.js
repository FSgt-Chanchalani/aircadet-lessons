const exp=Math.exp;
/* ---- the world: a wind tunnel test section, smoke streams and a model aircraft on its sting ---- */
const DARK='#2a2f36',STEEL='#8d97a3',STEEL2='#5f6873',ROOM='#d9dfe5',ROOM2='#c4ccd4',GLASS='#e9f4fb',SMOKE='rgba(255,255,255,.95)',MODEL='#f4f1ea',MRED='#d42a20',MBLU='#1f6fb5',PUSH='#e0357a',LIFT='#2fa24f';
function tunnel(mood,o={}){/* scene units: the glass test section x -4..48, y -15..33; floor 40.6 */const off=mood==='off';
 BX(lg(0,-60,0,40,off?'#3a3f48':ROOM,off?'#2f343b':ROOM2),-60,-60,180,101,0);
 /* ribbed concrete wall and pipes */for(let k=0;k<18;k++)L(off?'rgba(255,255,255,.04)':'rgba(40,50,60,.07)',.5,-60+k*10,-60,-60+k*10,40);L(STEEL2,1.2,-60,-20,120,-20);L('#c98a1a',.9,-60,-22.4,120,-22.4);for(let k=0;k<6;k++)BX(STEEL2,-50+k*26,-23.6,1.4,4.8,.2);
 /* the test section: steel frame, thick glass, a contraction cone on the left and diffuser on the right */
 P(off?'#4a5058':'#9aa3ad',[[-60,-26],[-4,-15],[-4,33],[-60,44]],.5);P(off?'#4a5058':'#9aa3ad',[[48,-15],[120,-24],[120,42],[48,33]],.5);
 RR(off?'#1e2228':'#3a4048',-5.6,-16.6,55.2,51.2,1.6,.6);BX(off?'#2a3340':GLASS,-4,-15,52,48,.4);
 if(!off){/* smoke streams from the rake, carried left to right */for(let r=0;r<10;r++){const y=-12+r*4.8;g.setLineDash([2.6,1.6]);g.lineDashOffset=-W.T*14-r;L(SMOKE,.55,-4,y,48,y);g.setLineDash([]);O('#fff',-3.4,y,.5,.15)}
  for(let k=0;k<10;k++){const q=(W.T*.55+R(k))%1;al(.55*(1-abs(q*2-1)),()=>O('#ffffff',-4+q*52,-13+R(k+9)*44,.35,0))}}
 for(let k=0;k<6;k++)O('#4a5058',-4.8+k*0,-14+k*9,.35,.1);for(let k=0;k<6;k++)O('#4a5058',48.8,-14+k*9,.35,.1);
 L('rgba(255,255,255,.55)',.5,0,-13,6,-7);L('rgba(255,255,255,.4)',.4,2,-13,8,-7);
 /* walkway, railing and floor */BX(off?'#30353c':'#a7afb7',-60,40.6,180,8,0);BX('#6d757e',-60,33,180,1.6,.3);for(let k=0;k<16;k++)L('rgba(0,0,0,.12)',.3,-60+k*10,40.6,-64+k*10.6,48);
 if(o.rail!==false){L(YEL,.6,-60,36.4,120,36.4);for(let k=0;k<12;k++)L(YEL,.5,-58+k*12,36.4,-58+k*12,40.6)}
 /* status light */O(off?'#3a2020':(W.T%1.2<.6?'#ff4a3a':'#a03028'),39.4,-18.6,.8,.25);txt(off?'TUNNEL OFF':'AIR ON',34.4,-18.6,1.3,off?'#888':DARK,'center',700)}
function cgMark(x,y,r=1.1){O('#fff',x,y,r,.3);g.beginPath();g.moveTo(x,y);g.arc(x,y,r,-PI/2,0);g.closePath();ink(K,0);g.beginPath();g.moveTo(x,y);g.arc(x,y,r,PI/2,PI);g.closePath();ink(K,0);O(null,x,y,r,.3)}
function sting(x,y){BX(STEEL2,x-.5,y,1,33-y,.25);BX('#4a5058',x-3,32,6,1.4,.3)}
/* side view, nose left, pivot at the centre of gravity (x,y); a = pitch (+ nose up); o.hi: 'stab' | 'wing' | 'fin' */
function side(x,y,s,a,o={}){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-a);g.translate(1,0);
 const H=c=>o.hi===c?YEL:null;
 P(H('fin')||MRED,[[9,-1.4],[13.6,-1.4],[14.6,-7.6],[12.2,-7.6]],.35);
 P(MODEL,[[-14,0],[-12,-2.2],[-6,-2.8],[4,-2.2],[14,-.8],[14.4,.4],[4,1.8],[-8,2.2],[-13,1.4]],.45);
 RR('#a9d3ec',-9,-2.6,4.6,1.6,.6,.25);L(MRED,.5,-12,.2,14,.2);
 P(H('wing')||'#e6e1d6',[[-6,.2],[-4.6,-.6],[1,-.2],[1.6,.2],[-4.6,.8]],.35);
 P(H('stab')||'#e6e1d6',[[10,-.6],[11,-1.1],[15,-.9],[15.2,-.5],[11,-.2]],.35);
 BX(DARK,-15,-1.1,1,2.2,.25);if(!o.still){const pa=W.T*30;L('rgba(40,40,45,.7)',.7,-15.4,-5*cos(pa),-15.4,5*cos(pa));al(.12,()=>O(DARK,-15.4,0,.5,0,5))}
 g.restore();if(o.cg!==false)cgMark(x,y,1*s)}
/* front view (the nose toward you), pivot at the centre of gravity; a = roll (+ right wing down); d = dihedral angle; o.high: high wing */
function front(x,y,s,a,d=.08,o={}){g.save();g.translate(x,y);g.scale(s,s);g.rotate(a);const wy=o.high?-2.4:o.low?2:0;
 P(MRED,[[-.5,-2],[.5,-2],[.4,-8.4],[-.4,-8.4]],.3);L('#cfcabe',.8,-6,-1.4,6,-1.4);
 for(const sd of[-1,1]){const ex=sd*16*cos(d),ey=wy-16*sin(d);P(o.hi==='wing'?YEL:'#e6e1d6',[[sd*2,wy-.5],[ex,ey-.45],[ex,ey+.45],[sd*2,wy+.5]],.35);O(MRED,ex,ey,.5,.15)}
 O(MODEL,0,0,2.6,.45);O('#a9d3ec',0,-.6,1.2,.2,.8);if(!o.still){al(.18,()=>O(DARK,0,0,5.6,0));const pa=W.T*30;L('rgba(40,40,45,.6)',.6,-5.4*cos(pa),-5.4*sin(pa),5.4*cos(pa),5.4*sin(pa))}O(DARK,0,0,.6,.2);
 if(o.leg!==false){L(DARK,.4,-1.4,2.2,-3,5);L(DARK,.4,1.4,2.2,3,5);O(DARK,-3,5.4,.8,.25);O(DARK,3,5.4,.8,.25)}
 g.restore();if(o.cg)cgMark(x,y+(o.high?1.4:0)*s*0,.9*s)}
/* top view, nose left, pivot at the centre of gravity; a = yaw (+ nose turns up the page); sw = sweepback of the wing tips */
function top(x,y,s,a,o={}){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-a);g.translate(1,0);const sw=o.sw||0;
 P(o.hi==='wing'?YEL:'#e6e1d6',[[-4.6,0],[-4.6-sw*0+sw,-16],[-1.6+sw,-16],[2,0],[-1.6+sw,16],[-4.6+sw,16]],.4);
 P(o.hi==='stab'?YEL:'#e6e1d6',[[10.6,0],[11.4,-6],[13.6,-6],[14,0],[13.6,6],[11.4,6]],.35);
 P(MODEL,[[-14,0],[-12,-1.6],[-4,-2],[8,-1.2],[14.4,-.5],[14.4,.5],[8,1.2],[-4,2],[-12,1.6]],.45);
 if(o.side){al(.45,()=>P(PUSH,[[1,-1.6],[14.4,-.6],[14.4,.6],[1,1.6]],0))}
 L(o.hi==='fin'?YEL:MRED,1.1,10,0,15,0);RR('#a9d3ec',-9,-1.1,4,2.2,.6,.25);
 if(!o.still){const pa=W.T*30;L('rgba(40,40,45,.7)',.7,-15,-5*cos(pa),-15,5*cos(pa))}BX(DARK,-15,-.6,1,1.2,.2);g.restore();if(o.cg!==false)cgMark(x,y,1*s)}
/* a push, then the model's answer: kind 'pos' returns, 'neu' stays, 'neg' runs away. Returns the angle */
function osc(kind,A=.32,per=7,ph=0){const t=(W.T+ph)%per,u=t-1;if(u<0)return 0;if(kind==='neu')return A*min(1,u*3);if(kind==='neg')return min(A*4,A*min(1,u*3)*exp(.5*u));return A*exp(-.75*u)*cos(2.6*u)}
function gust(x,y,ang,per=7,ph=0,len=8){/* a pink push arrow that arrives just before the model is disturbed */const t=(W.T+ph)%per;if(t>1.3)return;const q=clamp(t/1);al(min(1,(1.3-t)*3),()=>{g.save();g.translate(x,y);g.rotate(ang);arrowR(-len-6+q*6,0,-1.6+q*1.2,0,PUSH,.9);g.restore()})}
function arrowR(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3,y2-sin(a-.5)*w*3],[x2-cos(a+.5)*w*3,y2-sin(a+.5)*w*3]],0)}
function arc(x,y,r,a0,a1,c,w=.6){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke();const ex=x+cos(a1)*r,ey=y+sin(a1)*r,ta=a1+(a1>a0?PI/2:-PI/2);P(c,[[ex+cos(ta)*w*2.4,ey+sin(ta)*w*2.4],[ex+cos(ta+2.3)*w*2.4,ey+sin(ta+2.3)*w*2.4],[ex+cos(ta-2.3)*w*2.4,ey+sin(ta-2.3)*w*2.4]],0)}
function monitor(x,y,w,h,f,lab){/* a data screen on a stand in front of the glass */BX(DARK,x-.6,y+h/2,1.2,40.6-y-h/2,.2);RR('#1b1f25',x-w/2-.8,y-h/2-.8,w+1.6,h+1.6,.8,.4);BX('#0f1a14',x-w/2,y-h/2,w,h,.2);g.save();g.beginPath();g.rect(x-w/2,y-h/2,w,h);g.clip();
 for(let k=1;k<6;k++)L('rgba(80,200,120,.12)',.2,x-w/2+k*w/6,y-h/2,x-w/2+k*w/6,y+h/2);L('rgba(80,200,120,.35)',.25,x-w/2,y,x+w/2,y);f();g.restore();if(lab)txt(lab,x-w/2+.6,y-h/2+1.2,1.2,'#7fe0a0','left',700)}
function trace(x0,y0,w,amp,fn,col='#5ff08f',t1=1){/* plot fn(t) for t in 0..1 */g.strokeStyle=col;g.lineWidth=.4;g.beginPath();for(let i=0;i<=80*t1;i++){const t=i/80;const v=fn(t);i?g.lineTo(x0+t*w,y0-v*amp):g.moveTo(x0+t*w,y0-v*amp)}g.stroke()}
function console_(x){/* the control console along the bottom: desk, screens, a QUICK CHECK screen */BX('#4a5058',x-26,33.6,52,7,.4);BX('#5f6873',x-27,32.6,54,1.4,.35);for(let k=0;k<8;k++){O(['#2fa24f','#e0a020','#d42a20','#1f6fb5'][k%4],x-22+k*2.2,36.4,.5,.15)}
 RR('#1b1f25',x-3,14,28,15,.8,.45);BX('#f5f7f9',x-2,15,26,13,.2);txt('QUICK CHECK',x+11,21.4,3.4,K);BX(DARK,x+10,29,2,3.6,.2)}
function sticker(s,x,y,c=K,z=2){pill(s,x,y,c,'#fff',z)}
