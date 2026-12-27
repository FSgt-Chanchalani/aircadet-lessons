function bay(PN,bad,done,age){/* the team's movie night: each right answer fills one more seat */const n=floor(PN+.001);theatre(1);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 film(['early','early','war','war','war','jets','jets','jets','jets'][min(n,8)]);for(let i=0;i<8;i++){const x=10+(i%4)*7+(i>=4?3.4:0),y=i<4?37:40,on=i<n;al(on?1:.18,()=>back(x,y,.36,{skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1}))}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',40+k*2,10-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(16+k*8,6+sin(T*3+k),1.2)}
