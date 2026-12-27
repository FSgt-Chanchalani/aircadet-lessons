function bay(PN,bad,done,age){/* each team's own doll-house school: every right answer lights the next room */const n=floor(PN+.001);
 BX(lg(0,-40,0,50,'#7fc4f0','#cfeaf9'),-60,-40,140,100,0);BX('#8cc46a',-60,41,140,20,0);P('#b0443a',[[11,-1.6],[45,-1.6],[28,-4.6]],.4);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 BX('#e9dcc0',12.2,-1.6,31.6,42.6,.45);const K=['know','skill','lec','demo','icl','prac','game','five'];
 K.forEach((id,i)=>{const x=13+(i%2)*15.2,y=-.8+floor(i/2)*10.4,on=i<n;g.save();g.translate(x,y);g.scale(.5,.5);g.save();g.beginPath();g.rect(0,0,RW,RH);g.clip();BX(RC[id],0,0,RW,RH,0);BX('#c9945e',0,FLR,RW,RH-FLR,0);ROOM[id](9);g.restore();
  if(!on)BX('rgba(20,26,48,.6)',0,0,RW,RH,0);g.strokeStyle=i===n&&!done?'#ffcf24':DARK;g.lineWidth=i===n&&!done?1.2:.6;g.strokeRect(0,0,RW,RH);g.restore()});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,20-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,20+sin(T*3+k),1.6)}
