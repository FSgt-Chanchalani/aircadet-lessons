function bay(PN,bad,done,age){/* the team's heritage flight line: each right answer brings one more historic aircraft onto the field */const n=floor(PN+.001);outdoors('day');
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const K=['tri','bris','tri','bris','lib','kit','hur','spit'];for(let i=0;i<8;i++){const on=i<n,back=i<4,x=6+(i%4)*10.6,y=back?31.6:39.6;al(on?1:.2,()=>war(K[i],x,y,back?(K[i]==='lib'?12:8.6):(K[i]==='lib'?12:10)))}
 if(done){const q=(T*.06)%1;war('spit',mix(-4,52,q),8,8,0,1)}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*8,16+sin(T*3+k),1.4)}
