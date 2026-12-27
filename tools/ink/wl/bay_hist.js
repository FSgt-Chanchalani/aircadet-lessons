function bay(PN,bad,done,age){/* the team's history wall: each right answer hangs one more display */const n=floor(PN+.001);BX(lg(0,-20,0,40,'#ece4d3','#ddd2bd'),-60,-60,200,101,0);BX('#7a5a3c',-60,39.6,200,1,0);BX('#c9945e',-60,40.6,200,30,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const F=[(x,y)=>sepia(x,y,3),(x,y)=>crown(x,y+1,.9),(x,y)=>maple(x,y,.45),(x,y)=>sepia(x,y,2),(x,y)=>wedge(x,y+1,.8),(x,y)=>{BX('#4f6b3c',x-1.6,y-2.4,3.2,4.8,0)},(x,y)=>scroll(x,y),(x,y)=>gliderS(x,y,.25)];
 for(let i=0;i<8;i++){const x=7+(i%4)*10.6,y=i<4?14:27,on=i<n;al(on?1:.2,()=>dframe(x,y,7.6,6.6,F[i]))}crew([42],.3,{mouth:bad?'flat':'smile'});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,8-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*8,35+sin(T*3+k),1.4)}
