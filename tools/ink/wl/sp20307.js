const LIFE={mood:'day'};
function broom(x){L('#8a6a3a',.6,x,26,x+3,40);P('#d8b23a',[[x+2,38],[x+5,38],[x+4.4,41],[x+1.6,41]],.25)}
const S={
 title:{d(){hall('eve');lead(14,.8,{R:[8,-20],mouth:'smile'});bubble('I\u2019LL BE THERE AT SIX',14,4,2);crew([30,37,44],.6,{look:[-1,0]})}},
 match:{d(){hall('day');lead(10,.8,{R:[4,-14],L:[-4,-14],mouth:'smile'});broom(12);bubble('I\u2019LL CLEAN UP',10,4,2);pill('WORDS = ACTIONS',32,-9,'#1f8a3a')}},
 miss:{d(){hall('day');lead(10,.8,{R:[4,-14],L:[-6,-24],mouth:'smile',look:[1,0]});bubble('I\u2019LL CLEAN UP',10,4,2);for(let k=0;k<6;k++){g.save();g.translate(22+R(k)*20,36+R(k+3)*4);g.rotate(R(k+6)*2);BX('#fff',-1.4,-1,2.8,2,.2);g.restore()}pill('WORDS \u2260 ACTIONS',32,-9,'#d42a20')}},
 think:{d(){hall('day');cad(22,40.4,.8,{mouth:'flat',look:[0,-.6],R:[3,-30],ph:2});for(let k=0;k<3;k++)O('#fff',26+k*2,10-k*3,.8+k*.5,.3);RR('#fff',28,-8,14,7,2,.4);txt('?',35,-4.6,4,'#1f6fb5')}},
 poster:{d(){hall('day');BX('#fff',12,30,24,10,.4);txt('INTEGRITY',24,33.4,2.6,'#d42a20');for(let k=0;k<3;k++)L('#1f6fb5',.3,15,36+k*1.2,33,36+k*1.2);crew([8,40],.7,{look:[0,.6],mouth:'grin'})}}
};
