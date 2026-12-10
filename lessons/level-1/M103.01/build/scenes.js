const S={};
const cyc=(d,o=0)=>((E+o)%d);
/* ---------- the river world: a canoe crew, a leader in the stern ---------- */
MD.river=mood(['#6fb6e6','#a6d8f2','#e6f5fb'],['#8fbfa9','#5f9d84'],['#4f8f55','#2f6a43'],'#24603f',['#ffffff','#eaf5fb','#b6d3e6'],0,0);
MD.riverD=mood(['#1d5a8c','#3a7fb4','#9cc9e2'],['#4b8a8a','#356f70'],['#3b7a4a','#1f5236'],'#1d4f38',['#ffffff','#d6e8f4','#90b5d2'],0,1);
MD.dusk=mood(['#283e78','#80699f','#ffb47a'],['#6e6794','#4f557c'],['#3d5f4f','#213f39'],'#22433b',['#ffe6c8','#e6b3a8','#9a83ac'],.15,1);
const WY=GY+3; /* water line */
const JACK=['#ff8a2b','#ffc91f','#36b37e','#5aa9ff','#e2402b','#b07cff'];
function water(y=WY,x0=-140,x1=140){g.fillStyle=lg(0,y,0,y+30,'#3f9ad6','#14548f');g.beginPath();g.moveTo(x0,y+80);for(let x=x0;x<=x1;x+=2)g.lineTo(x,y+sin(x*.5+T*1.6)*.3+sin(x*.17-T*.8)*.25);g.lineTo(x1,y+80);g.fill();
 for(let i=0;i<22;i++){const q=R[i+300],yy=y+2+q[1]*16,xx=x0+((q[0]+T*.012*(1+q[2]))%1)*(x1-x0);al(.3*(.5+.5*sin(T*1.3+i)));line('#d6f1ff',.35,xx,yy,xx+3+q[2]*5,yy)}al(1)}
/* one seated paddler: s is height, a is the paddle angle, side 1 or -1 for which side of the canoe */
function paddler(x,y,s,c,a,o={}){const hx=x,hy=y-s*1.02;
 if(o.cap)poly('#0f2740',[[hx-s*.16,hy-s*.05],[hx+s*.16,hy-s*.05],[hx+s*.1,hy-s*.2],[hx-s*.12,hy-s*.17]]);
 poly(o.shirt||'#2b4f86',[[x-s*.17,y-s*.08],[x+s*.17,y-s*.08],[x+s*.13,y-s*.78],[x-s*.13,y-s*.78]]);
 poly(c,[[x-s*.19,y-s*.2],[x+s*.19,y-s*.2],[x+s*.15,y-s*.74],[x-s*.15,y-s*.74]]);
 dot(o.skin||'#e0ab83',hx,hy,s*.15);if(o.cap){g.fillStyle=o.capc||'#ffc91f';g.beginPath();g.arc(hx,hy-s*.03,s*.16,PI,TAU);g.fill();poly(o.capc||'#ffc91f',[[hx,hy-s*.04],[hx+s*.28,hy-s*.02],[hx+s*.1,hy+s*.03]])}
 if(o.noPaddle)return;
 const gx=x+s*.05,gy=y-s*.95,L=s*1.55,ex=gx+sin(a)*L,ey=gy+cos(a)*L;line('#7a4a22',s*.06,gx,gy,ex,ey);
 g.save();g.translate(mix(gx,ex,.82),mix(gy,ey,.82));g.rotate(-a);ell('#a8692e',0,0,s*.075,s*.24);g.restore();
 line(c,s*.08,x+s*.1,y-s*.66,mix(gx,ex,.12),mix(gy,ey,.12));line(c,s*.08,x-s*.1,y-s*.62,mix(gx,ex,.45),mix(gy,ey,.45));
 if(o.splash&&ey>WY-.5){al(.8);for(let i=0;i<4;i++)dot('#d6f1ff',ex+(i-1.5)*s*.12,WY-.3-abs(sin(T*9+i))*s*.15,s*.045);al(1)}}
