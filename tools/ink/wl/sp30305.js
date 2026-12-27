const LIFE={mood:'day'};
function chair(x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);L('#555',.35,-1.6,0,-1.6,-4);L('#555',.35,1.6,0,1.6,-4);BX('#1f4fa8',-2,-4.4,4,1,.2);BX('#1f4fa8',-2,-8.6,4,3,.2);g.restore()}
function stack(x,n){for(let i=0;i<n;i++)chair(x,40.4-i*1.2,.9)}
function carry(x,i){const b=sin(W.T*5+i)*.4;cad(x,40.4,.62,{walk:W.T*4+i,look:[1,0],mouth:'smile',L:[3,-18],R:[4,-18],skin:CSK[(i+1)%5],hair:CHR[i%5],long:i%2===1,ph:i});chair(x+3.4,28+b,.8)}
const S={
 title:{d(){hall('day');lead(8,.8,{look:[1,0],mouth:'smile',R:[5,-14]});carry(18+((W.T*2)%8),0);stack(34,4);chair(40,40.4);chair(45,40.4)}},
 why:{d(){hall('day');lead(8,.8,{look:[1,0],mouth:'smile'});[0,1].forEach(i=>carry(18+i*12+((W.T*2)%6),i));stack(44,3)}},
 micro:{d(){hall('day');cad(24,40.4,.66,{look:[1,0],mouth:'flat',L:[3,-18],R:[4,-18],ph:1,skin:CSK[2],hair:CHR[1]});chair(27.4,28,.8);cad(19+sin(W.T*3)*.8,40.4,.8,{look:[1,.2],mouth:'talk',R:[8,-22],ph:2,skin:CSK[1],hair:CHR[2],pl4:true});bubble('NOT LIKE THAT!',19,6,2);pill('DON\u2019T HOVER',34,-9,'#d42a20')}},
 when:{d(){hall('day');lead(8,.8,{look:[1,0],mouth:'smile'});[0,1,2].forEach(i=>carry(16+i*9+((W.T*1.5)%4),i));stack(46,5);pill('START TO FINISH',28,-9,'#1f6fb5')}},
 sq:{d(){hall('day');stack(14,6);stack(20,6);crew([30,37,44],.62,{look:[-1,0]});pill('PARADE NIGHT SET-UP',28,-9,DARK)}}
};
