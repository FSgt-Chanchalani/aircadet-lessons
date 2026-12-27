function bay(PN,bad,done,age){/* the team's climb: each right answer is one more leg of the trail to the summit */const n=floor(PN+.001);hill();flags(5);flagAt(26.6,17.4,'#ffcf24');
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const p=min(n,8)/8*5,i=floor(min(p,4.999)),f=p-i;climber(i,f,{walk:!done&&!bad,mouth:bad?'flat':done?'grin':'smile'});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',38+k*3,26-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(8+k*6,18+sin(T*3+k),1.2)}