/* the canoe, nose to the right; crew is a list of seats from bow to stern */
function canoe(x,y,L,crew,o={}){g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);
 const top=-L*.07,h=L*.12;
 g.fillStyle='rgba(10,40,80,.25)';g.beginPath();g.ellipse(0,h*.75,L*.5,h*.35,0,0,TAU);g.fill();
 crew.forEach((p,i)=>{if(!p)return;const px=mix(L*.32,-L*.34,crew.length>1?i/(crew.length-1):.5),rate=o.rate||2.4,ph=(o.sync===false?R[i+9][0]*TAU*1.7+i:0)+(p.ph||0),a=p.a!==undefined?p.a:.35+.45*sin(T*rate+ph);
  paddler(px,top+h*.2,L*.2*(p.s||1),p.c||JACK[i%6],a,{cap:p.lead,capc:p.capc,shirt:p.shirt,skin:p.skin,splash:a>.6,noPaddle:p.noPaddle})});
 g.fillStyle=o.hull||'#c8452c';g.beginPath();g.moveTo(L*.5,top-h*.55);g.quadraticCurveTo(L*.44,top,L*.3,top+h*.15);g.lineTo(-L*.3,top+h*.15);g.quadraticCurveTo(-L*.44,top,-L*.5,top-h*.55);g.quadraticCurveTo(-L*.42,h*.95,0,h);g.quadraticCurveTo(L*.42,h*.95,L*.5,top-h*.55);g.fill();
 line('#7b2414',L*.012,-L*.47,top-h*.2,-L*.3,top+h*.15,L*.3,top+h*.15,L*.47,top-h*.2);
 g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(-L*.38,top+h*.4);g.quadraticCurveTo(0,top+h*.55,L*.38,top+h*.4);g.lineTo(L*.34,top+h*.55);g.quadraticCurveTo(0,top+h*.7,-L*.34,top+h*.55);g.fill();
 g.restore()}
/* speech bubble: tail points to (tx,ty) */
function say(s,x,y,tx,ty,o={}){const f=fpx(o.z||2.8);g.save();g.translate(x,y);g.scale(1/ZS,1/ZS);g.font=`700 ${f}px Barlow,sans-serif`;const pw=g.measureText(s).width+f*1.3,ph=f*1.8;
 let dx=(tx-x)*ZS,dy=(ty-y)*ZS;const d=Math.hypot(dx,dy)||1,k=min(d,ph/2+f*1.4)/d;dx*=k;dy*=k;const nx=-dy/d*ZS*0+(-dy/Math.hypot(dx,dy))*f*.45,ny=(dx/Math.hypot(dx,dy))*f*.45;
 g.fillStyle=o.bg||'#fff';g.beginPath();g.moveTo(nx,ny);g.lineTo(dx,dy);g.lineTo(-nx,-ny);g.fill();rr(-pw/2,-ph/2,pw,ph,ph*.45);g.fill();
 g.fillStyle=o.c||'#0f2740';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,f*.05);g.restore()}
function tick2(x,y,s,c='#2f9e4f'){g.lineCap='round';g.lineJoin='round';line(c,s*.22,x-s*.5,y,x-s*.12,y+s*.38,x+s*.55,y-s*.45);g.lineCap='butt';g.lineJoin='miter'}
function flag(x,y,s,c='#e2402b'){line('#e8eef4',s*.06,x,y,x,y-s);const w=i=>sin(i*.9-T*4)*s*.03;g.fillStyle=c;g.beginPath();for(let i=0;i<=8;i++)g.lineTo(x+i/8*s*.6,y-s+w(i));for(let i=8;i>=0;i--)g.lineTo(x+i/8*s*.6,y-s*.62+w(i));g.fill()}
/* floatplane: the glider with a propeller, standing on floats */
function floatplane(x,y,s,ang=0,dir=1){g.save();g.translate(x,y);g.scale(dir,1);g.rotate(ang);line('#22354d',s*.018,s*.05,s*.06,-s*.02,s*.15);line('#22354d',s*.018,s*.26,s*.05,s*.22,s*.15);
 g.fillStyle='#e8eef4';g.beginPath();g.moveTo(s*.42,s*.15);g.quadraticCurveTo(s*.46,s*.19,s*.38,s*.2);g.lineTo(-s*.14,s*.2);g.lineTo(-s*.1,s*.15);g.fill();g.restore();
 glider(x,y,s,ang,dir,{prop:1})}
