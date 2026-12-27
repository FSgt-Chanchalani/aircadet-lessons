function bay(PN,bad,done,age){/* the team's campfire: each right answer brings one more cadet to the circle and the fire grows */const n=floor(PN+.001);night();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const f=.4+n*.12;al(.2,()=>O('#ff9a3a',24,39,6+n*1.2,0));g.save();g.translate(24,40.4);g.scale(f,f);g.translate(-24,-40.4);fire(24,40.4);g.restore();
 const X=[12,16,20,28,32,36,8,40];for(let i=0;i<8;i++){const on=i<n;al(on?1:.15,()=>cad(X[i],40.4,.3,{mouth:on?(done?'grin':'smile'):'flat',look:[X[i]<24?1:-1,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i}))}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,20-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*8,12+sin(T*3+k),1.4)}
