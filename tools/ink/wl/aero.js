/* ---- aerodynamics world: big inked light aircraft (side, top, front) with moving control surfaces, an airfoil with live airflow, open sky ---- */
const AW='#f4f4f4',AR='#d42a20',HI='#ffcf24',FLOW='#1f6fb5';
function skyBG(mood='day',flow=1,ground=1){const ev=mood==='evening';BX(lg(0,-30,0,60,ev?'#f2b880':'#6fb8ea',ev?'#f7dcae':'#d6eefb'),-80,-60,240,130,0);
 if(!ev)O('#fff3b0',44,-6,3,0);for(let k=0;k<7;k++){const x=(((k*31-T*6*flow)%140)+140)%140-40,y=4+((k*13)%34);al(.95,()=>{O('#fff',x,y,2.6,0);O('#fff',x+2.8,y-.9,2.2,0);O('#fff',x+5.2,y,1.9,0);BX('#fff',x-2,y,9.4,1.8,0)})}
 if(ground){P(ev?'#c9a77a':'#a9c98e',[[-80,52],[-20,50],[40,51],[160,49],[160,70],[-80,70]],0);for(let k=0;k<12;k++){const x=(((k*17-T*2*flow)%200)+200)%200-60;BX('#8fb877',x,51,6,.8,0)}}}
function speedLines(n=6,y0=14,dy=6,sp=1){for(let i=0;i<n;i++){const q=((T*1.2*sp+i*.37)%1);al(.5,()=>L('#fff',.35,60-q*90,y0+i*dy,52-q*90,y0+i*dy))}}
function rot(px,py,a,fn){g.save();g.translate(px,py);g.rotate(a);fn();g.restore()}
function HC(o,k,c){if(o.cols&&o.cols[k])return o.cols[k];return (o.hi&&(o.hi===k||(Array.isArray(o.hi)&&o.hi.includes(k))))?(sin(T*5)>-.3?HI:c):c}
/* side view, nose right, local ground y 5.6. o: elev (+ up), flap (+ down), trim, rud (swing shading), hi, spin */
function bigSide(x,y,s,o={},a=0){g.save();g.translate(x,y);g.rotate(-a);g.scale(s,s);const e=o.elev||0,f=o.flap||0;
 P(HC(o,'fin',AW),[[-15,-3],[-20,-3],[-22.6,-11],[-19.8,-11]],.4);
 const rw=1-.55*abs(sin(o.rud||0));P(HC(o,'rud',AR),[[-22.6,-11],[-22.6-2.2*rw,-10.8],[-20-3*rw,-1.4],[-20,-3]],.4);
 if(o.rud)al(.7,()=>txt(o.rud>0?'▸':'◂',-23,-6.4,1.6,DARK));
 P(AW,[[-20,-2.6],[-12,-3.4],[0,-4.6],[5,-5.8],[11,-5.6],[16,-3.6],[19,-1.4],[19,1],[14,2.4],[0,2.4],[-12,.6],[-20,-.4]],.45);
 P(AR,[[-20,-1.4],[19,-.2],[19,.6],[-20,-.8]],0);P(GLASS,[[4.6,-5.2],[10.6,-5.2],[13.4,-3.4],[4.6,-3.4]],.3);L(DARK,.3,8,-5.2,8,-3.4);
 P(HC(o,'stab',AW),[[-14,-1.4],[-20.4,-1.8],[-20.4,-.6],[-14,-.4]],.35);
 rot(-20.4,-1.2,e,()=>{P(HC(o,'elev',AR),[[0,-.6],[-3.6,-.2],[-3.6,.2],[0,.6]],.35);if(o.trim!==undefined)rot(-3.4,0,o.trim,()=>P(HC(o,'trim',HI),[[0,-.25],[-1.4,0],[0,.25]],.25))});
 if(o.bal)P(HC(o,'bal',AR),[[-20.4,-1.8],[-19.4,-2.2],[-19.4,-.2],[-20.4,-.6]],.3);
 P(HC(o,'wing',AW),[[-2,-6.4],[8,-6.4],[8.8,-5.6],[8,-5],[-2,-5.2]],.4);rot(-2,-5.8,-f,()=>P(HC(o,'flap',AW),[[0,-.55],[-3.4,-.1],[-3.4,.2],[0,.6]],.35));
 L(DARK,.4,4,-5.2,1.6,1.8);if(o.gear!==0){strut(4,2.4,4.4);wheel(4,4.4,1.3);strut(15,2.2,4.6);wheel(15,4.6,1)}
 O('#d8dce0',19.6,-.2,1,.35);if(o.spin!==0)blur(20.2,-.2,.5,5.4);else L(DARK,.6,20.2,-5,20.2,4.6);g.restore()}
