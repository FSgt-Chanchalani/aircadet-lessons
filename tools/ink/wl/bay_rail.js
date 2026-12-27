function bay(PN,bad,done,age){/* each team builds its own train: every right answer couples the next car */const n=floor(PN+.001);
 BX(lg(0,-40,0,30,'#8fcaf0','#e8f4fb'),-60,-40,140,80,0);P('#9fbf8a',[[-60,30],[10,14],[30,24],[50,12],[80,30]],0);BX('#8cc46a',-60,26,140,14,0);BX('#e9e2d0',-60,41,140,20,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const CC=['#d42a20','#1f6fb5','#2f8a3a','#e2a83a','#7a3fa0','#e2733a','#3ab0b0','#a0306a'];
 for(let row=0;row<2;row++){g.save();g.translate(0,row*10-14);BX('#a8743f',8,RY,40,1.6,.25);L('#5f6873',.3,8,RY-.2,48,RY-.2);
  for(let i=0;i<4;i++){const k=row*4+i;if(k<n){g.save();g.translate(14.2+i*7,RY);g.scale(.8,.8);g.translate(-0,-RY);car(0,CC[k],8);g.restore()}}if(row===0||n>4){g.save();g.translate(42,RY);g.scale(.8,.8);g.translate(-4,-RY);loco(0,'#1d3f7a','');g.restore()}g.restore()}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,10-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,4+sin(T*3+k),1.6)}
