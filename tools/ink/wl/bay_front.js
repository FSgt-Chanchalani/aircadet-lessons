function bay(PN,bad,done,age){/* the team's route across the weather map: each right answer flies one leg further */const n=floor(PN+.001);BX(lg(0,-14,0,44,'#5aa8e6','#d6eefb'),-60,-60,200,110,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 BX('#f4f1e6',2,0,44,38,.45);P('#cfe3c0',[[6,6],[20,2],[38,4],[44,14],[42,32],[26,36],[10,34],[4,20]],.35);symLine(16,6,12,34,'cold');symLine(30,4,34,34,'warm');
 g.setLineDash([.8,.6]);L('#14161c',.3,6,20,44,20);g.setLineDash([]);const px=6+n*4.6;plane(px,20+(bad?sin(age*12)*.8:0),.6,0);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*8,28+sin(T*3+k),1.4)}
