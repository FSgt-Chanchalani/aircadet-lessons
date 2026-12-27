function bay(PN,bad,done,age){/* each team talks its own aircraft down: every right answer is the next good call */const n=floor(PN+.001);
 BX(lg(0,-40,0,30,'#f2b880','#fbe6c0'),-60,-40,140,80,0);BX('#8cc46a',-60,30,140,30,0);P('#5f6873',[[10,40],[46,40],[34,31],[22,31]],0);for(let k=0;k<4;k++)BX('#fff',27.4,32+k*2,1.2,1,0);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const W8=[];for(let i=0;i<8;i++)W8.push([46-i*2.4,-1+i*3.8]);W8.forEach(([x,y],i)=>O(i<n?'#2fa24f':'rgba(255,255,255,.6)',x,y,.7,.2));const p=done?W8[7]:n?W8[n-1]:[50,-4];const wob=bad?sin(T*12)*1.4:0;plane(p[0]+wob,p[1],.6,.5);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',18+k*3,20-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,14+sin(T*3+k),1.6)}
