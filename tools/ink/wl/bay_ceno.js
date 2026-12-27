function bay(PN,bad,done,age){/* the team's remembrance: each right answer lays one more wreath at the cenotaph */const n=floor(PN+.001);outdoors('day');
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 BX('#c9c4b4',8,40.2,34,1.4,.3);cenotaph(25,40.4,.9);for(let i=0;i<8;i++){const x=11+i*4,on=i<n;al(on?1:.18,()=>wreath(x,38.6,1.3))}flag(38,40.4,18,'ca',1);
 if(done){const q=(T*.06)%1;war('spit9',mix(-4,52,q),10,9,0,1)}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',32+k*3,18-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(8+k*6,18+sin(T*3+k),1.2)}
