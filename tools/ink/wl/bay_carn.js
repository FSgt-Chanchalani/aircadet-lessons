function bay(PN,bad,done,age){/* each team builds its ice wall: every right answer sets the next lettered block */const n=floor(PN+.001);
 BX(lg(0,-40,0,30,'#1b2550','#6b5a9a'),-60,-40,140,80,0);for(let k=0;k<20;k++)O('#fff',-10+k*4.1,-2+((k*7)%9)*2,.18,0);P('#3a4a70',[[-60,24],[0,18],[30,22],[60,17],[80,22],[80,30],[-60,30]],0);for(let k=0;k<14;k++)pine(4+k*4.4,27,.5);BX('#eef4fa',-60,27,140,40,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const Lt=['I','C','E','P','A','C','★','★'];for(let i=0;i<8;i++){const x=14+(i%4)*7.2,y=28-floor(i/4)*8.4;if(i<n)iceB(x,y,7,8,Lt[i],0);else{g.strokeStyle='rgba(255,255,255,.5)';g.setLineDash([.8,.8]);g.lineWidth=.3;g.strokeRect(x,y,7,8);g.setLineDash([])}}
 cad(46,36,.3,kc(bad?'flat':done?'grin':'smile',[-1,0],2,{c:'#d42a20'}));
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,10+sin(T*3+k),1.6)}
