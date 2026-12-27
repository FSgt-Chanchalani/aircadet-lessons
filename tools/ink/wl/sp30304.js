const LIFE={mood:'day'};
const S={
 title:{d(){hall('day');lead(10,.8,{R:[8,-22],mouth:'talk'});cad(30,40.4,.68,{look:[-1,0],mouth:'smile',ph:2,skin:CSK[3],hair:CHR[0],long:true});bubble('MESSAGE RECEIVED',30,4,2)}},
 vn:{d(){hall('day');const k=floor(W.T/2.5)%2;cad(12,40.4,.72,{look:[1,0],mouth:k?'smile':'talk',R:k?[6,-30]:undefined,ph:1,skin:CSK[1],hair:CHR[2]});cad(32,40.4,.72,{look:[-1,0],mouth:'smile',ph:2,skin:CSK[3],hair:CHR[0],long:true});pill('SENDER',12,-9,'#d42a20');pill('RECEIVER',32,-9,'#1f6fb5')}},
 act:{d(){hall('day');cad(12,40.4,.72,{look:[1,0],mouth:'talk',ph:1,skin:CSK[1],hair:CHR[2]});cad(32,40.4,.72,{look:[-1,0],mouth:'smile',ph:2,skin:CSK[3],hair:CHR[0],long:true});pill('NOD, LEAN IN, EYE CONTACT',30,-9,'#1f8a3a')}},
 puz:{d(){hall('day');cad(18,40.4,.72,{look:[-1,0],mouth:'talk',ph:1,skin:CSK[1],hair:CHR[2]});cad(26,40.4,.72,{look:[1,0],mouth:'flat',ph:2,skin:CSK[3],hair:CHR[0],long:true});pill('BACK TO BACK',22,-9,'#1f6fb5')}}
};
