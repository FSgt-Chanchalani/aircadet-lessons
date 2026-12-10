const S={};
const cyc=(d,o=0)=>((E+o)%d);
const P18=(x,y,r,k,a=1)=>{al(a);ball(x,y,r)};
const vap=(x,y,r=.95)=>{dot('rgba(255,255,255,.85)',x,y,r*1.3);dot('#1573d6',x,y,r)};

/* the whole water cycle in one view, for the title and the last slide */
function panorama(end){
 if(end){g.save();g.beginPath();g.rect(-200,-120,400,120+GY);g.clip();const cols=['#ff6b5c','#ffb14a','#ffe36b','#7ddc8a','#5cb8ff','#9b86f0'];g.lineWidth=2.3;cols.forEach((c,i)=>{al(.5*smooth(.5,3,E));g.strokeStyle=c;g.beginPath();g.arc(-30,GY+16,64-i*2.2,PI,PI+PI*smooth(.5,4.5,E));g.stroke()});g.restore();al(1)}
 /* mountains */
 [[112,66,46,'#5b6f9c','#46587f'],[78,50,34,'#6b7fa9','#516590']].forEach(([x,H,W,a,b])=>{poly(a,[[x-W,GY+2],[x,GY-H*.8],[x+W,GY+2]]);poly(b,[[x,GY-H*.8],[x+W,GY+2],[x+W*.15,GY+2],[x+W*.08,GY-H*.4]]);poly('#fff',[[x,GY-H*.8],[x-W*.26,GY-H*.59],[x-W*.1,GY-H*.62],[x-W*.02,GY-H*.54],[x+W*.1,GY-H*.63],[x+W*.25,GY-H*.6]])});
 g.save();g.beginPath();for(let x=30;x<=165;x+=5)g.lineTo(x,landL(x)+1.5+sin(x*.3)*.5);g.lineTo(165,GY+200);g.lineTo(30,GY+200);g.fillStyle=lg(0,GY,0,GY+30,css(mc(5)),css(mc(6)));g.fill();g.restore();
 sea(-230,-20,GY+1.2);
 /* beach closes the sea */
 g.fillStyle=lg(0,GY,0,GY+30,css(mc(5)),css(mc(6)));g.beginPath();g.moveTo(-74,GY+200);g.bezierCurveTo(-64,GY+50,-70,GY+16,-40,GY+3);g.quadraticCurveTo(-34,GY+.4,-28,GY);g.lineTo(-20,GY);g.lineTo(-20,GY+200);g.fill();
 for(let i=0;i<34;i++){const q=R[i],f=(q[1]+T*.07)%1;al(sin(PI*f)*.95);vap(-125+q[0]*78+sin(T+i)*1.5+f*14,GY-f*50,.9)}al(1);
 cloud(-104,-20,23,1);cloud(-66,-3,13,3);
 for(let i=0;i<46;i++){const q=R[i+50],f=(q[1]+T*(.75+q[2]*.3))%1,x=-16+q[0]*30;al(.8);line('#a9e2ff',.45,x-f*2,4+f*21,x-f*2-.35,7+f*21)}al(1);
 cloud(-2,3,20,4,1,[[176,188,210],[134,149,180],[84,100,136]]);
 for(let i=0;i<40;i++){const q=R[i+120],f=(q[1]+T*(.14+q[2]*.06))%1,x=96+q[0]*38+sin(T+i)*1.6;al(.95);dot('#fff',x,-24+f*(26+abs(q[0]-.5)*20),.55+q[2]*.4)}al(1);
 cloud(116,-32,23,2);
 tree(12,GY,9,0,mc(7),0);tree(21,GY,12,1,mc(7),0);tree(28,GY,8,1,mc(7),0);house(-14,GY+.3,9,end?.8:.5);
 const a=T*.22;glider(34+cos(a)*30,-2+sin(a*2)*6-6,15,cos(a*2)*-.1,-sin(a)>0?1:-1)}
S.title={z:.62,c:1,dy:-14,m:'dawn',bg:()=>sun(24,GY-6-smooth(0,9,E)*13,9),d:()=>panorama(0)};
S.end={z:.62,c:1,dy:-14,m:'gold',d:()=>panorama(1)};

S.why={m:'day',d(){const f=cyc(14)/14,rx=mix(70,-30,smooth(.05,.55,f)),a=smooth(0,.06,f)*(1-smooth(.92,1,f)),wet=smooth(.34,.5,f)*a;
 sun(-34,-30,6);box('#8b98a5',-50,GY-.2,104,5,1);for(let i=0;i<9;i++)box('#fff',-46+i*11.5,GY+1.9,5.5,.8);
 /* windsock */line('#e8eef4',.8,44,GY,44,4);const ws=sin(T*3)*.8;for(let i=0;i<5;i++)poly(i%2?'#fff':'#ff6a2b',[[44-i*3.2,4.5+i*.35+ws*i*.16],[44-(i+1)*3.2,4.9+i*.35+ws*(i+1)*.16],[44-(i+1)*3.2,8-i*.3+ws*(i+1)*.16],[44-i*3.2,8.6-i*.3+ws*i*.16]]);
 /* tent */poly('#d9772e',[[-48,GY],[-37,GY-15],[-26,GY]]);poly('#b85d1e',[[-37,GY-15],[-26,GY],[-31,GY]]);poly('#3b2a20',[[-41,GY],[-37.4,GY-10],[-34,GY]]);
 glider(9,1+sin(T*.9)*1.5,31,.05+sin(T*.9)*.03);
 cadet(-15,GY,15,{coat:wet>.3?'#ffc91f':0});
 al(a);for(let i=0;i<70;i++){const q=R[i],ff=(q[1]+T*(1.1+q[2]*.4))%1,x=rx-25+q[0]*50,y=-16+ff*44;line('#2577c9',.4,x,y,x-.5,y+3)}
 cloud(rx,-18,30,4,1,[[150,166,186],[112,130,154],[72,90,118]]);al(1)}};

S.humid={m:'day',d(){const t=cyc(17),out=1-smooth(16,17,t);sun(44,-37,4.5);
 ell('#4b7f45',-34,GY+2.2,14.5,3.4);ell('#2f8fd0',-34,GY+2,13,2.6);ell('#7cc4ee',-36,GY+1.5,6,.6);
 sea(-2,130,GY+1);
 const M=[[-34,-8,14,10,7],[26,-12,25,16,58]];M.forEach(([x,y,a,b,n],j)=>{const full=smooth(1,9,t)*out;g.save();g.beginPath();for(let k=0;k<=60;k++){const u=k/60*TAU,r=1+.045*sin(u*3+T*.8+j)+.03*sin(u*5-T*.6);g.lineTo(x+cos(u)*a*r,y+sin(u)*b*r)}g.closePath();g.fillStyle=css(mixc([255,255,255],[70,150,235],full*(j?.75:.16)),.5);g.fill();g.setLineDash([2,1.6]);g.lineWidth=.55;g.strokeStyle='#ffffff';g.stroke();g.setLineDash([]);g.restore();
  for(let i=0;i<n;i++){const q=R[i+j*100],s=1+i/n*8,f=smooth(0,2.8,t-s);if(f<=0)continue;const sa=q[0]*TAU,sr=Math.sqrt(q[1])*.84,tx=x+cos(sa)*a*sr+sin(T*.7+i)*.8,ty=y+sin(sa)*b*sr+cos(T*.6+i*2)*.8,x0=j?6+q[2]*42:-43+q[2]*18;al(smooth(0,.12,f)*out);vap(mix(x0,tx,f)+sin(f*9+i)*1.4*(1-f),mix(GY+1,ty,f),1)}al(1)});
 pill('Pond',-34,GY+9);pill('Ocean',26,GY+9);pill('Air mass',-34,-23);pill('Air mass',22,-33)}};

