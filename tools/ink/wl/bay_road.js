function bay(PN,bad,done,age){/* the Year One road trip: each right answer drives the bus to the next roadside sign */const n=floor(PN+.001);land();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const K=[['cit','r'],['lead','r'],['fit','b'],['mark','b'],['drill','r'],['pof','g'],['rocket','g'],['tour','g']];
 BX('#5f6873',-30,34,90,4.6,0);for(let k=0;k<18;k++)BX('#fff',-29+k*5,36,2.4,.35,0);
 K.forEach(([k,z],i)=>{const x=13.4+i*4.2,on=i<n;al(on?1:.35,()=>{L('#8a6a3a',.4,x,27,x,34);RR('#fff',x-1.9,22.6,3.8,4.4,.35,.25);BX(ZC[z],x-1.9,22.6,3.8,.8,0);icon(k,x,25.2,.38)})});
 const bx=n?13.4+(n-1)*4.2-3.4:6;g.save();g.translate(bx,38.2);g.scale(.34,.34);bus(0,0);g.restore();
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',20+k*3,22-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*9,20+sin(T*3+k),1.4)}
