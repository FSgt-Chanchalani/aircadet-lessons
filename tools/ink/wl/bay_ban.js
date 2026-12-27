function bay(PN,bad,done,age){/* the squadron banner: each right answer stitches one more emblem onto the team's banner */const n=floor(PN+.001);hallBG();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const X=24,Y=4,Wd=14,H=21;BX('#8a6238',X-Wd/2-1,Y-1,Wd+2,1,.3);BX('#1d3f7a',X-Wd/2,Y,Wd,H,.35);P('#1d3f7a',[[X-Wd/2,Y+H],[X,Y+H+2.4],[X+Wd/2,Y+H]],.35);
 for(let i=0;i<8;i++){const x=X-3.2+(i%2)*6.4,y=Y+3.4+floor(i/2)*4.8;if(i<n){O('#ffcf24',x,y,2,.3);txt('★',x,y+.6,2,'#1d3f7a')}else O('rgba(255,255,255,.18)',x,y,2,0)}
 cad(40,40.4,.42,{mouth:bad?'flat':done?'grin':'smile',look:[-1,-.4],skin:CSK[2],hair:CHR[1],ph:0});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',36+k*3,20-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*9,36+sin(T*3+k),1.4)}
