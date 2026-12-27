const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ---- the field weather station, close up, through a day and the seasons ---- */
function rn(i){const x=sin(i*127.1)*43758.5;return x-floor(x)}
const SKYC={dawn:['#f6b98a','#fde4c8'],day:['#4d9fe0','#d4ecfb'],storm:['#5b6a7c','#a9b4c0'],dusk:['#3a3a6a','#f2a66a'],night:['#0f1a3a','#2a3a64'],winter:['#9fb8cf','#e6eef5']};
function bg(m='day',o={}){const c=SKYC[m];BX(lg(0,-20,0,40,c[0],c[1]),-120,-60,360,102,0);
 if((m==='day'||m==='winter')&&!o.nosun)O('#fff3b0',o.sunx??40,o.suny??11,2.6,0);if(m==='dawn')O('#ffd27a',o.sunx??40,30,3,0);if(m==='night'){O('#f4f1e0',20,12,1.8,0);for(let i=0;i<30;i++)O('#fff',8+rn(i)*44,6+rn(i+9)*20,.18,0)}
 const snow=m==='winter'||o.snow;P(snow?'#eef3f8':'#8fbf6a',[[-120,40],[-120,35],[0,35.6],[30,34.8],[60,35.4],[240,35],[240,70],[-120,70]],0);BX(snow?'#e2eaf2':'#6fa257',-120,40,360,30,0);
 if(!o.nostation)stationKit(m,snow)}
function stationKit(m,snow){/* Stevenson screen on legs, rain gauge, wind mast */const x=36;L(DARK,.45,x-2.4,40,x-2.4,33.6);L(DARK,.45,x+2.4,40,x+2.4,33.6);BX('#f7f6f1',x-3.4,27,6.8,6.6,.45);for(let k=0;k<5;k++)L('#bfc4c8',.25,x-3,28.2+k*1.1,x+3,28.2+k*1.1);P('#f7f6f1',[[x-4,27],[x+4,27],[x,25.4]],.4);if(snow)BX('#fff',x-4,26.6,8,.7,0);
 BX('#c9ced4',22,37,2,3,.35);BX('#5f6873',21.7,36.6,2.6,.6,.25);L(DARK,.4,44,40,44,22);for(let k=0;k<3;k++){const a=T*5+k*TAU/3;L(DARK,.25,44,22,44+cos(a)*1.4,22+sin(a)*.4);O(DARK,44+cos(a)*1.4,22+sin(a)*.4,.3,0)}}
function lb(t,x,y,c='#14161c'){pill(t,x,y,c,'#fff',1.6)}
function vap(n=30,x0=12,x1=35,y0=11,y1=23,sp=1){for(let i=0;i<n;i++){const x=x0+((rn(i)*(x1-x0)+T*1.4*sp*(.5+rn(i+3)))%(x1-x0)),y=y0+rn(i+7)*(y1-y0)+sin(T+i)*.6;O('#5aa8e6',x,y,.45,0)}}
function precip(k,x0=14,x1=46,yt=16,yb=40,n=24){for(let i=0;i<n;i++){const sp={driz:.5,rain:1.3,hail:1.6,pell:1,snow:.25,prism:.08,ice:1.4}[k],q=((T*sp*.5+rn(i))%1),x=x0+rn(i+5)*(x1-x0)+(k==='snow'?sin(T+i)*1.2:0),y=mix(yt,yb,q);
 if(k==='driz')O('#4a7fb0',x,y,.18,0);else if(k==='rain')L('#3a6fa8',.35,x,y,x-.3,y+1.6);else if(k==='hail'){O('#fff',x,y,.7,.25)}else if(k==='pell'){O('#fff',x,y,.45,.15)}else if(k==='ice'){O('rgba(220,240,255,.9)',x,y,.45,.2)}else if(k==='snow'){g.save();g.translate(x,y);g.rotate(T+i);for(let a=0;a<3;a++){g.rotate(PI/3);L('#fff',.25,-.9,0,.9,0)}g.restore()}else if(k==='prism'){al(.5+.5*sin(T*6+i*3),()=>{L('#fff',.2,x-.8,y,x+.8,y);L('#fff',.2,x,y-.8,x,y+.8)})}}}
