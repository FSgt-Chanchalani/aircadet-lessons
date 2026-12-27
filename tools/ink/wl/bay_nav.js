function bay(PN,bad,done,age){/* the team's flight plan: each right answer plots one more leg of the great circle route */const n=floor(PN+.001);room();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const c=chart(4,2,42,34,{});const pts=gcPts([44.1,-77.5],[51.5,0],8);g.strokeStyle='#d42a20';g.lineWidth=.6;g.beginPath();pts.slice(0,n+1).forEach(([la,lo],i)=>i?g.lineTo(c.X(lo),c.Y(la)):g.moveTo(c.X(lo),c.Y(la)));g.stroke();pts.slice(0,n+1).forEach(([la,lo])=>O('#d42a20',c.X(lo),c.Y(la),.5,0));
 const [la,lo]=pts[min(n,8)];plane(c.X(lo),c.Y(la)-1.6+(bad?sin(age*12)*.6:0));
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*8,30+sin(T*3+k),1.4)}
function plane(x,y){g.save();g.translate(x,y);P('#fff',[[-2,-.3],[1.8,-.3],[2.4,0],[1.8,.3],[-2,.3]],.2);P('#fff',[[-.3,-1.6],[.5,-1.6],[.5,1.6],[-.3,1.6]],.2);g.restore()}
