function bay(PN,bad,done,age){/* each team grows its own reef: every right answer brings the next coral and a new fish */const n=floor(PN+.001);
 BX(lg(0,-40,0,45,'#3ab0e0','#0d3a6a'),-60,-40,140,100,0);for(let k=0;k<6;k++){g.save();g.globalAlpha=.08;g.fillStyle='#fff';g.beginPath();g.moveTo(8+k*8,-4);g.lineTo(11+k*8,-4);g.lineTo(16+k*8,40);g.lineTo(12+k*8,40);g.closePath();g.fill();g.restore()}BX('#e9d6a8',-60,37,140,20,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 for(let i=0;i<8;i++){const x=14+i*4;if(i<n){coral(x,37,['#ff8a8a','#ffb05a','#e85a9a','#c0a0f0'][i%4],5+(i%3));fish(x+sin(T+i)*3,8+(i%4)*6+cos(T*.8+i),.5,FC[i%7],sin(T+i+PI/2)>0?1:-1)}else O('rgba(255,255,255,.15)',x,36,1,0)}
 if(bad)shark(28+sin(T)*4,14,.9,-1);if(done)turtle(28+sin(T*.6)*6,4,1);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,26-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,20+sin(T*3+k),1.6)}
