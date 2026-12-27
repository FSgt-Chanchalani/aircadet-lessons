function bay(PN,bad,done,age){/* the annual ceremonial review: each right answer marches one more cadet onto the floor */const n=floor(PN+.001);hallBG();
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 BX('#8a6238',33,37,12,3.4,.35);RR(LEAGUE,34,37.6,4.6,2.2,.3,.25);txt('ACLC',36.3,39,.8,'#ffcf24');RR('#fff',39.6,37.6,4.6,2.2,.3,.25);maple(41.9,38.7,.18);
 cad(36,37,.4,{c:CIV,skin:CSK[0],hair:CHR[4],ph:0,mouth:done?'grin':'smile',look:[-1,0]});cad(41.5,37,.4,{c:OFF,mouth:done?'grin':'smile',look:[-1,0],skin:CSK[3],hair:CHR[0],ph:1});
 for(let i=0;i<8;i++){const on=i<n,x=12.4+i*2.6;if(on)cad(x,40.4,.3,{mouth:bad?'flat':done?'grin':'smile',look:[1,0],skin:CSK[i%5],hair:CHR[(i+1)%5],long:i%3===1,ph:i});else O('rgba(20,22,28,.14)',x,40.6,.8,0)}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',20+k*3,22-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(8+k*7,18+sin(T*3+k),1.4)}
