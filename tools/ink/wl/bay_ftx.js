function bay(PN,bad,done,age){/* the team's shelter: each right answer adds the next pole, ridge or tarp */const n=floor(PN+.001);camp();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 shelter(max(.08,n/8));team([18,40],{s:.32,mouth:bad?'flat':done?'grin':'smile'});leader(10,{s:.36});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,22-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(16+k*7,16+sin(T*3+k),1.4)}
