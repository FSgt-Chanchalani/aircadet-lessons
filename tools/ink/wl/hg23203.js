/* ===== EO M232.03: a floatplane at a northern lake dock; its cowling is cut open on a four-cylinder engine ===== */
const DEFFIT=[1,200,10];
const WLY=30,NOSE=100,PS=1.3,PLY=32;          /* waterline, plane nose x, plane scale, plane waterline */
const EX=[190,228,266,304],CYY=34,CR=6,CL=16,GX=342,HUBX=366;   /* cylinders, crankshaft, gear train, propeller hub */
const PX0=152,PX1=378,PY0=-48,PY1=58;          /* the cut-open cowling panel */
const SC=['#1f6fb5','#2f8a3a','#d42a20','#e2a83a'],SN=['INTAKE','COMPRESSION','POWER','EXHAUST'],SF=['#fff','#fff','#fff','#14161c'];
const STL='#9aa3ad',STL2='#7d8792',DK='#2a2f36',BAY='#26314a',COWL='#d42a20',GLS='#bfe0f2',WOOD='#b48a5a',WOOD2='#8a6238';
let CURID='title';
const at=(...ids)=>ids.includes(CURID),S_=()=>W.ST;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const FS=()=>(FIT[CURID]||[1])[0];
function lab(t,x,y,c='#1d3f7a',z=2.5,fg='#fff'){pill(t,x,y,c,fg,z/FS())}
function arrow(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3.2,y2-sin(a-.5)*w*3.2],[x2-cos(a+.5)*w*3.2,y2-sin(a+.5)*w*3.2]],.25)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const md=()=>at('title')?'dawn':at('end')?'dusk':'day';

function cloud(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.ellipse(0,0,7,2.6,0,0,TAU);g.ellipse(-3.4,-1.6,3.4,2.6,0,0,TAU);g.ellipse(2.2,-2.4,3.8,3,0,0,TAU);g.fillStyle='rgba(255,255,255,.92)';g.fill();g.strokeStyle='rgba(20,22,28,.35)';g.lineWidth=.3;g.stroke();g.restore()}
function pine(x,y,h,c='#2f6b45'){L('#5a3a22',.5,x,y,x,y-h*.2);for(let k=0;k<3;k++){const yy=y-h*.18-k*h*.26,w=h*(.3-k*.07);P(c,[[x-w,yy],[x+w,yy],[x,yy-h*.42]],.25)}}
/* ---------- the floatplane (nose to the right, local y 0 = waterline) ---------- */
function prop(x,y,len,ang,blur){if(blur){al(.35,()=>O('#4d5560',x,y,.9,0,len))}const l=len*cos(ang);L(DK,1.1,x,y-l,x,y+l);O(YEL,x,y-l,.5,0);O(YEL,x,y+l,.5,0)}
function floatplane(x,y,s,o={}){g.save();g.translate(x,y);g.rotate(o.tilt||0);g.scale(s,s);const sp=o.sp===undefined?3:o.sp;
 if(o.spray)for(let k=0;k<10;k++){const q=(T*1.6+k/10)%1;al(1-q,()=>O('rgba(255,255,255,.9)',-12-q*30,-1-q*3*sin(k),.8+q*1.8,0))}
 /* floats and struts */ L(DK,.6,-36,-4.5,-34,-11.4);L(DK,.6,-14,-4.5,-12,-11.2);L(DK,.4,-36,-4.5,-12,-11.2);
 P('#efe8d6',[[-52,-4.6],[-6,-4.6],[-.5,-3.2],[-3,-1],[-12,.8],[-50,.6],[-53,-2.6]],.5);L('rgba(20,22,28,.4)',.3,-24,-4.4,-24,.7);L('#d42a20',.5,-50,-3.2,-5,-3.4);
 /* fuselage */ P('#f4f4f4',[[0,-20],[-2,-21.6],[-10,-22],[-14,-25],[-31,-25],[-39,-22],[-62,-19.6],[-64.5,-17],[-62,-15.6],[-38,-12.2],[-10,-11],[-2,-12],[0,-14]],.6);
 P('#1f6fb5',[[-10,-17.4],[-62.4,-18.2],[-63,-16.6],[-10,-15.6]],0);
 P(GLS,[[-13.6,-24.3],[-17.4,-24.3],[-17.4,-18.6],[-11,-18.6]],.35);BX(GLS,-29.5,-24.2,10.5,5,.35);L('rgba(20,22,28,.5)',.25,-18.8,-24.4,-18.8,-12);
 P('#f4f4f4',[[-56,-19.8],[-64,-31.5],[-68.5,-31.5],[-66.5,-18.4]],.5);P('#d42a20',[[-64,-31.5],[-68.5,-31.5],[-68,-27],[-63.2,-27]],.3);P('#f4f4f4',[[-57,-17.6],[-69,-18.4],[-69,-16.6],[-57,-16.4]],.4);
 RR('#f4f4f4',-35,-27.6,19,2.6,1.2,.5);L('#d42a20',.5,-34,-26.3,-17,-26.3);L(DK,.7,-22,-25.2,-29,-12);
 /* cowling */ P(COWL,[[0,-20],[-2,-21.6],[-10,-22],[-10,-11],[-2,-12],[0,-14]],.6);for(let k=0;k<3;k++)L('rgba(20,22,28,.45)',.25,-8+k*2,-20.5,-8+k*2,-18.6);
 if(o.open){P(DK,[[-9,-20.6],[-2.6,-20.4],[-2.6,-12.8],[-9,-12.2]],.35);for(let k=0;k<3;k++)BX(STL,-8.4+k*2,-19.8,1.5,6,.2);O(YEL,-4,-15,.6,.2);P(COWL,[[-9,-20.6],[-2.6,-20.4],[-3.6,-27],[-9.4,-27.4]],.5)}
 BX(DK,-7,-11.6,2.4,1.6,.3);if(sp>0)for(let k=0;k<4;k++){const q=(T*1.2+k/4)%1;al((1-q)*.7,()=>O('rgba(200,204,210,.8)',-6-q*9,-9.6+q*1.5,.6+q*1.6,0))}
 P(COWL,[[0,-19.4],[2.8,-17],[0,-14.6]],.4);prop(1.4,-17,11.5,T*sp,sp>4);g.restore()}

