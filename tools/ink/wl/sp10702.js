const FIT={};const MOOD={end:'evening'};
function chev(x,y,n,crown,c){for(let i=0;i<n;i++){g.strokeStyle=c;g.lineWidth=1.1;g.lineJoin='miter';g.beginPath();g.moveTo(x-5,y+i*2.6);g.lineTo(x,y+2.6+i*2.6);g.lineTo(x+5,y+i*2.6);g.stroke()}if(crown){const cy=y-4;g.fillStyle=c;g.beginPath();g.moveTo(x-2.6,cy+1.6);g.lineTo(x-2.6,cy-.6);g.lineTo(x-1.3,cy+.4);g.lineTo(x,cy-1.4);g.lineTo(x+1.3,cy+.4);g.lineTo(x+2.6,cy-.6);g.lineTo(x+2.6,cy+1.6);g.closePath();g.fill()}}
function prop(x,y,c){g.save();g.translate(x,y);g.rotate(W.T*.6);g.fillStyle=c;for(let k=0;k<2;k++){g.rotate(PI);g.beginPath();g.ellipse(0,-3,1,3,0,0,TAU);g.fill()}O(c,0,0,.9,0);g.restore()}
function wreath(x,y,c){g.strokeStyle=c;g.lineWidth=.6;g.beginPath();g.arc(x,y,4.4,.3,PI-.3);g.stroke();for(let k=0;k<7;k++){const a=.4+k*.38;O(c,x+cos(a)*4.4,y+sin(a)*4.4,.6,0)}}
function rank(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f(24,0)}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
const C='#d8a520';
const S={
 AC:{d(){rank('AIR CADET',(x,y)=>{BX(null,x-6,y-4,12,10,.4);btxt('NO BADGE',x,y+1,1.8,MK[3])})}},
 LAC:{d(){rank('LEADING AIR CADET',(x,y)=>prop(x,y+1,C))}},
 CPL:{d(){rank('CORPORAL',(x,y)=>chev(x,y-1,2,0,C))}},
 FCPL:{d(){rank('FLIGHT CORPORAL',(x,y)=>chev(x,y+1,2,1,C))}},
 SGT:{d(){rank('SERGEANT',(x,y)=>chev(x,y-2,3,0,C))}},
 FSGT:{d(){rank('FLIGHT SERGEANT',(x,y)=>chev(x,y,3,1,C))}},
 WO2:{d(){rank('WARRANT OFFICER 2ND CLASS',(x,y)=>{wreath(x,y,C);chev(x,y+1.6,0,1,C)})}},
 WO1:{d(){rank('WARRANT OFFICER 1ST CLASS',(x,y)=>{wreath(x,y,C);chev(x,y+1.6,0,1,C);btxt('HIGHEST CADET RANK',x,y+8,1.6,MK[2])})}}
};
