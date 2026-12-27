const FIT={};const MOOD={end:'evening'};
function rocket(h,water){const x=24,y=8-h;g.save();g.translate(x,y);BX('#fff',-1.6,-6,3.2,8,.4);if(water)BX('#7fc4f0',-1.4,-1,2.8,2.8,0);P(MK[1],[[-1.6,-6],[1.6,-6],[0,-8.6]],.4);P(MK[0],[[-1.6,1],[-3,3],[-1.6,2]],.3);P(MK[0],[[1.6,1],[3,3],[1.6,2]],.3);g.restore();if(h>0)for(let k=0;k<4;k++){const q=(W.T*3+k/4)%1;O(water?'#7fc4f0':'#ddd',x+(k%2?.6:-.6),y+3+q*4,.5,0)}}
function sc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
const S={
 title:{d(){sc('BOTTLE ROCKETS',()=>rocket(((W.T*.5)%1)*12,1))}},
 third:{d(){sc('EQUAL AND OPPOSITE',()=>{rocket(((W.T*.4)%1)*10,1);btxt('\u2191 ROCKET',33,-3,1.8,MK[2]);btxt('\u2193 WATER',33,4,1.8,MK[0])})}},
 launch1:{d(){sc('LAUNCH 1: EMPTY',()=>{rocket(((W.T*.4)%1)*5,0);BX(null,22,9.6,4,1,.3)})}},
 launch2:{d(){sc('LAUNCH 2: ONE THIRD WATER',()=>{rocket(((W.T*.4)%1)*13,1);BX(null,22,9.6,4,1,.3)})}},
 compare:{d(){sc('WHY DID WATER GO HIGHER?',()=>{g.save();g.translate(-8,0);rocket(((W.T*.4)%1)*5,0);g.restore();g.save();g.translate(8,0);rocket(((W.T*.4)%1)*13,1);g.restore();btxt('EMPTY',16,10,1.6,MK[0]);btxt('WATER',32,10,1.6,MK[2])})}}
};