/* ---------- the engine, cut open ---------- */
const modA=a=>((a%(4*PI))+4*PI)%(4*PI);
function gear(x,y,r,ang,c){g.save();g.translate(x,y);g.rotate(ang);const n=max(8,floor(r*2.2));g.beginPath();for(let k=0;k<n*2;k++){const a=k*PI/n,rr=k%2?r:r+.9;g.lineTo(cos(a)*rr,sin(a)*rr)}g.closePath();ink(c,.35);O('rgba(0,0,0,.18)',0,0,r*.6,0);O(DK,0,0,r*.22,.25);for(let k=0;k<3;k++){const a=k*TAU/3;O('rgba(255,255,255,.25)',cos(a)*r*.45,sin(a)*r*.45,r*.13,0)}g.restore()}
function lobe(x,y,phi,hot){g.beginPath();for(let k=0;k<=40;k++){const t=k/40*TAU,c=cos(t-phi),rr=2.4+2.6*max(0,(c-.707)/.293);g.lineTo(x+cos(t)*rr,y+sin(t)*rr)}g.closePath();ink(hot?'#ffcf24':'#6d7782',.35);O(DK,x,y,.5,0)}
const liftOf=phi=>2.6*max(0,(sin(phi)-.707)/.293);
function cylState(a){a=modA(a);const th=a%TAU,k=floor(a/PI);const pin=CYY-(CR*cos(th)+Math.sqrt(CL*CL-(CR*sin(th))**2));
 const phI=3*PI/4-a/2,phE=2.25*PI-a/2;return {a,th,k,pin,pT:pin-4.5,phI,phE,li:liftOf(phI),le:liftOf(phE)}}
function chamber(X,s,o){const top=2,bot=s.pT,h=bot-top,k=s.k,u=(s.a-k*PI)/PI;
 let fill=['rgba(150,205,240,.55)','rgba(110,180,235,.75)','rgba(255,160,60,.85)','rgba(160,165,175,.6)'][k];
 if(o.late&&k===3)fill='rgba(120,150,230,.7)';BX(fill,X-8,top,16,h,0);
 if(k===2||(o.late&&k===3&&u<.4)){const f=o.late&&k===2?clamp((u-.25)*3):1-u*.6;al(f,()=>{g.save();g.beginPath();g.rect(X-8,top,16,h);g.clip();O('rgba(255,236,120,.9)',X-6.6,4.5,4+u*10,0);O('rgba(255,120,40,.6)',X,top+h*.5,4+u*8,0);g.restore()})}
 const n=k===1?26:18;for(let i=0;i<n;i++){let px=X-7+R(i*3.1)*14,py=top+.8+R(i*7.7)*(h-1.6);
  if(k===0)py=top+.8+((R(i*7.7)+T*.4)%1)*(h-1.6);if(k===3){px=mix(px,X+5,u*.6);py=mix(py,top+1,u*.5)}
  const c=k===2?'rgba(255,250,220,.9)':k===3?(o.late?'#2f4fb5':'#6d737c'):(i%2?'#1f6fb5':'#3a9a4a');if(k!==2||u>.7)O(c,px,py,.42,0)}}