S.cond={y:HI,m:'air',d(){const t=cyc(12)/12,k=smooth(.2,.58,t)*(1-smooth(.93,1,t)),cx=-6,cy=-5,rd=31;
 cloud(-38,32,26,2,.8);cloud(36,36,28,5,.8);
 g.save();g.beginPath();g.arc(cx,cy,rd,0,TAU);g.fillStyle=rg(cx,cy,rd,css(mixc([255,240,222],[214,238,255],k)),css(mixc([255,214,170],[150,205,245],k)));g.fill();g.clip();
 const D=[[-13,9,9.5],[12,11,8.5],[1,-13,8]];D.forEach((d,i)=>{al(smooth(.45,1,k));ball(cx+d[0],cy+d[1]+sin(T+i)*.6,d[2]*(.5+.5*k),'#9adcff','#2a86e0')});al(1);
 for(let i=0;i<48;i++){const q=R[i],d=D[i%3],n=floor(i/3),a=n*2.4,r=Math.sqrt((n+.5)/16)*d[2]*.78,wx=cx+sin(T*(.5+q[0])*1.6+q[1]*TAU)*rd*(.3+.62*q[2]),wy=cy+cos(T*(.5+q[1])*1.5+q[3]*TAU)*rd*(.3+.62*q[4]);mol(mix(wx,cx+d[0]+cos(a+T*.15)*r,k),mix(wy,cy+d[1]+sin(a+T*.15)*r+sin(T+i%3)*.6,k),mix(1.25,1.05,k),q[0]*6+T*(1-k)*2)}g.restore();
 g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,rd,0,TAU);g.stroke();
 thermo(40,-32,46,mix(.85,.18,k));al(1-smooth(.35,.5,k));pill('Water vapour: gas',cx,33,{z:3.2});al(smooth(.5,.65,k));pill('Water: liquid',cx,33,{z:3.2,bg:'#1573d6',c:'#fff'});al(1)}};

S.subl={y:HI,m:'cool',d(){const t=cyc(13),G=smooth(0,8.5,t)*(1-smooth(12.3,13,t)),cx=0,cy=-9,fr=4+G*19;
 cloud(-40,36,26,1,.5);cloud(42,38,26,3,.5);
 g.fillStyle=rg(cx,cy,36,'rgba(190,235,255,.4)','rgba(190,235,255,0)');g.beginPath();g.arc(cx,cy,36,0,TAU);g.fill();
 for(let i=0;i<44;i++){const q=R[i],f=(q[1]+T*.13)%1,a=q[0]*TAU+f*1.4,r=mix(40,fr*.75,f*f*(3-2*f));al(smooth(0,.2,f)*(1-smooth(.85,1,f)));mol(cx+cos(a)*r,cy+sin(a)*r*.82,1.05,T+i)}al(1);
 flake(cx,cy,fr+.6,T*.06,'rgba(60,150,220,.55)',.13,3);flake(cx,cy,fr,T*.06,'#fff',.07,3);dot('#fff',cx,cy,fr*.09);
 /* gas leaps over liquid */
 const y=35,f=(T*.35)%1;g.setLineDash([1.6,1.4]);g.lineWidth=.8;g.strokeStyle='#86e6ff';g.beginPath();g.moveTo(-24,y-3);g.quadraticCurveTo(2,y-20,28,y-3);g.stroke();g.setLineDash([]);const u=f,qx=(1-u)**2*-24+2*u*(1-u)*2+u*u*28,qy=(1-u)**2*(y-3)+2*u*(1-u)*(y-20)+u*u*(y-3);u>.5?flake(qx,qy,2.3,T,'#fff',.14,1):mol(qx,qy,1.3,T*2);
 pill('Gas',-28,y,{z:3.1});al(.5);pill('Liquid',2,y,{z:3.1});al(1);line('#ff8a5c',.7,-4,y+2,8,y-2);pill('Ice',32,y,{z:3.1})}};

S.dew={m:'meadow',d(){const t=cyc(14),k=smooth(1.5,7,t)*(1-smooth(13,14,t)),sat=smooth(6.6,8,t)*(1-smooth(13,14,t)),tp=mix(20,8,k),H=48,y0=-33,yy=v=>y0+H*(1-v/24)+.6,yd=yy(8),ya=yy(tp);
 for(let i=0;i<9;i++){const q=R[i+9];al(sat*.62);const fx=-30+i*10+sin(T*.3+i)*4,fy=14+q[1]*12;g.fillStyle=rg(fx,fy,17,'rgba(255,255,255,.95)','rgba(255,255,255,0)');g.beginPath();g.arc(fx,fy,17,0,TAU);g.fill()}al(1);
 cloud(16,-29,20,2,sat);
 g.fillStyle=`rgba(255,106,43,${.2*(1-sat)})`;g.fillRect(-30,ya,72,max(0,yd-ya));
 line(heat(tp/24),1,-30,ya,42,ya);g.setLineDash([2,1.5]);line('#1573d6',1,-30,yd,42,yd);g.setLineDash([]);
 pill('Dew point 8 °C',42,yd+4.4,{a:'right',bg:'#1573d6',c:'#fff',z:3});pill(sat>.5?'Saturated':`Air ${Math.round(tp)} °C`,42,ya-4.4,{a:'right',z:3,bg:sat>.5?'#1573d6':'#fff',c:sat>.5?'#fff':'#0f2740'});
 if(sat<.1&&yd-ya>7)arrow(2,ya+1.2,2,yd-1,1.5,'#ff6a2b');
 thermo(-36,y0,H,tp/24,{r:2.2});
 for(let i=0;i<30;i++){const q=R[i+30],x=-24+i*2.6,H2=7+q[0]*8,b=sin(T*1.1+i*.6)*1.3+(q[1]-.5)*5;g.strokeStyle=i%2?'#3f8f48':'#2c7440';g.lineWidth=1.1;g.lineCap='round';g.beginPath();g.moveTo(x,GY+2);g.quadraticCurveTo(x,GY-H2*.5,x+b,GY-H2);g.stroke();if(i%2){al(sat);ball(x+b,GY-H2,1.25*sat)}al(1)}g.lineCap='butt'}};

const RO=Array.from({length:50},(_,i)=>i).sort((a,b)=>R[a+200][0]-R[b+200][0]);
S.rh={y:HI,m:'air',d(){const t=cyc(15),p=t<1.5?0:t<6?mix(0,.5,smooth(1.5,4,t)):t<14?mix(.5,1,smooth(7,10,t)):mix(1,0,smooth(14,15,t)),n=p*50;
 cloud(-46,56,24,3,.8);cloud(44,58,28,0,.8);
 txt(Math.round(p*100)+'%',0,-28,17,'#0f2740',{h:1});
 box('rgba(15,39,64,.14)',-35,-15,72,37,5);box('rgba(255,255,255,.62)',-36,-17,72,37,5);g.strokeStyle='#fff';g.lineWidth=1.2;g.stroke();
 RO.forEach((o,i)=>{const x=-31.5+(o%10)*7,y=-12.5+floor(o/10)*7,a=clamp(n-i);g.lineWidth=.4;g.strokeStyle='rgba(15,39,64,.4)';g.setLineDash([.9,.7]);g.beginPath();g.arc(x,y,2.5,0,TAU);g.stroke();g.setLineDash([]);if(a>0){al(a);ball(x,y+sin(T*1.6+o)*.2-(1-a)*4,2.4)}al(1)});
 const bx=-36;box('rgba(255,255,255,.75)',bx,27,72,3.4,1.7);box('#1573d6',bx,27,max(3.4,72*p),3.4,1.7);txt('0% dry',bx,35,3,0,{a:'left'});txt('100% saturated',36,35,3,0,{a:'right'})}};

/* quick check: a tow plane pulls the banner */
const quiz=m=>({y:HI,c:1,m,d(v){const y=v.sy(wide?.1:.12)+sin(T*.9)*1,x=wide?30:33,k=wide?1:1.1;
 cloud(-72,52,28,1,.8);cloud(70,54,32,4,.8);cloud(76,-22,13,2,.7);cloud(-72,-26,15,5,.7);
 const L=46*k,H=9*k,x1=x-13*k,n=40,W=i=>sin(i*.32-T*4)*(.3+i*.028);line(ink(),.25,x-8*k,y,x1,y);
 g.beginPath();for(let i=0;i<=n;i++)g.lineTo(x1-i/n*L,y-H/2+W(i));g.lineTo(x1-L-3,y-H/4+W(n));g.lineTo(x1-L+.5,y+W(n));g.lineTo(x1-L-3,y+H/4+W(n));for(let i=n;i>=0;i--)g.lineTo(x1-i/n*L,y+H/2+W(i));g.closePath();g.fillStyle='#e2402b';g.fill();
 const s='Quick check',f=6.6*k*ZS;g.save();g.font=`700 ${f}px "Barlow Condensed","Arial Narrow",sans-serif`;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#fff';const tw=g.measureText(s).width/ZS;let cx=x1-L/2-tw/2;for(const ch of s){const cw=g.measureText(ch).width/ZS,i=(x1-cx-cw/2)/L*n;g.save();g.translate(cx,y+W(i)+.4);g.scale(1/ZS,1/ZS);g.fillText(ch,0,0);g.restore();cx+=cw}g.restore();
 glider(x,y,19*k,-.02+sin(T*.9)*.02,1,{prop:1})}});
