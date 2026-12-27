function bay(PN,bad,done,age){/* each team runs its own channel: every right answer puts the next show on air */const n=floor(PN+.001);
 BX('#14161c',-60,-40,140,100,0);BX('#2a2d36',-60,40,140,20,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 BX('#3a3f4a',12,-3,32,36,.4);for(let i=0;i<8;i++){const x=13.4+(i%2)*15,y=-1.6+floor(i/2)*8.6,on=i<n;mon(x,y,14.2,7.6,on);if(on){BX(P5[i%6],x+.6,y+.6,13,6.4,0);txt(CKT[i],x+7.1,y+4.4,.95,'#fff')}if(i===n&&!done){O('#d42a20',x+12.6,y+1.6,.6,0)}}
 cam(40);if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,20-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,20+sin(T*3+k),1.6)}