function cylinder(c,a,o={}){const X=EX[c],s=cylState(a),hl=o.hl||'';
 /* barrel with cooling fins */for(let k=0;k<9;k++)RR(hl==='cyl'?'#ffb4a8':STL,X-13,3.6+k*2.9,26,1.5,.6,.3);BX('#c3cad2',X-10,2,20,28,.5);BX('#3b4350',X-8,2,16,28,.3);
 chamber(X,s,o);
 /* piston */RR(hl==='piston'?'#ffcf24':'#d4dae0',X-7.8,s.pT,15.6,9,1,.45);L(DK,.25,X-7.8,s.pT+1.6,X+7.8,s.pT+1.6);L(DK,.25,X-7.8,s.pT+2.8,X+7.8,s.pT+2.8);
 const cx=X+CR*sin(s.th),cy=CYY-CR*cos(s.th);limb(hl==='rod'?'#ffcf24':'#a7b0ba',2.2,X,s.pin,cx,cy);O(DK,X,s.pin,.7,.2);
 /* crank throw */g.save();g.translate(X,CYY);g.rotate(s.th);P(hl==='crank'?'#ffcf24':'#69737e',[[-5.4,1.2],[5.4,1.2],[4,7],[-4,7]],.4);RR(hl==='crank'?'#ffcf24':'#7d8792',-2.2,-CR-1.6,4.4,CR+3,1.4,.35);g.restore();O(DK,cx,cy,1,.25);O('#4d5560',X,CYY,1.6,.35);
 /* head and ports */BX('#7d8792',X-14,-6,28,8,.5);
 P(s.li>.1?'rgba(150,205,240,.95)':'#3b4350',[[X-7.2,2],[X-1.8,2],[X-10.5,-6],[X-13.5,-6]],.3);P(s.le>.1?(o.late?'#7a94e0':'#a9aeb6'):'#3b4350',[[X+1.8,2],[X+7.2,2],[X+14,-1],[X+14,-4.4]],.3);
 /* exhaust stub */P(STL2,[[X+14,-4.6],[X+14,-.8],[X+21.4,-8.6],[X+19,-11.6]],.4);O(DK,X+20.2,-10.1,1.2,.3,.8);
 if(s.le>.1||o.smoke){const bl=o.late;for(let k=0;k<6;k++){const q=(T*1.3+k/6)%1;al((1-q)*.8,()=>O(bl?'rgba(80,120,230,.75)':'rgba(190,195,202,.8)',X+21+q*6,-12-q*12,1+q*2.6,0))}}
 /* valves: intake left (green), exhaust right (red) */[[X-4.5,s.li,'#3a9a4a','iv'],[X+4.5,s.le,'#b5452f','ev']].forEach(([vx,lf,col,id])=>{const hot=hl===id||(o.burned&&id==='iv');
  L(hot?'#ffcf24':'#5c6670',.8,vx,.8+lf,vx,-11.4+lf);for(let k=0;k<5;k++)L('#c9a227',.3,vx-1.1,-6.4-k*.8+lf*.4,vx+1.1,-6.8-k*.8+lf*.4);
  P(o.burned&&id==='iv'?'#2a1a12':hot?'#ffcf24':col,[[vx-3.2,2+lf],[vx+3.2,2+lf],[vx+2,.8+lf],[vx-2,.8+lf]],.35);if(o.burned&&id==='iv'){L('#ff8a3a',.25,vx-1,1.6+lf,vx+.4,2+lf);O('rgba(255,120,40,.5)',vx,1.6+lf,2,0)}});
 /* cam box with the two lobes */BX('#efe6cf',X-12,-19.4,24,13.4,.45);L('rgba(20,22,28,.15)',.2,X-12,-8,X+12,-8);
 L(STL2,1.3,X-12,-14,X+12,-14);lobe(X-4.5,-14,s.phI,hl==='cam'&&s.li>.1);lobe(X+4.5,-14,s.phE,hl==='cam'&&s.le>.1);
 /* intake tube */BX(STL,X-13.5,-22.4,3,16.4,.35);
 /* spark plug on the side, with its lead */L('#1d1f24',.55,X-16,4.6,X-18.6,8,X-18.6,53);BX('#f2f2f2',X-16.6,3.6,5,2,.25);BX('#5c6670',X-11.6,3.1,2.6,3,.25);L(DK,.3,X-9,4.6,X-7.2,4.6);
 const sa=o.sparkAt===undefined?TAU-.35:o.sparkAt,da=s.a-sa;if(o.sparks!==false&&da>-0.02&&da<.22){for(let k=0;k<7;k++){const b=k*TAU/7+T*9;L(YEL,.3,X-6.8,4.6,X-6.8+cos(b)*2.2,4.6+sin(b)*1.8)}O('rgba(255,255,200,.9)',X-6.8,4.6,1.2,0)}
 return s}
