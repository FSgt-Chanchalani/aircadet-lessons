const LIFE={mood:'day'};
const S={
 title:{d(){hall('day');lead(12,.8,{R:[6,-14],mouth:'talk'});cad(30,40.4,.68,{look:[-1,0],mouth:'smile',ph:2,skin:CSK[4],hair:CHR[3]});bubble('GOOD WORK ON THE KNOTS',12,4,1.9)}},
 pairs:{d(){hall('day');const k=floor(W.T/3)%2;cad(14,40.4,.72,{look:[1,0],mouth:k?'smile':'talk',ph:1,skin:CSK[1],hair:CHR[2]});cad(32,40.4,.72,{look:[-1,0],mouth:k?'talk':'smile',ph:2,skin:CSK[3],hair:CHR[0],long:true});pill('IN PAIRS',23,-9,'#1f6fb5')}},
 give:{d(){hall('day');lead(12,.8,{R:[6,-14],mouth:'talk'});cad(30,40.4,.68,{look:[-1,0],mouth:'smile',ph:2,skin:CSK[4],hair:CHR[3]});pill('GIVING FEEDBACK',22,-9,'#1f8a3a')}},
 recv:{d(){hall('day');lead(12,.8,{mouth:'talk'});cad(30,40.4,.68,{look:[-1,0],mouth:'smile',R:[-2,-30],ph:2,skin:CSK[4],hair:CHR[3]});pill('LISTEN, THEN THANK THEM',22,-9,'#1f6fb5')}}
};
