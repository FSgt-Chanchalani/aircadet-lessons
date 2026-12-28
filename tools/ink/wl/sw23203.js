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

/* ---------- the lake ---------- */
function cloud(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.ellipse(0,0,7,2.6,0,0,TAU);g.ellipse(-3.4,-1.6,3.4,2.6,0,0,TAU);g.ellipse(2.2,-2.4,3.8,3,0,0,TAU);g.fillStyle='rgba(255,255,255,.92)';g.fill();g.strokeStyle='rgba(20,22,28,.35)';g.lineWidth=.3;g.stroke();g.restore()}
function pine(x,y,h,c='#2f6b45'){L('#5a3a22',.5,x,y,x,y-h*.2);for(let k=0;k<3;k++){const yy=y-h*.18-k*h*.26,w=h*(.3-k*.07);P(c,[[x-w,yy],[x+w,yy],[x,yy-h*.42]],.25)}}
function ridge(y0,amp,c,seed,snow){g.beginPath();g.moveTo(-220,y0);for(let x=-220;x<=520;x+=14){const h=amp*(.45+.55*R(seed+floor((x+220)/14)));g.lineTo(x,y0-h)}g.lineTo(520,y0);g.closePath();ink(c,.35);
 if(snow)for(let x=-220;x<=520;x+=14){const h=amp*(.45+.55*R(seed+floor((x+220)/14)));if(h>amp*.82)P('#f4f7fa',[[x-2.4,y0-h+3],[x,y0-h],[x+2.4,y0-h+3]],.2)}}
function lake(){const m=md(),dw=m==='dawn',dk=m==='dusk';
 const sky=dw?['#f3b98c','#f9dcb8','#d7ecf6']:dk?['#2c3a64','#b8708a','#f2b37a']:['#7fc2ee','#bfe3f8','#e6f4fb'];
 BX(lg(0,-80,0,26,...sky),-320,-160,960,192,0);
 /* sun or moon */ if(dw){O('rgba(255,236,170,.5)',-6,10,12,0);O('#ffd36b',-6,10,6.5,.4)}else if(dk){O('rgba(255,190,120,.45)',70,14,13,0);O('#ffb35a',70,14,7,.4)}else{O('rgba(255,250,210,.6)',-60,-48,10,0);O('#ffe58a',-60,-48,5.5,.4)}
 for(let k=0;k<12;k++){const sp=.9+(k%3)*.35,x=((k*71+T*sp)%740)-220,y=-58+(k%5)*7;cloud(x,y,.9+(k%4)*.25)}
 ridge(24,30,dk?'#4c5478':'#93a7bd',3,1);ridge(26,18,dk?'#3c4566':'#7d94aa',17,0);
 for(let x=-220;x<520;x+=5.5)pine(x+R(x)*2,30.4,6+R(x+5)*5,dk?'#24423a':'#2f6b45');
 const wt=dk?['#5a5f8a','#2f3a5c']:dw?['#9cc8e0','#5a9cc8']:['#6bb4e6','#3f8fc8'];BX(lg(0,30,0,90,...wt),-320,30,960,120,0);
 for(let k=0;k<70;k++){const x=((k*37+T*1.2*(1+k%2))%740)-220,y=31.5+(k%9)*3.4;L('rgba(255,255,255,.55)',.25,x,y,x+2.6+(k%3),y)}
 /* gulls */ for(let k=0;k<5;k++){const x=((k*97+T*4)%600)-160,y=-34+(k%3)*6+sin(T*2+k)*1.2,f=sin(T*6+k)*.9;L(DK,.3,x-2,y-f,x,y,x+2,y-f)}
 /* the beach */ P('#e8d3a0',[[-320,30.5],[-44,30.5],[-30,150],[-320,150]],.4);for(let k=0;k<40;k++)O('#d2b981',-210+R(k)*168,34+R(k+9)*24,.35,0);
 for(let k=0;k<9;k++)pine(-206+k*18+R(k)*6,31,12+R(k+3)*6,dk?'#24423a':'#2c6040');
 cabin(-98,31.2);if(at('end'))mower(-62,40);
 dock()}
