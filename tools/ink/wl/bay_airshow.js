function bay(PN,bad,done,age){/* the team's flight line: each right answer parks one more aircraft type */const n=floor(PN+.001);apron('day');
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const K=['herc','polaris','hornet','griffon','b737','cessna172','scout','glider233'];
 for(let i=0;i<8;i++){const on=i<n,back=i<4,x=6+(i%4)*10.4,y=back?32:40.2;al(on?1:.18,()=>park(K[i],x,y,back?8.6:9.6))}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,DARK))}if(done){for(let k=0;k<3;k++){const q=((T*.06)+k*.03)%1;park('tutor',mix(0,48,q),6+k*2.4,6)}for(let k=0;k<4;k++)star(10+k*8,14+sin(T*3+k),1.4)}}
