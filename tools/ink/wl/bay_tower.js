function bay(PN,bad,done,age){/* the team's radio call: each right answer clears one more letter of the call sign with the tower */const n=floor(PN+.001);apron('day');tower(40);park('cessna172',16,GY,14);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const W8=['CHARLIE','FOXTROT','ALFA','BRAVO','CHARLIE','TREE','FOW-ER','NIN-ER'];RR('#fff',6,4,32,9,1,.4);txt(n?W8[min(n,8)-1]:'...',22,8.6,2.2,'#14161c');for(let i=0;i<8;i++)O(i<n?'#2fa24f':'#c9ced4',9+i*3.7,12,.6,0);
 if(n>0)waves(23,GY-4,1);if(done){const q=(T*.08)%1;park('cessna172',mix(16,60,q),GY-q*18,14)}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,22-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*7,20+sin(T*3+k),1.2)}
