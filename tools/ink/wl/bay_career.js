function bay(PN,bad,done,age){/* the team's flight: each right answer brings one more career to work on the apron */const n=floor(PN+.001);apron('day');
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const q=done?(T*.08)%1:0;park('b737',36+q*30,GY-q*24,18);
 for(let i=0;i<8;i++){const x=3+i*3.3,on=i<n;al(on?1:.2,()=>worker(x,i%3===1,{c:i%4===3?OFF:undefined,ph:i,sk:i%5,h:(i+2)%5,long:i%2===1}))}
 if(bad)for(let k=0;k<3;k++){const q2=(age*1.4+k/3)%1;al(1-q2,()=>txt('?',30+k*3,14-q2*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(8+k*7,10+sin(T*3+k),1.4)}