function bounce(k){/* pellets and hail bounce off the ground */for(let i=0;i<8;i++){const q=(T*.9+i/8)%1,x=16+i*3.6,y=40-sin(q*PI)*3*(1-q);O(k==='ice'?'rgba(220,240,255,.9)':'#fff',x,y,k==='hail'?.7:.45,.2)}}
function hygro(x,y,r,v){O('#fff',x,y,r,.45);for(let i=0;i<=10;i++){const a=PI*.8+i*PI*1.4/10;L(DARK,.25,x+r*.85*cos(a),y+r*.85*sin(a),x+r*.7*cos(a),y+r*.7*sin(a))}const a=PI*.8+v*PI*1.4;L('#d42a20',.45,x,y,x+r*.8*cos(a),y+r*.8*sin(a));O(DARK,x,y,.4,0);txt(Math.round(v*100)+'%',x,y+r*.45,r*.28,DARK)}
function therm(x,y,v,c='#d42a20'){BX('#fff',x-.8,y-10,1.6,10,.3);O(c,x,y+.6,1.4,.3);BX(c,x-.4,y-1-v,.8,1+v,0)}
function heat(x0,x1){for(let i=0;i<6;i++){const x=x0+i*(x1-x0)/5,ph=T*2+i;g.strokeStyle='rgba(255,140,60,.7)';g.lineWidth=.35;g.beginPath();for(let s=0;s<=10;s++){const y=38-s*1.4-((T*2)%1.4);s?g.lineTo(x+sin(ph+s*.8)*.6,y):g.moveTo(x+sin(ph)*.6,y)}g.stroke()}}
function cup(x,y,lev){P('rgba(255,255,255,.6)',[[x-5,y-12],[x+5,y-12],[x+4,y],[x-4,y]],.45);const h=min(12,lev*12);P('rgba(90,168,230,.7)',[[x-4-h/12,y-h],[x+4+h/12,y-h],[x+4,y],[x-4,y]],0);if(lev>1)for(let k=0;k<4;k++){const q=(T*.8+k/4)%1;O('#5aa8e6',x+5+q*1.2,y-12+q*12,.35,0)}}
const VIEWS={x:()=>{bg();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){bg('day');cu(22,14,10,6,1);cad(25.6,40.4,.5,{mouth:'smile',look:[1,-.2],skin:CSK[3],hair:CHR[2],ph:1})}},
 why:{d(){bg('day');cu(20,16,9,7,1);cu(38,10,8,5,2)}},
 humid:{d(){bg('day');vap(40);lb('WATER VAPOUR IN THE AIR',28,14,'#1f6fb5')}},
 cond:{d(){bg('day');const q=(T*.2)%1;for(let i=0;i<30;i++){const a=rn(i)*TAU,r=10*(1-q)+2,x=26+cos(a)*r*1.6,y=18+sin(a)*r*.7;O('#5aa8e6',x,y,.45,0)}if(q>.5)al((q-.5)*2,()=>cu(26,20,9,5,1));lb('GAS TO LIQUID',28,30,'#1f6fb5')}},
 subl:{d(){bg('winter',{snow:1});const q=(T*.2)%1;for(let i=0;i<10;i++){const x=14+i*3.2,y=34.4-(i%3)*.4;g.save();g.translate(x,y);for(let a=0;a<3;a++){g.rotate(PI/3);L('#fff',.3,-q*1.4,0,q*1.4,0)}g.restore()}vap(16,12,40,14,30);lb('GAS TO SOLID: FROST',28,14,'#1f6fb5')}},
 dew:{d(){bg('dawn');for(let i=0;i<18;i++){const x=12+i*1.9;L('#4f8a4a',.4,x,40,x+.4,37.4);O('rgba(220,240,255,.95)',x+.4,37.2,.35+.1*sin(T+i),.15)}const q=.5+.5*sin(T*.5);therm(18,30,6-q*2,'#d42a20');therm(22,30,3.6,'#1f6fb5');lb('DEW POINT',20,16)}},
 rh:{d(){bg('day');hygro(26,22,8,.4+.55*(.5+.5*sin(T*.5)));lb('HOW FULL IS THE AIR?',26,33)}},
 q1:{d(){bg('day');cu(20,16,9,6,1)}},
 below:{d(){bg('day',{suny:4});for(let k=0;k<4;k++){const q=(T*.6+k/4)%1;al(1-q,()=>arrowR(40-k*5,6+q*24,38-k*5-q*2,10+q*24,'#ffcf24',.5))}heat(14,30);lb('HEATED FROM BELOW',22,16,'#d42a20')}},
 diur:{d(){const t=(T*.08)%1,dayp=sin(t*PI);const m=dayp>.2?'day':'night';bg(m,{sunx:mix(12,40,t),suny:32-dayp*20});lb(dayp>.2?'DAY WARMS':'NIGHT COOLS',24,14,dayp>.2?'#d42a20':'#1f6fb5')}},
 seas:{d(){bg('day',{nostation:1,nosun:1});O('#ffcf24',18,22,3.4,.4);const a=T*.4,x=30+11*cos(a),y=22+4*sin(a);g.save();g.translate(x,y);g.rotate(.41);O('#3a8ad8',0,0,2.6,.4);P('#5fb85a',[[-1,-1.4],[1,-1],[.6,.8],[-1.2,.6]],0);L(DARK,.3,0,-3.6,0,3.6);g.restore();g.setLineDash([.8,.6]);g.strokeStyle='rgba(20,22,28,.4)';g.lineWidth=.25;g.beginPath();g.ellipse(30,22,11,4,0,0,TAU);g.stroke();g.setLineDash([]);lb('THE TILT MAKES THE SEASONS',28,34)}},
 conv:{d(){bg('day');for(let k=0;k<3;k++){const q=(T*.15+k/3)%1;parcel(18+k*6,38-q*20,1.6+q*1.2,1)}cu(24,16,10,6,1);lb('CONVECTION',36,34,'#d42a20')}},
 adv:{d(){bg('day');for(let k=0;k<3;k++){const q=(T*.15+k/3)%1;parcel(10+q*36,28+k*3,2,1)}for(let k=0;k<3;k++)arrowR(14,18+k*2,22,18+k*2,'#5f6873',.4);lb('ADVECTION: CARRIED BY WIND',28,14)}},
 turb:{d(){bg('day');for(let k=0;k<5;k++){const x=14+k*6,y=33-((k*3)%5);g.strokeStyle='#5f6873';g.lineWidth=.4;g.beginPath();g.arc(x,y,2,T*3+k,T*3+k+4.6);g.stroke()}lb('TURBULENCE MIXES IT',28,20)}},
 comp:{d(){bg('day');const q=(T*.2)%1;parcel(26,12+q*22,3.4-q*1.4,q>.4);arrowR(32,14,32,30,'#d42a20',.5);lb('SINKING AIR WARMS',28,40.5,'#d42a20')}},
 lapse:{d(){bg('day');L(DARK,.4,20,38,20,8);for(let i=0;i<6;i++){L(DARK,.3,19,38-i*6,21,38-i*6);lb((15-i*2).toFixed(0)+'°C',26,38-i*6,i<3?'#d42a20':'#1f6fb5')}cad(14,40.4,.4,{mouth:'smile',look:[1,-.6],skin:CSK[1],hair:CHR[3],ph:0})}},
 rad:{d(){bg('night');for(let k=0;k<5;k++){const q=(T*.4+k/5)%1;al(1-q,()=>{g.strokeStyle='rgba(255,170,100,.7)';g.lineWidth=.35;g.beginPath();for(let s=0;s<=6;s++){const y=38-q*16-s*1.2;s?g.lineTo(14+k*6+sin(s+T)*.5,y):g.moveTo(14+k*6,y)}g.stroke()})}al(.6+.2*sin(T*.5),()=>stra(-20,60,37,2.4,'rgba(230,236,242,.8)'));lb('GROUND COOLS: FOG',28,16,'#1f6fb5')}},
 advc:{d(){bg('day',{nostation:1});P('#4a9ad0',[[16,36.6],[46,36.6],[48,39.6],[14,39.6]],.25);for(let k=0;k<3;k++){const q=(T*.15+k/3)%1;parcel(6+q*30,28+k*2,1.8,1)}al(.7,()=>stra(18,50,34.4,2.6,'rgba(230,236,242,.85)'));lb('WARM AIR OVER COLD WATER',28,16)}},
 adia:{d(){bg('day');const q=(T*.15)%1;parcel(24,38-q*22,1.6+q*2.4,q<.5);if(q>.7)cu(24,16,9,5,1);lb('RISES, EXPANDS, COOLS',28,40.4,'#1f6fb5')}},
 q2:{d(){bg('day');heat(14,30)}},
 bal:{d(){bg('day');for(const [x,warm] of[[18,1],[34,0]]){BX(warm?'rgba(255,150,90,.18)':'rgba(90,150,230,.18)',x-6,14,12,14,.4);for(let i=0;i<16;i++)O('#5aa8e6',x-5+rn(i)*10,15+rn(i+4)*12,.45,0);if(!warm)for(let k=0;k<3;k++){const q=(T*.6+k/3)%1;O('#3a6fa8',x-3+k*3,28+q*8,.45,0)}}lb('WARM: ROOM TO SPARE',18,31,'#d42a20');lb('COLD: FULL',34,31,'#1f6fb5')}},
 cups:{d(){bg('day',{nostation:1});const lev=.7+.5*(.5+.5*sin(T*.5));cup(28,34,lev);lb('THE CUP IS THE AIR MASS',28,14)}},
 form:{d(){bg('day');g.setLineDash([1,.7]);L('#1f6fb5',.35,8,18,50,18);g.setLineDash([]);const q=(T*.15)%1;parcel(26,38-q*20,2,1);cu(26,18,10,6,1);lb('DEW POINT',14,16.2,'#1f6fb5')}},
 rs:{d(){bg('storm');stra(12,52,14,5,'#c4ccd6');g.setLineDash([1,.7]);L('#14161c',.35,8,24,50,24);g.setLineDash([]);precip('snow',14,46,12,24,16);precip('rain',14,46,24,40,18);lb('0°C',12,22.4)}},
 q3:{d(){bg('day');cu(24,18,10,6,1)}},
 driz:{d(){bg('storm');stra(12,52,16,5,'#c4ccd6');precip('driz',12,46,14,40,40);lb('DRIZZLE',28,30,'#1f6fb5')}},
 rain:{d(){bg('storm');stra(12,52,15,5,'#a9b4c0');precip('rain',12,46,13,40,30);lb('RAIN',28,30,'#1f6fb5')}},
 hail:{d(){bg('storm');cb(28,27,13,8);precip('hail',21,36,28,40,10);bounce('hail');lb('HAIL',16,30,'#14161c')}},
 pell:{d(){bg('winter',{snow:1,nosun:1});stra(12,52,15,5,'#c4ccd6');precip('pell',12,46,13,40,18);bounce('pell');lb('SNOW PELLETS',28,26)}},
 snow:{d(){bg('winter',{snow:1,nosun:1});stra(12,52,15,5,'#d4dbe3');precip('snow',12,46,13,40,30);lb('SNOW',28,26,'#1f6fb5')}},
 prism:{d(){bg('winter',{snow:1});precip('prism',12,46,10,36,40);lb('ICE PRISMS',28,30,'#1f6fb5')}},
 ice:{d(){bg('winter',{snow:1,nosun:1});stra(12,52,15,5,'#c4ccd6');precip('ice',12,46,13,40,20);bounce('ice');lb('ICE PELLETS',28,26)}},
 q4:{d(){bg('winter',{snow:1});precip('snow',12,46,10,40,20)}},
 end:{d(){bg('dusk');cu(22,18,9,5,1)}}
};
const FIT={};const MOOD={};