/* top view, nose right. o: ailL/ailR (+ = trailing edge down: darker), flap, elev, rud (rad), hi, sw (sweep), plan: 'rect'|'taper'|'ellipse'|'delta', wl winglets, fence */
function bigTop(x,y,s,o={},a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);const sh=v=>v>0?'#b9c0c8':v<0?'#ffffff':AW;
 const pl=o.plan||'rect';let W2;
 if(pl==='taper')W2=[[-2,-22],[3,-22],[7,-3],[7,3],[3,22],[-2,22]];else if(pl==='ellipse'){W2=[];for(let i=0;i<=24;i++){const t=PI*i/24,yy=-22*cos(t),c=sin(t);W2.push([2.5+4.5*c,yy])}for(let i=24;i>=0;i--){const t=PI*i/24;W2.push([2.5-4.5*sin(t),-22*cos(t)])}}else if(pl==='delta')W2=[[-12,-18],[-8,-18],[9,-2],[9,2],[-8,18],[-12,18]];else if(pl==='sweep')W2=[[-10,-22],[-6,-22],[7,-2.6],[7,2.6],[-6,22],[-10,22]];else W2=[[-2,-22],[6,-22],[7,-3],[7,3],[6,22],[-2,22]];
 P(HC(o,'wing',AW),W2,.45);
 if(pl==='rect'||pl==='taper'){for(const sd of[-1,1]){const v=sd<0?o.ailL:o.ailR;P(HC(o,'ail',sh(v||0)),[[-2,sd*12],[.8,sd*12],[.8,sd*21.4],[-2,sd*21.4]],.35);P(HC(o,'flap',o.flap?'#b9c0c8':AW),[[-2,sd*3],[.8,sd*3],[.8,sd*11],[-2,sd*11]],.35);
  if(v)al(.8,()=>txt(v>0?'DOWN':'UP',-.6,sd*16.6,1.1,DARK))}}
 if(o.wl)for(const sd of[-1,1])BX(AR,-2,sd*22-(sd<0?1:0),8,1,.3);if(o.fence)for(const sd of[-1,1])L(DARK,.5,-2.6,sd*9,7.6,sd*9);
 P(AW,[[-22,0],[-16,-1.2],[2,-2.6],[12,-2.4],[18,-1.4],[19.6,0],[18,1.4],[12,2.4],[2,2.6],[-16,1.2]],.45);P(GLASS,[[6,-1.8],[12,-1.8],[13.4,0],[12,1.8],[6,1.8]],.3);
 P(HC(o,'stab',AW),[[-15,-7.6],[-19.4,-7.6],[-19.4,7.6],[-15,7.6]],.4);P(HC(o,'elev',sh(o.elev?-o.elev:0)),[[-19.4,-7.4],[-21.6,-7],[-21.6,7],[-19.4,7.4]],.35);
 L(HC(o,'fin',DARK),.9,-14,0,-20,0);rot(-20,0,o.rud||0,()=>L(HC(o,'rud',AR),1,0,0,-3.4,0));
 O('#d8dce0',19.8,0,.9,.3);if(o.spin!==0){g.save();g.globalAlpha=.4;g.beginPath();g.ellipse(20.6,0,.6,5.6,0,0,TAU);g.fillStyle='#4d5560';g.fill();g.restore()}g.restore()}
