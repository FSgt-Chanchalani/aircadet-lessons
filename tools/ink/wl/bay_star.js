function bay(PN,bad,done,age){/* each team lights its own constellation: every right answer lights the next star */const n=floor(PN+.001);
 BX(lg(0,-40,0,44,'#0b1430','#2a3a70'),-60,-40,140,100,0);for(let k=0;k<40;k++)O('#fff',-10+(k*13.7)%70,-4+(k*7.3)%40,.12,0);P('#0d1a2a',[[-60,42],[20,38],[80,42],[80,60],[-60,60]],0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const D=[[14,26],[19,23],[24,22],[29,23],[30,30],[37,31],[38,23],[41,4]];for(let i=0;i<7;i++){if(i<n-1&&i<6)L('rgba(255,246,192,.6)',.3,D[i][0],D[i][1],D[i+1][0],D[i+1][1])}if(n>=8)L('rgba(255,207,36,.7)',.3,37,31,41,4);
 D.forEach(([x,y],i)=>starP(x,y,i===7?1.6:1.1,i===7?'#ffcf24':'#fff6c0',i<n));
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',20+k*3,16-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,36+sin(T*3+k),1.4)}
