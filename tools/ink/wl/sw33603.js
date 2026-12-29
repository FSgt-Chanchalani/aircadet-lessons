/* ===== EO M336.03: a lighthouse on an Atlantic headland and the keeper's weather room ===== */
const DEFFIT=[1,40,0];
const GL=28,SL=32,CLX=62;                      /* grass level, sea level, cliff edge x */
const LX=44;                                   /* lighthouse x */
const PX0=330,PX1=562,PY0=-50,PY1=58;          /* the keeper's weather room, cut open */
const MX0=412,MY0=-44,MW=96,MH=60;             /* the wall map */
const GBX=534,GBY=10,GBR=19;                   /* the globe */
const BRX=350;                                 /* mercury barometer tube x */
const DK='#2a2f36',WOOD='#b48a5a',WOOD2='#8a6238',GLS='#bfe0f2',CR='#f6efe0',BLUE='#1f6fb5',NAVY='#1d3f7a',WARM='#e2483a',COLD='#2f7fd0';
let CURID='title';
const at=(...ids)=>ids.includes(CURID),S_=()=>W.ST;
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
const FS=()=>(FIT[CURID]||[1])[0];
function lab(t,x,y,c=NAVY,z=2.5,fg='#fff'){pill(t,x,y,c,fg,z/FS())}
function arrow(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3.2,y2-sin(a-.5)*w*3.2],[x2-cos(a+.5)*w*3.2,y2-sin(a+.5)*w*3.2]],.25)}
function harrow(x,y,a,len,c,w=.9){const x2=x+cos(a)*len,y2=y+sin(a)*len;L(K,w+.5,x,y,x2,y2);L(c,w,x,y,x2,y2);P(c,[[x2+cos(a)*w*1.6,y2+sin(a)*w*1.6],[x2-cos(a-.6)*w*2.6,y2-sin(a-.6)*w*2.6],[x2-cos(a+.6)*w*2.6,y2-sin(a+.6)*w*2.6]],.3)}
const md=()=>at('title')?'dawn':at('land')?'night':at('end','q4')?'dusk':at('lowsys')?'storm':'day';

/* ---------- sky, sea and coast ---------- */
function cloud(x,y,s,c='rgba(255,255,255,.94)'){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.ellipse(0,0,7,2.6,0,0,TAU);g.ellipse(-3.4,-1.6,3.4,2.6,0,0,TAU);g.ellipse(2.2,-2.4,3.8,3,0,0,TAU);g.fillStyle=c;g.fill();g.strokeStyle='rgba(20,22,28,.35)';g.lineWidth=.3;g.stroke();g.restore()}
function spruce(x,y,h,c='#2f6b45',bend=0){L('#5a3a22',.5,x,y,x,y-h*.2);for(let k=0;k<3;k++){const yy=y-h*.18-k*h*.26,w=h*(.3-k*.07),b=bend*(k+1)*.5;P(c,[[x-w,yy],[x+w,yy],[x+b,yy-h*.42]],.25)}}
function house(x,y,w,h,wall,roof,o={}){BX(wall,x,y-h,w,h,.4);for(let k=1;k<4;k++)L('rgba(20,22,28,.14)',.2,x,y-h*k/4,x+w,y-h*k/4);P(roof,[[x-1.6,y-h],[x+w/2,y-h-w*.42],[x+w+1.6,y-h]],.4);
 BX(o.night?'#ffd77a':GLS,x+w*.18,y-h*.68,w*.22,h*.3,.3);BX(o.night?'#ffd77a':GLS,x+w*.6,y-h*.68,w*.22,h*.3,.3);BX('#5a3a22',x+w*.4,y-h*.42,w*.2,h*.42,.3);
 if(o.chim){BX('#8d4a3a',x+w*.7,y-h-w*.4,2,4,.3);for(let k=0;k<3;k++){const q=(T*.25+k/3)%1,dx=(o.wind||1)*q*6;al(1-q,()=>O('rgba(230,232,236,.85)',x+w*.7+1+dx,y-h-w*.4-1-q*6,.8+q*1.6,0))}}}
function sky(m,d){const SK={dawn:['#f3b98c','#f9dcb8','#d7ecf6'],night:['#121a33','#1e2a4c','#33406a'],dusk:['#2c3a64','#b8708a','#f2b37a'],storm:['#59657a','#8792a3','#b4bcc6'],day:['#7fc2ee','#bfe3f8','#e6f4fb']};
 let sk=SK[m]||SK.day;if(d!==undefined){const a=SK.night,b=SK.day;sk=b.map((c,i)=>d>.5?b[i]:a[i])}
 BX(lg(0,-110,0,30,...sk),-420,-200,1200,232,0);
 if(m==='night'||(d!==undefined&&d<=.5)){for(let k=0;k<60;k++){const x=-300+R(k)*800,y=-100+R(k+4)*90;al(.5+.5*sin(T*2+k),()=>O('#fff',x,y,.3,0))}}}
function sun(x,y,c='#ffe58a'){O('rgba(255,250,210,.55)',x,y,9,0);O(c,x,y,5,.4);for(let k=0;k<10;k++){const a=k*TAU/10+T*.2;L('#f2b32a',.4,x+cos(a)*6.4,y+sin(a)*6.4,x+cos(a)*8.2,y+sin(a)*8.2)}}
function moon(x,y){O('rgba(230,236,255,.25)',x,y,8,0);O('#f4f1df',x,y,4.4,.4);O('#d9d4bd',x+1.4,y-1,1,0);O('#d9d4bd',x-1.2,y+1.4,.7,0)}
function sea(m,rough=0){const c=m==='night'?['#2c3f66','#1a2746']:m==='storm'?['#4f6f88','#2f4a62']:m==='dusk'?['#6a6f9a','#3a4570']:['#5aa8dc','#2f7fb8'];
 BX(lg(0,SL,0,120,...c),CLX-4,SL,900,140,0);
 for(let k=0;k<90;k++){const x=CLX+((k*37+T*(1.4+rough*3)*(1+k%2))%640),y=SL+1.5+(k%11)*3.4,a=1.6+(k%3)+rough*2;L('rgba(255,255,255,.55)',.25+rough*.15,x,y,x+a,y-rough*.6)}
 /* far islands */P(m==='night'?'#2a3558':'#8aa3b8',[[160,SL],[176,SL-4],[196,SL-5],[214,SL]],.3);P(m==='night'?'#2a3558':'#93a7bd',[[250,SL],[262,SL-3],[280,SL]],.3)}
