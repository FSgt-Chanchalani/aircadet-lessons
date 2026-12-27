/* ---- warbirds and wartime scenes: inked side views, nose to the right, local y 0 = the ground ---- */
const OD='#5c6a3c',DE='#7a6a48',SKYG='#b9c4b0',RAFB='#1f4fa8',RAFR='#c8302a';
function WB(x,y,s,fn,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);fn();g.restore()}
function roundel(x,y,r){O(RAFB,x,y,r,.2);O('#fff',x,y,r*.66,0);O(RAFR,x,y,r*.36,0)}
function prop2(x,y,r){g.save();g.globalAlpha=.4;g.beginPath();g.ellipse(x,y,.5,r,0,0,TAU);g.fillStyle='#3a4048';g.fill();g.restore();const q=sin(T*30);L('#2a2f36',.4,x,y-r*q,x,y+r*q)}
function camo(pts,c1,c2){P(c1,pts,.45);g.save();g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();for(let k=0;k<5;k++)O(c2,-12+k*6,-4+(k%2)*2,2.4,0);g.restore();P(null,pts,.45)}
function biplane(o={}){const c=o.c||'#c8b58a',n=o.wings||2,gap=2.6;
 P(c,[[-11,-3.4],[-9,-6.6],[-7.6,-6.6],[-6.4,-3.6]],.4);P(c,[[-12,-2.6],[-7,-2.6],[-7,-1.8],[-12,-1.8]],.35);
 P(c,[[-11,-3],[-2,-4.2],[5,-4.4],[7,-3.6],[7,-1],[5,-.4],[-2,-.8],[-11,-2.2]],.45);O('#3a3a3a',7.4,-2.4,1.8,.35);prop2(8.4,-2.4,4);
 for(let i=0;i<n;i++){const wy=-5.2-i*gap+(n===3?1.2:0);RR(c,-2,wy-.5,9,1,.4,.35)}L(DARK,.3,0,-5,0,-5.2-(n-1)*gap);L(DARK,.3,5,-5,5,-5.2-(n-1)*gap);
 O('#2a2f36',-.4,-4.6,.8,0);if(o.seats===2)O('#2a2f36',-5,-4,.8,0);if(o.roundel)roundel(-6,-2.6,1);L(DARK,.4,2,-.6,3,1.6);L(DARK,.4,5,-.6,4,1.6);O('#22262c',3.4,1.8,1,.3);L(DARK,.35,-11,-2,-12,0)}
function fighter(o={}){const c=o.c||OD;const body=[[-14,-3],[-8,-3.6],[2,-4.2],[8,-4],[12,-3],[13,-1.6],[12,-.4],[4,0],[-8,-1],[-14,-2]];
 if(o.hump)body.splice(3,0,[5,-4.8]);camo(body,c,o.c2||DE);if(o.shark){P('#fff',[[12.4,-1.2],[13,-1.6],[11,-.4]],.2);P('#d42a20',[[11,-1.3],[12.6,-1.1],[11.4,-.6]],0);O('#fff',11.2,-2.4,.4,.15)}
 P(o.c||OD,[[-14,-3],[-16,-7.6],[-14,-7.6],[-11,-3.4]],.4);P(c,[[-11,-2.4],[-16.4,-2.6],[-16.4,-1.8],[-11,-1.6]],.3);
 P('#9fc4dc',[[1,-4],[2.4,-5.4],[5.6,-5.2],[6.6,-4]],.3);
 if(o.ellip){g.save();g.beginPath();g.ellipse(2,-.9,6.6,.9,0,0,TAU);g.fillStyle=c;g.fill();g.strokeStyle=K;g.lineWidth=.35;g.stroke();g.restore()}else RR(c,-3,-1.4,10,1.1,.4,.35);
 if(o.stripes){for(let k=0;k<5;k++)BX(k%2?'#14161c':'#fff',-10.4+k*1.1,-3.3,1.1,2.4,0);for(let k=0;k<5;k++)BX(k%2?'#14161c':'#fff',-1+k*1.6,-1.3,1.6,.9,0)}
 if(o.roundel!==false)roundel(-6.4,-2.2,1.2);O('#5f6873',13.4,-2,.9,.3);prop2(14,-2,4.2);if(!o.fly){L(DARK,.4,4,0,4.6,2.4);O('#22262c',4.6,2.6,1,.3);L(DARK,.3,-13,-1.6,-13.4,0)}}
function bomber(o={}){const c=o.c||'#3a3a36',c2=o.c2||OD;const deep=o.lib?1.6:1;
 for(const sd of[0,1])P(sd?c2:c,[[-17.6+sd*.6,-4*deep],[-19+sd*.6,-11],[-16.6+sd*.6,-11],[-15.6+sd*.6,-4*deep]],.4);RR(c,-20,-5*deep,6,1.2,.4,.3);
 P(c2,[[-18,-3.6*deep],[-8,-4.4*deep],[10,-4.6*deep],[16,-3.6*deep],[18,-1.6],[16,.2],[8,.8],[-10,0],[-18,-2]],.45);if(c!==c2)P(c,[[-18,-1.8],[-10,.2],[8,.8],[16,.2],[18,-1.4],[-18,-1.4]],0);
 P('#9fc4dc',[[o.lanc?6:8,-4.6*deep],[o.lanc?7:9,-6],[13,-5.6],[14.6,-4.2*deep]],.3);if(o.lanc)O('#9fc4dc',17,-2.2,1.2,.3);
 const wy=o.lib?-4.6*deep:-1.8;RR(c2,-5,wy-.6,14,1.4,.5,.35);for(let k=0;k<2;k++){const ex=3+k*5.4;RR(c2,ex,wy+.2,5,1.8,.7,.3);prop2(ex+5.4,wy+1.1,3)}
 if(o.roundel!==false)roundel(-8,-1.8,1.3);if(!o.fly){L(DARK,.5,5,.6,5.6,4);O('#22262c',5.6,4.3,1.3,.35);O('#22262c',-16,-.6,.7,.3)}}