S.q1=quiz('air');S.q2=quiz('dayD');S.q3=quiz('rain');S.q4=quiz('winter');

S.below={m:'day',d(){const gl=smooth(1,5,E);
 g.fillStyle=lg(0,GY,0,-18,`rgba(255,110,40,${.62*gl})`,`rgba(255,170,90,${.28*gl})`,'rgba(255,190,120,0)');band(-24,GY,g.fillStyle);
 band(-80,-24,'rgba(64,110,200,.3)');g.setLineDash([2,1.6]);line('#fff',.5,-50,-24,56,-24);g.setLineDash([]);
 sun(43,-37,6.5);
 for(let i=0;i<8;i++){const x1=-40+i*10,x0=x1+24,stop=i%4===1,y1=stop?-25:GY;g.lineCap='round';const x2=stop?mix(x0,x1,.2):x1;line('rgba(255,236,150,.55)',1.5,x0+(x0-x1)*.5,-71,x2,y1);const f=(T*.5+i*.13)%1;for(let k=0;k<3;k++){const u=(f+k/3)%1;al(sin(PI*u));dot('#ffb300',mix(x0,x2,u),mix(-38,y1,u),1.1)}al(1);if(stop){al(.5+.4*sin(T*3+i));dot('#ffe58a',x2,y1,2.4);al(1)}}g.lineCap='butt';
 al(gl);g.fillStyle=lg(0,GY,0,GY+9,'rgba(255,90,31,.95)','rgba(255,90,31,0)');band(GY-.1,GY+9,g.fillStyle);
 for(let i=0;i<9;i++)wave(-41+i*10.4,GY,-12,i*.37%1,'#e83a0c',1);al(1);
 tree(34,GY,10,0,mc(7),0);tree(42,GY,13,1,mc(7),0);
 pill('Stratosphere',-49,-34,{a:'left'});pill('Troposphere',-49,-17,{a:'left'});pill('Solar radiation',26,-12,{bg:'#ffd35c'});pill('Terrestrial radiation',-8,GY+6,{bg:'#e83a0c',c:'#fff'})}};

const dayOf=()=>{const th=(cyc(16)/16)*TAU;return{th,d:smooth(-.12,.4,sin(th)),hot:.5+.42*sin(th-.75)}};
S.diur={mf:()=>mm(MD.night,MD.dayD,dayOf().d),d(){const{th,d,hot}=dayOf();
 g.save();g.beginPath();g.rect(-130,-80,260,80+GY);g.clip();al(1);sun(-cos(th)*46,24-sin(th)*56,6);moon(cos(th)*46,24+sin(th)*56,4.6);g.restore();
 al(hot*.75);g.fillStyle=lg(0,GY,0,GY+10,'#ff6a2b','rgba(255,106,43,0)');band(GY,GY+10,g.fillStyle);al(1);
 house(16,GY+.2,15,1-d);tree(30,GY,13,0,mc(7),0);tree(3,GY,8,1,mc(7),0);
 const iy=-14;if(d>.04){al(min(1,d*2));arrow(-32,iy,-32,GY-2,.5+5*d,'#ffd35c')}al(1);const o=2.6+sin(T*3)*.15;arrow(-15,GY-2,-15,iy,o,'#ff6a2b');
 if(d>.3){al(d);pill('Heat in',-32,iy-5,{bg:'#ffd35c'})}al(1);pill('Heat out',-15,iy-5,{bg:'#ff6a2b',c:'#0f2740'});
 thermo(44,-24,38,hot);pill(d>.5?'Day':'Night',44,-32,{z:3.2})}};

const pj=(lo,la,ti)=>{const c=cos(la),X=c*cos(lo),Y=sin(la),Z=c*sin(lo);return[X,-Y*cos(ti)+Z*sin(ti),Y*sin(ti)+Z*cos(ti)]};
const LAND=[[.3,.8,.34],[.8,.5,.3],[.9,.1,.16],[1.5,-.35,.3],[1.4,-.75,.16],[2.9,.85,.26],[3.3,.25,.36],[3.5,-.35,.26],[4,.85,.42],[4.7,.7,.36],[4.6,.25,.2],[5.5,-.45,.24]];
function earth(x,y,r,L){g.fillStyle='rgba(110,180,255,.25)';g.beginPath();g.arc(x,y,r*1.12,0,TAU);g.fill();g.save();g.translate(x,y);
 g.save();g.rotate(.41);line('#fff',r*.07,0,-r*1.5,0,r*1.5);poly('#ff5a4a',[[0,-r*1.5],[r*.42,-r*1.34],[0,-r*1.18]]);
 g.beginPath();g.arc(0,0,r,0,TAU);g.fillStyle='#2376cc';g.fill();g.clip();
 LAND.forEach(([lo,la,s])=>{const q=pj(lo+T*.5,la,.25);if(q[2]<.05)return;g.save();g.translate(q[0]*r,q[1]*r);g.rotate(Math.atan2(q[1],q[0]));g.scale(max(.15,q[2]),1);dot('#57a850',0,0,s*r);g.restore()});ell('#fff',0,-r*.95,r*.42,r*.16);ell('#fff',0,r*1.0,r*.4,r*.12);g.restore();
 g.save();g.beginPath();g.arc(0,0,r,0,TAU);g.clip();g.rotate(L.x<0?PI:0);/* light now comes from +x */g.fillStyle='rgba(3,8,28,.68)';g.beginPath();const m=abs(L.x),lz=L.z;g.arc(0,0,r*1.02,PI/2,PI*1.5);g.ellipse(0,0,max(.01,abs(lz)*r),r*1.02,0,-PI/2,PI/2,lz>0);g.closePath();g.fill();g.restore();g.restore()}
S.seas={y:-700,m:'space',d(){const ph=T*.42,a=PI-(ph-.42*sin(2*ph)),rx=39,ry=13,cy=-6,ex=cos(a)*rx,ez=sin(a),r=8*(1+.16*ez),ey=cy+ez*ry;
 g.setLineDash([1.4,1.6]);g.strokeStyle='rgba(200,220,255,.55)';g.lineWidth=.4;g.beginPath();g.ellipse(0,cy,rx,ry,0,0,TAU);g.stroke();g.setLineDash([]);
 const n=Math.hypot(cos(a),ez),L={x:-cos(a)/n,z:-ez/n};const beam=()=>{const an=Math.atan2(ey-cy,ex),px=-sin(an),py=cos(an);g.fillStyle=lg(0,cy,ex,ey,'rgba(255,220,110,.5)','rgba(255,220,110,.12)');g.beginPath();g.moveTo(px*7,cy+py*7);g.lineTo(ex+px*r,ey+py*r);g.lineTo(ex-px*r,ey-py*r);g.lineTo(-px*7,cy-py*7);g.fill()};
 if(ez<0){beam();earth(ex,ey,r,L);sun(0,cy,8)}else{sun(0,cy,8);beam();earth(ex,ey,r,L)}
 const jn=smooth(.6,.95,-cos(a)),dc=smooth(.6,.95,cos(a));
 al(.82+.18*jn);pill('June to August',-36,23,{z:3,bg:'#ffbd66'});txt('Warm north',-36,30,3,'#ffbd66');al(.82+.18*dc);pill('December to February',33,23,{z:3,bg:'#86e6ff'});txt('Cold north',33,30,3,'#86e6ff');al(1)}};

