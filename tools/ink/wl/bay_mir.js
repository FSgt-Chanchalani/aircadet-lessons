function bay(PN,bad,done,age){/* each team crosses the lake on stepping stones: every right answer places the next stone */const n=floor(PN+.001);
 BX(lg(0,-40,0,20,'#2a2a5a','#f2a070'),-60,-40,140,60,0);BX(lg(0,20,0,60,'#d88a6a','#2a2a5a'),-60,20,140,40,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 BX('#8a6238',8,20,6,1.4,.3);BX('#8a6238',42,4,6,1.4,.3);for(let i=0;i<8;i++){const x=14+i*3.6,y=22-i*2.2;g.fillStyle=i<n?'#9aa4aa':'rgba(255,255,255,.15)';g.beginPath();g.ellipse(x,y+3,2,.7,0,0,TAU);g.fill()}
 const p=n?[14+(n-1)*3.6,25-(n-1)*2.2]:[10,20];cad(p[0],p[1],.24,kc(bad?'flat':done?'grin':'smile',[1,0],2,{c:'#2f8a3a'}));
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,30-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,34+sin(T*3+k),1.4)}
