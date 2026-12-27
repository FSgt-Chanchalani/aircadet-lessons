const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ---- the atmosphere column: ground at y 40, troposphere to -20, stratosphere to -80, mesosphere to -140, thermosphere above ---- */
const LY={tropo:[40,-20],strato:[-20,-80],meso:[-80,-140],thermo:[-140,-230]};
function rnd(i){const x=sin(i*127.1)*43758.5;return x-floor(x)}
function column(o={}){BX(lg(0,40,0,-20,'#d6eefb','#5aa8e6'),-200,-20,500,62,0);BX(lg(0,-20,0,-80,'#5aa8e6','#2a5fae'),-200,-80.2,500,60.4,0);BX(lg(0,-80,0,-140,'#2a5fae','#141f55'),-200,-140.2,500,60.4,0);BX(lg(0,-140,0,-230,'#141f55','#03040c'),-200,-260,500,120.2,0);
 for(let i=0;i<120;i++){const y=-90-rnd(i)*160,x=-60+rnd(i+300)*160;al(min(1,(-90-y)/60)*(.5+.5*sin(T*2+i)),()=>O('#fff',x,y,.25+rnd(i+7)*.25,0))}
 /* ozone glow */al(.35+.1*sin(T),()=>BX(lg(0,-56,0,-40,'rgba(255,170,90,0)','rgba(255,170,90,.55)'),-200,-56,500,8,0));al(.35+.1*sin(T),()=>BX(lg(0,-48,0,-40,'rgba(255,170,90,.55)','rgba(255,170,90,0)'),-200,-48,500,8,0));
 /* aurora: waving curtains of light */for(let x=-10;x<64;x+=.7){const w=sin(x*.21+T*.7)*3+sin(x*.07-T*.4)*4,h=10+6*(.5+.5*sin(x*.13+T*.9)),y0=-158+w;g.strokeStyle=lg(0,y0,0,y0-h,'rgba(120,255,170,.55)','rgba(120,255,170,0)');g.lineWidth=.8;g.beginPath();g.moveTo(x,y0);g.lineTo(x+1,y0-h);g.stroke()}
 /* meteors */for(let k=0;k<3;k++){const q=(T*.25+k*.37)%1,x=60-q*70+k*9,y=-128+q*28+k*3;al(1-q,()=>{L('#ffe0a0',.6,x,y,x+5,y-2);O('#fff',x,y,.5,0)})}
 /* satellite */const sx=30+((T*3)%40);BX('#c9ced4',sx-1,-206,2,2,.2);BX('#3a6fc0',sx-5,-205.6,3.6,1.2,.15);BX('#3a6fc0',sx+1.4,-205.6,3.6,1.2,.15);
 /* jet stream */for(let k=0;k<5;k++){const q=(T*.6+k/5)%1;al(.8,()=>arrowR(-20+q*80,-16+sin(k)*1.2,-14+q*80,-16+sin(k)*1.2,'rgba(255,255,255,.9)',.5))}
 /* weather in the troposphere */cu(15,12,8,5,1);cu(44,-4,8,6,2);ci(30,-8,10);ci(12,-12,8);
 /* boundaries */[-20,-80,-140].forEach(y=>{g.setLineDash([2,1.4]);L('rgba(255,255,255,.55)',.3,-200,y,300,y);g.setLineDash([])});
 /* the ground: hills and the launch field */P(GRASS,[[-200,40],[-200,34],[-40,33],[0,35],[20,34.6],[60,33],[300,34],[300,70],[-200,70]],0);BX(GRASS2,-200,40,500,30,0)}
