function bay(PN,bad,done,age){/* each team builds its own V: every right answer brings in the next goose */const n=floor(PN+.001);
 BX(lg(0,-40,0,30,'#7fc4f0','#f6e6c8'),-60,-40,140,70,0);P('#7a9ab0',[[-60,30],[10,24],[40,27],[80,22],[80,30]],0);BX('#2a6fb0',-60,30,140,30,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 for(let i=0;i<8;i++){const r=floor((i+1)/2),side=i%2?1:-1,x=40-r*6,y=12+side*r*3.4;if(i<n)goose(x,y+(bad?sin(T*10+i)*.6:0),.8,1,1);else O('rgba(255,255,255,.3)',x,y,.6,0)}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,26-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,28+sin(T*3+k),1.4)}