S.conv={m:'hot',d(){sun(42,-36,5);ell('#8a5a2c',0,GY+3.4,28,4.6);ell('#b06a2e',0,GY+2.8,24,3.3);for(let i=0;i<7;i++)line('#7a4a22',.5,-20+i*6.5,GY+.6,-24+i*8,GY+5.5);
 cloud(0,-28,22+sin(T*.6),2);
 for(const s of[-1,1])for(let i=0;i<42;i++){const q=R[i+(s>0?50:0)],a=(q[0]*TAU+T*.55),k=.74+.34*q[1],x=s*20-s*cos(a)*18*k,y=3-sin(a)*21*k,ht=.5+.5*cos(a+.55);al(.95);dot('rgba(255,255,255,.7)',x,y,1.75);dot(heat(ht),x,y,1.45)}
 al(.9);arrow(0,24,0,-14,4.6,'rgba(255,90,31,.75)');arrow(-44,-10,-44,18,3,'rgba(31,127,232,.75)');arrow(44,-10,44,18,3,'rgba(31,127,232,.75)');al(1);
 const u=(T*.07)%1,ga=T*1.3;al(sin(PI*u)**.5);glider(cos(ga)*11,14-u*30+sin(ga)*2.5,15,-.1,-sin(ga)>0?1:-1);al(1);
 pill('Warm air rises',0,GY+9,{bg:'#ff5a1f',c:'#0f2740'});pill('Cool air sinks',-36,-18);pill('Cool air sinks',36,-18)}};

function advect(cool){
 const sand=['#e2a95a','#a86f33'],ice=['#eef6fd','#a9c8e2'];const[a,b]=cool?[sand,ice]:[ice,sand];
 groundPatch(a[0],a[1],-130,130);g.fillStyle=lg(0,GY,0,GY+26,b[0],b[1]);g.beginPath();g.moveTo(-10,GY+200);g.lineTo(-10,GY+40);g.bezierCurveTo(-20,GY+22,14,GY+12,-5,GY-.1);for(let x=0;x<=130;x+=3)g.lineTo(x,landL(x)-.1);g.lineTo(130,GY+200);g.fill();
 const hx=cool?-28:28;al(.9);for(let i=0;i<5;i++)wave(hx-18+i*9,GY,6,i*.29%1,'#ff5a1f',.8);al(1);
 if(cool){for(let i=0;i<3;i++)tree(20+i*12,GY,9+i%2*4,1,[44,90,104],1)}else{for(let i=0;i<3;i++)tree(-42+i*11,GY,9+i%2*4,1,[44,90,104],1)}
 for(let i=0;i<120;i++){const q=R[i],f=(q[0]+T*(.07+q[2]*.02))%1,x=-54+f*112,lo=q[1],e=smooth(-6+(1-lo)*14,24+(1-lo)*22,x),y=mix(-22,23,lo)-(cool?0:e*5)+sin(T*1.1+i)*1.2;al(smooth(0,.1,f)*(1-smooth(.92,1,f)));dot('rgba(255,255,255,.7)',x,y,1.75);dot(heat(cool?.95-e*.9:.04+e*.92),x,y,1.45)}
 if(cool)for(let i=0;i<6;i++){const fx=14+i*9+sin(T*.4+i)*3;al(.55);g.fillStyle=rg(fx,21,12,'rgba(255,255,255,.95)','rgba(255,255,255,0)');g.beginPath();g.arc(fx,21,12,0,TAU);g.fill()}al(1);
 for(let i=0;i<3;i++){const f=(T*.3+i/3)%1;al(sin(PI*f)*.9);arrow(-34+i*25+f*6,-30,-18+i*25+f*6,-30,2.4,heat(cool?.95-i*.45:.05+i*.45))}al(1);
 const c={bg:'#1573d6',c:'#fff'},t={bg:'#ff5a1f',c:'#0f2740'};pill(cool?'Warm surface':'Cold surface',-28,GY+8,cool?t:c);pill(cool?'Cold surface':'Warm surface',28,GY+8,cool?c:t)}
S.adv={m:'hot',d:()=>advect(0)};S.advc={m:'cool',mf:()=>mm(MD.dayD,MD.winter,.5),d:()=>advect(1)};

S.turb={m:'hot',d(){
 const hl=(x,H,W,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-W,GY+1);g.bezierCurveTo(x-W*.4,GY+1,x-W*.35,GY-H,x,GY-H);g.bezierCurveTo(x+W*.35,GY-H,x+W*.4,GY+1,x+W,GY+1);g.fill()};
 const bump=x=>11*Math.exp(-(((x+30)/10)**2))+9*Math.exp(-(((x-2)/9)**2))+13*Math.exp(-(((x-32)/10)**2));
 for(let r=0;r<7;r++){const y0=20-r*7.4,k=1-r/8;g.beginPath();for(let x=-50;x<=52;x+=1){const tb=smooth(-34,10,x)*k,y=y0-bump(x)*k*.75+sin(x*.36-T*3.2+r*1.3)*2.3*tb+sin(x*.17-T*2+r)*1.8*tb;x===-50?g.moveTo(x,y):g.lineTo(x,y)}g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=.6;g.stroke()}
 hl(-30,12,15,'#8f9a45');hl(32,14,16,'#7f8f42');house(2,GY+.2,13,0);tree(-8,GY,11,0,mc(7),0);tree(14,GY,12,1,mc(7),0);
 for(let i=0;i<85;i++){const q=R[i],f=(q[0]+T*(.05+.02*q[1]))%1,x=-50+f*104,m=smooth(0,.8,f),yb=mix(22,22-40*q[2],m)-bump(x)*.6*(1-q[2]*.6),lr=1+m*4.2,a=T*(2+q[3]*1.6)+i;al(smooth(0,.08,f)*(1-smooth(.92,1,f)));const px=x+cos(a)*lr,py=yb+sin(a)*lr;dot('rgba(255,255,255,.7)',px,py,1.65);dot(heat(.98-.35*m*q[2]),px,py,1.35)}al(1);
 [[-14,9,5.5,0],[17,3,6.5,1],[45,-2,7.5,2]].forEach(([x,y,r,k])=>{g.save();g.translate(x,y);g.rotate(T*2.2+k);g.lineCap='round';g.strokeStyle='#0f2740';g.lineWidth=.9;for(const s of[0,PI]){g.beginPath();for(let i=0;i<=20;i++){const a=s+i*.16,q=r*(1-i*.03);g.lineTo(cos(a)*q,sin(a)*q)}g.stroke();g.save();g.rotate(s);poly('#0f2740',[[r-1.4,0],[r+1.4,0],[r,-2.4]]);g.restore()}g.lineCap='butt';g.restore()});
 glider(6+sin(T*.5)*8,-31+sin(T*5.1)*1.1+sin(T*3.3)*1.3,19,sin(T*4.3)*.1)}};

S.comp={m:'air',d(){const ax=-18,ay=-24;
 poly('#8497ad',[[-66,GY+.5],[ax,ay],[34,GY+.5]]);poly('#677c95',[[ax,ay],[34,GY+.5],[2,GY+.5],[-10,4]]);poly('#a6b5c6',[[-66,GY+.5],[ax,ay],[-22,-2],[-34,GY+.5]]);poly('#fff',[[ax,ay],[-29,-12],[-23,-13],[-19,-8],[-13,-13],[-7,-14.5]]);
 const path=f=>f<.3?[mix(-56,ax,f/.3),mix(8,ay-11,smooth(0,.34,f))]:[mix(ax,44,(f-.3)/.7),mix(ay-11,GY-5.5,Math.pow((f-.3)/.7,1.15))-sin(PI*(f-.3)/.7)*4.5];
 g.setLineDash([2,1.8]);g.strokeStyle='#fff';g.lineWidth=.7;g.beginPath();for(let i=0;i<=40;i++)g.lineTo(...path(.16+i/40*.82));g.stroke();g.setLineDash([]);
 for(let k=0;k<5;k++){const f=((T*.055+k/5)%1),[x,y]=path(f),d=clamp((f-.3)/.7),r=f<.3?7.6:mix(7.6,4,d),ht=f<.3?.1:mix(.1,1,d),A=smooth(.08,.24,f)*(1-smooth(.94,1,f));al(A);dot('rgba(255,255,255,.9)',x,y,r+.6);g.fillStyle=heat(ht);al(A*.45);g.beginPath();g.arc(x,y,r,0,TAU);g.fill();al(A);for(let i=0;i<10;i++){const a=i*2.4+T*(1+ht*2.5),q=Math.sqrt((i+.5)/10)*r*.8;dot(heat(ht),x+cos(a)*q,y+sin(a)*q,.95)}
  if(d>.45)for(let j=0;j<4;j++){const a=j*PI/2+PI/4,q=r+5.2-sin(T*4)*.5;al(A*smooth(.45,.6,d));arrow(x+cos(a)*q,y+sin(a)*q,x+cos(a)*(r+1.4),y+sin(a)*(r+1.4),1,'#0f2740')}}al(1);
 pill('Cool, low pressure',12,-34,{bg:'#1573d6',c:'#fff'});pill('Warm, high pressure',28,GY+8,{bg:'#ff5a1f',c:'#0f2740'})}};