const TRANSIT=floatplane;
const crew5=(o={})=>[{},{},{},{},{lead:1,capc:'#ffc91f',c:'#ff8a2b'}].map((p,i)=>Object.assign(p,o[i]||{}));

/* title and end: the river runs through the forest */
function riverPanorama(end){
 [[96,44,40,'#6f8fb0','#577597'],[60,32,30,'#7c9cbc','#6180a1']].forEach(([x,H,W,a,b])=>{poly(a,[[x-W,GY+2],[x,GY-H*.8],[x+W,GY+2]]);poly(b,[[x,GY-H*.8],[x+W,GY+2],[x+W*.15,GY+2]])});
 for(let i=0;i<14;i++){const q=R[i+200];tree(-70+i*11+q[0]*5,GY+1,8+q[1]*7,1,mc(7),0)}
 water();
 const u=end?.5:((T*.03)%1.4)-.2,x=mix(-70,90,u);canoe(x,WY+1,34,crew5(),{rate:2.6});
 if(end){flag(48,WY-2,16);pill('Team goal',56,WY-21,{z:3})}}
S.title={z:.62,c:1,dy:-14,m:'dawn',bg:()=>sun(-24,GY-10-smooth(0,9,E)*10,7),d:()=>riverPanorama(0)};
S.end={z:.62,c:1,dy:-14,m:'dusk',d:()=>riverPanorama(1)};

/* why: one paddler alone barely moves; the crew together gets there */
S.why={m:'river',d(){water();flag(36,WY-1,15);pill('Goal',42,WY-19,{z:3});
 const t=cyc(10)/10;canoe(mix(-36,20,smooth(0,1,t)),WY-4,30,crew5(),{rate:2.6});
 canoe(-30+sin(T)*1.2,WY+9,20,[null,{c:'#5aa9ff'},null],{rate:1.6});pill('Alone',-12,WY+11,{z:2.8,a:'left'});pill('As a team',mix(-36,20,smooth(0,1,t)),WY-20,{z:2.8,bg:'#ffc91f'})}};

/* 1 respect: the leader calls, everyone listens and switches together */
S.respect={m:'river',d(){water();const t=cyc(6),sw=t>2.2?-1:1;
 canoe(2,WY,52,crew5({4:{lead:1}}),{rate:2.6});
 if(t>.6&&t<2.4)say('Switch sides!',-24,2,-16,13,{bg:'#ffc91f'});
 if(t>2.4&&t<5.6){for(let i=0;i<4;i++){const px=mix(2+52*.32,2-52*.34,i/4);al(smooth(2.4,2.8,t)*(1-smooth(5.2,5.6,t)));say('OK',px,4-(i%2)*4,px,13,{z:2.4})}al(1)}
 pill('Leader',-16,WY+14,{z:2.8,bg:'#ffc91f'});pill('Team members',22,WY+14,{z:2.8})}};

/* 2 cooperate: out of sync spins, in sync goes far */
S.coop={m:'meadow',d(){water(WY-16);
 const t=T;canoe(-14,WY-18,30,crew5(),{sync:false,rot:sin(t*.9)*.35,rate:3.1});pill('Out of sync: going in circles',-14,WY-33,{z:2.6,bg:'#ffd5cc'});
 const u=(t*.07)%1;canoe(mix(-46,52,u),WY+5,30,crew5(),{rate:2.6});pill('In sync: far and fast',4,WY+15,{z:2.6,bg:'#c9f2cf'})}};

