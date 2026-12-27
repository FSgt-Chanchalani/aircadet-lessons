const FIT={};const MOOD={end:'evening'};
function plane(hi,o={}){const H=k=>hi.includes(k)?MK[1]:MK[0],lw=k=>hi.includes(k)?.7:.4;const cx=24,cy=1;g.lineJoin='round';
 /* side view: fuselage */g.strokeStyle=H('fus');g.lineWidth=lw('fus');g.beginPath();g.moveTo(cx-12,cy);g.quadraticCurveTo(cx-12,cy-3,cx-6,cy-3);g.lineTo(cx+8,cy-2);g.lineTo(cx+13,cy-5);g.lineTo(cx+14,cy-5);g.lineTo(cx+13,cy+.6);g.lineTo(cx-6,cy+2);g.quadraticCurveTo(cx-12,cy+2,cx-12,cy);g.stroke();
 g.strokeStyle=H('fus');g.lineWidth=.3;g.strokeRect(cx-7,cy-2.6,3,1.4);
 /* wing */g.strokeStyle=H('wing');g.lineWidth=lw('wing');g.beginPath();g.moveTo(cx-5,cy-.6);g.lineTo(cx+2,cy-.6);g.lineTo(cx+1,cy+.6);g.lineTo(cx-5,cy+.6);g.closePath();g.stroke();
 if(hi.includes('ail')||hi.includes('flap')){g.fillStyle=MK[1];g.fillRect(cx+.4,cy-.6,1.4,1.2)}
 /* tail */g.strokeStyle=H('emp');g.lineWidth=lw('emp');g.beginPath();g.moveTo(cx+10,cy-.4);g.lineTo(cx+15,cy-.4);g.stroke();g.beginPath();g.moveTo(cx+11.4,cy-3.4);g.lineTo(cx+13.2,cy-7.4);g.lineTo(cx+14.6,cy-7.4);g.lineTo(cx+14,cy-2.2);g.stroke();
 const el=hi.includes('move')?sin(W.T*2)*1.2:0;g.strokeStyle=hi.includes('move')?MK[1]:H('emp');g.beginPath();g.moveTo(cx+14,cy-5.2);g.lineTo(cx+15.4+el*.3,cy-6+el);g.stroke();
 /* gear */g.strokeStyle=H('gear');g.lineWidth=lw('gear');g.beginPath();g.moveTo(cx-3,cy+1.8);g.lineTo(cx-4,cy+5);g.moveTo(cx-10,cy+1.6);g.lineTo(cx-10,cy+5);g.stroke();O(null,cx-4,cy+5.6,.9,lw('gear'));O(null,cx-10,cy+5.6,.8,lw('gear'));
 /* propeller */g.strokeStyle=H('prop');g.lineWidth=lw('prop');const pr=cos(W.T*12)*3.4;g.beginPath();g.moveTo(cx-12.6,cy-pr);g.lineTo(cx-12.6,cy+pr);g.stroke();O(H('prop'),cx-12.8,cy,.5,0)}

function psc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
function rot(kind,a,f){g.save();g.translate(24,1);if(kind==='roll'){g.scale(1,cos(a))}else if(kind==='pitch'){g.rotate(a)}else if(kind==='yaw'){g.scale(cos(a),1)}g.translate(-24,-1);f();g.restore()}
function axis(x1,y1,x2,y2,c,t){g.setLineDash([1,.8]);bline(c,.35,x1,y1,x2,y2);g.setLineDash([]);btxt(t,x2,y2-1.2,1.4,c)}
const S={
 title:{d(){const k=['roll','pitch','yaw'][floor(W.T/2.4)%3];psc('ROLL, PITCH AND YAW',()=>rot(k,sin(W.T*2)*.35,()=>plane([])))}},
 cg:{d(){psc('CENTRE OF GRAVITY',()=>{plane([]);O(MK[1],22,0,1,0);O('#fff',22,0,.5,0)})}},
 axes:{d(){const st=W.ST;psc('THREE AXES',()=>{plane([]);if(st>=1)axis(8,0,40,0,MK[1],'LONGITUDINAL');if(st>=2)axis(22,-8,22,8,MK[2],'VERTICAL');if(st>=3){g.setLineDash([1,.8]);bline(MK[0],.35,17,5,27,-5);g.setLineDash([]);btxt('LATERAL',29,-6,1.4,MK[0])}})}},
 roll:{d(){psc('ROLL',()=>{rot('roll',sin(W.T*1.6)*.9,()=>plane([]));axis(8,1,40,1,MK[1],'')})}},
 pitch:{d(){psc('PITCH',()=>rot('pitch',sin(W.T*1.4)*.3,()=>plane(['emp','move'])))}},
 yaw:{d(){psc('YAW',()=>rot('yaw',sin(W.T*1.4)*.6,()=>plane(['emp'])))}},
 climb:{d(){psc('A CLIMBING TURN',()=>rot('pitch',-.2,()=>rot('roll',.5,()=>plane([]))))}}
};