S.lapse={m:'cool',mf:()=>MD.dayD,d(){band(-80,GY,lg(0,GY,0,-40,'rgba(255,120,50,.75)','rgba(255,200,150,.25)','rgba(40,110,220,.25)','rgba(20,60,170,.6)'));
 [[GY-.5,'0 ft','15 °C'],[0,'5,000 ft','5 °C'],[-28,'10,000 ft','−5 °C']].forEach(([y,a,b],i)=>{g.setLineDash([2,1.8]);line('rgba(255,255,255,.75)',.45,-44,y,50,y);g.setLineDash([]);const yy=y-(i?0:0);pill(a,-45,yy,{a:'left',z:3});pill(b,51,yy,{a:'right',z:3.3,bg:['#ff8a4a','#ffe3c4','#86c6ff'][i]})});
 const u=.5-.5*cos(T*.28),up=sin(T*.28)>0,y=mix(20,-33,u),x=-2+sin(T*.9)*13;cloud(-20,-13,10,1,.75);cloud(22,15,9,3,.75);glider(x,y,22,up?-.16:.1);const tp=15-10*(GY-.5-y)/27.5;thermo(x+17,y-8,11,clamp((tp+9)/26),{r:1.1});pill(`${Math.round(tp)} °C`.replace('-','−'),x+17,y-12.5,{z:3});
 txt('Standard atmosphere',3,GY+7,2.7,'#fff')}};

S.rad={m:'night',d(){const k=smooth(1,8,E);moon(40,-35,5);
 al(k);g.fillStyle=lg(0,GY,0,8,'rgba(60,170,255,.75)','rgba(60,150,240,0)');band(8,GY,g.fillStyle);band(GY,GY+8,lg(0,GY,0,GY+8,'rgba(90,190,255,.5)','rgba(90,190,255,0)'));al(1);
 for(let i=0;i<8;i++){const fx=-44+i*13+sin(T*.25+i)*5;al(k*.22);g.fillStyle=rg(fx,GY-4,13,'rgba(220,240,255,1)','rgba(220,240,255,0)');g.beginPath();g.ellipse(fx,GY-3,13,5,0,0,TAU);g.fill()}al(1);
 house(18,GY+.2,15,1);tree(32,GY,13,0,mc(7),0);tree(41,GY,10,1,mc(7),0);
 for(let i=0;i<7;i++)wave(-44+i*8.4,GY,-26,i*.41%1,'#ff7a3c',1.1);
 pill('Heat escapes',-18,-32,{bg:'#ff7a3c'});pill('Chilled air near the ground',0,GY+7,{bg:'#86e6ff'});
 g.lineWidth=.6;const bx=47;al(k);line('#86e6ff',.8,bx,10,bx,GY);line('#86e6ff',.8,bx-2,10,bx+2,10);pill('Lowest few thousand feet',50,4,{a:'right',z:2.6,bg:'#86e6ff'});al(1)}};

S.adia={m:'dayD',d(){const t=cyc(10),p=smooth(.6,7.2,t),A=smooth(0,.5,t)*(1-smooth(9.3,10,t)),Y=q=>mix(17,-23,q),Rr=q=>mix(6.5,15,q),cx=-12;
 [0,.5,1].forEach(q=>{g.setLineDash([1.5,1.5]);g.lineWidth=.5;g.strokeStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(cx,Y(q),Rr(q),0,TAU);g.stroke();g.setLineDash([])});
 const y=Y(p),r=Rr(p),ht=1-p*.97;al(A);dot('rgba(255,255,255,.92)',cx,y,r+.7);al(A*.42);dot(heat(ht),cx,y,r);al(A);
 for(let i=0;i<18;i++){const a=i*2.4+T*(.5+ht*1.6),q=Math.sqrt((i+.5)/18)*r*.85;dot(heat(ht),cx+cos(a)*q,y+sin(a)*q,1.25)}
 if(p>.04&&p<.97)for(let j=0;j<8;j++){const a=j*PI/4+PI/8;arrow(cx+cos(a)*(r+1.3),y+sin(a)*(r+1.3),cx+cos(a)*(r+5),y+sin(a)*(r+5),1.1,'#fff')}
 al(A);pill(`${Math.round(mix(24,4,p))} °C`,cx+r+7,y,{a:'left',z:3.8,bg:heat(ht),c:'#0f2740'});al(1);
 g.fillStyle=lg(0,-34,0,24,'rgba(255,255,255,.15)','rgba(255,255,255,.85)');g.beginPath();g.moveTo(43,-34);g.lineTo(45,-34);g.lineTo(49,24);g.lineTo(39,24);g.fill();pill('Less pressure',51,-38,{a:'right'});pill('More pressure',51,GY+5,{a:'right'});ell('#a06a35',cx,GY+2.5,15,2.6)}};

S.bal={m:'day',d(){const t=cyc(12),k=smooth(1.2,4,t)*(1-smooth(7,9.8,t)),x=-18,y=-9,r=13.5*Math.sqrt(1+k),warming=t>1&&t<4.4,cooling=t>6.8&&t<10;
 g.fillStyle='rgba(15,39,64,.16)';ell('rgba(15,39,64,.16)',x,GY+3,r,2);
 dot('rgba(255,255,255,.9)',x,y,r+.8);g.fillStyle=heat(.12+k*.8,.4);g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
 for(let i=0;i<15;i++){const a=i*2.4+T*.25,q=Math.sqrt((i+.5)/15)*r*.82;ball(x+cos(a)*q,y+sin(a)*q+sin(T*1.5+i)*.4,1.75)}
 if(warming||cooling)for(let j=0;j<8;j++){const a=j*PI/4+PI/8,o=r+1.8;warming?arrow(x+cos(a)*o,y+sin(a)*o,x+cos(a)*(o+4.5),y+sin(a)*(o+4.5),1.3,'#ff5a1f'):arrow(x+cos(a)*(o+4.5),y+sin(a)*(o+4.5),x+cos(a)*o,y+sin(a)*o,1.3,'#1573d6')}
 pill(t>1&&t<7?'Warm: air expands':'Cool: air contracts',x,GY+7,t>1&&t<7?{z:3,bg:'#ff5a1f'}:{z:3,bg:'#1573d6',c:'#fff'});
 thermo(14,-26,38,.18+k*.7);const rh=.75/(1+k);ring(38,-7,11,rh);pill('Relative humidity',36,12,{z:2.8})}};

/* the cup activity, one pour per step */
function cup(cx,by,W,H,f,dx=0,dy=0,an=0,col='#3f6a8c'){const px=cx+dx,py=by-H/2+dy,c=cos(an),s=sin(an),q=[[-W/2,-H/2],[W/2,-H/2],[W*.37,H/2],[-W*.37,H/2]].map(([a,b])=>[px+a*c-b*s,py+a*s+b*c]);
 const path=()=>{g.beginPath();q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()};path();g.fillStyle='rgba(255,255,255,.4)';g.fill();
 const ys=q.map(p=>p[1]),y0=min(...ys),y1=max(...ys),L=mix(y1,y0,f);if(f>.004){g.save();path();g.clip();g.fillStyle=lg(0,L,0,y1+1,'#4fb0f5','#1565c4');g.beginPath();g.moveTo(px-40,y1+3);for(let x=-40;x<=40;x+=1)g.lineTo(px+x,L+sin(x*.9+T*4)*.22);g.lineTo(px+40,y1+3);g.fill();g.restore()}
 g.lineJoin='round';g.lineWidth=1;g.strokeStyle=col;g.beginPath();g.moveTo(...q[0]);g.lineTo(...q[3]);g.lineTo(...q[2]);g.lineTo(...q[1]);g.stroke();line(col,1.5,...q[0],...q[1]);return q}
