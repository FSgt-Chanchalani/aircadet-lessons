function bay(PN,bad,done,age){/* the team's weather log: each right answer adds one observation to the station board */const n=floor(PN+.001);bg(done?'day':['dawn','day','day','storm','storm','winter','winter','dusk','dusk'][n],{snow:n>=5&&n<7,nosun:n>=3&&n<7});
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 if(n>=3&&n<5&&!done)precip('rain',14,46,16,40,16);if(n>=5&&n<7&&!done)precip('snow',14,46,14,40,16);if(n>=1&&n<3)cu(22,16,8,5,n);
 cad(26,40.4,.42,{mouth:bad?'flat':done?'grin':'smile',look:[1,-.2],skin:CSK[3],hair:CHR[2],ph:1});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,18-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*7,10+sin(T*3+k),1.4)}
