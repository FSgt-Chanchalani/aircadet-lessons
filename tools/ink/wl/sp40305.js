const FIT={};const MOOD={end:'evening'};
function session(talk,sub=1){room('day',{board(){btxt('MENTORING SESSION',24,-11,2.6,MK[1]);if(sub)btxt('PURPOSE \u00b7 PROCESS \u00b7 PAYOFF',24,-3,2.4,MK[0])}});BX('#8a6a3a',17,19,16,1.6,.3);L('#5a4020',.6,19,20.6,19,31);L('#5a4020',.6,31,20.6,31,31);sheet(22.5,17.4,5,1.6,0);officer(12,.72,{look:[1,0],mouth:talk?'talk':'smile',R:[6,-14]});stander(38,.64,{look:[-1,0],mouth:talk?'smile':'talk'})}
const S={
 title:{d(){session(floor(W.T/2.5)%2)}},
 demo:{d(){session(floor(W.T/2.5)%2,0);bubble(floor(W.T/2.5)%2?'HOW DID IT GO?':'IT WENT WELL',floor(W.T/2.5)%2?12:38,0,2)}},
 role:{d(){room('day',{board(){btxt('YOUR TURN',24,-9,4,MK[1]);btxt('MENTOR AND MENTEE',24,-1,2.4,MK[0])}});[[12,1],[22,-1],[30,1],[40,-1]].forEach(([x,l],i)=>stander(x,.6,{look:[l,0],mouth:floor(W.T/2+i/2)%2===(i%2)?'talk':'smile'}))}}
};