function pour(x,y,y1,a,b=1.6){g.fillStyle='#4fb0f5';g.globalAlpha=SA*a;g.beginPath();g.moveTo(x-b*.6,y);g.lineTo(x+b*.6,y);for(let i=0;i<=8;i++){const u=i/8;g.lineTo(x+b*.35+sin(u*9-T*18)*.2,mix(y,y1,u))}for(let i=8;i>=0;i--){const u=i/8;g.lineTo(x-b*.35+sin(u*9-T*18)*.2,mix(y,y1,u))}g.fill();al(1)}
S.cups={steps:4,m:'meadow',d(){const t=ST===0?9:SE,ty=GY-4,sx=-24,bx=18;
 box('#b5793f',-48,ty,100,3.4,1);box('#8f5a2b',-48,ty+2.4,100,1.2,.6);poly('#8f5a2b',[[-40,ty+3],[-36,ty+3],[-41,GY+8],[-45,GY+8]]);poly('#8f5a2b',[[40,ty+3],[44,ty+3],[49,GY+8],[45,GY+8]]);
 let sf=.75,bf=0,sm=0,bm=0;const pr=smooth(1.5,4.2,t);
 if(ST===1){sm=smooth(.2,1.3,t)*(1-smooth(4.5,5.6,t));sf=.75*(1-pr);bf=.375*pr}
 else if(ST===2){sf=0;bf=.375}else if(ST===3){sf=0;bf=mix(.375,.8,smooth(.8,4,t))}
 else if(ST===4){bm=smooth(.2,1.3,t)*(1-smooth(5.4,6.5,t));const v=1.6*smooth(1.5,5.2,t);bf=.8-v/2;sf=min(1,v)}
 const sA=ST===1?smooth(.9,1.8,t)*(1-smooth(4.2,4.9,t))*1.9:0,bA=ST===4?-smooth(.9,1.8,t)*(1-smooth(5.2,5.9,t))*1.9:0;
 const over=ST===4?clamp((1.6*smooth(1.5,5.2,t)-1)/.6):0,flow=ST===4&&over>0&&over<1;
 if(over>0){ell('#3d9fe8',sx,ty+.3,9+over*13,1.1+over*.5);for(let i=0;i<12;i++){const f=(T*.8+i/12)%1;al((1-f)*over);const px=sx-20+R[i][0]*42;ball(px,ty+2+f*18,1.1)}al(1)}
 if(ST===1&&pr>.01&&pr<.99)pour(bx-5,-9,mix(ty,ty-28,bf),1);
 cup(bx,ty,20,28,bf,(-28)*bm,(-28)*bm,bA);
 if(ST===4&&t>1.6&&t<5.2)pour(sx+3.6,-11,mix(ty,ty-20,sf),1);
 cup(sx,ty,14,20,sf,(26)*sm,(-27)*sm,sA);
 if(flow){for(const s of[-1,1]){pour(sx+s*7.2,ty-20,ty,.95,1.5)}}
 if(ST===3&&t<4.4)for(let i=0;i<22;i++){const q=R[i],f=(q[1]+T*.4)%1;al(sin(PI*f));vap(mix(bx+(q[0]-.5)*54,bx+(q[0]-.5)*13,f),mix(-40+q[2]*14,ty-28*bf-2,f),1)}al(1);
 const lab=(s,x,y,o)=>txt(s,x,y,8.5,'#0f2740',{h:1});
 if(sm<.05&&ST<2&&!(ST===1&&t>3))lab('75%',sx,ty-26);
 if(ST===1&&t>4.6)lab('?',bx,ty-35);if(ST===2)lab('38%',bx,ty-35);if(ST===3)lab(Math.round(bf*100)+'%',bx,ty-35);
 if(ST===4&&t<.3)lab('80%',bx,ty-35);if(ST===4&&t>5.6){lab('100%',sx,ty-26)}
 if(over>.3){al(smooth(.3,.6,over));pill('Precipitation',sx,GY+7,{z:3.2,bg:'#1573d6',c:'#fff'});al(1)}
 if(ST!==4)pill('Small cup: cool air',sx,GY+7,{z:2.7});pill('Big cup: warm air',bx+2,GY+7,{z:2.7})}};

const es=t=>Math.exp(17.625*t/(243.04+t));
S.form={m:'dayD',mf:()=>mm(MD.dayD,MD.rain,smooth(7,10,cyc(17))*(1-smooth(16,17,cyc(17)))*.85),d(){const t=cyc(17),A=1-smooth(16.2,17,t),p=smooth(.8,6,t),by=-8,tp=mix(22,10,p),rh=min(1,es(10)/es(tp)),c=smooth(5.6,8.8,t)*A,rn=smooth(9,10.5,t)*A,x=-10;
 if(rn>.01){for(let i=0;i<90;i++){const q=R[i],f=(q[1]+T*(.95+q[2]*.35))%1,px=x-24+q[0]*48,y=by+f*(GY-by);al(rn*.95);line('#a9e2ff',.5,px,y,px-.3,y+3.2);}for(let i=0;i<10;i++){const q=R[i+90],f=(q[1]+T*1.2)%1;al(rn*(1-f));g.strokeStyle='#d6f1ff';g.lineWidth=.3;g.beginPath();g.ellipse(x-24+q[0]*48,GY+1.5,f*3,f*.8,0,0,TAU);g.stroke()}al(1)}
 ell('#a06a35',x,GY+2.4,15,2.4);
 for(let k=0;k<5;k++){const f=((t-.8)/5.2-k*.13);if(t>9.2||f<=0)continue;const ff=min(1,f),y=mix(GY-5,by-3,smooth(0,1,ff)),r=mix(3.4,6,ff),px=x+[0,-11,10,-5,6][k];al(A*(1-smooth(.92,1.12,f))*.95);dot('rgba(255,255,255,.75)',px,y,r+.5);g.fillStyle=heat(1-ff*.75,.5);g.beginPath();g.arc(px,y,r,0,TAU);g.fill();for(let i=0;i<5;i++){const a=i*TAU/5+T*.5;dot('#1573d6',px+cos(a)*r*.55,y+sin(a)*r*.55,.85)}}al(1);
 const dkc=rn*.6,tone=[mixc([255,255,255],[150,166,184],dkc),mixc([214,232,244],[105,126,148],dkc),mixc([144,181,210],[62,82,106],dkc)];
 cloud(x-15,by+1,18*c,1,c,tone);cloud(x+16,by+1,19*c,3,c,tone);cloud(x,by+1,29*c,2,c,tone);
 g.setLineDash([2,1.6]);line('#ffbd66',.8,-48,by+3.4,50,by+3.4);g.setLineDash([]);pill('Dew point 10 °C',51,by+8.6,{a:'right',bg:'#ffbd66',z:3});
 pill(`Air ${Math.round(tp)} °C`,-36,GY-5,{z:3});ring(40,17,7.6,rh);pill('Relative humidity',38,GY+3.5,{z:2.6})}};

S.rs={m:'dayD',mf:()=>mm(MD.rain,MD.winter,.35+.4*S.rs.k()),k:()=>{const t=cyc(16);return smooth(4,7.5,t)*(1-smooth(12,15.5,t))},d(){const k=S.rs.k(),fy=mix(-9,GY+4,k),sn=smooth(.75,1,k);snowG(sn);
 band(-80,min(fy,GY),'rgba(70,150,255,.3)');if(fy<GY)band(fy,GY,'rgba(255,130,50,.34)');
 house(-30,GY+.2,13,.6);al(sn);poly('#fff',[[-38.5,GY-6.6],[-21.5,GY-6.6],[-25.4,GY-12.8],[-34.6,GY-12.8]]);al(1);tree(-16,GY,11,1,mc(7),sn);tree(34,GY,13,1,mc(7),sn);
 for(let i=0;i<110;i++){const q=R[i],f=(q[1]+T*(.2+q[2]*.06))%1,x=-40+q[0]*82+sin(T+i)*.8,y=-26+f*54;al(.95);if(y<fy)flake(x,y,1.5+q[3]*.7,T*.5+i,'#fff',.16,1);else line('#a9e2ff',.65,x,y,x,y+2.6)}al(1);
 cloud(-20,-28,24,1);cloud(24,-28,25,3);cloud(2,-28,30,2);
 const ly=min(fy,GY+4);g.setLineDash([2.4,1.6]);line('#fff',.9,-48,ly,50,ly);g.setLineDash([]);pill('0 °C freezing level',51,ly,{a:'right',z:3,bg:'#0f3d7a',c:'#fff'});
 const s=k>.85;pill(s?'Snow at the ground':'Rain at the ground',-10,GY+9,{z:3.2,bg:'#0f3d7a',c:'#fff'})}};

