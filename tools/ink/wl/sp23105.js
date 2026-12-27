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
function lab(t,x,y,c){btxt(t,x,y,1.6,c||MK[1])}
const S={
 title:{d(){psc('CONTROL SURFACES',()=>plane(['ail','move']))}},
 tail:{d(){psc('THE EMPENNAGE',()=>{plane(['emp','move']);lab('RUDDER AND ELEVATOR',32,-9)})}},
 stab:{d(){psc('FIN AND TAILPLANE',()=>{plane(['emp']);lab('FIN',39,-6);lab('TAILPLANE',36,2)})}},
 rudder:{d(){psc('RUDDER: YAW',()=>{plane(['emp','move']);lab('RUDDER',40,-6)})}},
 elev:{d(){psc('ELEVATOR: PITCH',()=>{plane(['emp','move']);lab('ELEVATOR',38,2)})}},
 wing:{d(){psc('AILERONS AND FLAPS',()=>{plane(['wing','ail']);lab('AILERON',26,-3.6);lab('FLAP',18,-3.6,MK[0])})}},
 ail:{d(){psc('AILERONS: ROLL',()=>{plane(['ail']);lab('AILERON',26,-3.6)})}},
 flaps:{d(){psc('FLAPS: SLOW DOWN',()=>{plane(['flap']);lab('FLAPS',26,-3.6)})}},
 trim:{d(){psc('TRIM TABS',()=>{plane(['emp','move']);lab('TRIM TAB',40,-8.6)})}}
};
