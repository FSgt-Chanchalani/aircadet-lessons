function bay(PN,bad,done,age){/* each team builds its own human pyramid of trust: every right answer adds the next cadet */const n=floor(PN+.001);
 BX('#2a1430',-60,-40,140,100,0);for(let k=0;k<8;k++)P(k%2?'#c0202a':'#f3ecd8',[[28,-6],[-2+k*8,42],[6+k*8,42]],0);BX('rgba(20,10,30,.4)',-60,-40,140,100,0);g.fillStyle='#c99a62';g.beginPath();g.ellipse(28,40,20,3,0,0,TAU);g.fill();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const POS=[[18,40],[25,40],[32,40],[39,40],[21.5,31],[28.5,31],[35.5,31],[28.5,22]];POS.forEach(([x,y],i)=>{if(i<n)cdt(x,y,i,bad?'flat':done?'grin':'smile',[0,0],.3);else O('rgba(255,255,255,.12)',x,y-4,1.4,0)});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,16-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,6+sin(T*3+k),1.6)}