/* front view: roll angle a (+ right wing down from the pilot's seat). o.ail: aileron split */
function bigFront(x,y,s,a=0,o={}){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
 P(HC(o,'fin',AW),[[-.6,-3],[.6,-3],[.4,-11],[-.4,-11]],.35);P(AW,[[-7,-3.2],[7,-3.2],[7,-2.2],[-7,-2.2]],.35);
 for(const sd of[-1,1]){P(HC(o,'wing',AW),[[sd*2,-5.6],[sd*22,-6.4],[sd*22,-5.2],[sd*2,-4.8]],.4);if(o.ail){const up=(sd>0)===(o.ail>0);P(HC(o,'ail',AR),[[sd*13,-5.8],[sd*21,-6.2],[sd*21,up?-8:-3.8],[sd*13,up?-7.4:-4]],.3)}}
 L(DARK,.4,-5,-5,-2.4,1.8);L(DARK,.4,5,-5,2.4,1.8);O(AW,0,-1.6,3.4,.45);O(GLASS,0,-3,1.6,.25);
 g.save();g.globalAlpha=.3;O('#4d5560',0,-.6,6,0);g.restore();const pa=T*30;L(DARK,.5,-6*cos(pa),-.6-6*sin(pa),6*cos(pa),-.6+6*sin(pa));O('#d8dce0',0,-.6,.9,.3);
 strut(-3,1.6,4.4);strut(3,1.6,4.4);wheel(-3.4,4.4,1.1);wheel(3.4,4.4,1.1);g.restore()}
/* airfoil section, chord 30, leading edge left (air comes from the left). o: aoa, sym, flap, slat, slot, spoiler, stall, thick */
function foilPts(o){const t=o.thick||.13,c=o.sym?0:.05,up=[],lo=[];for(let i=0;i<=30;i++){const xx=i/30,yt=5*t*(.2969*Math.sqrt(xx)-.126*xx-.3516*xx*xx+.2843*xx*xx*xx-.1036*Math.pow(xx,4)),yc=c*4*xx*(1-xx);up.push([-15+30*xx,-(yc+yt)*30]);lo.push([-15+30*xx,-(yc-yt)*30])}return up.concat(lo.reverse())}
function airfoil(x,y,s,o={}){const a=o.aoa||0;
 /* the air: streamlines, faster dots above */
 for(let i=-3;i<=3;i++){if(!i)continue;const y0=i*3.2,pts=[];const SP=o.span||32;for(let k=0;k<=40;k++){const xx=-SP+k*SP/20;let dy=0;const near=exp(-((xx/14)*(xx/14)));dy=(i<0?-1:1)*near*(3.2/(abs(i)+.6))*(o.sym&&!a?1:i<0?1.25:.7);if(xx>14)dy+=(xx-14)*a*.55*(o.stall&&i<0?0:1);const yy=y0+dy-(xx<14?xx*0:0)+xx*(-a*.0);pts.push([x+xx*s,y+(yy+xx*a*.12)*s])}
  g.strokeStyle=i<0?'rgba(31,111,181,.55)':'rgba(31,111,181,.35)';g.lineWidth=.3;g.beginPath();pts.forEach(([px,py],k)=>k?g.lineTo(px,py):g.moveTo(px,py));g.stroke();
  const n=i<0?6:4,sp=i<0?1.6:1;for(let m=0;m<n;m++){const q=((T*.22*sp+m/n)%1),idx=q*40,k0=floor(idx),f=idx-k0;if(k0<40){const [x1,y1]=pts[k0],[x2,y2]=pts[k0+1];O(FLOW,mix(x1,x2,f),mix(y1,y2,f),.38*s,0)}}}
 if(o.stall)for(let k=0;k<4;k++){const q=(T*.3+k/4)%1,cx=x+(2+q*22)*s,cy=y+(-4-q*3)*s;g.strokeStyle='rgba(212,42,32,.7)';g.lineWidth=.35;g.beginPath();g.arc(cx,cy,1.6*s,T*5+k,T*5+k+4.4);g.stroke()}
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);P(HC(o,'foil','#e9edf1'),foilPts(o),.5);
 if(o.flap)rot(9,0,o.flap,()=>P(HC(o,'flap',AR),[[0,-1],[6.6,0],[0,1]],.4));
 if(o.slat)P(HC(o,'slat',AR),[[-16.6,-1.4],[-14.8,-2.8],[-12,-3],[-14.6,-1.8],[-15.6,.4]],.35);
 if(o.slot){g.strokeStyle='#cfeaf9';g.lineWidth=.6;g.beginPath();g.moveTo(-13.6,1.4);g.quadraticCurveTo(-12.6,-1,-11,-3.2);g.stroke()}
 if(o.spoiler)rot(1,-2.9,-.6,()=>P(HC(o,'spoiler',AR),[[0,-.3],[7,-.3],[7,.3],[0,.3]],.3));
 g.restore()}