function cabin(x,y){/* the squadron's lakeside cabin: log walls, a porch and a smoking chimney */
 BX('#9a6a3e',x,y-15,32,15,.45);for(let k=0;k<6;k++)L('#7a5030',.3,x,y-2.5*k-1.2,x+32,y-2.5*k-1.2);P('#5a3a28',[[x-3,y-15],[x+16,y-25],[x+35,y-15]],.45);
 BX('#7a5030',x+24,y-27,3.5,7,.35);for(let k=0;k<4;k++){const q=(T*.25+k/4)%1;al(1-q,()=>O('rgba(230,232,236,.8)',x+25.7+q*5,y-29-q*10,1+q*2.2,0))}
 BX(GLS,x+4,y-11,6,5,.35);L(DK,.25,x+7,y-11,x+7,y-6);BX(GLS,x+21,y-11,6,5,.35);BX('#5a3a22',x+13,y-11,5,11,.35);O(YEL,x+17,y-5,.35,0)}
function mower(x,y){/* a push lawn mower: another four-stroke engine */BX('#2f8a3a',x-4,y-3,8,3,.35);O(DK,x-3,y,1.2,.3);O(DK,x+3,y,1.2,.3);BX('#d42a20',x-1.6,y-5,3.2,2,.3);L(DK,.45,x-3,y-3,x-7,y-10);L(DK,.6,x-8,y-10.5,x-6,y-9.5)}
function dock(){P(WOOD,[[-40,26],[126,26],[128,29],[-42,29]],.45);for(let k=0;k<34;k++){const x=-38+k*4.8;L('rgba(60,35,15,.45)',.2,x,26,x+.4,29)}
 for(let k=0;k<12;k++){const x=-38+k*15;BX(WOOD2,x,29,1.8,7,.3)}
 /* fuel drums, rope, life ring */ for(let k=0;k<2;k++){const x=-32+k*6;BX('#d42a20',x,19.5,5,6.5,.4);L('#8a1810',.3,x,21.6,x+5,21.6);L('#8a1810',.3,x,23.8,x+5,23.8)}
 O('#fff',-14,24,2.6,.4);O(WOOD,-14,24,1.3,.3);for(let k=0;k<4;k++){g.save();g.translate(-14,24);g.rotate(k*PI/2+.4);BX('#d42a20',1.4,-.5,1.2,1,0);g.restore()}
}
function loon(x,y){P(DK,[[x-3,y],[x+2.4,y],[x+3.4,y-1.4],[x-1,y-1.6]],.25);O(DK,x+3.2,y-2.4,1,.2);P(DK,[[x+4,y-2.6],[x+5.6,y-2.2],[x+4,y-2]],0);for(let k=0;k<4;k++)O('#fff',x-1.6+k*1.1,y-.9,.22,0);L('rgba(255,255,255,.6)',.25,x-5,y+.6,x+4,y+.6)}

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

/* ---------- people ---------- */
function seated(x,y,s,o){/* a cadet sitting on an upturned crate, no cap */BX(WOOD,x-6*s,y-6*s,12*s,6*s,.4);L(WOOD2,.3,x-6*s,y-3*s,x+6*s,y-3*s);
 g.save();g.beginPath();g.rect(x-30,y-80,60,80-6*s-.2);g.clip();cad(x,y-6*s+13*s,s,o);g.restore();
 const lg_='#26406e';limb(lg_,3.4*s,x-2.2*s,y-6.4*s,x-4.6*s,y-3.6*s,x-4.6*s,y-.4);limb(lg_,3.4*s,x+2.2*s,y-6.4*s,x+4.6*s,y-3.6*s,x+4.6*s,y-.4);O(K,x-5.2*s,y-.3,2.2*s,0,1.1*s);O(K,x+5.2*s,y-.3,2.2*s,0,1.1*s)}