function coast(m,o={}){const n=m==='night',dk=n||m==='dusk';
 /* far hills behind the village */g.beginPath();g.moveTo(-420,GL);for(let x=-420;x<=CLX;x+=12)g.lineTo(x,GL-6-7*R(floor((x+420)/12)+3));g.lineTo(CLX,GL);g.closePath();ink(dk?'#3d4a6a':'#9fbf8a',.3);
 for(let x=-400;x<0;x+=6.5)spruce(x+R(x)*3,GL+.2,7+R(x+2)*5,dk?'#24423a':'#2f6b45',o.bend||0);
 /* grass headland and its cliff */P(dk?'#3f6a3a':'#8cc46a',[[-420,GL],[CLX,GL],[CLX+3,GL+2],[CLX+5,SL+2],[CLX+3,160],[-420,160]],.45);
 for(let k=0;k<80;k++){const x=-380+R(k)*430,y=GL+2+R(k+5)*20;L(dk?'#2e5a2b':'#6fae4f',.25,x,y,x+.5,y-1.2)}
 P(dk?'#555a66':'#9a8f80',[[CLX-2,GL+.4],[CLX+6,GL+1],[CLX+8,SL+3],[CLX+3,SL+6],[CLX-1,SL+4]],.45);for(let k=0;k<5;k++)O(dk?'#4a4f5a':'#857b6d',CLX+2+R(k)*7,SL+1+R(k+3)*4,1.4,.3,1);
 for(let k=0;k<4;k++){const q=(T*.6+k/4)%1;al(1-q,()=>O('rgba(255,255,255,.8)',CLX+8+q*5,SL+2-q*2,1+q*2,0,.6))}
 /* the path to the lighthouse */P(dk?'#6b6250':'#d8c79a',[[-60,GL+14],[-10,GL+5],[20,GL+1],[30,GL],[34,GL+.6],[22,GL+3],[-8,GL+9],[-50,GL+20]],0);
 foreground(dk);
 /* the fishing village */const HS=[[-150,13,10,'#e7d6b8','#8d4a3a'],[-133,11,9,'#cfe0f0','#2f4a6a'],[-118,14,12,'#f4e3a8','#8d4a3a'],[-98,10,8,'#f2c6b4','#3a5a3a'],[-84,12,10,'#e7d6b8','#2f4a6a'],[-66,10,9,'#d4e8c8','#8d4a3a']];
 HS.forEach(([x,w,h,c,r],i)=>house(x,GL+.2,w,h,c,r,{night:n,chim:i%2===0,wind:o.wind}));
 /* the keeper's cottage */house(16,GL+.2,18,12,'#f6f2ea','#d42a20',{night:n,chim:true,wind:o.wind});
 /* windsock on its pole */if(!o.nosock)windsock(4,GL,o.sock===undefined?.6:o.sock,o.sockDir||1)}
function foreground(dk){/* stone wall, wild flowers, rocks, lobster traps, an upturned dory and a bench */
 for(let k=0;k<150;k++){const x=-400+R(k*1.7)*440,y=GL+3+R(k*2.9)*60;O(['#ffcf24','#ffffff','#e2483a','#b28ad8'][k%4],x,y,.45+R(k)*.3,.15)}
 for(let k=0;k<70;k++){const x=-260+k*3.6,y=GL+12+sin(k*.9)*.4;O(dk?'#6a6f7a':'#b9b2a6',x,y,1.9,.3,1.2)}for(let k=0;k<70;k++)O(dk?'#5e636e':'#a49c90',-258.2+k*3.6,GL+10.2,1.6,.3,1);
 [[-20,GL+26,4],[30,GL+32,5],[-90,GL+30,3.4],[50,GL+20,3]].forEach(([x,y,r])=>{O(dk?'#555a66':'#9a8f80',x,y,r,.4,r*.6);O('rgba(255,255,255,.25)',x-r*.3,y-r*.25,r*.35,0,r*.2)});
 for(let k=0;k<3;k++){const x=14+k*5.4,y=GL+6;BX('#c98a4a',x,y-4,5,4,.35);for(let j=1;j<4;j++)L('#7a5030',.25,x+j*1.25,y-4,x+j*1.25,y);if(k<2){BX('#d9a060',x+1.5,y-8,5,4,.35);for(let j=1;j<4;j++)L('#7a5030',.25,x+1.5+j*1.25,y-8,x+1.5+j*1.25,y-4)}}
 O('#ff8a3a',30,GL+5.4,1.4,.3);O('#fff',30,GL+5.4,.6,0);
 P('#2f8a3a',[[-44,GL+19],[-24,GL+19],[-27,GL+15.6],[-41,GL+15.6]],.45);L('#fff',.4,-42,GL+17,-26,GL+17);
 BX(WOOD,-70,GL+5,12,1.4,.35);L(WOOD2,.8,-68.6,GL+6.4,-68.6,GL+9.4);L(WOOD2,.8,-59.4,GL+6.4,-59.4,GL+9.4);BX(WOOD,-71,GL+8,14,1,.3)}
function windsock(x,y,v,dir=1,sc=1){if(sc!==1){g.save();g.translate(x,y);g.scale(sc,sc);g.translate(-x,-y);windsock(x,y,v,dir,1);g.restore();return}L(DK,.7,x,y,x,y-18);O(DK,x,y-18,.6,0);const a=PI/2*(1-v),wob=sin(T*(3+v*6))*.08*(.3+v);
 g.save();g.translate(x,y-17.4);g.scale(dir,1);g.rotate(a+wob);const len=9;for(let k=0;k<5;k++){const x0=k*len/5,x1=(k+1)*len/5,h0=1.6-k*.22,h1=1.6-(k+1)*.22,wv=sin(T*8-k)*.25*v;P(k%2?'#fff':'#ff7a2a',[[x0,-h0+wv],[x1,-h1+wv],[x1,h1+wv],[x0,h0+wv]],.3)}g.restore()}
function lighthouse(x,y,o={}){const n=o.night;
 /* tower: tapered, red and white bands */const yb=y,yt=y-56,wb=7.5,wt=5;
 for(let k=0;k<5;k++){const y0=yb-k*11.2,y1=yb-(k+1)*11.2,w0=mix(wb,wt,k/5),w1=mix(wb,wt,(k+1)/5);P(k%2?'#d42a20':'#f6f2ea',[[x-w0,y0],[x+w0,y0],[x+w1,y1],[x-w1,y1]],.5)}
 P('rgba(20,22,28,.12)',[[x+1.5,yb],[x+wb,yb],[x+wt,yt],[x+1,yt]],0);
 for(let k=0;k<3;k++){BX(n?'#ffd77a':'#2a3a5a',x-1,yb-14-k*14,2,3,.3)}BX('#5a3a22',x-2,yb-6,4,6,.35);
 /* gallery and lantern */BX('#2a2f36',x-7.5,yt-1.2,15,1.6,.35);for(let k=0;k<7;k++)L(DK,.25,x-7+k*2.3,yt-1.2,x-7+k*2.3,yt-3.6);L(DK,.35,x-7.5,yt-3.6,x+7.5,yt-3.6);
 BX(n||o.lit?'#fff2a8':'#d8ecf6',x-4,yt-9.4,8,7.8,.4);for(let k=1;k<3;k++)L(DK,.25,x-4+k*8/3,yt-9.4,x-4+k*8/3,yt-1.6);
 const fl=(sin(T*1.6)+1)/2;O(`rgba(255,230,120,${.4+.6*fl})`,x,yt-5.6,1.8,0);
 P('#2a2f36',[[x-4.6,yt-9.4],[x+4.6,yt-9.4],[x,yt-13.8]],.4);L(DK,.4,x,yt-13.8,x,yt-16.6);
 /* the weather vane on top */g.save();g.translate(x,yt-16.6);const va=o.vane||0;g.scale(cos(va)||.01,1);P(DK,[[-3,-.3],[2,-.3],[2,-1.4],[3.4,0],[2,1.4],[2,.3],[-3,.3]],0);P(DK,[[-3,-.3],[-4.2,-1.4],[-3.6,0],[-4.2,1.4],[-3,.3]],0);g.restore();
 if(n||o.beam){const a=T*1.1,c=cos(a),L_=150*abs(c),sgn=c>0?1:-1,yy=yt-5.6;g.save();g.fillStyle=`rgba(255,240,170,${.22*abs(c)+.04})`;g.beginPath();g.moveTo(x,yy-1.2);g.lineTo(x+sgn*L_,yy-6-abs(sin(a))*4);g.lineTo(x+sgn*L_,yy+6+abs(sin(a))*4);g.lineTo(x,yy+1.2);g.closePath();g.fill();g.restore()}}
function boat(x,y,s,o={}){g.save();g.translate(x,y+sin(T*1.6+x)*.4*(1+(o.rough||0)*2));g.rotate(sin(T*1.3+x)*.05*(1+(o.rough||0)*3));g.scale(s,s);
 P('#1f6fb5',[[-9,-2],[9,-2],[6,2.4],[-7,2.4]],.4);L('#fff',.5,-8.5,-1,8.3,-1);BX('#f6f2ea',-3,-6,6,4,.35);BX(GLS,-2,-5.2,2,1.8,.2);L(DK,.4,1,-6,1,-12);P('#d42a20',[[1,-12],[5,-11],[1,-10]],.25);g.restore()}
