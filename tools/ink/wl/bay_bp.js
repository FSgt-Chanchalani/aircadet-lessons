function bay(PN,bad,done,age){/* the team's blueprint: each right answer draws one more feature of the wing */const n=floor(PN+.001);bpSheet();
 RR('#0f3466',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const x=24,y=33,s=.62;if(n>=1)bpFoil(x,y,s,{chord:n>=2,flap:n>=6?.4:0,slat:n>=7,spoil:n>=8});if(n>=3)bpPlan(x,9,.34,'taper',{hi:done});
 if(n>=4){for(const sd of[-1,1])bl([[x+3*.34,9+sd*22*.34],[x+3*.34+.6,9+sd*24.4*.34]],0,.6,BPY)}if(n>=5)for(const sd of[-1,1])L(BPY,.5,x-1.4*.34,9+sd*9*.34,x+6*.34,9+sd*9*.34);
 if(!done&&n<8){const F=tf(foilPts({}),x,y,s);trace(F,5)}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',36+k*3,22-q*6,2.4,BPW))}if(done)for(let k=0;k<4;k++)star(10+k*8,22+sin(T*3+k),1.4)}
