function bay(PN,bad,done,age){/* the team's mentoring walk: each right answer is one more stretch along the field */const n=floor(PN+.001);gfield(done?'evening':'day');
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 for(let i=0;i<8;i++)O(i<n?'#2fa24f':'#c9ced4',6+i*4.6,42.4,.7,.2);pair(4+min(n,8)*3.6,!done&&!bad,{m2:bad?'flat':done?'grin':'smile'});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,26-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(8+k*6,10+sin(T*3+k),1.2)}