function vortex(x,y,r,dir=1){for(let k=0;k<3;k++){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.35;g.beginPath();const ph=T*4*dir+k*2.1;for(let u=0;u<=20;u++){const t=u/20,rr=r*(.3+t),an=ph+t*5;const px=x-t*8,py=y+rr*sin(an)*.45;u?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}}
function axisLine(x1,y1,x2,y2,c,lab,lx,ly){g.setLineDash([1,.6]);L(c,.45,x1,y1,x2,y2);g.setLineDash([]);if(lab)pill(lab,lx??x2,ly??y2,c,'#fff',1.5)}
function curl(x,y,r,a0,a1,c){g.strokeStyle=c;g.lineWidth=.6;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke();const ex=x+r*cos(a1),ey=y+r*sin(a1),tx=-sin(a1),ty=cos(a1);P(c,[[ex+tx*1.4,ey+ty*1.4],[ex-ty*.8,ey+tx*.8],[ex+ty*.8,ey-tx*.8]],0)}
function forceA(x1,y1,x2,y2,c,lab,lx,ly){arrowR(x1,y1,x2,y2,c,.8);if(lab)pill(lab,lx??x2,ly??y2,c,'#fff',1.5)}
function birdApron(){BX('#a3a8ad',-80,-60,240,130,0);for(let k=0;k<12;k++)BX('#ffcf24',-60+k*12,45,6,.6,0);L('#ffcf24',.6,-80,9,160,9);for(let k=0;k<20;k++)BX('#9aa0a6',-70+k*9,-60,.3,130,0)}
function pedals(x,y,s,push){/* rudder pedals seen from the pilot's seat */g.save();g.translate(x,y);g.scale(s,s);BX('#3b3f48',-12,4,24,3,.4);for(const sd of[-1,1]){const dn=push===sd?1.6:0;L(DARK,.8,sd*5,4,sd*5,-2+dn);RR(push===sd?HI:'#5f6873',sd*5-2.6,-4+dn,5.2,3,.6,.4);txt(sd<0?'LEFT':'RIGHT',sd*5,9,1.6,DARK)}g.restore()}
function stick(x,y,s,dx,dy){/* control column: dx side, dy back (+) */g.save();g.translate(x,y);g.scale(s,s);RR('#3b3f48',-5,6,10,2.4,.6,.4);L(DARK,1.2,0,6,dx*3,-6+dy*2.4);RR('#14161c',dx*3-3,-7+dy*2.4,6,1.6,.6,.3);g.restore()}
function fan(x,y,s,on=1){g.save();g.translate(x,y);g.scale(s,s);RR('#5f6873',-1,4,2,8,.4,.35);RR('#3b3f48',-5,11.4,10,2,.6,.35);g.strokeStyle=DARK;g.lineWidth=.45;g.beginPath();g.arc(0,0,5.4,0,TAU);g.stroke();
 for(let k=0;k<3;k++){const a=T*(on?14:0)+k*TAU/3;P('#a9d3ec',[[0,0],[4.6*cos(a-.3),4.6*sin(a-.3)],[4.6*cos(a+.3),4.6*sin(a+.3)]],.3)}O('#5f6873',0,0,1,.3);g.restore()}
function balloon(x,y,c){g.save();g.beginPath();g.ellipse(x,y,3.2,4,0,0,TAU);g.fillStyle=c;g.fill();g.strokeStyle=K;g.lineWidth=.4;g.stroke();g.restore();O('#fff',x-1.2,y-1.6,.6,0)}
function airDots(x1,y1,x2,y2,n=5,sp=1){for(let m=0;m<n;m++){const q=((T*.4*sp+m/n)%1);O(FLOW,mix(x1,x2,q),mix(y1,y2,q),.4,0)}}