/* ---- seven kinds of precipitation ---- */
S.driz={nb:1,m:'mist',d(){cloud(-30,-36,30,1);cloud(26,-38,34,3);cloud(0,-36,30,5);tree(-40,GY,13,0,mc(7),0);tree(-30,GY,9,1,mc(7),0);house(-12,GY+.2,13,.7);
 fall(330,5.5,30,(x,y,d,q)=>{dot('#2f78b8',x+sin(T*.9+q[0]*40)*2.2,y+cos(T*.7+q[3]*30)*1.2,.3+.2*d)});
 lens(24,-4,20,()=>{for(let i=0;i<46;i++){const q=R[i],f=(q[1]+T*.035)%1;ball(4+q[0]*40+sin(T*.8+i)*1.8,-26+f*44+cos(T*.6+i*2)*1.2,.75+q[2]*.5)}},'#dcebf5');pill('Tiny drops',24,-31,{z:3})}};

S.rain={nb:1,m:'rain',d(){ell('#5c8fb0',8,GY+5,32,3.2);for(let i=0;i<16;i++){const q=R[i],f=(q[1]+T*1.1)%1;al(1-f);g.strokeStyle='#d6f1ff';g.lineWidth=.35;g.beginPath();g.ellipse(-18+q[0]*52,GY+3.4+q[2]*3,f*4,f*.9,0,0,TAU);g.stroke()}al(1);
 fall(230,88,-9,(x,y,d)=>{line('#b4e4ff',.3+.35*d,x,y,x-.5,y+3.4*d+1)});
 cloud(-32,-36,32,1);cloud(26,-38,36,3);cloud(-2,-36,32,5);
 cadet(-26,GY,17,{coat:'#ffc91f',up:1});const ux=-21.5,uy=GY-21;line('#e8eef4',.6,ux,uy,ux,GY-13);g.fillStyle='#e2402b';g.beginPath();g.moveTo(ux-13,uy);g.quadraticCurveTo(ux-10,uy-11,ux,uy-11.5);g.quadraticCurveTo(ux+10,uy-11,ux+13,uy);for(let i=0;i<4;i++)g.quadraticCurveTo(ux+13-6.5*(i+.5),uy-2.4,ux+13-6.5*(i+1),uy);g.fill();g.fillStyle='#ff7a5e';g.beginPath();g.moveTo(ux-3.2,uy-.6);g.quadraticCurveTo(ux-4,uy-9,ux,uy-11.5);g.quadraticCurveTo(ux+4,uy-9,ux+3.2,uy-.6);g.fill();
 for(let i=0;i<9;i++){const f=(T*1.6+i/9)%1,a=-PI*(.15+.7*i/8);al(1-f);dot('#d6f1ff',ux+cos(a)*(12+f*3),uy+sin(a)*(10.5+f*3)+f*f*3,.45)}al(1);
 lens(25,-4,20,()=>{for(let i=0;i<9;i++){const q=R[i+7],f=(q[1]+T*(.28+q[2]*.06))%1,r=3.6+q[3]*2,x=9+(i%3)*15+q[0]*4,y=-32+f*58;g.save();g.translate(x,y);g.scale(1+.05*sin(T*9+i),.86);ball(0,0,r);g.restore()}},'#173b5c');pill('Large drops',25,-31,{z:3})}};

S.hail={nb:1,m:'storm',d(){const fl=cyc(8),F=(fl>5&&fl<5.5)?sin(PI*(fl-5)/.5):0;if(F>0){al(F*.22);g.fillStyle='#dfe6ff';g.fillRect(-200,-100,400,300);al(1)}
 const dk=[[112,124,150],[84,96,124],[44,54,82]],md=[[132,146,174],[98,112,142],[56,68,98]];cloud(-18,-30,26,1,1,dk);cloud(22,-32,28,3,1,dk);cloud(2,-34,34,5,1,md);cloud(-14,-12,23,2,1,dk);cloud(20,-12,24,4,1,dk);cloud(3,-18,30,0,1,md);cloud(3,2,33,6,1,dk);
 /* cut-away */
 g.fillStyle='rgba(16,26,54,.62)';rr(-17,-40,40,44,10);g.fill();g.setLineDash([2,1.6]);line('#86e6ff',.7,-17,-16,23,-16);g.setLineDash([]);
 if(F>0){al(F);line('#fff3b0',1.1,-22,3,-27,12,-22,13,-30,GY);al(1)}
 for(let i=0;i<3;i++){const f=(T*.55+i/3)%1;al(sin(PI*f)*.8);arrow(3,mix(8,-27,f),3,mix(-1,-36,f),3,'#ff8a4a')}al(1);
 /* the stone: three trips up, a new layer each time, then down */
 const t=cyc(14),q=min(3,t/3.3),ln=floor(q),r=1.5+q*1.45;let x=3+11*sin(q*TAU),y=-14+18*-cos(q*TAU)*-1;if(t>9.9){const u=t-9.9,fy=4+u*u*62,hit=Math.sqrt((GY-r-4)/62);x=3+u*2;y=u<hit?fy:GY-r-abs(sin((u-hit)*3.6))*7*Math.exp(-(u-hit)*1.6)}
 const A=smooth(0,.4,t)*(1-smooth(13.4,14,t));if(t<9.9){al(A*.6);g.setLineDash([1,1.2]);g.strokeStyle='#fff';g.lineWidth=.45;g.beginPath();g.ellipse(3,-14,11,18,0,0,TAU);g.stroke();g.setLineDash([])}
 al(A);for(let k=0;k<5;k++){const rk=r*(1-k*.21);if(k<=ln+1)dot(k%2?'#86b4da':'#f4faff',x,y,rk)}dot('rgba(255,255,255,.7)',x-r*.3,y-r*.35,r*.2);al(1);
 for(let i=0;i<26;i++){const z=R[i+60],u=(z[1]+T*(.8+z[2]*.3))%1,xx=-30+z[0]*68;if(abs(xx-5)<7)continue;const yy=6+min(1,u*1.25)*(GY-7)-(u>.8?sin(PI*(u-.8)/.2)*3:0);al(u>.8?(1-u)*5:1);dot('#e9f4fd',xx,yy,.7+z[3]*.6)}al(1);
 pill('0 °C',24,-16,{a:'left',bg:'#86e6ff',z:2.8});pill('Updraft',-19,-6,{a:'right',bg:'#ff8a4a',z:2.8});pill('Each trip adds a layer of ice',3,GY+8,{z:3})}};