function engine(A,o={}){const o2=o.c||{};
 /* panel: the cowling cut open */RR(COWL,PX0-4,PY0-4,PX1-PX0+8,PY1-PY0+8,5,1);for(let k=0;k<22;k++){O('#f4f4f4',PX0-2+k*10.8,PY0-2,.35,.15);O('#f4f4f4',PX0-2+k*10.8,PY1+2,.35,.15)}
 RR(BAY,PX0,PY0,PX1-PX0,PY1-PY0,3,.8);g.save();g.beginPath();g.rect(PX0,PY0,PX1-PX0,PY1-PY0);g.clip();
 for(let x=PX0+14;x<PX1;x+=18){L('#2f3c5a',1.4,x,PY0,x,PY1);for(let y=PY0+4;y<PY1;y+=6)O('#3c4a6a',x,y,.3,0)}
 for(let k=0;k<12;k++){RR('#bfe0f2',PX0+20+k*17,PY0+2.2,8,1.6,.8,.25)}
 for(let k=0;k<14;k++){const q=(T*.06+k/14)%1;al(.4*sin(q*PI),()=>O('#cfe6f7',PX0+12+R(k)*200,PY0+6+q*70,.35,0))}
 BX('#5c6670',PX0,PY0,7,PY1-PY0,.4);for(let y=PY0+3;y<PY1;y+=5)O('#8d97a3',PX0+3.5,y,.4,.15);
 /* oil tank, carburettor, fuel line, air scoop */RR('#c9a227',PX0+9,24,15,24,2,.45);txt('OIL',PX0+16.5,36,2.2,'#5a4200');
 L('#d42a20',.7,PX0+7,-36,PX0+14,-36,PX0+14,-30);BX('#b8c0c9',PX0+9,-30,11,12,.45);BX('#8d97a3',PX0+10.5,-18,8,7,.4);L(DK,.3,PX0+11,-16,PX0+18,-16);
 if(o.air){for(let k=0;k<5;k++){const q=(T*.9+k/5)%1;arrow(PX0+14.5,-3+q*-2+8*(1-q),PX0+14.5,-9+8*(1-q)-q*2,'rgba(191,224,242,'+(1-q)+')',.4)}}
 /* crankcase, crankshaft, intake manifold, camshaft, harness */RR('#a7b0ba',176,27,EX[3]+15-176,19.6,4,.5);for(let k=0;k<4;k++)O('#2d333d',EX[k],CYY,9.6,.3);
 L(STL2,2.6,176,CYY,HUBX,CYY);RR('#8d97a3',PX0+9,-26.6,EX[3]-10-PX0-9,4.6,2,.45);
 if(o.flow)for(let k=0;k<16;k++){const q=(T*.25+k/16)%1;O(k%2?'#1f6fb5':'#3a9a4a',mix(PX0+14,EX[3]-12,q),-24.3+sin(q*40)*.6,.45,0)}
 L('#1d1f24',.6,EX[0]-18.6,53,GX-6,53,GX-6,50);
 const a0=A[0],CA=a0;
 /* gear train: crank gear r5, idlers, cam gear r10 (half speed), magneto gear */
 const gh=o.gears;gear(GX,CYY,5,CA,gh?'#ffcf24':'#8d97a3');gear(GX,20,9,-CA*5/9,gh?'#ffe58a':'#7d8792');gear(GX,3.5,7.5,CA*5/7.5,gh?'#ffe58a':'#7d8792');gear(GX,-14,10,-CA/2,gh?'#ffcf24':'#8d97a3');
 O('#3b4350',GX,44.2,6.2,.4);gear(GX,44,5,-CA,o.mag?'#ffcf24':'#8d97a3');
 L(STL2,1.3,EX[3]+12,-14,GX,-14);for(let c=0;c<3;c++)L(STL2,1.3,EX[c]+12,-14,EX[c+1]-12,-14);
 for(let c=0;c<4;c++){cylinder(c,A[c],o2[c]||{})}
 /* propeller hub */P(COWL,[[HUBX,CYY-4],[HUBX+7,CYY],[HUBX,CYY+4]],.45);prop(HUBX+1,CYY,20,CA,o.fast);
 g.restore()}
/* a smooth slow-motion warp: stroke k of the featured cylinder takes 5 of every 7 seconds */
function warp(k,sp=1){const p=(T*sp/7)%1;return p<5/7?k*PI+PI*sm(p/(5/7)):(k+1)*PI+3*PI*((p-5/7)/(2/7))}
const ANG=a0=>[0,1,2,3].map(c=>a0+c*PI);

