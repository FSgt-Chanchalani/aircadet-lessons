function bay(PN,bad,done,age){/* the team's flight: each right answer flies the aircraft one leg further across the sky */const n=floor(PN+.001);skyBG('day',1,1);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const px=6+n*4.2,py=30-n*1.6+(bad?sin(age*12)*1.2:0);g.setLineDash([1,.8]);L('rgba(255,255,255,.9)',.4,2,30,px-6,py+.4);g.setLineDash([]);
 if(done){bigSide(px-4,py,.32,{},.15*sin(T*2))}else bigSide(px,py,.32,{},bad?.25*sin(age*10):0);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*8,8+sin(T*3+k),1.4)}
