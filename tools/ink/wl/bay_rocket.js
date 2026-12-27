function bay(PN,bad,done,age){/* the team's rocket: each right answer pumps it higher on its next flight */const n=floor(PN+.001);outdoors('day');
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 for(let i=0;i<8;i++){const y=GY-i*5;L('rgba(20,22,28,.25)',.2,38,y,42,y)}const t=done?(T%4)/4:0,h=done?(t<.55?t*60:max(0,(1-t)*60)):n*4.4;pad(24,1);pump(36);bottle(24,GY-1-h,.6,0,.33,done&&t<.2||(!done&&n>0&&sin(T*3)>.6&&false));crew([8,12],.34,{mouth:bad?'flat':'smile'});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,18-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(8+k*6,10+sin(T*3+k),1.2)}