function team(st,run){/* six cadets on the beach act out the engine */
 const ph=run?floor(T*.9)%4:-1;const k=ph;
 const cr=-132,iv=-114,pi=-96,sk=-81,ev=-64,cm=-45,fy=50,by=42;
 const open=(who)=>run&&((who==='iv'&&k===0)||(who==='ev'&&k===3));
 const up=run?(k===0||k===2?((T*.9)%1):1-((T*.9)%1)):0;const ph2=run?(T*.9)%1:0;
 const hy=-14-up*30;
 /* back row: the two valves */
 cad(iv,by,.72,kc(open('iv')?'grin':'smile',[.6,0],2,{L:open('iv')?[-15,-27]:undefined,R:open('iv')?[15,-27]:undefined}));
 cad(ev,by,.72,kc(open('ev')?'grin':'smile',[-.6,0],4,{L:open('ev')?[-15,-27]:undefined,R:open('ev')?[15,-27]:undefined,long:true}));
 /* front row */
 cad(cr,fy,.82,kc(run?'talk':'smile',[1,0],1,{R:run?[10,-30]:undefined}));
 seated(pi,fy,.82,kc('smile',[0,-.4],3,{L:[-6.4,hy],R:[6.4,hy],long:true}));
 const clap=run&&k===1&&ph2>.7&&ph2<.95;cad(sk,fy,.82,kc(clap?'grin':'smile',[-1,-.4],0,{L:clap?[-17,-38]:[-9,-30],R:clap?[-15.5,-39]:[6.4,-11.6]}));
 const tgt=k===0?[-9,-38]:k===3?[-6,-40]:undefined;cad(cm,fy,.82,kc('smile',[-1,0],2,{L:run&&tgt?tgt:undefined}));
 if(clap){for(let j=0;j<6;j++){const b=j*TAU/6+T*8;L(YEL,.4,sk-13.4,fy-31.6,sk-13.4+cos(b)*2.8,fy-31.6+sin(b)*2.8)}}
 return {cr,iv,pi,sk,ev,cm,fy,by,k}}

