function bay(PN,bad,done,age){/* each team grows its own plant: every right answer grows it one step */const n=floor(PN+.001);
 BX(lg(0,-40,0,40,'#cfe8d8','#eef8f0'),-60,-40,140,80,0);for(let k=0;k<6;k++)L('#5f6873',.3,10+k*8,-4,10+k*8,40);BX('#8a6238',-60,40,140,20,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 g.save();g.translate(0,0);plant(clamp(n/8+.05));g.restore();cad(44,GY,.3,kc(bad?'flat':done?'grin':'smile',[-1,0],1,{c:'#2f8a3a'}));
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',38+k*3,20-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,0+sin(T*3+k),1.4)}
