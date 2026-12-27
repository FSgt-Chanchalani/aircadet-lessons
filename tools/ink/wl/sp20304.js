const LIFE={mood:'day'};
function circle(){[6,15,24,33,42].forEach((x,i)=>cad(x,40.4,.6,{mouth:floor(W.T/2)%5===i?'talk':'smile',look:[i<2?1:-1,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===0,ph:i}))}
const S={
 title:{d(){hall('day');crew([8,17,26,35,44],.6,{mouth:'grin'})}},
 rules:{d(){hall('eve');circle();pill('ONE PERSON SPEAKS AT A TIME',24,-9,'#1f6fb5')}},
 talk:{d(){hall('eve');circle()}},
 setup:{d(){hall('day');cad(14,40.4,.72,{look:[1,0],mouth:'talk',ph:1,skin:CSK[1],hair:CHR[2]});cad(32,40.4,.72,{look:[-1,0],mouth:'smile',ph:2,skin:CSK[3],hair:CHR[0],long:true});pill('FACE TO FACE',23,-9,'#1f6fb5')}},
 turns:{d(){hall('day');const k=floor(W.T/3)%2;cad(14,40.4,.72,{look:[1,0],mouth:k?'smile':'talk',ph:1,skin:CSK[1],hair:CHR[2]});cad(32,40.4,.72,{look:[-1,0],mouth:k?'talk':'smile',ph:2,skin:CSK[3],hair:CHR[0],long:true});bubble(k?'MY TURN':'I\u2019M LISTENING',k?32:14,4,2)}},
 party:{d(){hall('day');crew([8,17,26,35,44],.6,{mouth:'grin'});for(let k=0;k<8;k++){const q=(W.T*.4+k/8)%1;O(['#d42a20','#1f6fb5','#ffcf24','#1f8a3a'][k%4],6+k*5,-8+q*40,.5,0)}}}
};