const fuzzy=(x,y,r,sq=1)=>{g.save();g.translate(x,y);g.scale(1/Math.sqrt(sq),sq);const n=r>5?90:16;dot('#c3d8ea',r*.06,r*.1,r);for(let j=0;j<n;j++){const i=(j*37)%n,a=i*2.4,q=Math.sqrt((i+.5)/n)*r*.94;dot(['#ffffff','#e9f2f9','#f7fbfe','#d9e7f2'][j*7%4],cos(a)*q,sin(a)*q,r*(r>5?.13:.3))}g.restore()};
S.pell={m:'winter',d(){cloud(-32,-37,32,1);cloud(26,-39,36,3);cloud(-2,-37,32,5);tree(-42,GY,14,1,mc(7),1);tree(-31,GY,10,1,mc(7),1);
 fall(95,26,12,(x,y,d)=>fuzzy(x,y,.7+.6*d));
 for(let i=0;i<12;i++){const q=R[i+30],t=(q[1]*3+T)%3,x=-22+i*5+q[0]*3,hit=.9,y=t<hit?mix(-10,GY-1.6,(t/hit)**2):GY-1+min(.6,(t-hit)*2),s=t<hit?1:mix(1,.5,smooth(0,.25,t-hit));al(1-smooth(2.5,3,t));fuzzy(x,y+(1-s)*1.2,1.9,s)}al(1);
 lens(24,-5,20,()=>{const b=cyc(5),s=1-.2*smooth(1.5,2,b)*(1-smooth(2.6,3.4,b));fuzzy(24,-5+sin(T)*.8,12.5,s);for(let i=0;i<9;i++){const q=R[i],f=(q[1]+T*.2)%1;fuzzy(6+q[0]*36,-27+f*44,1.3+q[2])}},'#2b5b8c');pill('Soft all the way through',24,-32,{z:3})}};

S.snow={m:'winter',mf:()=>mm(MD.winter,MD.night,.35),d(){cloud(-36,-40,32,1,.7);cloud(30,-41,36,3,.7);[[-40,17],[-29,12],[24,14],[34,20],[44,13]].forEach(([x,s])=>tree(x,GY+.4,s,1,mc(7),1));house(-6,GY+.4,16,1);poly('#fff',[[-16.2,GY-8],[4.2,GY-8],[-.4,GY-15.4],[-11.6,GY-15.4]]);
 fall(170,7,26,(x,y,d,q)=>{const r=.5+1.5*d*d;if(r>1.1)flake(x+sin(T*.8+q[3]*20)*2,y,r,T*.4+q[0]*9,'#fff',.14,1);else dot('#fff',x+sin(T*.8+q[3]*20)*2,y,r*.62)});
 [[0,-26,11,4],[-29,-9,7.5,2],[30,-8,9,3]].forEach(([x,y,r,d],i)=>{const yy=y+sin(T*.6+i*2)*3,xx=x+sin(T*.4+i)*2.5,ro=T*(i%2?-.16:.13)+i;g.fillStyle=rg(xx,yy,r*1.5,'rgba(190,230,255,.35)','rgba(190,230,255,0)');g.beginPath();g.arc(xx,yy,r*1.5,0,TAU);g.fill();flake(xx,yy,r,ro,'rgba(120,195,245,.8)',.12,d>3?3:d);flake(xx,yy,r*.98,ro,'#fff',.065,d>3?3:d)})}};

const prism=(x,y,l,a,c)=>{g.save();g.translate(x,y);g.rotate(a);const b=l*.13;poly(c||'#fff',[[-l/2,0],[-l/2+b,-b],[l/2-b,-b],[l/2,0],[l/2-b,b],[-l/2+b,b]]);g.restore()};
S.prism={nb:1,m:'polar',d(){const sx=-20,sy=-4;g.lineWidth=1.2;for(const[r,a]of[[22,.55],[23.4,.25]]){g.strokeStyle=r<23?`rgba(255,226,190,${a})`:`rgba(170,220,255,${a})`;g.beginPath();g.arc(sx,sy,r,0,TAU);g.stroke()}sun(sx,sy,4.4);for(const s of[-1,1]){g.fillStyle=rg(sx+s*22.5,sy,5,'rgba(255,240,210,.95)','rgba(255,240,210,0)');g.beginPath();g.arc(sx+s*22.5,sy,5,0,TAU);g.fill()}
 [[-42,11],[-34,15],[2,10],[40,14]].forEach(([x,s])=>tree(x,GY+.3,s,1,mc(7),1));
 fall(230,3.2,18,(x,y,d,q)=>{const gl=Math.pow(abs(sin(T*(.8+q[3])+q[0]*30)),7),a0=g.globalAlpha;g.globalAlpha=a0*(.3+.7*gl);prism(x,y,1.2+1.5*d,q[0]*PI+sin(T*.7+q[1]*9)*.5,'#fff');if(gl>.75){g.globalAlpha=a0*(gl-.75)*4;line('#fff',.14,x-1.8,y,x+1.8,y);line('#fff',.14,x,y-1.8,x,y+1.8)}});
 lens(27,-6,19,()=>{for(let i=0;i<13;i++){const q=R[i+11],x=12+(i%4)*10+q[0]*4,y=-24+floor(i/4)*11.5+q[1]*4+sin(T*.6+i)*1.2,a=q[2]*PI+sin(T*.4+i)*.5,l=7+q[3]*5;prism(x,y,l,a,'#8ccbf2');prism(x-.15,y-.25,l*.9,a,'#e6f6ff')}},'#1c4a80');pill('Needles of ice',27,-32,{z:3})}};

S.ice={m:'winter',d(){const col=(x0,x1,y)=>{g.fillStyle='rgba(255,140,60,.6)';g.fillRect(x0,-28,x1-x0,y+28);g.fillStyle='rgba(40,120,235,.62)';g.fillRect(x0,y,x1-x0,GY-y)};col(-48,0,-9);col(4,52,14);
 cloud(-32,-27,17,1);cloud(-13,-27,16,3);cloud(19,-27,17,2);cloud(38,-27,16,4);
 for(let i=0;i<13;i++){const q=R[i+5],t=(q[1]*2.6+T)%2.6,x=-44+(i+.5)*40/13,f=min(1,t/1.5),y=-24+f*(GY-1.6+24),fr=smooth(-7,6,y),u=t-1.5,yy=u>0?GY-1.6-abs(sin(u*PI/.55))*9*Math.pow(.42,floor(u/.55)):y,xx=u>0?x+u*(i%2?3:-3):x;al(1-smooth(2.3,2.6,t));ball(xx,yy,1.5);if(fr>.01){al(fr*(1-smooth(2.3,2.6,t)));g.save();g.translate(xx,yy);g.rotate(i+u*3);poly('#fff',[[-1.7,-.5],[-.6,-1.7],[1,-1.5],[1.7,.2],[.8,1.6],[-1,1.5]]);poly('#b5d8f2',[[.2,.1],[1.7,.2],[.8,1.6],[-1,1.5]]);g.restore()}}al(1);
 line('#5b4032',4,50,6,50,GY+.5);
 const gz=smooth(1,11,cyc(15))*(1-smooth(14.2,15,cyc(15))),br=(lw,c)=>{g.strokeStyle=c;g.lineCap='round';g.lineJoin='round';g.lineWidth=lw;g.beginPath();g.moveTo(52,23);g.quadraticCurveTo(34,17,8,20);g.moveTo(34,18.6);g.lineTo(26,14.5);g.moveTo(24,18.8);g.lineTo(15,24);g.stroke();g.lineCap='butt'};
 al(gz);br(1.4+2.6*gz,'#d9f1ff');al(1);br(1.4,'#5b4032');al(gz*.45);br(1.4+1.8*gz,'#bfe6ff');al(1);for(let i=0;i<9;i++){const x=10+i*4.6,y=20-sin((x-8)/44*PI)*1.6,l=gz*(3+R[i][0]*3.5);poly('#e9f8ff',[[x-.8,y],[x+.8,y],[x,y+l]])}
 for(let i=0;i<13;i++){const q=R[i+25],f=(q[1]+T*.62)%1,x=7+(i+.5)*42/13,yb=19.6,y=-24+f*1.15*(yb+24);if(y<yb)ball(x,y,1.5);else{const u=(y-yb)/6;al(1-u);ell('#e9f8ff',x,yb-.5,1.5+u*1.6,.8);al(1)}}
 pill('Ice pellets',-24,-39,{z:3.4});pill('Freezing rain',28,-39,{z:3.4});pill('Freezes before',-24,GY+7,{z:3,bg:'#86e6ff'});pill('Freezes after',28,GY+7,{z:3,bg:'#86e6ff'});
 pill('Above 0 °C',-47,-14,{a:'left',z:2.4,bg:'#ffbd66'});pill('Below 0 °C',-47,-4,{a:'left',z:2.4,bg:'#86c6ff'});pill('Above 0 °C',5,9,{a:'left',z:2.4,bg:'#ffbd66'});pill('Below 0 °C',5,GY-2,{a:'left',z:2.4,bg:'#86c6ff'})}};