function gulls(n,x0,y0,sp=4){for(let k=0;k<n;k++){const x=x0+((k*67+T*sp)%220),y=y0+(k%3)*5+sin(T*2+k)*1.2,f=sin(T*6+k)*.9;L(DK,.3,x-2,y-f,x,y,x+2,y-f)}}
function clouds(n,x0,w,y0,sp=1,s=1,c){for(let k=0;k<n;k++){const x=x0+((k*71+T*sp*(.9+(k%3)*.35))%w),y=y0+(k%5)*6;cloud(x,y,s*(.9+(k%4)*.25),c)}}
function stormcloud(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.ellipse(0,0,10,3.6,0,0,TAU);g.ellipse(-5,-2.4,5,4,0,0,TAU);g.ellipse(3,-3.6,6,4.6,0,0,TAU);g.fillStyle='#6d7686';g.fill();g.strokeStyle=K;g.lineWidth=.35;g.stroke();g.restore()}
function rain(x0,x1,y0,y1,dens=30,ang=.3){for(let k=0;k<dens;k++){const x=x0+R(k)*(x1-x0),q=(T*1.6+R(k+7))%1,y=y0+q*(y1-y0);L('rgba(200,220,240,.8)',.25,x+q*ang*8,y,x+q*ang*8+ang*1.6,y+2.4)}}
function bolt(x,y,s){if((T*.7)%1>.12)return;P('#ffe14a',[[x,y],[x+2*s,y],[x+.6*s,y+4*s],[x+2.6*s,y+4*s],[x-1*s,y+10*s],[x+.2*s,y+5.4*s],[x-1.6*s,y+5.4*s]],.3)}
function outdoors(o={}){const m=o.m||md();sky(m,o.d);
 if(m==='dawn')sun(-30,14,'#ffd36b');else if(m==='night')moon(-40,-44);else if(m==='dusk'){O('rgba(255,190,120,.45)',150,20,13,0);O('#ffb35a',150,20,7,.4)}else if(m==='day'&&o.sun!==false)sun(o.sx||-70,o.sy||-46);
 if(m==='storm'){for(let k=0;k<9;k++)stormcloud(((k*61+T*4)%520)-160,-54+(k%3)*8,1.2+(k%2)*.4)}else clouds(o.nc||9,-320,620,-62,o.csp||1,1,m==='night'?'rgba(120,130,170,.6)':undefined);
 sea(m,o.rough||0);coast(m,o);gulls(m==='night'?0:5,o.gx||70,-30,4);
 if(o.boats!==false){boat(110+sin(T*.12)*16,SL+4,.9,o);boat(200-((T*2)%120),SL+3,.7,o)}
 /* a buoy with its light */const bx=92,by=SL+6+sin(T*1.8)*.5;P('#d42a20',[[bx-1.6,by],[bx+1.6,by],[bx+1,by-4],[bx-1,by-4]],.3);O(m==='night'?'#fff2a8':'#ffcf24',bx,by-4.8,.9,.25);
 lighthouse(LX,GL,{night:m==='night'||m==='dusk',beam:m==='night'||m==='dusk'||m==='storm',vane:o.vane})}

/* ---------- the keeper's weather room ---------- */
function windowView(x,y,w,h,kind){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 const sk=kind==='storm'?['#59657a','#8a95a6']:kind==='night'?['#121a33','#2c3a64']:['#7fc2ee','#d9eefa'];BX(lg(0,y,0,y+h,...sk),x,y,w,h,0);
 if(kind==='storm'){for(let k=0;k<4;k++)stormcloud(x+((k*13+T*6)%(w+16))-8,y+5+(k%2)*4,.55);rain(x,x+w,y+6,y+h,26,.6);bolt(x+w*.6,y+8,.6)}
 else if(kind==='night'){moon(x+w*.7,y+h*.25)}
 else {sun(x+w*.75,y+h*.22);for(let k=0;k<2;k++)cloud(x+((k*20+T*1.2)%(w+14))-7,y+h*.42+k*3,.45)}
 BX(kind==='storm'?'#3f5a72':kind==='night'?'#24365c':'#3f8fc8',x,y+h*.66,w,h*.34,0);for(let k=0;k<10;k++){const xx=x+((k*9+T*(kind==='storm'?6:1.5))%w),yy=y+h*.7+(k%3)*2.4;L('rgba(255,255,255,.6)',.25,xx,yy,xx+1.6+(kind==='storm'?1:0),yy)}
 g.restore();BX(null,x,y,w,h,.8);L(WOOD2,.9,x+w/2,y,x+w/2,y+h);L(WOOD2,.9,x,y+h/2,x+w,y+h/2);BX(WOOD,x-1.5,y+h,w+3,2,.4)}
function naLand(){/* North America on the wall map, in map units 0..96 x 0..60 */
 return [[3,18],[8,12],[16,9],[26,10],[34,8],[42,10],[48,12],[50,18],[54,24],[58,20],[57,14],[62,10],[68,12],[72,16],[76,20],[80,24],[78,28],[83,30],[78,34],[72,36],[70,40],[66,46],[64,50],[62,54],[61,59],[58,53],[54,50],[46,50],[42,54],[41,60],[34,60],[30,52],[26,46],[22,40],[20,32],[16,28],[12,24],[8,22]]}
const MP=(u,v)=>[MX0+u,MY0+v];
function mapBase(o={}){/* frame, sea, land, lakes, islands, grid */RR(WOOD2,MX0-2.4,MY0-2.4,MW+4.8,MH+4.8,1,.6);BX('#cfe6f4',MX0,MY0,MW,MH,.4);
 g.save();g.beginPath();g.rect(MX0,MY0,MW,MH);g.clip();
 for(let k=1;k<8;k++)L('rgba(31,111,181,.18)',.2,MX0+k*12,MY0,MX0+k*12,MY0+MH);for(let k=1;k<5;k++)L('rgba(31,111,181,.18)',.2,MX0,MY0+k*12,MX0+MW,MY0+k*12);
 const land=o.landC||'#efe3c2';P(land,naLand().map(([u,v])=>MP(u,v)),.4);P('#cfe6f4',[[48,13],[56,12],[58,16],[56,22],[52,24],[49,19]].map(([u,v])=>MP(u,v)),.3);
 [[[30,3],[38,2],[40,6],[32,6]],[[42,4],[52,2],[56,6],[46,8]],[[62,0],[80,-2],[77,8],[66,9]]].forEach(p=>P(land,p.map(([u,v])=>MP(u,v)),.3));
 [[60,36,3,1.6],[66,35,2,1.2],[55,33,2,1.4]].forEach(([u,v,a,b])=>O('#cfe6f4',MX0+u,MY0+v,a,.25,b));
 if(o.inner)o.inner();g.restore();
 /* pins in the corners */[[0,0],[MW,0],[0,MH],[MW,MH]].forEach(([u,v])=>O('#d42a20',MX0+u,MY0+v,.9,.25))}
function isoRings(cx,cy,n,r0,dr,ecc=0,c='rgba(29,63,122,.85)',lw=.4,sq=.8){for(let i=0;i<n;i++){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.ellipse(cx-ecc*i,cy,r0+dr*i,(r0+dr*i)*sq,0,0,TAU);g.stroke()}}
function sysMark(t,x,y,z=4){txt(t,x,y,z,t==='L'?'#d42a20':'#1f6fb5');}
function spin(cx,cy,R0,R1,n,ccw,inward,sp=1,c='#1d3f7a',sq=.8,len=.35){/* particles turning round a pressure centre */for(let k=0;k<n;k++){const q=(T*.08*sp+R(k*3.3))%1,r=inward?mix(R1,R0,q):mix(R0,R1,q),a0=R(k)*TAU,a=a0+(ccw?-1:1)*(T*sp*.6+q*2.5);const x=cx+cos(a)*r,y=cy+sin(a)*r*sq,da=(ccw?-1:1)*len,dr=inward?-1.2:1.2;
 const x2=cx+cos(a+da)*(r+dr),y2=cy+sin(a+da)*(r+dr)*sq;al(sin(q*PI),()=>arrow(x,y,x2,y2,c,.32))}}