function sonde(y){/* a weather balloon: it swells as the air thins */const r=2+max(0,(40-y))/45,x=33+sin(T*.6)*.6;L('#2a2f36',.2,x,y+r,x,y+r+5);BX('#f2ede2',x-.8,y+r+5,1.6,1.4,.2);g.save();g.beginPath();g.ellipse(x,y,r,r*1.12,0,0,TAU);g.fillStyle='#f8f8f8';g.fill();g.strokeStyle='#2a2f36';g.lineWidth=.3;g.stroke();g.restore();O('#fff',x-r*.35,y-r*.4,r*.2,0)}
function lp(t,x,y,c,z,tc='#fff'){pill(t,x,y,c,tc,z)}
function jar(st){/* a sample of air: 78 nitrogen, 21 oxygen, 1 other */O('rgba(255,255,255,.75)',28,22,10.4,.4);for(let i=0;i<100;i++){const a=rnd(i)*TAU,r=sqrt(rnd(i+50))*9.4,x=28+r*cos(a+T*.05*(1+rnd(i+9))),y=22+r*sin(a+T*.05*(1+rnd(i+9)));const c=i<78?'#3a6fc0':i<99?'#d42a20':'#ffcf24';al(st===0||(st>=1&&i<78)||(st>=2&&i<99)||st>=3?1:.15,()=>O(c,x,y,.55,0))}}
function thermo(x,y,v,lab){BX('#fff',x-.8,y-10,1.6,10,.3);O('#d42a20',x,y+.6,1.4,.3);BX('#d42a20',x-.4,y-1-v*.3,.8,1+v*.3,0);if(lab)lp(lab,x,y+4,'#d42a20',1.5)}
function baro(x,y,lab){O('#fff',x,y,4.4,.4);for(let i=0;i<=10;i++){const a=PI*.8+i*PI*1.4/10;L('#2a2f36',.25,x+3.8*cos(a),y+3.8*sin(a),x+3.2*cos(a),y+3.2*sin(a))}L('#d42a20',.4,x,y,x+3*cos(-PI/2),y+3*sin(-PI/2));O('#2a2f36',x,y,.4,0);if(lab)lp(lab,x,y+6.4,'#1f6fb5',1.5)}
function launch(){for(const [x,i] of[[14,0],[22,1]])cad(x,40.4,.5,{mouth:'grin',look:[.6,-.8],skin:CSK[i+2],hair:CHR[i+1],long:i===1,ph:i})}
const VIEWS={x:()=>{column();return null}};const ROUTE=[];const ORDER=['x'];
const FIT={title:[2.0,28,31],why:[2.0,28,24],mix:[2.0,28,24],water:[2.0,28,24],chk1:[2.0,28,24],layers:[.34,28,-84],tropo:[1.0,28,-2],strato:[1.2,28,-52],meso:[1.2,28,-112],thermo:[1.2,28,-176],chk2:[.34,28,-84],isa:[2.0,28,31],chk3:[2.0,28,31],props:[1.6,28,20],factors:[1.6,28,20],chk4:[1.6,28,20],end:[1.0,28,-60]};
const S={
 title:{d(){column();sonde(26);launch()}},
 why:{d(){column();sonde(16)}},
 mix:{d(){column();jar(W.ST);const st=W.ST;if(st>=1)lp('NITROGEN 78%',28,35.2,'#3a6fc0',1.6);if(st>=2)lp('OXYGEN 21%',41,30,'#d42a20',1.6);if(st>=3)lp('OTHER 1%',40,14,'#b8860b',1.6)}},
 water:{d(){column();for(let k=0;k<14;k++){const q=(T*.2+k/14)%1;al(1-q*.5,()=>O('#7fc4f0',16+k*2+sin(k)*1,38-q*18,.5,0))}lp('WATER VAPOUR',28,36,'#1f6fb5',1.6)}},
 chk1:{d(){column();jar(3)}},
 layers:{d(){const st=W.ST;column();sonde(-60);const N=[['TROPOSPHERE',10],['STRATOSPHERE',-50],['MESOSPHERE',-110],['THERMOSPHERE',-180]];N.forEach(([n,y],i)=>{if(st>i)lp(n,40,y,'#14161c',8)})}},
 tropo:{d(){const st=W.ST;column();sonde(2);if(st>=1)lp('MOST WEATHER',22,26,'#1f6fb5',3);if(st>=2)lp('TO −56°C',44,-14,'#14161c',3);if(st>=3)lp('JET STREAM',30,-22,'#d42a20',3)}},
 strato:{d(){const st=W.ST;column();sonde(-36);lp('OZONE LAYER',22,-48,'#c46a1a',2.6);if(st>=2)lp('WARMER, TO 0°C',38,-66,'#14161c',2.6)}},
 meso:{d(){const st=W.ST;column();lp('METEORS BURN UP',26,-122,'#b8860b',2.6);if(st>=2)lp('DOWN TO −100°C',36,-96,'#14161c',2.6)}},
 thermo:{d(){column();lp('THE SUN HITS IT FIRST',26,-160,'#2f8a3a',2.6);O('#fff3b0',46,-196,3,0)}},
 chk2:{d(){column();sonde(-60)}},
 isa:{d(){const st=W.ST;column();if(st>=2)baro(36,24,'29.92 in Hg');if(st>=3)thermo(20,28,15,'15°C');if(st>=4){for(let i=0;i<4;i++)lp((15-i*2).toFixed(0)+'°C',44,36-i*6,'#14161c',1.3)}if(st>=1)lp('PERFECTLY DRY',28,12.4,'#b8860b',1.6)}},
 chk3:{d(){column();baro(36,24);thermo(20,28,15)}},
 props:{d(){const st=W.ST;column();if(st<=1){const q=(T*.15)%1;parcel(mix(14,42,q),24,3,1)}else if(st==2){const q=(T*.2)%1;parcel(26,36-q*24,2+q*2.6,q<.5);lp('RISES, EXPANDS, COOLS',28,40,'#1f6fb5',1.6)}else{const q=(T*.2)%1;parcel(26,12+q*24,4.6-q*2.6,q>.5);lp('SINKS, SHRINKS, WARMS',28,40,'#d42a20',1.6)}}},
 factors:{d(){column();thermo(18,30,10,'TEMPERATURE');for(let i=0;i<24;i++)O('#3a6fc0',25+rnd(i)*6,22+rnd(i+40)*8,.4,0);lp('DENSITY',28,34,'#3a6fc0',1.5);baro(38,26,'PRESSURE')}},
 chk4:{d(){column();const q=(T*.2)%1;parcel(26,36-q*24,2+q*2.6,q<.5)}},
 end:{d(){column();const q=(W.E*.08)%1;if(q<.5)sonde(-20-q*80);else{for(let k=0;k<6;k++){const a=k*TAU/6;O('#f8f8f8',33+cos(a)*(q-.5)*20,-60+sin(a)*(q-.5)*20,.6,0)}const py=-60+(q-.5)*60;P('#d42a20',[[30,py-3],[36,py-3],[33,py-5]],.3);L('#2a2f36',.2,30,py-3,33,py);L('#2a2f36',.2,36,py-3,33,py);BX('#f2ede2',32.2,py,1.6,1.4,.2)}}}
};
const MOOD={end:'day'};
