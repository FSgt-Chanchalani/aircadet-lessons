function bay(PN,bad,done,age){/* each team stocks its own shadow board: every right answer hangs the next aid over its outline */const n=floor(PN+.001);
 BX('#c9d3d8',-60,-40,140,100,0);BX('#d8b47a',12,-3.4,32,44.6,.45);g.fillStyle='rgba(90,60,30,.35)';for(let j=1;j<14;j++)for(let i=1;i<10;i++){g.beginPath();g.arc(12+i*3.2,-3.4+j*3.2,.28,0,TAU);g.fill()}
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const K=['handout','verbal','av','sim','real','pointer','model','sheet'];K.forEach((k,i)=>{const x=20+(i%2)*16,y=4+floor(i/2)*10;shadowTool(k,x,y,i<n?2:(i===n&&!done?1:0),'')});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,20-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,20+sin(T*3+k),1.6)}