function globe(cx,cy,r,o={}){/* the globe on its brass stand */const rot=T*(o.sp||.25);
 L('#b08a3a',1.2,cx,cy+r+2,cx,PY1-6);P('#8a6a2a',[[cx-8,PY1-6],[cx+8,PY1-6],[cx+5,PY1-9],[cx-5,PY1-9]],.4);g.strokeStyle='#b08a3a';g.lineWidth=1;g.beginPath();g.arc(cx,cy,r+2,-PI*.85,PI*.85,true);g.stroke();
 g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.clip();BX('#5aa8dc',cx-r,cy-r,2*r,2*r,0);
 /* continents drift by as the globe turns */for(let k=0;k<6;k++){const lon=((k*1.05+rot)%TAU),c=cos(lon);if(c<-.1)continue;const x=cx+sin(lon)*r*.9,y=cy+[-.45,-.1,.25,-.3,.15,.5][k]*r,s=r*(.16+.06*(k%3))*(.3+.7*c);al(.9,()=>O('#9fc07a',x,y,s,.25,s*.8))}
 if(o.zones){/* cold polar air on top, warm tropical air at the equator */g.fillStyle='rgba(214,234,252,.9)';g.beginPath();g.moveTo(cx-r,cy-r);g.lineTo(cx+r,cy-r);for(let x=r;x>=-r;x-=1){const y=-r*.08+sin(x*.32-T*.9)*r*.12*(o.wave||0);g.lineTo(cx+x,cy+y)}g.closePath();g.fill();
  g.fillStyle='rgba(248,170,110,.82)';g.beginPath();g.moveTo(cx-r,cy+r);g.lineTo(cx+r,cy+r);for(let x=r;x>=-r;x-=1){const y=-r*.08+sin(x*.32-T*.9)*r*.12*(o.wave||0);g.lineTo(cx+x,cy+y)}g.closePath();g.fill();
  if(o.front){g.strokeStyle='#14161c';g.lineWidth=.9;g.beginPath();for(let x=-r;x<=r;x+=1){const y=-r*.08+sin(x*.32-T*.9)*r*.12*(o.wave||0);x===-r?g.moveTo(cx+x,cy+y):g.lineTo(cx+x,cy+y)}g.stroke();
   for(let x=-r+2;x<r;x+=5){const y=-r*.08+sin(x*.32-T*.9)*r*.12*(o.wave||0);P(COLD,[[cx+x-1.1,cy+y],[cx+x+1.1,cy+y],[cx+x,cy+y+1.6]],.2);g.beginPath();g.arc(cx+x+2.5,cy+y,1,PI,TAU);ink(WARM,.2)}}}
 g.restore();
 /* light from the upper left, and the meridians */g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.clip();for(let k=0;k<6;k++){const lon=(k*PI/6+rot)%PI;g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=.25;g.beginPath();g.ellipse(cx,cy,abs(cos(lon))*r,r,0,0,TAU);g.stroke()}
 for(let k=-2;k<=2;k++){const y=cy+k*r*.38;L('rgba(255,255,255,.35)',.25,cx-r,y,cx+r,y)}O('rgba(20,30,60,.22)',cx+r*.35,cy+r*.3,r*.95,0);O('rgba(255,255,255,.25)',cx-r*.4,cy-r*.45,r*.3,0);g.restore();g.beginPath();g.arc(cx,cy,r,0,TAU);ink(null,.6)}
function barometer(level,o={}){/* the keeper's mercury barometer on its board: level in mm Hg */const x=BRX,top=-42,base=34;
 RR(WOOD,x-9,top-4,18,base-top+12,2,.5);RR('#f6efe0',x-7.2,top,14.4,48,1,.35);
 /* the mm scale, 700 to 800 */const yOf=mm=>base-4-(mm-700)*0.52-20;for(let mm=700;mm<=800;mm+=5){const y=yOf(mm);if(y<top+1)continue;L(DK,mm%20===0?.35:.2,x+2.4,y,x+(mm%20===0?5.6:4.2),y);if(mm%20===0)txt(String(mm),x-4.4,y,1.7,DK)}
 /* glass tube, vacuum at the top */const ly=yOf(level);RR('rgba(220,236,246,.9)',x-1.4,top+1,2.8,base-top+1,1.4,.35);RR('#9aa6b4',x-.9,ly,1.8,base-ly+2,.6,0);O('#c3ccd6',x,ly,.9,0,.5);
 /* the bowl of mercury */P('#d9e4ee',[[x-8,base-2],[x+8,base-2],[x+6.4,base+5],[x-6.4,base+5]],.45);BX('#9aa6b4',x-7.4,base-.6,14.8,1.2,0);
 if(o.push){const n=o.push;for(let k=-1;k<=1;k+=2)for(let j=0;j<2;j++){const q=(T*.8+j*.5)%1,xx=x+k*(4.2+j*1.6),y0=base-12+q*6;al(sin(q*PI),()=>arrow(xx,y0,xx,y0+3.4*n,COLD,.45))}}
 return {x,yOf,ly,top,base}}
function aneroid(x,y,r,hpa){O('#b08a3a',x,y,r+1.4,.5);O('#f8f4e8',x,y,r,.35);for(let v=960;v<=1060;v+=10){const a=PI*.75+(v-960)/100*PI*1.5;L(DK,.3,x+cos(a)*r*.8,y+sin(a)*r*.8,x+cos(a)*r*.95,y+sin(a)*r*.95);if(v%20===0)txt(String(v),x+cos(a)*r*.62,y+sin(a)*r*.62,r*.13,DK)}
 txt('RAIN',x-r*.5,y+r*.55,r*.12,'#2f4fb5');txt('FAIR',x+r*.5,y+r*.55,r*.12,'#d42a20');txt('hPa',x,y+r*.35,r*.13,DK);
 const a=PI*.75+(hpa-960)/100*PI*1.5;L('#14161c',.6,x,y,x+cos(a)*r*.84,y+sin(a)*r*.84);O('#b08a3a',x,y,.9,.25)}
