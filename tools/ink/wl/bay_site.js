function bay(PN,bad,done,age){/* each team raises its own building: every right answer adds the next section */const n=floor(PN+.001);
 BX(lg(0,-40,0,40,'#7fc4f0','#e8f4fb'),-60,-40,140,80,0);BX('#c9a46a',-60,40,140,20,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 for(let i=0;i<8;i++){const c=i%2,r=floor(i/2),x=24+c*10,y=40-(r+1)*8;if(i<n){BX('#e9dcc0',x,y,10,8,.35);BX('#bfe0f2',x+3,y+2,4,3.4,.2)}else{g.strokeStyle='rgba(176,68,58,.5)';g.lineWidth=.3;g.strokeRect(x,y,10,8)}}
 if(done){P('#b0443a',[[22,8],[46,8],[34,2]],.35)}leader(16,bad?'flat':done?'grin':'smile',[1,0]);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',20+k*3,20-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,-1+sin(T*3+k),1.4)}
