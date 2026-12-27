function bay(PN,bad,done,age){/* each team puts on its own puppet show: every right answer fills one more seat */const n=floor(PN+.001);
 BX('#3a2a4a',-60,-40,140,100,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 g.save();g.translate(13,-3);g.scale(.5,.5);backdrop(n>=6?3:n>=3?2:1);[16,30,44].forEach((x,i)=>puppet(x,bad?'flat':done?'grin':'talk',[0,0],i+1,['#d42a20','#1f6fb5','#2f8a3a'][i],1,.5));booth(true);g.restore();
 for(let i=0;i<8;i++){const x=15+(i%4)*7.6,y=32+floor(i/4)*5;BX('#5a3a2a',x-3,y,6,1.4,.2);if(i<n){const u=done?abs(sin(T*8+i))*1:0;O(CHR[i%5],x,y-2.4-u,1.8,.25)}}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,26-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,26+sin(T*3+k),1.6)}