/* 3 admit mistakes: a missed stroke, a raised hand, then strong strokes */
S.mistake={m:'river',d(){water();const t=cyc(9),miss=t>1.5&&t<3,hand=t>3&&t<6;
 const crew=crew5();crew[1]=miss?{c:'#5aa9ff',a:-.9+sin(T*8)*.2}:hand?{c:'#5aa9ff',noPaddle:1}:{c:'#5aa9ff'};
 canoe(0,WY,54,crew,{rate:2.6});
 if(miss){al(.9);for(let i=0;i<8;i++)dot('#d6f1ff',12+i*1.6,WY-4-abs(sin(T*7+i))*5,.7);al(1);pill('Missed stroke',12,0,{z:2.8,bg:'#ffd5cc'})}
 if(hand){const px=0+54*.32-54*.66/4;line('#5aa9ff',1.2,px+1,WY-13,px+2.5,WY-21);dot('#e0ab83',px+2.6,WY-22,1.1);say('My mistake. I’ll fix it.',px+6,-6,px+3,6)}
 if(t>6){pill('Lesson learned',8,0,{z:2.8,bg:'#c9f2cf'})}}};

/* 4 constructive criticism: a tip from the leader, a longer stroke, more speed */
S.critic={m:'meadow',d(){water();const t=cyc(10),k=smooth(4,6,t)*(1-smooth(9.4,10,t));
 const crew=crew5();crew[0]={c:'#36b37e',a:mix(.4+.15*sin(T*2.6),.35+.6*sin(T*2.6),k)};
 canoe(0,WY,54,crew,{rate:2.6});
 if(t>1&&t<4.2)say('Try reaching further forward.',-10,2,-16,13,{bg:'#ffc91f'});
 if(t>4.4&&t<6.4)say('Thanks, I will.',32,2,24,13);
 pill('Speed',-20,-16,{a:'left',z:2.6});box('rgba(255,255,255,.7)',-20,-12,40,3,1.5);box('#2f9e4f',-20,-12,mix(14,36,k),3,1.5)}};


/* ---------- quick check banner, towed by a floatplane ---------- */
const quiz=m=>({y:HI,c:1,m,d(v){const y=v.sy(wide?.1:.12)+sin(T*.9)*1,x=wide?30:33,k=wide?1:1.1;
 cloud(-72,52,28,1,.8);cloud(70,54,32,4,.8);cloud(76,-22,13,2,.7);cloud(-72,-26,15,5,.7);
 const L=46*k,H=9*k,x1=x-13*k,n=40,W=i=>sin(i*.32-T*4)*(.3+i*.028);line(ink(),.25,x-8*k,y,x1,y);
 g.beginPath();for(let i=0;i<=n;i++)g.lineTo(x1-i/n*L,y-H/2+W(i));g.lineTo(x1-L-3,y-H/4+W(n));g.lineTo(x1-L+.5,y+W(n));g.lineTo(x1-L-3,y+H/4+W(n));for(let i=n;i>=0;i--)g.lineTo(x1-i/n*L,y+H/2+W(i));g.closePath();g.fillStyle='#e2402b';g.fill();
 const s='Quick check',f=6.6*k*ZS;g.save();g.font=`700 ${f}px "Barlow Condensed","Arial Narrow",sans-serif`;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#fff';const tw=g.measureText(s).width/ZS;let cx=x1-L/2-tw/2;for(const ch of s){const cw=g.measureText(ch).width/ZS,i=(x1-cx-cw/2)/L*n;g.save();g.translate(cx,y+W(i)+.4);g.scale(1/ZS,1/ZS);g.fillText(ch,0,0);g.restore();cx+=cw}g.restore();
 floatplane(x,y,19*k,-.02+sin(T*.9)*.02,1)}});
S.q1=quiz('river');S.q2=quiz('riverD');

/* 5 assume responsibility: the leader passes the map forward, a member takes it */
S.resp={m:'river',d(){water();const t=cyc(9),k=smooth(1.5,4,t)*(1-smooth(8.4,9,t));
 const crew=crew5();crew[2]={c:'#ffc91f',noPaddle:k>.95};canoe(0,WY,54,crew,{rate:2.6});
 const sx=-54*.34,dx=54*.32-54*.66/2,mx=mix(sx+1,dx+2,k),my=WY-14-sin(PI*k)*8;
 box('#f3e6c4',mx-3,my-2.2,6,4.4,.6);line('#b5793f',.3,mx-2,my-.8,mx+2,my-.8);line('#b5793f',.3,mx-2,my+.6,mx+1,my+.6);
 if(t>4.2)say('I’ve got the map.',dx+8,-4,dx+2,9);if(t>1&&t<4)say('Can you navigate?',-24,0,sx,12,{bg:'#ffc91f'})}};

