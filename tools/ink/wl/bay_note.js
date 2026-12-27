function bay(PN,bad,done,age){/* each team sends its own messages: every right answer lands the next paper plane */const n=floor(PN+.001);
 BX('#7a5530',-60,-40,140,100,0);BX('#fbf8ea',10,-3,36,44,.4);for(let k=0;k<14;k++)L('rgba(31,111,181,.22)',.15,10,1+k*3,46,1+k*3);L('rgba(212,42,32,.4)',.2,14,-3,14,41);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 cad(16,40,.3,kc('talk',[1,0],1,{c:'#1d3f7a'}));cad(40,40,.3,kc(done?'grin':'smile',[-1,0],3,{c:'#2f8a3a'}));for(let i=0;i<8;i++){if(i<n)plane(34+(i%2)*3.4,4+floor(i/2)*4,PI*0,['#fff','#ffe36a','#cfe3f4','#ffc8d0'][i%4],.7)}
 if(!done){const q=(T*.4)%1;plane(mix(19,36,q),28-sin(q*PI)*10+(bad?sin(T*10)*1.4:0),bad?sin(T*10)*.4:0,'#fff',.8)}
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,16-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(12+k*9,22+sin(T*3+k),1.4)}
