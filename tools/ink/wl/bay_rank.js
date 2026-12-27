function bay(PN,bad,done,age){/* the team's parade: each right answer marches one more rank onto the floor */const n=floor(PN+.001);hallBG();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const R8=['AC','LAC','CPL','FCPL','SGT','FSGT','WO2','WO1'];for(let i=0;i<8;i++){const x=4+i*5.2,on=i<n;al(on?1:.2,()=>{cad(x,40.4,.4,{mouth:on?(done?'grin':'smile'):'flat',look:[0,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i});sleeve(x,22,2.1,R8[i])})}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',32+k*3,14-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*8,10+sin(T*3+k),1.4)}
