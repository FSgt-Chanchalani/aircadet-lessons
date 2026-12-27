function bay(PN,bad,done,age){/* each team climbs its own route: every right answer is one more hold up the wall */const n=floor(PN+.001);
 BX('#3c4654',-60,-40,140,100,0);BX('#e8e2d6',14,-3.4,28,44.6,.45);for(let k=0;k<5;k++)L('rgba(20,22,28,.12)',.25,14,-3.4+k*10,42,-3.4+k*10);BX('#1d3f7a',-60,41,140,20,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const H=[];for(let i=0;i<8;i++)H.push([21+(i%2)*14+sin(i)*2,36-i*4.6]);H.forEach(([x,y],i)=>hold(x,y,i,i<n?1.6:1.2));
 const p=n>0?H[min(n,8)-1]:[28,41];L('#ffcf24',.35,28,-2.6,p[0],p[1]-7);O('#5f6873',28,-2.6,.7,.25);cad(p[0],p[1]+2.4,.3,kc(bad?'flat':done?'grin':'smile',[0,-.6],2,{c:'#d42a20'}));
 if(done){O('#ffcf24',28,-1,1.4,.3)}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,20-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,20+sin(T*3+k),1.6)}
