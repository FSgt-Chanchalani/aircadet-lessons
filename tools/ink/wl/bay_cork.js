function bay(PN,bad,done,age){/* each team builds its case on the corkboard: every right answer pins the next clue and runs the red string to it */const n=floor(PN+.001);
 BX('#3a2a1c',-60,-40,140,100,0);BX('#7a5530',10.6,-4.6,34.8,47.2,.45);BX('#c99a62',12,-3.2,32,44.4,.3);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const P8=[];for(let i=0;i<8;i++)P8.push([20+(i%2)*16+(floor(i/2)%2?1.4:-1.4),3+floor(i/2)*10]);
 P8.forEach(([x,y],i)=>{const on=i<n;if(on)card(x,y,(i%3-1)*.05,CKL[i],'',1,['#d42a20','#e2a83a','#2f8a3a','#1f6fb5'][i%4]);else{g.strokeStyle='rgba(20,22,28,.25)';g.setLineDash([.8,.8]);g.lineWidth=.25;g.strokeRect(x-7,y-4,14,8);g.setLineDash([])}});
 if(n>1)string(P8.slice(0,n).map(([x,y])=>[x,y-3.6]),1);
 if(!done&&n<8){const [x,y]=P8[n];mag(x+3+sin(T*2)*1.4,y+2+cos(T*2)*.8)}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,20-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,20+sin(T*3+k),1.6)}
