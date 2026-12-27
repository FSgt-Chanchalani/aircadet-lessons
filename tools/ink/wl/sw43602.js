const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ---- a long cross-section of the weather, flown from west to east: air masses, a cold front, the warm sector, a warm front, an occlusion, an upper front ---- */
function rn(i){const x=sin(i*127.1)*43758.5;return x-floor(x)}
const CA='rgba(70,130,220,.22)',WA='rgba(255,150,60,.26)';
function surf(x){return x>=50&&x<=92?40:40-(x>96&&x<124?9*Math.pow(sin((x-96)/28*PI),2):0)}
function frontLine(pts,kind){g.strokeStyle=kind==='cold'?'#1f5fd0':kind==='warm'?'#d42a20':'#8a3fc0';g.lineWidth=.8;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
function xworld(){BX(lg(0,-10,0,40,'#5aa8e6','#d6eefb'),-60,-60,520,102,0);
 /* the ground: continental land, the sea, hills, land */g.beginPath();g.moveTo(-60,60);for(let x=-60;x<=460;x+=1)g.lineTo(x,surf(x));g.lineTo(460,60);g.closePath();g.fillStyle='#9fbf7a';g.fill();g.strokeStyle=K;g.lineWidth=.45;g.stroke();
 BX('#c9b37a',-60,40,110,20,0);P(lg(0,40,0,46,'#5aa8e6','#2f7fc0'),[[50,40],[92,40],[92,60],[50,60]],0);for(let k=0;k<6;k++){const x=52+((T*1.2+k*7)%38);L('rgba(255,255,255,.7)',.25,x,41,x+2,41)}
 /* continental air: dry, a few small clouds */cu(18,16,6,3,1);cu(36,12,5,2.6,2);
 /* maritime air: low cloud and fog over the sea */stra(52,90,34,3,'#dde3ea');al(.5,()=>stra(52,90,38.6,1.6,'rgba(240,244,248,.9)'));
 /* stable layer and unstable cumulus */stra(124,140,26,2.4,'#d4dbe3');stra(126,142,22,1.8,'#dde3ea');cu(144,24,8,10,3);cu(153,22,6,8,4);
 /* COLD FRONT at x 172: cold air undercuts steeply from the west */P(CA,[[100,40.2],[172,40.2],[168,32],[163,22],[160,14],[140,19],[120,25],[100,29]],0);P(WA,[[172,40.2],[212,40.2],[290,6],[160,6],[160,14],[163,22],[168,32]],0);frontLine([[172,40],[168,32],[163,22],[160,14]],'cold');cb(178,30,12,9);
 /* WARM FRONT at x 212: warm air slides gently up over the cold air ahead */P(CA,[[212,40.2],[300,40.2],[300,6],[290,6]],0);frontLine([[212,40],[290,6]],'warm');stra(212,226,36.6,2.6,'#c4ccd6');stra(214,234,28,8,'#a9b4c0');alst(236,252,22);stra(254,270,14.6,1.2,'rgba(255,255,255,.85)');ci(282,9,10);
 /* OCCLUSION at x 330: the warm air is lifted off the ground: a trowal aloft */P(CA,[[300,40.2],[360,40.2],[360,26],[300,26]],0);P(WA,[[318,26],[334,10],[350,26]],0);frontLine([[318,26],[334,10],[350,26]],'occ');frontLine([[334,26],[338,40]],'occ');stra(320,348,30,3,'#c4ccd6');
 /* UPPER FRONT at x 380: a front riding over a dome of cold air */P(CA,[[362,40.2],[402,40.2],[398,30],[382,27],[366,30]],0);frontLine([[370,22],[396,10]],'warm');ac(388,16,12);
 /* towns along the way */for(const tx of[8,140,205,310,412])for(let k=0;k<4;k++)BX(['#d8d2c4','#c4ccd4','#e0c9a6'][k%3],tx+k*1.6,surf(tx)-2-k%2,1.3,2+k%2,.2)}
function flyer(cx,y=19){plane(cx+4+sin(T*.6)*1.4,y+sin(T*.8)*.6,.9,0)}
function lb(t,x,y,c='#14161c'){pill(t,x,y,c,'#fff',1.6)}
function tank(st){/* the warm and cold water demonstration */const x=28,y=28,Lx=x-13.4,R=x+13.4,C=x,Tp=y-9.4,B=y+9.4,M=y;BX('rgba(255,255,255,.85)',x-14,y-10,28,20,.4);const q=st>=3?min(1,(T%6)/3):0,e=4*q*(1-q);
 P('rgba(70,130,220,.75)',[[Lx,B],[Lx,mix(Tp,M,q)],[mix(C,R,q)-e*6,mix(Tp,M,q)],[mix(C,R,q),B]],0);P('rgba(255,120,60,.6)',[[mix(C,Lx,q)+e*6,mix(B,M,q)],[mix(C,Lx,q),Tp],[R,Tp],[R,mix(B,M,q)]],0);
 if(st<3)BX('#5f6873',x-.6,y-10.4,1.2,20.4,.3);lb(st>=4?'COLD UNDERCUTS':'COLD',x-7,y+13,'#1f5fd0');lb(st>=4?'WARM RISES':'WARM',x+7,y+13,'#d42a20')}
function mapCard(cx,f){/* a forecaster's weather map */const x=cx,y=27;BX('#f4f1e6',x-17,y-15,34,30,.45);P('#cfe3c0',[[x-14,y-10],[x-4,y-13],[x+8,y-11],[x+13,y-4],[x+12,y+8],[x+2,y+12],[x-9,y+10],[x-14,y+2]],.35);f(x,y)}
function symLine(x0,y0,x1,y1,kind){const c=kind==='cold'?'#1f5fd0':kind==='warm'?'#d42a20':'#8a3fc0';L(kind==='stat'?'#1f5fd0':c,.6,x0,y0,x1,y1);const n=4,a=atan2(y1-y0,x1-x0);for(let i=0;i<n;i++){const f=(i+.5)/n,px=mix(x0,x1,f),py=mix(y0,y1,f);
 const k=kind==='stat'?(i%2?'warm':'cold'):kind==='occ'?(i%2?'warm':'cold'):kind,cc=kind==='occ'?'#8a3fc0':k==='cold'?'#1f5fd0':'#d42a20',sd=kind==='stat'&&k==='warm'?1:-1;
 if(k==='cold')P(cc,[[px-cos(a)*.9,py-sin(a)*.9],[px+cos(a)*.9,py+sin(a)*.9],[px+sin(a)*1.4*-sd*-1,py-cos(a)*1.4*-sd*-1]].map(([u,v])=>[u,v]),0);else{g.fillStyle=cc;g.beginPath();g.arc(px,py,.9,a+(sd<0?PI:0),a+(sd<0?TAU:PI));g.fill()}}}
const VIEWS={x:()=>{xworld();return null}};const ROUTE=[];const ORDER=['x'];
const FIT={title:[2,28,31],why:[2,62,31],three:[2,28,31],moist:[2,52,31],cool:[2,102,31],stab:[2,142,31],cw:[2,142,31],chk1:[2,52,31],demo:[2,28,31],front:[2,214,31],mass:[2,214,31],cold:[2,174,31],warm:[2,250,28],sym:[2,250,28],chk2:[2,214,31],stations:[2,250,28],occl:[2,334,31],upper:[2,384,31],end:[2,412,31]};
const S={
 title:{d(){xworld();flyer(28)}},
 why:{d(){xworld();flyer(62);lb('FRONTS BRING CHANGE',62,10)}},
 three:{d(){const st=W.ST;xworld();flyer(28,24);if(st>=1)lb('MOISTURE',22,10,'#1f6fb5');if(st>=2)lb('COOLING',34,10,'#1f5fd0');if(st>=3)lb('STABILITY',28,30,'#2f8a3a')}},
 moist:{d(){const st=W.ST;xworld();flyer(52,22);lb('CONTINENTAL: DRY',40,10,'#b8860b');if(st>=2)lb('MARITIME: MOIST',64,10,'#1f6fb5')}},
 cool:{d(){const st=W.ST;xworld();if(st>=1){for(let k=0;k<4;k++){const q=(T*.4+k/4)%1;al(1-q,()=>L('rgba(255,170,100,.8)',.35,86+k*2,40-q*8,86.6+k*2,38-q*8))}lb('RADIATION',88,26,'#d42a20')}if(st>=2){const q=(T*.15)%1;parcel(84+q*12,33,1.6,1);lb('ADVECTION',98,20,'#1f5fd0')}if(st>=3){const q=(T*.15)%1;parcel(100+q*10,36-q*12,1.6+q,q<.5);lb('LIFTING',114,18,'#2f8a3a')}}},
 stab:{d(){const st=W.ST;xworld();lb('STABLE: STRATUS',132,14,'#5f6873');if(st>=2)lb('UNSTABLE: CUMULUS',154,8,'#1f6fb5')}},
 cw:{d(){const st=W.ST;xworld();lb('COLD: SHOWERS, BUMPY',150,8,'#1f5fd0');if(st>=2)lb('WARM: SMOOTH, DRIZZLE',132,32,'#d42a20')}},
 chk1:{d(){xworld();flyer(52,22)}},
 demo:{d(){xworld();tank(W.ST)}},
 front:{d(){xworld();flyer(192,30);lb('TRANSITION ZONE',214,10,'#8a3fc0')}},
 mass:{d(){const st=W.ST;xworld();mapCard(214,(x,y)=>{if(st>=1){lb('ARCTIC',x,y-11,'#1f5fd0');arrowR(x,y-9,x,y-5,'#1f5fd0',.5)}if(st>=2)lb('CONTINENTAL',x+2,y,'#b8860b');if(st>=3){lb('MARITIME',x+10,y+9,'#1f6fb5');arrowR(x+12,y+7,x+9,y+4,'#1f6fb5',.5)}if(st>=4){lb('PACIFIC',x-10,y+6,'#d42a20');arrowR(x-12,y+4,x-8,y+2,'#d42a20',.5)}})}},
 cold:{d(){xworld();flyer(146,33);lb('COLD UNDERCUTS WARM',166,36,'#1f5fd0')}},
 warm:{d(){const st=W.ST;xworld();const C=[['CIRRUS',282,6],['CIRROSTRATUS',262,12],['ALTOSTRATUS',244,19],['NIMBOSTRATUS',230,25.4],['STRATUS',226,34]];C.forEach(([n,x,y],i)=>{if(st>i)lb(n,x>264?262:x,y,i==3?'#5f6873':'#1f6fb5')})}},
 sym:{d(){const st=W.ST;xworld();mapCard(250,(x,y)=>{const R=[['cold','COLD'],['warm','WARM'],['stat','STATIONARY'],['occ','OCCLUDED']];R.forEach(([k,n],i)=>{if(st>i){symLine(x-12,y-9+i*6,x+2,y-9+i*6,k);txt(n,x+8,y-9+i*6,1.4,'#14161c')}})})}},
 chk2:{d(){xworld();flyer(192,30)}},
 stations:{d(){xworld();for(let i=0;i<5;i++){const x=236+i*7;L(DARK,.4,x,40,x,33);RR('#1d3f7a',x-1.8,31,3.6,2.6,.4,.3);txt(String(i+1),x,32.4,1.6,'#fff')}lb('NINE MINUTES EACH',250,24)}},
 occl:{d(){xworld();flyer(312,34);lb('TROWAL',334,7,'#8a3fc0')}},
 upper:{d(){xworld();flyer(384,30);lb('OVER THE COLD AIR',384,6,'#d42a20')}},
 end:{d(){xworld();flyer(412,16)}}
};
const MOOD={};