const WW={tri:()=>biplane({wings:3,c:'#26282c',roundel:1}),bris:()=>biplane({wings:2,seats:2,c:'#b9a374',roundel:1}),lib:()=>bomber({lib:1,c:'#c9ced4',c2:'#6f7a64'}),kit:()=>fighter({shark:1,c:'#7a6a48',c2:'#5c6a3c'}),
 hur:()=>fighter({hump:1}),spit:()=>fighter({ellip:1}),spit9:()=>fighter({ellip:1,stripes:1}),hali:()=>bomber({c:'#22252a',c2:'#4a4f3c'}),lanc:()=>bomber({lanc:1,c:'#1c1e22',c2:'#4f5640'})};
const WWW={tri:20,bris:20,lib:40,kit:30,hur:30,spit:30,spit9:30,hali:40,lanc:40};
function war(k,x,y,w,a=0,fly){WB(x,y,w/WWW[k],()=>{const f=WW[k];f()},a)}
/* scenes */
function field1918(mood='day'){outdoors(mood);for(let k=0;k<2;k++){const x=42+k*7;P('#d8cfb4',[[x-3,40.4],[x,34],[x+3,40.4]],.4);L(DARK,.3,x,34,x,33)}windsock(8,40.4)}
function ocean(mood='day'){const ev=mood==='evening';BX(lg(0,-30,0,30,ev?'#e8a070':'#7fa8c8',ev?'#f6d2a4':'#d4e2ea'),-80,-60,240,92,0);BX(lg(0,30,0,52,'#3f6f95','#2a4f70'),-80,30,240,30,0);for(let k=0;k<20;k++){const x=((k*13+T*2)%120)-40,y=31+((k*7)%14);L('rgba(255,255,255,.5)',.25,x,y,x+2,y)}}
function ship(x,y,s,kind='cargo'){g.save();g.translate(x,y);g.scale(s,s);const bob=sin(T*1.2+x)*.3;g.translate(0,bob);
 if(kind==='cargo'){P('#4a4f56',[[-10,-2],[10,-2],[8,1],[-8,1]],.4);BX('#c9ced4',-4,-5,6,3,.35);L(DARK,.5,6,-2,6,-7);L(DARK,.5,-7,-2,-7,-6);BX('#2a2f36',-1,-7,1.6,2,.2)}
 else if(kind==='corvette'){P('#7d8792',[[-8,-1.6],[9,-1.6],[7,.8],[-7,.8]],.4);BX('#9aa3ad',-2,-4,4,2.4,.35);L(DARK,.4,1,-4,1,-7)}else if(kind==='lc'){P('#6f7a64',[[-4,-1.6],[4,-1.6],[3.6,.6],[-3.6,.6]],.35);BX('#5c6a3c',-4,-2.6,1,1,.2)}
 g.restore();for(let k=0;k<3;k++){const q=(T*.5+k/3)%1;al(1-q,()=>L('rgba(255,255,255,.7)',.3,x-10*s-q*6,y+1*s,x-9*s-q*6,y+1*s))}}
function uboat(x,y){const r=sin(T*.7)*.5;P('#3a4048',[[x-7,y+r],[x+7,y+r],[x+6,y+1+r],[x-6,y+1+r]],.35);BX('#3a4048',x-1,y-1.6+r,2.4,1.6,.3);L(DARK,.3,x,y-1.6+r,x,y-3+r)}
function england(mood='day'){outdoors(mood);for(let k=0;k<10;k++)P(['#a7c46a','#c9b15a','#8fbf6a'][k%3],[[-20+k*8,24],[-12+k*8,24],[-10+k*8,26],[-18+k*8,26]],.2)}
function contrail(x0,y0,x1,y1){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.8;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,y0-6,x1,y1);g.stroke()}
function cenotaph(x,y=40.4,s=1){g.save();g.translate(x,y);g.scale(s,s);BX('#d8d4c8',-6,-2,12,2,.4);BX('#e4e0d4',-3,-18,6,16,.4);P('#e4e0d4',[[-3.6,-18],[3.6,-18],[2.6,-20],[-2.6,-20]],.4);
 for(let k=0;k<3;k++)L('#b8b4a8',.25,-2.2,-15+k*4,2.2,-15+k*4);g.restore()}
function wreath(x,y,r=1.6){g.strokeStyle='#3f7a4a';g.lineWidth=r*.5;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();for(let k=0;k<6;k++){const a=k*TAU/6;O('#d42a20',x+r*cos(a),y+r*sin(a),r*.24,0)}}
function poppy(x,y,r=1){for(let k=0;k<4;k++){const a=k*PI/2+.4;O('#d42a20',x+r*.45*cos(a),y+r*.45*sin(a),r*.6,0)}O('#14161c',x,y,r*.3,0)}
function beach(mood='day'){ocean(mood);P('#d8c48a',[[20,32],[80,30],[80,52],[30,52]],.4);for(let k=0;k<4;k++)BX('#b8a46a',34+k*10,33,4,1,.2)}
function across(k,y,w,sp=4,ph=0,a=0){const x=10+((T*sp+ph)%46);al(max(0,min(1,(x-10)/5,(56-x)/5)),()=>war(k,x,y,w,a,1))}
