const PX=21,PY=28,PS=1.3;const Lp=(x,y)=>[PX+x*PS,PY+y*PS];
function flowLine(pts,c,sp=1){g.strokeStyle=c;g.lineWidth=.6;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();let tot=0;const seg=[];for(let i=1;i<pts.length;i++){const l=hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(l);tot+=l}for(let k=0;k<6;k++){let d=((T*sp*6+k*tot/6)%tot);for(let i=0;i<seg.length;i++){if(d<=seg[i]){const f=d/seg[i];O(c,mix(pts[i][0],pts[i+1][0],f),mix(pts[i][1],pts[i+1][1],f),.45,0);break}d-=seg[i]}}}
function fuelSys(o={}){const tank=Lp(0,-7.2),sel=Lp(4,-1),carb=Lp(13,0),eng=Lp(15,-2);BX(o.hi==='tank'?'#ffcf24':'#5aa0e0',tank[0]-6,tank[1]-.9,12,1.8,.35);txt('TANK',tank[0],tank[1],1.1,'#fff');
 const c=o.mix?'#7a3fa0':'#1f6fb5';flowLine([[tank[0],tank[1]+.9],[sel[0],sel[1]-2],sel,[carb[0],carb[1]]],c,o.pump?2:1);
 O(o.hi==='sel'?'#ffcf24':'#fff',sel[0],sel[1],1.2,.4);L(DARK,.4,sel[0]-.8,sel[1],sel[0]+.8,sel[1]);BX(o.hi==='carb'?'#ffcf24':'#c9ced4',carb[0]-1.6,carb[1]-1.2,3.2,2.4,.35);
 if(o.pump){O('#d42a20',Lp(8,-.5)[0],Lp(8,-.5)[1],1,.35);txt('P',Lp(8,-.5)[0],Lp(8,-.5)[1]+.1,1,'#fff')}if(o.ice){for(let k=0;k<5;k++)O('#e8f6ff',carb[0]-1+((k*7)%3),carb[1]-1+((k*5)%3),.5,.15)}}
function base(o={}){hangar('bay');plane(PX,PY,PS,{open:1,spin:0});fuelSys(o);return []}
const DEFFIT=[1.5,24,22];const TAGCOL=[31,4,4.2];
const VIEWS={
 sys:()=>base({}),tank:()=>base({hi:'tank'}),gravity:()=>base({hi:'tank'}),pressure:()=>base({pump:1}),selector:()=>base({hi:'sel'}),grade:(d,st)=>{hangar('bay');['#d42a20','#1f6fb5','#3a9a4a'].forEach((c,i)=>{const x=14+i*9;RR(c,x-3,22,6,12,1,.45);txt(['80','100LL','100'][i],x,28,1.6,'#fff')});cad(6,40.4,.6,{look:[1,0],mouth:'smile',ph:1,skin:CSK[2],hair:CHR[1]});return []},
 carb:()=>base({hi:'carb'}),mix:()=>base({hi:'carb',mix:1}),ice:()=>base({hi:'carb',ice:1}),inj:()=>base({pump:1,hi:'carb'})
};
const ROUTE=[['grade|octane|colour|avgas','grade'],['ic(e|ing)','ice'],['mixture','mix'],['inject','inj'],['carbur|float|venturi','carb'],['selector|valve','selector'],['gravity','gravity'],['pressure|pump','pressure'],['tank','tank']];
const ORDER=['sys','tank','pressure','carb'];
const S={title:{d(){base({})}},end:{d(){hangar('bay');const q=(W.E*.08)%1;plane(mix(10,40,q),30,1.2,{spin:1})}}};
const FIT={};const MOOD={end:'day'};
