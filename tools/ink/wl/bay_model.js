function bay(PN,bad,done,age){/* the team's model: each right answer adds the next layer or part */const n=floor(PN+.001);shop();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const stp=[0,1,2,2,4,5,6,7,7][min(n,8)];if(n===0)pieces(7);else model(stp,26,BY-6,1.05,n>=8?'#ffcf24':undefined);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',36+k*3,22-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(36+(k%2)*5,18+floor(k/2)*5+sin(T*3+k),1.4)}
