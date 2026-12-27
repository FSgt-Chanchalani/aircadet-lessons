function bay(PN,bad,done,age){/* the team's flight at the training centre: each right answer brings one more cadet onto the parade square */const n=floor(PN+.001);outdoors('day');square();flag(44,40.4,26,'ca');
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 for(let i=0;i<8;i++){const on=i<n,x=4+i*4.8;al(on?1:.22,()=>cad(x,40.4,.46,{mouth:on?(done?'grin':'smile'):'flat',look:[0,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i}))}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*8,6+sin(T*3+k),1.4)}
