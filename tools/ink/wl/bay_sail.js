function bay(PN,bad,done,age){/* each team sails its own voyage: every right answer reaches the next buoy */const n=floor(PN+.001);
 BX(lg(0,-40,0,SEA,'#7fc4f0','#e8f4fb'),-60,-40,140,80,0);BX('#2a6fb0',-60,SEA+1,140,30,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 for(let i=0;i<8;i++){const x=12+i*4.4;O(i<n?'#2fa24f':'#ffcf24',x,SEA+5,.8,.25);L('#5f6873',.3,x,SEA+5,x,SEA+3.4)}island(48,12,8);
 const bx=n?12+(n-1)*4.4:6;g.save();g.translate(bx,SEA);g.scale(.62,.62);g.translate(-bx,-SEA);boat(bx,{storm:bad,mm:done?'grin':'smile',cm:done?'grin':'smile'});g.restore();
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,16-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,6+sin(T*3+k),1.6)}