function radio(x,y){RR('#8a5a34',x-8,y-6,16,9,1.4,.45);O('#e8dcc0',x-3.6,y-1.6,3,.3);for(let k=-2;k<=2;k++)L('#5a3a22',.25,x-6.4,y-1.6+k*.9,x-.8,y-1.6+k*.9);BX('#f6efe0',x+1,y-4.6,6,2.2,.3);L('#d42a20',.3,x+3+sin(T*.4)*2,y-4.6,x+3+sin(T*.4)*2,y-2.4);O(DK,x+2.4,y+.4,.9,.25);O(DK,x+5.6,y+.4,.9,.25);L(DK,.35,x+5,y-6,x+7.4,y-8.6)}
function room(o={}){const wk=o.wx||'day';
 /* the cut-away frame: the cottage wall around the room */RR('#f6f2ea',PX0-5,PY0-5,PX1-PX0+10,PY1-PY0+10,3,.9);for(let k=0;k<26;k++)L('rgba(20,22,28,.14)',.25,PX0-5,PY0-3+k*4.4,PX1+5,PY0-3+k*4.4);
 BX('#f0e4c8',PX0,PY0,PX1-PX0,PY1-PY0,.6);g.save();g.beginPath();g.rect(PX0,PY0,PX1-PX0,PY1-PY0);g.clip();
 /* wallpaper with a small anchor pattern, wainscot, floor */for(let x=PX0+6;x<PX1;x+=10)for(let y=PY0+6;y<22;y+=10){O('rgba(31,111,181,.12)',x+(y%20?5:0),y,.9,0)}
 BX('#c89a66',PX0,22,PX1-PX0,28,.45);for(let x=PX0+8;x<PX1;x+=14)BX(null,x,25,10,20,.25);BX(WOOD2,PX0,50,PX1-PX0,8,.45);for(let x=PX0;x<PX1;x+=9)L('rgba(20,22,28,.3)',.2,x,50,x,58);
 /* the window to the sea */windowView(372,-44,34,30,wk);
 /* the shelf with the logbook, the lamp and the aneroid */BX(WOOD,362,14,48,2.4,.4);BX('#2a4f7a',366,8.4,7,5.6,.35);BX('#8d2a20',374,9.4,6,4.6,.35);
 /* oil lamp, flame flickers */const fl=.4+.2*sin(T*9);BX('#b08a3a',400,10.6,6,3.4,.35);O('rgba(255,240,190,.7)',403,6,2.6,.25,3.4);O('#ffcf24',403,6.4,fl,0,fl*2);
 /* desk under the barometer */BX(WOOD,336,44,40,2.6,.45);L(WOOD2,1,338,46.6,338,50);L(WOOD2,1,374,46.6,374,50);BX('#f6efe0',362,41.4,9,2.6,.3);L('#1f6fb5',.25,366.5,41.4,366.5,44);RR('#1f6fb5',366,37.6,3.4,3.6,.6,.3);
 /* coat and sou'wester on a peg */L(DK,.5,322+200,-40,322+200,-40);
 if(o.map!==false){mapBase(o.mapo||{})}
 barometer(o.level||760+sin(T*.4)*2,{push:o.push});aneroid(o.anX||388,o.anY||-4.6,o.anR||6.6,o.hpa||1013.2);radio(o.rdX||388,o.rdY||11);
 globe(GBX,GBY,GBR,o.glo||{});
 g.restore()}

