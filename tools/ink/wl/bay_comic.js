function bay(PN,bad,done,age){/* each team inks its own comic strip: every right answer inks the next panel */const n=floor(PN+.001);BX(lg(0,-40,0,60,'#b07a48','#8a5a32'),-60,-40,140,100,0);for(let k=0;k<10;k++)L('rgba(60,30,10,.18)',.3,-60,-30+k*9,80,-28+k*9);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const K=['pitch','tone','vol','speed','pause','body','dress','nerv'],SC=.44;BX('#fbf6ea',12.4,-3.6,31.2,45.4,.35);
 K.forEach((id,i)=>{const x=13.6+(i%2)*14.6,y=-2.6+floor(i/2)*11,inked=i<n,cur=i===n&&!done;g.save();g.translate(x,y);g.scale(SC,SC);
  const draw=()=>{g.save();g.beginPath();g.rect(0,0,PW,PH);g.clip();BX(PBG[ORDERP.indexOf(id)],0,0,PW,PH,0);halftone(0,0,PW,PH,'rgba(20,22,28,.06)');BX('#fff',0,FL+.2,PW,PH-FL,0);PANEL[id](NST[id]);g.restore()};
  if(inked){draw();g.strokeStyle=DARK;g.lineWidth=.8;g.strokeRect(0,0,PW,PH)}else{al(.25,draw);g.strokeStyle=cur?'#ffcf24':'rgba(31,111,181,.6)';g.lineWidth=cur?.9:.3;g.strokeRect(0,0,PW,PH)}g.restore()});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,20-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,20+sin(T*3+k),1.6)}
