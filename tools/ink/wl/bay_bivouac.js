function bay(PN,bad,done,age){/* the team's assignment: each right answer raises the tent a little more */const n=floor(PN+.001);site();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 bigTent(30,1.3,max(.12,n/8));team([20,40],{s:.34,mouth:bad?'flat':done?'grin':'smile',walk:!done&&!bad});leader(10,{s:.38,R:done?[7,-30]:undefined});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',32+k*3,20-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(16+k*7,14+sin(T*3+k),1.4)}
