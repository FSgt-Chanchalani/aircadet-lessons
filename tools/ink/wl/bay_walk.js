function bay(PN,bad,done,age){/* the team's walk-around: each right answer checks one more control surface green */const n=floor(PN+.001);apron('day');
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const K=['fin','stab','rud','elev','wing','flap','trim','bal'],cols={};K.forEach((k,i)=>{if(i<n)cols[k]='#5fc46f'});
 const up=done?min(1,((T*.15)%1)*1.6):0;bigSide(29+up*12,38.6-5.6*.62-up*22,.62,{cols,trim:-.3,bal:1,elev:bad?.4*sin(age*10):0,spin:done?1:0,hi:n<8&&!done?K[n]:null},up*.2);
 if(!done)cad(5.4,40.4,.4,{mouth:bad?'flat':'smile',look:[1,0],skin:CSK[2],hair:CHR[1],ph:1});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',30+k*3,14-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(10+k*8,8+sin(T*3+k),1.4)}
