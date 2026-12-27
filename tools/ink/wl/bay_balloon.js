function bay(PN,bad,done,age){/* the team's weather balloon: each right answer lifts it higher through the layers */const n=floor(PN+.001);
 BX(lg(0,40,0,24,'#d6eefb','#5aa8e6'),-60,24,200,20,0);BX(lg(0,24,0,12,'#5aa8e6','#2a5fae'),-60,12,200,12.2,0);BX(lg(0,12,0,2,'#2a5fae','#141f55'),-60,2,200,10.2,0);BX(lg(0,2,0,-20,'#141f55','#03040c'),-60,-20,200,22.2,0);
 for(let i=0;i<30;i++)O('#fff',(i*13.7)%48,-4+((i*7.3)%12),.2,0);[24,12,2].forEach(y=>{g.setLineDash([1.4,1]);L('rgba(255,255,255,.5)',.25,-60,y,140,y);g.setLineDash([])});
 P(GRASS,[[-60,40],[-60,37],[0,37.6],[60,36.8],[140,37],[140,50],[-60,50]],0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const y=33-n*4+(bad?sin(age*10)*.8:0),r=1.4+n*.18,x=30+sin(T*.7)*.5;L(DARK,.2,x,y+r,x,y+r+3);BX('#f2ede2',x-.6,y+r+3,1.2,1,.2);g.save();g.beginPath();g.ellipse(x,y,r,r*1.12,0,0,TAU);g.fillStyle='#f8f8f8';g.fill();g.strokeStyle=DARK;g.lineWidth=.25;g.stroke();g.restore();
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',38+k*3,22-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(5+k*5,8+sin(T*3+k),1.2)}
