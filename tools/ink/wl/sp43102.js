const FIT={};const MOOD={end:'evening'};
function sc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
function dial(x,y,r,a,lab,arcs){O('#14161c',x,y,r,.4);if(arcs)arcs.forEach(([a0,a1,c])=>{g.strokeStyle=c;g.lineWidth=.6;g.beginPath();g.arc(x,y,r-.8,a0,a1);g.stroke()});for(let k=0;k<12;k++){const b=k/12*TAU;bline('#fff',.2,x+cos(b)*(r-.4),y+sin(b)*(r-.4),x+cos(b)*(r-1.1),y+sin(b)*(r-1.1))}bline('#fff',.4,x,y,x+cos(a)*(r-1.2),y+sin(a)*(r-1.2));btxt(lab,x,y+r+1.6,1.3,MK[0])}
function ai(x,y,r,bank){g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();g.translate(x,y);g.rotate(bank);g.fillStyle='#5aa0e0';g.fillRect(-r,-r,2*r,r);g.fillStyle='#a0703a';g.fillRect(-r,0,2*r,r);bline('#fff',.3,-r,0,r,0);g.restore();O(null,x,y,r,.4);bline('#ffcf24',.5,x-2.4,y,x+2.4,y);btxt('ATTITUDE',x,y+r+1.6,1.3,MK[0])}
const S={
 title:{d(){sc('FLIGHT INSTRUMENTS',()=>{dial(13,1,4.4,-PI/2+sin(W.T)*.6,'AIRSPEED');ai(24,1,4.4,sin(W.T*.8)*.3);dial(35,1,4.4,-PI/2+W.T*.3,'ALTITUDE')})}},
 asi:{d(){sc('ASI COLOURS',()=>dial(24,1,6,-PI/2+sin(W.T*.6)*1.2,'AIRSPEED',[[PI*.75,PI*1.1,'#e8e8e8'],[PI*.9,PI*1.6,'#2fa24f'],[PI*1.6,PI*1.85,'#ffcf24']]))}},
 alt:{d(){sc('THE ALTIMETER',()=>dial(24,1,6,-PI/2+W.T*.4,'ALTITUDE'))}},
 vsi:{d(){sc('CLIMBING OR DESCENDING',()=>dial(24,1,6,PI+sin(W.T*.7)*.8,'VERTICAL SPEED'))}},
 ai:{d(){sc('ATTITUDE INDICATOR',()=>ai(24,1,6,sin(W.T*.8)*.4))}},
 hi:{d(){sc('HEADING INDICATOR',()=>{O(null,24,1,6,.4);g.save();g.translate(24,1);g.rotate(-W.T*.2);['N','E','S','W'].forEach((d,i)=>{g.save();g.rotate(i*PI/2);btxt(d,0,-4.2,1.6,MK[i?0:1]);g.restore()});g.restore();P('#ffcf24',[[24,-4.6],[23,-3],[25,-3]],.2)})}},
 gyro:{d(){sc('THE GYROSCOPE',()=>{O(null,24,1,5,.4);g.save();g.translate(24,1);g.rotate(W.T*6);for(let k=0;k<4;k++){g.rotate(PI/2);bline(MK[1],.4,0,0,4,0)}g.restore();btxt('RIGIDITY IN SPACE',24,9,1.5,MK[0])})}}
};
