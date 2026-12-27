function bay(PN,bad,done,age){/* the team's uniform inspection: each right answer passes one more item */const n=floor(PN+.001);hallBG();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 cad(CXc,40.4,S5,{mouth:bad?'flat':done?'grin':'smile',look:[0,0],skin:CSK[2],hair:CHR[1],ph:0});wedgeOn(CXc,40.4,S5);
 const K=['wedge','shirt','tie','jacket','pants','boot','sleeve','hair'];K.forEach((k,i)=>{const [x,y]=pt(k),on=i<n;g.strokeStyle=on?'#2fa24f':i===n&&!done?'#ffcf24':'rgba(20,22,28,.2)';g.lineWidth=.5;g.beginPath();g.arc(x,y,1.8,0,TAU);g.stroke();if(on){O('#2fa24f',x+2.6,y,.7,.15)}});
 cad(36,40.4,.5,{c:OFF,mouth:done?'grin':'smile',look:[-1,0],skin:CSK[3],hair:CHR[0],ph:1});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(8+k*7,10+sin(T*3+k),1.4)}
