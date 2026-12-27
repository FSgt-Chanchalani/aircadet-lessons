const LIFE={mood:'day'};
function squad(mode){const xs=[7,18,29,40];xs.forEach((x,i)=>{const o={look:[0,0],mouth:'flat',ph:i,skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1};if(mode==='ease'){o.L=[-4.6,-15.6];o.R=[4.6,-15.6]}if(mode==='easy'){o.L=[-4.6,-15.6];o.R=[4.6,-15.6];o.mouth='smile';o.look=[i%2?-1:1,0]}cad(x,40.4,.7,o)})}
const S={
 title:{d(){hall('day');const m=['att','ease','easy'][floor(W.T/2.5)%3];squad(m);pill(m==='att'?'ATTENTION':m==='ease'?'STAND AT EASE':'STAND EASY',26,-9,'#1f6fb5')}},
 att:{d(){hall('day');squad('att');pill('ATTENTION',26,-9,'#1f6fb5')}},
 ease0:{d(){hall('day');squad('ease');pill('STAND AT EASE',26,-9,'#1f6fb5')}},
 easy:{d(){hall('day');squad('easy');pill('STAND EASY',26,-9,'#1f8a3a')}}
};
