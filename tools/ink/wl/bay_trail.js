function bay(PN,bad,done,age){/* the team's walk along the trail: each right answer lights one more stepping stone */const n=floor(PN+.001);woods();for(let i=0;i<3;i++)sign(i,1);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 stones(0,n);stones(1,0);stones(2,0);const t=TR[0],f=(min(n,8)+.2)/(8.4),x=mix(J[0],t.end[0],f),y=mix(J[1]-1,t.end[1]+.6,f);cad(x,y,mix(.3,.14,f),{mouth:bad?'flat':done?'grin':'smile',look:[0,0],skin:CSK[2],hair:CHR[1],ph:0});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',34+k*3,30-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(22+k*6,12+sin(T*3+k),1.2)}
