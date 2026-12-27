const FIT={};const MOOD={end:'evening'};
function sc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
function globe(mer,par){const x=24,y=1,r=7;O('#dceefa',x,y,r,.45);g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();if(mer)for(let k=0;k<6;k++){const p=((k/6+W.T*.03)%1),w=cos(p*PI)*r;g.strokeStyle=MK[0];g.lineWidth=.25;g.beginPath();g.ellipse(x,y,abs(w),r,0,0,TAU);g.stroke()}if(par)for(let k=-2;k<=2;k++){const yy=y+k*2.6,w=Math.sqrt(max(0,r*r-(k*2.6)**2));bline(k?MK[2]:MK[1],k?.25:.45,x-w,yy,x+w,yy)}g.restore();O(null,x,y,r,.45)}
const S={
 title:{d(){sc('AIR NAVIGATION',()=>globe(1,1))}},
 mer:{d(){sc('MERIDIANS OF LONGITUDE',()=>globe(1,0))}},
 lat:{d(){sc('PARALLELS OF LATITUDE',()=>globe(0,1))}},
 coord:{d(){sc('CO-ORDINATES',()=>{globe(1,1);O(MK[1],27,-1.6,.6,0)})}},
 gc:{d(){sc('GREAT CIRCLE',()=>{globe(0,0);g.strokeStyle=MK[1];g.lineWidth=.45;g.beginPath();g.ellipse(24,1,7,3,-.4,0,TAU);g.stroke()})}},
 dir:{d(){sc('DIRECTION',()=>{O(null,24,1,6,.4);g.save();g.translate(24,1);['N','E','S','W'].forEach((d,i)=>{g.save();g.rotate(i*PI/2);btxt(d,0,-4.4,1.6,MK[i?0:1]);g.restore()});g.rotate(W.T*.2);P(MK[1],[[0,-3.6],[-.8,0],[.8,0]],0);g.restore()})}}
};
