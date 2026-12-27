function bay(PN,bad,done,age){/* the team's aircraft in the hangar: each right answer finishes the next part */const n=floor(PN+.001);hangar('bay');
 RR('#1d3f7a',6,-14,34,9,1,.45);txt(BOARD,23,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=9.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const q=done?(T*.12)%1:0;plane(25+q*30,32,.82,{spin:done?1:0,open:n<8});
 cad(45,40.4,.58,{look:[-1,0],mouth:bad?'o':done?'grin':'smile',L:[-8,-22],ph:2,skin:CSK[1],hair:CHR[2]});
 if(bad)for(let k=0;k<3;k++){const q2=(age*1.4+k/3)%1;al(1-q2,()=>txt('?',30+k*3,10-q2*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*8,4+sin(T*3+k),1.4)}
