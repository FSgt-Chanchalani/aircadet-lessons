/* ---- blueprint world: the wing-design drawing board, white ink on blueprint blue ---- */
const BPB='#1b4f8f',BPW='#eaf4ff',BPY='#ffd54a',BPR='#ff8a7a';
function bpSheet(){BX(BPB,-80,-60,240,130,0);for(let i=-40;i<=80;i+=2){const b=i%10===0;L(b?'rgba(234,244,255,.16)':'rgba(234,244,255,.07)',b?.2:.12,i,-60,i,70)}for(let j=-60;j<=70;j+=2){const b=j%10===0;L(b?'rgba(234,244,255,.16)':'rgba(234,244,255,.07)',b?.2:.12,-80,j,160,j)}
 g.strokeStyle='rgba(234,244,255,.5)';g.lineWidth=.3;g.strokeRect(6,8,42,40);BX('rgba(234,244,255,.05)',36,43,12,5,0);g.strokeRect(36,43,12,5);L('rgba(234,244,255,.5)',.2,36,45.5,48,45.5);L('rgba(234,244,255,.5)',.2,42,43,42,48)}
function bl(pts,close=1,w=.4,c=BPW,dash){g.strokeStyle=c;g.lineWidth=w;if(dash)g.setLineDash(dash);g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(close)g.closePath();g.stroke();if(dash)g.setLineDash([])}
function bfill(pts,c){g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
function btxt(s,x,y,z=1.5,c=BPW){txt(s,x,y,z,c)}
function dim(x1,y1,x2,y2,lab,c=BPY,off=1.6,tc=BPB){const a=atan2(y2-y1,x2-x1),nx=-sin(a)*off,ny=cos(a)*off;L(c,.25,x1,y1,x1+nx*1.2,y1+ny*1.2);L(c,.25,x2,y2,x2+nx*1.2,y2+ny*1.2);const ax=x1+nx,ay=y1+ny,bx=x2+nx,by=y2+ny;L(c,.3,ax,ay,bx,by);
 for(const [px,py,d] of[[ax,ay,1],[bx,by,-1]])bfill([[px,py],[px+d*cos(a)*1.2-sin(a)*.45,py+d*sin(a)*1.2+cos(a)*.45],[px+d*cos(a)*1.2+sin(a)*.45,py+d*sin(a)*1.2-cos(a)*.45]],c);if(lab)pill(lab,(ax+bx)/2+nx*1.4,(ay+by)/2+ny*1.4,c,tc,1.4)}
function tf(pts,x,y,s,a=0){const c=cos(a),sn=sin(a);return pts.map(([px,py])=>[x+(px*c-py*sn)*s,y+(px*sn+py*c)*s])}
function bpFoil(x,y,s,o={}){const a=o.aoa||0,F=tf(foilPts(o),x,y,s,a);if(o.fill)bfill(F,o.fill);bl(F,1,o.w||.45,o.c||BPW);
 if(o.chord){const A=tf([[-15,0],[15,0]],x,y,s,a);bl(A,0,.3,BPY,[1,.6])}
 if(o.flap){const hx=9,F2=foilPts(o).filter(p=>p[0]>=hx);const R=F2.map(([px,py])=>{const dx=px-hx,dy=py;return [hx+dx*cos(o.flap)-dy*sin(o.flap),dy*cos(o.flap)+dx*sin(o.flap)]});bl(tf(R,x,y,s,a),1,.45,BPY)}
 if(o.slat)bl(tf([[-16.8,-1.2],[-15,-2.8],[-12,-3.1],[-14.4,-1.7],[-15.6,.6]],x,y,s,a),1,.45,BPY);
 if(o.slot)bl(tf([[-13.4,1.6],[-12.6,-.6],[-11,-3]],x,y,s,a),0,.6,BPY);
 if(o.spoil)bl(tf([[1,-2.9],[1+7*cos(-.6),-2.9+7*sin(-.6)]],x,y,s,a),0,.7,BPY);
 if(o.brake)bl(tf([[3,-2.6],[3,-8],[3.6,-8],[3.6,-2.6]],x,y,s,a),1,.45,BPY)}
function bpFlow(x,y,s,o={}){/* thin streamlines with moving dots, turbulent eddies where o.turb starts */const a=o.aoa||0;for(let i=-3;i<=3;i++){if(!i)continue;const pts=[];for(let k=0;k<=30;k++){const xx=-22+k*44/30;let yy=i*3.2+(i<0?-1:1)*exp(-((xx/13)*(xx/13)))*(3.2/(abs(i)+.6));if(xx>14)yy+=(xx-14)*a*.5;pts.push([x+xx*s,y+(yy+xx*a*.1)*s])}
 bl(pts,0,.2,'rgba(234,244,255,.45)');for(let m=0;m<4;m++){const q=((T*.25*(i<0?1.5:1)+m/4)%1),k=floor(q*30),f=q*30-k;if(k<30)O(BPW,mix(pts[k][0],pts[k+1][0],f),mix(pts[k][1],pts[k+1][1],f),.32*s,0)}}
 if(o.turb!==undefined)for(let k=0;k<4;k++){const q=(T*.3+k/4)%1,cx=x+mix(o.turb,15,q)*s,cy=y+(-3.4-q*2)*s;g.strokeStyle=BPR;g.lineWidth=.3;g.beginPath();g.arc(cx,cy,1.3*s,T*5+k,T*5+k+4.4);g.stroke()}}
const PLAN={rect:[[-2,-22],[6,-22],[6,22],[-2,22]],ellipse:null,delta:[[-12,-18],[-8,-18],[9,0],[-8,18],[-12,18]],taper:[[-2,-22],[3,-22],[7,0],[3,22],[-2,22]],glider:[[0,-26],[3,-26],[4,0],[3,26],[0,26]],stubby:[[-4,-12],[6,-12],[6,12],[-4,12]],sweep:[[-10,-22],[-6,-22],[7,-2.6],[7,2.6],[-6,22],[-10,22]]};
function planPts(k){if(k==='ellipse'){const W=[];for(let i=0;i<=24;i++){const t=PI*i/24;W.push([2.5+4.5*sin(t),-22*cos(t)])}for(let i=24;i>=0;i--){const t=PI*i/24;W.push([2.5-4.5*sin(t),-22*cos(t)])}return W}return PLAN[k]}
function bpPlan(x,y,s,k,o={}){/* top view, nose right */const F=[[-22,0],[-16,-1.2],[2,-2.6],[12,-2.4],[18,-1.4],[19.6,0],[18,1.4],[12,2.4],[2,2.6],[-16,1.2]];bl(tf(F,x,y,s),1,.4);bl(tf([[-15,-7.6],[-20,-7.6],[-20,7.6],[-15,7.6]],x,y,s),1,.35);
 const Wp=planPts(k);if(o.hi)bfill(tf(Wp,x,y,s),'rgba(255,213,74,'+(.25+.15*sin(T*4))+')');bl(tf(Wp,x,y,s),1,.5,o.hi?BPY:BPW)}
function bpSide(x,y,s,inc=.06){const F=[[-20,-2.6],[-12,-3.4],[0,-4.6],[5,-5.8],[11,-5.6],[16,-3.6],[19,-1.4],[19,1],[14,2.4],[0,2.4],[-12,.6],[-20,-.4]];bl(tf(F,x,y,s),1,.4);bl(tf([[-15,-3],[-20,-3],[-22.6,-11],[-19.8,-11]],x,y,s),1,.35);
 bl(tf([[-26,0],[24,0]],x,y,s),0,.3,BPW,[1.2,.8]);bpFoil(x+3*s,y-5.4*s,s*.36,{aoa:-inc,chord:1})}
function pencil(x,y,a=-.7){g.save();g.translate(x,y);g.rotate(a);P('#ffcf24',[[0,0],[1.4,-.7],[9,-.7],[9,.7],[1.4,.7]],.25);P('#f3d9b0',[[0,0],[1.4,-.7],[1.4,.7]],.2);O('#14161c',.2,0,.25,0);BX('#e88a8a',9,-.7,1.6,1.4,.2);g.restore()}
function trace(pts,per=4){/* a pencil travelling along a drawn outline */const n=pts.length;let tot=0;const seg=[];for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];const l=hypot(b[0]-a[0],b[1]-a[1]);seg.push(l);tot+=l}let d=((T%per)/per)*tot;for(let i=0;i<n;i++){if(d<=seg[i]){const a=pts[i],b=pts[(i+1)%n],f=d/seg[i];pencil(mix(a[0],b[0],f),mix(a[1],b[1],f));return}d-=seg[i]}}