/* 6 honesty: a leak is reported, fixed, and trust goes up */
S.honest={m:'riverD',d(){water();const t=cyc(11),leak=t>1&&t<6,fixed=t>6,tr=fixed?smooth(6,8,t):.45;
 canoe(0,WY,54,crew5(),{rate:leak?1.4:2.6});
 if(leak){for(let i=0;i<5;i++){const f=(T*1.4+i/5)%1;al(1-f);dot('#86e6ff',8+i*.6,WY-1+f*3,.6)}al(1)}
 if(t>2&&t<6)say('We have a leak back here.',24,0,14,13);
 if(t>6&&t<8.5)say('Thanks for telling us.',-22,0,-16,13,{bg:'#ffc91f'});
 pill('Trust',-20,-16,{a:'left',z:2.6});box('rgba(255,255,255,.7)',-20,-12,40,3,1.5);box('#ffc91f',-20,-12,40*tr,3,1.5)}};

/* 7 accept others: different people, different strengths, one crew */
S.accept={m:'meadow',d(){water();
 const crew=[{c:'#5aa9ff',s:.85,skin:'#8d5524'},{c:'#36b37e',s:1.15,skin:'#e0ab83'},{c:'#b07cff',s:.95,skin:'#c68642'},{c:'#ff8a2b',s:1,skin:'#f1c27d'},{lead:1,c:'#e2402b',skin:'#a86b3c'}];
 canoe(0,WY,56,crew,{rate:2.6});
 const L=['Quick','Strong','Steady','Calm','Leads'];L.forEach((s,i)=>{const px=mix(56*.32,-56*.34,i/4);pill(s,px,WY+8+(i%2)*5,{z:2.5})});
 pill('Different people, one team',0,-8,{z:3,bg:'#ffc91f'})}};

/* 8 know the job and be prepared: the shore checklist ticks off */
S.prep={m:'river',d(){water(WY+6,-140,140);g.fillStyle='#b9a173';g.beginPath();g.moveTo(-140,WY+6);g.lineTo(-10,WY+6);g.quadraticCurveTo(-2,WY+7,0,WY+12);g.lineTo(-140,WY+12);g.fill();
 canoe(28,WY+7,40,[{noPaddle:1,c:'#ff8a2b'},null,null,{noPaddle:1,lead:1,c:'#ff8a2b'}],{rate:0});
 const t=cyc(10),items=['Life jacket on','Paddle','Map and route','Water and snack','Know the plan'];
 box('rgba(255,255,255,.92)',-38,-34,40,36,3);txt('Checklist',-18,-29,3.4,'#0f2740',{h:1});
 items.forEach((s,i)=>{const y=-22+i*5.6;box('#e6eef5',-35,y-1.6,3.2,3.2,.6);if(t>1+i*1.3)tick2(-33.4,y,2.4);txt(s,-30,y,2.7,'#0f2740',{a:'left'})})}};

/* 9 communicate: speaking and listening, both ways */
S.comm={m:'riverD',d(){water();canoe(0,WY,54,crew5(),{rate:2.6});const t=cyc(8);
 const ax=-54*.34,bx=54*.32;
 if(t<4){say('Rock ahead, steer left.',bx-2,2,bx,13);arrow(bx-6,-7,ax+8,-7,1.3,'#ffc91f');pill('Speak',bx,-15,{z:2.6})}
 else{say('Got it. Steering left.',ax+2,2,ax,13,{bg:'#ffc91f'});arrow(ax+8,-7,bx-6,-7,1.3,'#ffffff');pill('Listen and answer',ax+2,-15,{z:2.6})}
 dot('#6b6b6b',58,WY-1,4);dot('#8a8a8a',57,WY-2,3)}};
