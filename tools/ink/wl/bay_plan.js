function bay(PN,bad,done,age){/* each team fills its own planning sheet: every right answer adds the next card */const n=floor(PN+.001);
 BX('#7a4c2a',-60,-40,140,100,0);for(let k=0;k<10;k++)L('rgba(40,20,5,.2)',.3,-60,-30+k*9,80,-28+k*9);graph(12,-3.6,32,45);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const C=['#ffe36a','#cfe3f4','#c8f0c0','#ffc8d0','#e6d6f4','#ffe36a','#cfe3f4','#ffc8d0'];for(let i=0;i<8;i++){const y=-1.4+i*5.2;if(i<n){RR(C[i],14.4,y,27.2,4.2,.3,.25);txt(CKP[i],28,y+2.9,1.3,'#14161c')}else{g.strokeStyle='rgba(31,111,181,.4)';g.setLineDash([.8,.8]);g.lineWidth=.25;g.strokeRect(14.4,y,27.2,4.2);g.setLineDash([])}}
 if(!done&&n<8)inkPen(40,-1.4+n*5.2+3.4+sin(T*4)*.4);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,20-q*6,2.4,'#fff'))}if(done)for(let k=0;k<4;k++)star(12+k*9,20+sin(T*3+k),1.6)}
