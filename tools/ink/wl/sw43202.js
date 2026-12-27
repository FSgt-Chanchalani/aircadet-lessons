const PX=18,PY=28,PS=1.3;
function bladeX(x,y,s,pitch,spin){/* a blade seen end-on: its angle shows the pitch */g.save();g.translate(x,y);g.rotate(-pitch);g.scale(s,s);g.beginPath();g.ellipse(0,0,5,1.2,0,0,TAU);g.fillStyle='#4d5560';g.fill();g.strokeStyle=K;g.lineWidth=.35;g.stroke();g.restore();if(spin){g.setLineDash([.8,.6]);L('#8d97a3',.3,x-8,y,x+8,y);g.setLineDash([])}}
function bigProp(x,y,s,sp){g.save();g.translate(x,y);g.rotate(T*sp);for(let k=0;k<2;k++){g.rotate(PI);P('#4d5560',[[-.8,0],[.8,0],[1.4,-9*s],[-.4,-9.6*s]],.35);BX('#ffcf24',-.6,-9.6*s,1.6,1.2,0)}O('#9aa3ad',0,0,1.6,.4);g.restore()}
function shed(){hangar('bay')}
function panel(t,f){shed();plane(16,32,.9,{spin:1});RR('#fff',18,2,24,20,1,.5);txt(t,30,4.6,1.6,DARK);g.save();g.beginPath();g.rect(18,6,24,16);g.clip();f();g.restore()}
const DEFFIT=[1.5,24,22];const TAGCOL=[31,4,4.2];
const VIEWS={
 plane:()=>{shed();plane(PX,PY,PS,{spin:1});return []},
 thrust:()=>{shed();plane(PX,PY,PS,{spin:1});arrowR(PX+28,PY-2.6,PX+36,PY-2.6,'#1f8a3a',.8);pill('THRUST',PX+32,PY-6,'#1f8a3a','#fff',1.7);return []},
 torque:()=>{shed();plane(PX,PY,PS,{spin:1});g.strokeStyle='#d42a20';g.lineWidth=.6;g.beginPath();g.arc(PX-6,PY-4,6,PI*1.1,PI*1.8);g.stroke();return []},
 prop:()=>{shed();stand(26,34,14);bigProp(26,22,1.2,1.2);return []},
 twist:()=>{panel('BLADE ANGLE, HUB TO TIP',()=>{[0,1,2,3].forEach(i=>bladeX(21.5+i*5.6,13,.5,.9-i*.22));txt('HUB',21.5,19,1.3,DARK);txt('TIP',38.3,19,1.3,DARK)});return null},
 pitch:(d,st)=>{const k=floor(T/2.5)%2;panel('BLADE ANGLE',()=>{bladeX(30,13,.9,k?.9:.3,1)});pill(k?'COARSE':'FINE',30,24,k?'#1f6fb5':'#d42a20','#fff',1.8);return null},
 feather:()=>{panel('BLADE ANGLE',()=>bladeX(30,13,.9,PI/2-.04,1));pill('FEATHERED',30,24,'#1f6fb5','#fff',1.8);return null},
 reverse:()=>{panel('BLADE ANGLE',()=>{bladeX(30,13,.9,-.4,1);arrowR(38,17,32,17,'#d42a20',.6)});pill('REVERSE',30,24,'#d42a20','#fff',1.8);return null}
};
const ROUTE=[['feather','feather'],['revers','reverse'],['fine|coarse|pitch|variable|fixed|oil','pitch'],['twist|tip|angle','twist'],['torque','torque'],['thrust|airfoil','thrust'],['tractor|pusher','plane']];
const ORDER=['plane','prop','thrust','pitch'];
const S={title:{d(){VIEWS.plane()}},end:{d(){shed();const q=(W.E*.08)%1;plane(mix(10,40,q),30,1.2,{spin:1})}}};
const FIT={};const MOOD={end:'day'};
