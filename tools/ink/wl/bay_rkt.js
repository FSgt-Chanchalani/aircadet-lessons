function bay(PN,bad,done,age){/* each team launches its own rocket: every right answer climbs one more stage */const n=floor(PN+.001);
 BX(lg(0,-40,0,44,'#05081a','#7fc4f0'),-60,-40,140,90,0);for(let k=0;k<20;k++)O('#fff',8+k*2.1,-2+((k*7)%9)*2,.15,0);BX('#8cc46a',-60,40,140,20,0);BX('#9aa4aa',16,38.6,14,1.4,.25);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 for(let i=0;i<8;i++){const y=35-i*3.6;L(i<n?'#2fa24f':'rgba(255,255,255,.35)',.3,32,y,40,y);txt(String(i+1),42,y+.5,1,'#fff')}
 const y=38.6-n*3.6+(bad?sin(T*14)*.6:0);g.save();g.translate(23,y);g.scale(.34,.34);g.translate(-RX,0);rocket(RX,0,{boost:n<3,engine:n>0?1:0});g.restore();
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,20-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,4+sin(T*3+k),1.6)}