/* ---------- the scenes ---------- */
function wedge(){const ny0=PLY-22*PS,ny1=PLY-11*PS,nx=NOSE-6*PS;g.save();g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.moveTo(nx,ny0);g.lineTo(PX0-4,PY0-4);g.lineTo(PX0-4,PY1+4);g.lineTo(nx,ny1);g.closePath();g.fill();g.setLineDash([1.2,1]);L('rgba(20,22,28,.55)',.35,nx,ny0,PX0-4,PY0-4);L('rgba(20,22,28,.55)',.35,nx,ny1,PX0-4,PY1+4);g.setLineDash([]);g.restore()}
function scene(){const s=S_();lake();
 const flying=at('why','rep');
 if(!flying){floatplane(NOSE,PLY,PS,{open:at('tune','q3'),sp:at('title','end')?1.2:at('tune','q3','q4')?6:0});if(!at('tune','q3'))wedge()}
 loon(132+sin(T*.15)*8,44);
 /* --- the engine panel: which slow-motion stroke? --- */
 let A=ANG(T*1.5),o={c:{}},feat=-1,fk=-1;
 const F={intake:[0,0],comp:[1,1],power:[3,2],exh:[2,3]};
 if(F[CURID]){[feat,fk]=F[CURID];const a=warp(fk,.8);A=ANG(a-feat*PI)}
 if(at('cyc')){if(s>0){fk=s-1;feat=0;A=ANG(warp(fk,.8))}else A=ANG(T*1.2)}
 if(at('updown'))A=ANG(T*1.1);
 if(at('cam','q2'))A=ANG(T*1.1);
 if(at('table')){A=ANG(warp(0,.8))}
 if(at('spark')){const p=(T*.12)%1,a=1.35*PI+p*1.05*PI;A=ANG(a-PI);feat=1}
 if(at('late')){const a=warp(2,.55)+PI*0;A=ANG(a-2*PI);o.c[2]={late:true,sparkAt:2*PI+.7,smoke:false}}
 if(at('back')){feat=1;if(s>=1){const p=(T*.3)%1,a=.15*PI+p*.75*PI;A=ANG(a-PI);o.c[1]={sparkAt:.45*PI,burned:s>=2}}else A=ANG(T*1.1)}
 if(at('intake'))o.air=true,o.flow=true;if(at('cam')){o.gears=s>=1;for(let c=0;c<4;c++)o.c[c]={hl:s>=3?'cam':''}}
 if(at('tune')||at('q3'))o.mag=true;if(at('rep','q1'))o.fast=false;
 if(at('updown')&&s>=2)o.c[2]={hl:'crank'};
 engine(A,o);
 const X0=EX[0];
 /* --- labels per slide --- */
 if(at('cyc')){const st=cylState(A[0]);lab(SN[st.k],X0,-37,SC[st.k],3.2,SF[st.k]);if(s===0)lab('ONE CYCLE = FOUR STROKES',X0+10,52.6,'#1d3f7a',2.2)}
 if(F[CURID]){const X=EX[feat],st=cylState(A[feat]),on=st.k===fk;lab(SN[fk]+' STROKE',X,-37,on?SC[fk]:'#8d97a3',3.2,on?SF[fk]:'#fff');
  if(on&&s>=1){if(fk===0)lab('INTAKE VALVE OPEN',X-12,-31.4,'#3a9a4a',2.3);if(fk===3)lab('EXHAUST VALVE OPEN',X+8,-31.4,'#b5452f',2.3);if(fk===1||fk===2)lab('BOTH VALVES CLOSED',X,-31.4,'#1d3f7a',2.3)}
  if(on&&s>=2){const dn=fk===0||fk===2;const y0=dn?st.pT-5:st.pT-1,y1=dn?st.pT-1:st.pT-5;if(fk!==2||s>=3)arrow(X+5.6,y0,X+5.6,y1,'#ffcf24',.7);
   if(fk===2&&s>=2&&s<3)lab('SPARK',X-14,10.4,'#d42a20',2.2)}
  if(fk===2&&s>=3)lab('GAS EXPANDS',X,52.6,'#d42a20',2.2)}
 if(at('updown')){const st=cylState(A[2]);const X=EX[2],dn=st.k%2===0;arrow(X+5.6,dn?st.pT-5:st.pT-1,X+5.6,dn?st.pT-1:st.pT-5,'#ffcf24',.7);lab(dn?'DOWN':'UP',X-19.6,14,'#1d3f7a',2.4);
  if(s>=1)lab('STROKE '+(st.k+1)+' OF 4',X,-1.6,SC[st.k],2.4,SF[st.k]);
  if(s>=2){const turn=st.a<TAU?1:2;lab('CRANKSHAFT TURN '+turn+' OF 2',X+10,52.6,'#d42a20',2.2);const sw=(st.a%TAU);g.strokeStyle='#ffcf24';g.lineWidth=.6;g.beginPath();g.arc(X,CYY,9.2,-PI/2,-PI/2+sw);g.stroke()}}
 if(at('cam')){if(s>=1)lab('CRANKSHAFT',GX-14,48.6,'#1d3f7a',2.2);if(s>=2)lab('GEARS',GX-15,12,'#d42a20',2.2);if(s>=2)lab('CAMSHAFT',GX,-30.6,'#2f8a3a',2.2);if(s>=3)lab('CAM PUSHES THE VALVE',EX[3]-4,-31.4,'#1f6fb5',2.1);if(s<1)lab('VALVE MECHANISM',GX-10,-31.4,'#1d3f7a',2.2)}
 if(at('spark')){const X1=EX[1],st=cylState(A[1]);const rising=st.k===1;lab(rising?'COMPRESSION: PISTON RISING':'POWER STROKE',X1,-37,rising?'#2f8a3a':'#d42a20',2.8);if(s>=1)lab('BURNING TAKES TIME',X1+2,-31.4,'#1d3f7a',2.2);if(s>=2&&st.a>TAU-.4&&st.a<TAU+.25)lab('SPARK',X1-14,10.4,'#d42a20',2.2)}
 if(at('late')){const X=EX[2],st=cylState(A[2]);lab(st.k===2&&st.a<2*PI+1.2?'LATE SPARK':st.k===2?'NOT ALL BURNED':SN[st.k],X,-37,st.k===2?'#d42a20':'#8d97a3',3);if(s>=2&&st.k===3)lab('BLUE SMOKE',X+30,-25,'#2f4fb5',2.4)}
 if(at('back')&&s>=1){const X=EX[1],st=cylState(A[1]);const bang=st.a>.45*PI&&st.a<.7*PI;lab('INTAKE VALVE OPEN',X-10,-37,'#3a9a4a',2.4);
  if(bang){for(let j=0;j<10;j++){const b=j*TAU/10;L(j%2?'#ffcf24':'#d42a20',.7,X-12,-27,X-12+cos(b)*6,-27+sin(b)*5)}O('rgba(255,160,60,.6)',X-12,-25,5,0);lab('BACKFIRE',X-12,-31,'#d42a20',2.8)}
  if(s>=2)lab('VALVE BURNED',X+16,-31,'#2a1a12',2.2)}
 if(at('table')){for(let c=0;c<4;c++){const X=EX[c],st=cylState(A[c]),on=st.k===c&&s>c;al(on||s<=c?1:.55,()=>lab(SN[c],X+2,-37,SC[c],2.8,SF[c]));
   if(s>c){const t=c===0?'IN OPEN':c===3?'EX OPEN':'BOTH SHUT';lab(t,X+2,52.6,c===0?'#3a9a4a':c===3?'#b5452f':'#1d3f7a',2.6)}}}
 if(at('q1'))lab('FOUR CYLINDERS, FOUR STROKES',265,-37,'#1d3f7a',2.6);
 if(at('q2')){lab('CAMSHAFT AND GEARS',300,-37,'#2f8a3a',2.6)}
 /* --- lake scenes --- */
 if(at('why')){const p=(T*.07)%1,x=30+p*150,lift=max(0,p-.55),y=58-lift*90,tl=-lift*.5;floatplane(x,y,1.05,{sp:8,spray:lift<.08,tilt:tl});lab('THE ENGINE TURNS THE PROPELLER',70,-30,'#1d3f7a',2.6)}
 if(at('rep')){const x=20+sin(T*.3)*6,y=-12+cos(T*.25)*3;floatplane(x,y,1.1,{sp:9,tilt:-.14});if(s>=1)lab('THOUSANDS OF TIMES A MINUTE',22,-46,'#1d3f7a',2.4);if(s>=2)lab('CRANKSHAFT TURNS THE PROPELLER',24,12,'#d42a20',2.4)}
 if(at('tune','q3')){const tx=117,ty=26;const fl=(T*3)%1<.18;cad(tx,ty,.62,kc('smile',[-1,0],1,{R:[-11,-24],L:[-9,-20],c:'#1d3f7a',hold(){}}));
  /* timing light and meter */g.save();g.translate(tx-7.4,ty-16);BX('#2a2f36',-3.6,-1.4,5,2.8,.3);BX('#ffcf24',-4.4,-1,1,2,.2);g.restore();
  if(fl){g.save();g.fillStyle='rgba(255,240,150,.45)';g.beginPath();g.moveTo(tx-12,ty-16);g.lineTo(NOSE-7*PS,PLY-19*PS);g.lineTo(NOSE-7*PS,PLY-13*PS);g.closePath();g.fill();g.restore()}
  RR('#2a2f36',tx+2,ty-12,7,5,.6,.3);BX('#9fe0a0',tx+3,ty-11,5,3,.2);L('#1f5a2a',.25,tx+3.4,ty-9.4,tx+4.6,ty-10.4,tx+5.6,ty-9,tx+7.4,ty-10.2);
  if(at('tune')){if(s>=1)lab('GEARS: ROUGH TIMING',NOSE-8,-10,'#d42a20',2.3);if(s>=2)lab('ELECTRONIC TOOLS',tx+2,-14,'#1d3f7a',2.3)}}
 if(at('act','rules')){const P6=team(s,at('rules'));
  if(at('act')){const R6=[['CRANKSHAFT',P6.cr,P6.fy],['INTAKE VALVE',P6.iv,P6.by],['PISTON',P6.pi,P6.fy],['SPARK PLUG',P6.sk,P6.fy],['EXHAUST VALVE',P6.ev,P6.by],['CAMSHAFT',P6.cm,P6.fy]];
   R6.forEach(([t,x,y],i)=>{if(s>i){lab(t,x,y+3,['#1d3f7a','#3a9a4a','#1f6fb5','#d42a20','#b5452f','#2f8a3a'][i],2.3)}})}
  else{const k=P6.k;bubble(SN[k]+'!',P6.cr+6,P6.fy-41.5,2.3/FS());if(s>=4)lab('FASTER, UNTIL A MISTAKE',-88,-6,'#d42a20',2.3)}}
 if(at('end')){const bx=-24+sin(T*.6)*.4;/* a moored boat */P('#f4f4f4',[[bx-10,35],[bx+8,35],[bx+5,39],[bx-8,39]],.4);L('#1f6fb5',.5,bx-9,36.4,bx+7,36.4);BX('#d42a20',bx-9.6,33,2,3,.3);L(DK,.3,bx-8.6,33,bx-8.6,31.2);
  /* a car on the shore road */const cx_=-150+((T*3)%60);BX('#1f6fb5',cx_-5,26.6,10,2.8,.35);P('#1f6fb5',[[cx_-3,26.6],[cx_-1.6,24.6],[cx_+2.4,24.6],[cx_+3.6,26.6]],.35);O(DK,cx_-3,29.4,.9,.25);O(DK,cx_+3,29.4,.9,.25)}
}
function frost(){const f=FIT[CURID];if(g.canvas.width<g.canvas.height)return;if(!f||!at('cyc','updown','intake','comp','power','exh','cam','spark','late','back'))return;const [k,cx,cy]=f,X=v=>cx+(v-12)/k,Y=v=>cy+(v-8)/k;
 g.fillStyle=lg(X(-40),0,X(-22),0,'rgba(232,245,252,.9)','rgba(232,245,252,0)');g.fillRect(X(-140),Y(-90),X(-22)-X(-140),Y(90)-Y(-90))}
const VIEWS={x:()=>{scene();frost();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const ORDERS=['title','why','cyc','updown','intake','comp','power','exh','rep','q1','cam','q2','spark','late','tune','q3','back','table','q4','act','rules','end'];
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene();frost()}}});
const FIT={title:fitR([-12,-30,114,44]),why:fitR([-10,-40,130,62]),cyc:fitR([158,-40,222,56]),updown:fitR([236,-40,296,56]),intake:fitR([156,-42,214,56]),comp:fitR([200,-42,258,56]),
 power:fitR([284,-42,378,58]),exh:fitR([236,-42,300,56]),rep:fitR([-24,-50,76,18]),q1:fitR([148,-52,382,62]),cam:fitR([286,-36,360,58]),q2:fitR([148,-52,382,62]),
 spark:fitR([198,-40,258,52]),late:fitR([240,-42,306,56]),tune:fitR([66,-22,128,34]),q3:fitR([14,-30,132,40]),back:fitR([200,-42,256,56]),table:fitR([160,-42,330,58]),
 q4:fitR([-22,-30,122,46]),act:fitR([-140,4,-36,57]),rules:fitR([-140,0,-36,57]),end:fitR([-112,-34,128,52])};
const MOOD={title:'eve',end:'evening'};
