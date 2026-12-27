function bay(PN,bad,done,age){/* each team plays its own board: every right answer readies the next square for inspection */const n=floor(PN+.001);
 BX('#2f6a3a',-60,-40,140,100,0);BX('#e9dcc0',12,-2,32,42,.45);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const K=['bed','bed','locker','bed','locker','bed','mop','door'];for(let i=0;i<8;i++){const x=14+(i%2)*15,y=0+floor(i/2)*10;tile(x,y,K[i]);if(i<n){O('#2fa24f',x+7.4,y+.6,1,.2);L('#fff',.3,x+6.9,y+.6,x+7.3,y+1,x+8,y+.2)}}
 const t=n>0?n-1:0,px=14+(t%2)*15+4,py=floor(t/2)*10+9;pawn(px,py,0,bad?'flat':done?'grin':'smile',[0,0],PUR,.3);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,20-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,20+sin(T*3+k),1.6)}