/* ---------- the scenes ---------- */
function scene(){const s=S_();
 if(at('title')){outdoors({m:'dawn',sock:.4})}
 if(at('why')){outdoors({sock:.7,csp:3});/* the air moves: streaks blowing in off the sea, clouds sailing over the coast */
  for(let k=0;k<14;k++){const q=(T*.25+R(k))%1,x=mix(150,-30,q),y=-30+R(k+2)*52;al(sin(q*PI),()=>harrow(x,y,PI,8,'#fff',.55))}
  lab('HIGH',96,-30,BLUE,3.2);lab('LOW',4,-30,'#d42a20',3.2);arrow(88,-30,12,-30,'rgba(29,63,122,.8)',.7)}
 if(at('press')){outdoors({sock:.3,boats:false});/* a column of air pressing down on the headland */const x0=-14,x1=4,top=-80;
  g.save();g.fillStyle='rgba(191,224,242,.55)';g.fillRect(x0,top,x1-x0,GL-top);g.restore();g.strokeStyle='rgba(29,63,122,.8)';g.lineWidth=.4;g.setLineDash([1,.8]);g.strokeRect(x0,top,x1-x0,GL-top);g.setLineDash([]);
  /* air is denser near the ground */for(let k=0;k<90;k++){const f=R(k*2.1),y=GL-1-(f*f)*(GL-top-2),x=x0+1+R(k*5.3)*(x1-x0-2)+sin(T*2+k)*.3;O(k%2?COLD:'#7fb8e8',x,y,.45,0)}
  /* slabs of air, each one weighs on the one below */for(let i=0;i<5;i++){const y=GL-6-i*14;L('rgba(29,63,122,.5)',.3,x0,y,x1,y);const q=(T*.7+i*.2)%1;al(s>=1?1:.3,()=>arrow((x0+x1)/2,y-6+q*2,(x0+x1)/2,y-1+q*2,NAVY,.5))}
  BX('#ffcf24',x0-1,GL-1.2,x1-x0+2,1.6,.35);
  if(s>=1)lab('WEIGHT OF THE AIR ABOVE',(x0+x1)/2,-36,NAVY,2.6);if(s>=2){lab('SURFACE PRESSURE',(x0+x1)/2,GL+5,'#d42a20',2.4)}}
 if(at('baro','units','iso','low','high','kinds','na','grad','front','cor','q1')){
  const RO={};if(at('baro')){RO.push=s>=2?1.4:.8;RO.level=s>=2?760+12*sm(clamp(W.SE*.6))+sin(T*.6)*1.2:760+sin(T*.5)}
  if(at('low'))RO.wx=s>=3?'storm':'day';if(at('high'))RO.wx='day';
  if(at('units'))RO.hpa=1013.2+sin(T*.6)*.4;
  RO.mapo={inner(){mapScene(s)}};if(at('front'))RO.glo={zones:true,front:s>=2,wave:s>=3?1:s>=2?.35:0,sp:.15};if(at('cor'))RO.glo={sp:.5};
  room(RO);roomLabels(s)}
 if(at('mass')){outdoors({sock:.5,boats:false,nc:6});/* a big air mass resting on the sea, in even layers */const x0=82,x1=212,top=-62,bot=SL;
  const LY=[['#ffd0c0','#e2483a'],['#ffe0c8','#e98a4a'],['#d6eaf8','#5aa8dc'],['#c3dcf2','#2f7fd0']];
  for(let i=0;i<4;i++){const y0=top+i*(bot-top)/4,y1=top+(i+1)*(bot-top)/4;g.save();g.globalAlpha=.42;BX(LY[3-i][0],x0,y0,x1-x0,y1-y0,0);g.restore();
   for(let k=0;k<5;k++){const xx=x0+14+k*26+sin(T*.5+i)*1.4,yy=(y0+y1)/2;g.save();g.translate(xx,yy);g.scale(1.9,1.9);thermo(0,0,i);drop(3.6,.6,i);g.restore()}L('rgba(29,63,122,.55)',.3,x0,y1,x1,y1)}
  g.strokeStyle=NAVY;g.lineWidth=.5;g.setLineDash([1.4,.9]);g.strokeRect(x0,top,x1-x0,bot-top);g.setLineDash([]);
  if(s>=1)lab('SAME ACROSS EACH LAYER',(x0+x1)/2,top+4,NAVY,2.6);
  if(s>=2){for(let k=0;k<8;k++){const q=(T*.4+k/8)%1;al(sin(q*PI),()=>arrow(x0+10+k*15,bot+2-q*1,x0+10+k*15,bot-5-q*5,'#2f7fd0',.4))}lab('TAKES ON THE SEA BELOW',(x0+x1)/2,bot+7,'#2f7fd0',2.4)}}
 if(at('wind')){outdoors({sock:.95,bend:1.2,csp:5,wind:2});/* wind: air moving sideways across the headland */
  for(let k=0;k<20;k++){const q=(T*.35+R(k))%1,x=mix(-70,70,q),y=-36+R(k+3)*60;al(sin(q*PI),()=>harrow(x,y,0,7,'#fff',.5))}
  if(s>=1)lab('HORIZONTAL',-14,-24,NAVY,2.8);
  if(s>=2){/* the isobars over the headland: the wind follows them */const iy=x=>-14+0.0016*(x-10)*(x-10);for(let i=0;i<3;i++){g.strokeStyle='rgba(29,63,122,.7)';g.lineWidth=.45;g.setLineDash([1.6,1]);g.beginPath();for(let x=-50;x<=60;x+=2){const y=iy(x)+i*12-12;x===-50?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();g.setLineDash([]);txt(String(1008+i*4),56,iy(56)+i*12-14,1.8,NAVY)}
   for(let k=0;k<9;k++){const q=(T*.12+k/9)%1,x=mix(-30,50,q),i=k%3,y=iy(x)+i*12-12,y2=iy(x+3)+i*12-12;al(sin(q*PI),()=>arrow(x,y,x+3,y2,'#d42a20',.5))}lab('ALONG THE ISOBARS',14,-36,'#d42a20',2.4)}}
 if(at('sea','land')){const n=at('land');outdoors({m:n?'night':'day',sock:.8,sockDir:n?1:-1,sx:-2,sy:-50,boats:true,nc:5});breezeLoop(n,s)}
 if(at('diur')){const d=(sin(T*.45)+1)/2;outdoors({m:d>.5?'day':'night',sun:false,sock:.15+.8*d,boats:false,nc:6});windsock(-54,GL+8,.1+.85*d,1,2.2);
  /* the sun crosses by day, the moon by night */if(d>.5)sun(-100+cos(T*.45)*14,-44+(1-d)*20);else moon(-100-cos(T*.45)*14,-44-d*20);
  if(d>.5)for(let k=0;k<6;k++){const q=(T*.5+k/6)%1;al(sin(q*PI)*d,()=>arrow(-120+k*22,GL-2-q*10,-120+k*22,GL-8-q*14,'#e98a4a',.5))}
  for(let k=0;k<12;k++){const q=(T*(.12+.4*d)+R(k))%1,x=mix(-130,40,q),y=-20+R(k+3)*40;al(sin(q*PI)*(.2+.8*d),()=>harrow(x,y,0,4+5*d,'#fff',.45))}
  lab(d>.5?'DAY: STRONGER':'NIGHT: WEAKER',-40,-30,d>.5?'#d42a20':NAVY,2.8);if(s>=1&&d>.5)lab('VERTICAL CURRENTS',-80,GL-26,'#e98a4a',2.2);if(s>=2&&d<=.5)lab('HEATING STOPS',-80,GL-26,NAVY,2.2)}
 if(at('veer')){outdoors({sock:.5,vane:.2});veerScene(s)}
 if(at('lowsys','highsys')){pSys(at('lowsys')?'L':'H',s)}
 if(at('q4')){outdoors({m:'dusk',sock:.3})}
 if(at('q2')){outdoors({sock:.5});/* morning on the village green: cool, moist Atlantic air drifting in */for(let k=0;k<8;k++){const q=(T*.1+k/8)%1;al(sin(q*PI)*.6,()=>O('rgba(255,255,255,.7)',mix(80,-140,q),GL-6-(k%3)*4,6,0,2))}}
 if(at('q3')){outdoors({sock:.8,sockDir:-1});for(let k=0;k<10;k++){const q=(T*.3+R(k))%1,x=mix(200,70,q),y=GL-8+R(k+2)*-14;al(sin(q*PI),()=>harrow(x,y,PI,6,'#fff',.45))}}
 if(at('end')){outdoors({m:'dusk',sock:.4})}
}
function thermo(x,y,i){const c=['#2f7fd0','#5aa8dc','#e98a4a','#e2483a'][3-i];RR('#fff',x-.7,y-3,1.4,5,.7,.25);BX(c,x-.35,y-2.2+2.4*(1-(4-i)/4),.7,2.4*((4-i)/4)+1.2,0);O(c,x,y+2.2,1,.25)}
function drop(x,y,i){g.beginPath();g.moveTo(x,y-1.6);g.quadraticCurveTo(x+1.2,y,x,y+.8);g.quadraticCurveTo(x-1.2,y,x,y-1.6);ink('#5aa8dc',.2)}
function breezeLoop(n,s){/* the sea or land breeze: a loop of air between the land and the water */const xl=6,xs=118,yb=GL-4,yt=-40,dir=n?-1:1;
 /* the land heats by day, cools at night; the sea changes little */if(!n){for(let k=0;k<7;k++){const q=(T*.6+k/7)%1;al(sin(q*PI)*.7,()=>L('#e98a4a',.35,-30+k*8,GL-q*6,-29+k*8+sin(q*8),GL-2-q*6))}}
 const path=q=>{/* q 0..1 round the loop: low level from the sea to the land by day */const pts=[[xs,yb],[xl,yb],[xl,yt],[xs,yt]];const seg=floor(q*4),u=q*4-seg,a=pts[seg],b=pts[(seg+1)%4];return [mix(a[0],b[0],u),mix(a[1],b[1],u)]};
 for(let k=0;k<16;k++){let q=(T*.06+k/16)%1;if(n)q=1-q;const [x,y]=path(q),[x2,y2]=path((q+(n?-.006:.006)+1)%1);harrow(x,y,atan2(y2-y,x2-x),5,n?'#ffcf24':'#fff',.8)}
 g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=.35;g.setLineDash([1,1]);g.strokeRect(xl,yt,xs-xl,yb-yt);g.setLineDash([]);
 const LL=n?['HIGH','#1f6fb5']:['LOW','#d42a20'],SS=n?['LOW','#d42a20']:['HIGH','#1f6fb5'];lab(LL[0],22,yt+12,LL[1],3.2);lab(SS[0],100,yt+12,SS[1],3.2);
 if(s>=1)lab(n?'LAND COOLS FASTER':'LAND HEATS FASTER',24,GL+12,n?'#ffcf24':'#e98a4a',2.4,n?K:'#fff');
 if(s>=2)lab(n?'LAND BREEZE: LAND TO SEA':'SEA BREEZE: FROM THE WATER',96,SL+9,n?'#ffcf24':'#1d3f7a',2.6,n?K:'#fff')}
function veerScene(s){/* three heights beside the lighthouse: the wind turns clockwise and grows stronger as we climb */const cx=96;
 const dial=(y,r,deg,c,tl,sp)=>{O('#f8f4e8',cx,y,r,.45);for(let k=0;k<36;k++){const a=k*TAU/36-PI/2;L(DK,k%9===0?.35:.18,cx+cos(a)*r*.82,y+sin(a)*r*.82,cx+cos(a)*r*.95,y+sin(a)*r*.95)}
  ['N','E','S','W'].forEach((t,i)=>{const a=i*PI/2-PI/2;txt(t,cx+cos(a)*r*.65,y+sin(a)*r*.65,r*.2,DK)});
  /* the wind's direction in degrees: a pointer from that bearing */const a=deg*PI/180-PI/2;harrow(cx+cos(a)*r*.6,y+sin(a)*r*.6,a+PI,r*1.1,c,.5+sp*.25);txt(String(Math.round(deg)).padStart(3,'0'),cx,y+r*.3,r*.22,c);if(tl)lab(tl,cx,y+r+3.4,c,2.1)};
 if(s<3){let deg=95,c=NAVY,tl='';const p=sm(clamp(W.SE*.4));if(s===1){deg=90+10*p;c='#d42a20';tl='VEERS: CLOCKWISE'}else if(s===2){deg=100-10*p;c=BLUE;tl='BACKS: COUNTER-CLOCKWISE'}else deg=95+sin(T*.6)*5;
  dial(-6,17,deg,c,'',1);if(tl)lab(tl,cx,-28,c,2.6);
  /* the arc of the turn */if(s>=1){g.strokeStyle=c;g.lineWidth=.6;g.beginPath();g.arc(cx,-6,19.5,-PI/2+90*PI/180,-PI/2+deg*PI/180,s===2);g.stroke()}}
 else{dial(-38,8,100,'#d42a20','HIGH: VEERED, FAST',2);dial(-12,8,95,BLUE,'',1);dial(14,8,90,NAVY,'LOW: BACKED, SLOW',0);
  for(let i=0;i<3;i++){const y=[-38,-12,14][i],sp=[1.6,1,.5][i];for(let k=0;k<4;k++){const q=(T*.3*sp+k/4)%1;al(sin(q*PI),()=>harrow(56+q*20,y-6+k*3,0,3+sp*3,'#fff',.4))}}
  lab('FRICTION NEAR THE SURFACE',50,GL+14,'#8d4a3a',2.2)}}
function pSys(k,s){/* a pressure system over the sea, seen as a great wheel of wind round its centre */const low=k==='L',cx=118,cy=-14;
 outdoors({m:low?'storm':'day',sock:low?.95:.2,rough:low?1:0,nc:low?0:4,boats:true});
 if(low){rain(-60,220,-50,SL,60,.6);bolt(150,-40,1.4);bolt(70,-46,1)}
 else{/* the high's shield: bad weather turned away at the edge */g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=.6;g.setLineDash([2,1.4]);g.beginPath();g.ellipse(cx,cy+8,80,34,0,PI,TAU);g.stroke();g.setLineDash([]);if(s>=3){stormcloud(cx-92+sin(T*.4)*2,cy-14,.9);stormcloud(cx+94-sin(T*.4)*2,cy-10,.8)}}
 /* the wheel of wind */const n=low?44:26,sp=low?2.2:.7;for(let i=0;i<4;i++){g.strokeStyle=low?'rgba(255,255,255,.35)':'rgba(29,63,122,.25)';g.lineWidth=.3;g.beginPath();g.ellipse(cx,cy,14+i*(low?10:14),(14+i*(low?10:14))*.36,0,0,TAU);g.stroke()}
 spin(cx,cy,8,low?46:56,n,low,low,sp,low?'#ffffff':'#1d3f7a',.36,low?.4:.25);
 RR(low?'#d42a20':'#1f6fb5',cx-4,cy-4,8,8,1.4,.45);txt(k,cx,cy+.2,6,'#fff');
 if(s>=1)lab(low?'COUNTER-CLOCKWISE AND INWARD':'CLOCKWISE AND OUTWARD',cx,cy-22,low?'#d42a20':BLUE,2.6);
 if(s>=2)lab(low?'STRONG WIND, MOVES FAST':'WEAK WIND, MOVES SLOWLY',cx,cy+12,NAVY,2.4);
 if(s>=3)lab(low?'BRIEF POOR WEATHER':'FAIR WEATHER',cx,SL+7,low?'#2a2f36':'#2f8a3a',2.6)}
function mapScene(s){/* what the keeper plots on the wall map for each slide */const id=CURID;
 if(at('iso','q1')){/* reporting stations */const ST=[[14,20,1012],[24,30,1008],[30,18,1016],[38,26,1012],[46,34,1004],[52,28,1000],[58,40,1004],[66,32,1000],[72,26,1004],[40,40,1012],[30,42,1016],[62,22,1008]];
  ST.forEach(([u,v,p],i)=>{const [x,y]=MP(u,v);const on=s>=1||at('q1');O('#d42a20',x,y,.7,.2);if(on){al(.6+.4*sin(T*3+i),()=>O('rgba(212,42,32,.35)',x,y,1.6,0));txt(String(p),x,y-2,1.5,DK)}});
  if(s>=2||at('q1')){const p=at('q1')?1:sm(clamp(W.SE*.5)+(s>2?1:0));const [lx,ly]=MP(62,32),[hx,hy]=MP(26,26);al(p,()=>{isoRings(lx,ly,4,4,4.4,.4);isoRings(hx,hy,3,5,5,0,'rgba(31,111,181,.85)');sysMark('L',lx,ly);sysMark('H',hx,hy)})}
  if(s>=3){const [lx,ly]=MP(62,32);[996,1000,1004,1008].forEach((v,i)=>{const r=4+4.4*i;txt(String(v),lx-.4*i+r,ly-1.8-.2*i,1.4,NAVY)})}}
 if(at('low')){const drift=s>=2?((T*1.6)%26):0;const [lx,ly]=MP(44+drift,30);isoRings(lx,ly,4,4,4.4,0);spin(lx,ly,3,20,26,true,true,1.4,'#d42a20',.8);sysMark('L',lx,ly,4.4);
  if(s>=2){const [ax,ay]=MP(30,48);arrow(ax,ay,ax+22,ay,'#d42a20',.5);txt('EAST',ax+11,ay+2.4,1.8,'#d42a20');txt('800 km/day summer · 1 100 km/day winter',MX0+48,MY0+57,1.7,DK)}
  if(s>=3){for(let k=0;k<3;k++){const a=k*2.1+T*.4,x=lx+cos(a)*12,y=ly+sin(a)*9;stormcloud(x,y,.32);bolt(x,y+1,.4)}/* a funnel cloud */const fx=lx+16,fy=ly+6;P('#6d7686',[[fx-2.4,fy-3],[fx+2.4,fy-3],[fx+.4+sin(T*4)*.3,fy+4],[fx-.4+sin(T*4)*.3,fy+4]],.25)}}
 if(at('high')){const [hx,hy]=MP(36,32);isoRings(hx,hy,3,6,7,0,'rgba(31,111,181,.85)');spin(hx,hy,3,22,16,false,false,.45,'#1f6fb5',.8,.25);sysMark('H',hx,hy,4.4);
  if(s>=3){txt('STATIONARY FOR DAYS',hx,hy+26,1.8,'#1f6fb5')}}
 if(at('kinds')){/* source regions: the surface decides */const RG=[['ARCTIC',48,6,'rgba(220,235,250,.9)',1],['POLAR',40,22,'rgba(160,200,240,.55)',2],['TROPICAL',52,55,'rgba(255,170,120,.55)',3]];
  if(s>=3){g.fillStyle='rgba(220,235,250,.7)';g.fillRect(MX0,MY0,MW,13)}if(s>=4){g.fillStyle='rgba(160,200,240,.35)';g.fillRect(MX0,MY0+13,MW,20)}if(s>=5){g.fillStyle='rgba(255,170,120,.4)';g.fillRect(MX0,MY0+46,MW,14)}
  for(let k=0;k<10;k++){const [x,y]=MP(30+R(k)*28,20+R(k+4)*20);if(s>=1)al(.5,()=>O('#c9a26a',x,y,.6,0))}
  for(let k=0;k<10;k++){const [x,y]=MP(4+R(k)*12,30+R(k+2)*22);if(s>=2)drop(x,y+sin(T*2+k)*.4,0)}
  for(let k=0;k<6;k++){const [x,y]=MP(84+R(k)*10,34+R(k+2)*20);if(s>=2)drop(x,y+sin(T*2+k)*.4,0)}}
 if(at('na')){/* the five air masses with their arrows into the continent */const AM=[['cA',34,12,'#7fb8e8'],['mA',10,6,'#9fd0f0'],['cP',40,26,'#a9c8ea'],['mP',6,34,'#5aa8dc'],['mP',88,32,'#5aa8dc'],['mT',52,56,'#f2a07a']];
  AM.forEach(([t,u,v,c],i)=>{const [x,y]=MP(u,v);al(.55,()=>O(c,x,y,7+sin(T+i)*.4,0,5));});
  const AR=[[34,12,40,20],[10,6,18,14],[40,26,48,34],[6,34,16,34],[88,32,78,30],[52,56,50,46]];AR.forEach(([a,b,c,d],i)=>{const q=(T*.3+i*.17)%1,[x1,y1]=MP(a,b),[x2,y2]=MP(mix(a,c,q),mix(b,d,q));al(sin(q*PI),()=>arrow(x1,y1,x2,y2,'#1d3f7a',.35))});
  if(s>=2){const [x,y]=MP(80,28);g.strokeStyle='#d42a20';g.lineWidth=.6;g.beginPath();g.arc(x,y,5+sin(T*3)*.4,0,TAU);g.stroke()}}
 if(at('grad')){/* bunched isobars on one side, spread on the other */const [cx,cy]=MP(50,30);for(let i=0;i<5;i++){g.strokeStyle='rgba(29,63,122,.85)';g.lineWidth=.4;g.beginPath();g.ellipse(cx-i*3.4,cy,5+i*6,(5+i*6)*.75,0,0,TAU);g.stroke()}sysMark('L',cx,cy,4);
  for(let k=0;k<6;k++){const q=(T*.6+k/6)%1,a=-.9+q*1.8,r=21,x=cx+11*0+cos(a)*r-6,y=cy+sin(a)*r*.75;al(sin(q*PI),()=>arrow(cx-6+cos(a)*r,cy+sin(a)*r*.75,cx-6+cos(a+.18)*r,cy+sin(a+.18)*r*.75,'#d42a20',.5))}
  for(let k=0;k<4;k++){const q=(T*.15+k/4)%1,a=PI-.7+q*1.4,r=30;al(sin(q*PI),()=>arrow(cx-13.6+cos(a)*r,cy+sin(a)*r*.75,cx-13.6+cos(a+.08)*r,cy+sin(a+.08)*r*.75,'#1f6fb5',.35))}}
 if(at('front','cor')){/* the map rests; the globe does the teaching */const [hx,hy]=MP(40,8);sysMark('H',hx,hy,3)}}
function roomLabels(s){const id=CURID;
 if(at('baro')){const b={x:BRX};if(s>=1)lab('TUBE IN A BOWL OF MERCURY',BRX,40.4,NAVY,2.2);if(s>=2)lab('MORE PRESSURE: HIGHER',386,26,'#d42a20',2.4);if(s>=3)lab('760 mm Hg = 29.92"',386,34,'#1f6fb5',2.4)}
 if(at('units')){if(s>=1){/* one square centimetre under 1 000 dynes */const x=366,y=-18;BX('#ffcf24',x-3,y,6,1.4,.35);const q=(T*.8)%1;arrow(x,y-7+q*2,x,y-1+q*.5,'#d42a20',.5);lab('1 000 DYNES ON 1 cm²',x,y-10,'#d42a20',2.1)}
  if(s>=2)lab('1013.2 hPa',388,-16,NAVY,2.4);if(s>=3){bubble('101.32 kPa',372,3,2)}}
 if(at('iso')){if(s>=1)lab('STATION READINGS',MX0+20,MY0-5,'#d42a20',2.4);if(s>=2)lab('ISOBARS',MX0+62,MY0-5,NAVY,2.4);if(s>=3)lab('4 hPa APART',MX0+86,MY0+14,NAVY,2.2)}
 if(at('low')){lab('LOW: CYCLONE, DEPRESSION',MX0+48,MY0-5,'#d42a20',2.4);if(s>=3)lab('THUNDERSTORMS AND TORNADOES',MX0+48,MY0+64,'#2a2f36',2.2)}
 if(at('high')){lab('HIGH: ANTI-CYCLONE',MX0+48,MY0-5,'#1f6fb5',2.4);if(s>=2)lab('LIGHT, VARIABLE WINDS',MX0+56,MY0+52,NAVY,2.1)}
 if(at('kinds')){const T5=[['CONTINENTAL: DRY',44,30,'#8d6a3a'],['MARITIME: MOIST',12,46,'#1f6fb5'],['ARCTIC: COLD',70,4.4,'#2f7fd0'],['POLAR: COOL',72,22,'#5a8ab8'],['TROPICAL: WARM',74,54,'#e2483a']];T5.forEach(([t,u,v,c],i)=>{if(s>i){const [x,y]=MP(u,v);lab(t,x,y,c,2)}})}
 if(at('na')){const T6=[['cA',34,12],['mA',10,6],['cP',40,26],['mP',6,34],['mP',88,32],['mT',52,56]];T6.forEach(([t,u,v])=>{const [x,y]=MP(u,v);lab(t,x,y,t[0]==='c'?'#8d6a3a':'#1f6fb5',2.4)});if(s>=2)lab('ATLANTIC CANADA: COOL, MOIST',MX0+60,MY0-5,'#d42a20',2.2)}
 if(at('grad')){const [cx,cy]=MP(50,30);if(s>=1)lab('CLOSE: STRONG WIND',cx+20,cy-20,'#d42a20',2.2);if(s>=2)lab('FAR APART: WEAK WIND',cx-26,cy+23,'#1f6fb5',2.2)}
 if(at('front')){if(s>=1){lab('COLD, DRY',GBX,GBY-GBR-4,COLD,2.2);lab('WARM, MOIST',GBX,GBY+GBR+4,WARM,2.2)}if(s>=2)lab('POLAR FRONT',GBX-GBR-6,GBY-4,K,2.2);if(s>=3){for(let k=0;k<2;k++){const x=GBX-6+k*12,y=GBY-1.5+sin((x-GBX)*.32-T*.9)*2.3;O('rgba(212,42,32,.85)',x,y,1.6,.25);txt('L',x,y+.1,2,'#fff')}lab('LOWS FORM',GBX+GBR+4,GBY-10,'#d42a20',2)}}
 if(at('cor')){/* air sets off from the high to the low and bends to the right */const hx=GBX,hy=GBY-12,lx=GBX,ly=GBY+8;txt('H',hx,hy,3.4,'#fff');txt('L',lx-1,ly,3.4,'#ffcf24');
  g.setLineDash([.8,.8]);L('rgba(255,255,255,.8)',.4,hx,hy+2,lx,ly-2.4);g.setLineDash([]);const q=(T*.35)%1;g.strokeStyle='#ffcf24';g.lineWidth=.8;g.beginPath();g.moveTo(hx,hy+2);g.quadraticCurveTo(hx,hy+9,hx-9,ly-3);g.stroke();
  const t=q,bx=(1-t)*(1-t)*hx+2*(1-t)*t*hx+t*t*(hx-9),by=(1-t)*(1-t)*(hy+2)+2*(1-t)*t*(hy+9)+t*t*(ly-3);O('#fff',bx,by,.8,.25);
  lab('BENDS RIGHT',GBX-GBR-5,GBY,'#d42a20',2.2);if(s>=2){spin(hx,hy,1.5,5,6,false,false,1,'#fff',1,.5);spin(lx,ly,1.5,5,6,true,true,1,'#ffcf24',1,.5);lab('EARTH TURNS',GBX,GBY+GBR+4,NAVY,2.1)}}}
function frost(){const f=FIT[CURID];if(g.canvas.width<g.canvas.height)return;if(!f||at('end'))return;const [k,cx,cy]=f,X=v=>cx+(v-12)/k,Y=v=>cy+(v-8)/k;
 const c=at('land')?'20,28,52':'236,246,252';g.fillStyle=lg(X(-40),0,X(-22),0,`rgba(${c},.9)`,`rgba(${c},0)`);g.fillRect(X(-140),Y(-90),X(-22)-X(-140),Y(90)-Y(-90))}
const VIEWS={x:()=>{scene();frost();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const ORDERS=['title','why','press','baro','units','iso','low','high','front','q1','mass','kinds','na','q2','wind','grad','sea','land','diur','cor','veer','q3','lowsys','highsys','q4','end'];
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene();frost()}}});
const FM=fitR([MX0-4,MY0-9,MX0+MW+4,MY0+MH+7]);
const FIT={title:fitR([-10,-50,90,38]),why:fitR([-16,-50,110,38]),press:fitR([-36,-46,56,36]),baro:fitR([334,-50,410,46]),units:fitR([340,-30,410,44]),iso:FM,low:FM,high:FM,front:fitR([504,-14,562,34]),
 q1:fitR([334,-50,514,44]),mass:fitR([76,-66,218,44]),kinds:FM,na:FM,q2:fitR([-150,-34,0,32]),wind:fitR([-40,-44,56,36]),grad:FM,sea:fitR([-24,-48,128,40]),land:fitR([-24,-48,128,40]),
 diur:fitR([-120,-50,-10,36]),cor:fitR([494,-14,566,36]),veer:fitR([20,-50,130,36]),q3:fitR([40,-40,220,42]),lowsys:fitR([58,-58,198,40]),highsys:fitR([58,-58,198,40]),q4:fitR([-10,-50,170,42]),end:fitR([-60,-60,170,44])};
const MOOD={title:'eve',land:'night',end:'evening'};
