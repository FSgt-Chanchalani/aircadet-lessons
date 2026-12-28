function bay(PN,bad,done,age){/* each team runs its own floatplane engine: every right answer speeds the engine up and moves the plane down the lake to take off */const n=floor(PN+.001);
 BX(lg(0,-20,0,30,'#7fc2ee','#e6f4fb'),-60,-40,140,71,0);for(let k=0;k<4;k++)cloud(((k*29+T*1.2)%90)-20,-26+k*4,.6);
 g.beginPath();g.moveTo(-60,30);for(let x=-60;x<=80;x+=8)g.lineTo(x,30-6-6*R(x+3));g.lineTo(80,30);g.closePath();ink('#93a7bd',.3);for(let x=-60;x<80;x+=3.4)pine(x,30.4,4+R(x)*3,'#2f6b45');
 BX(lg(0,30,0,60,'#6bb4e6','#3f8fc8'),-60,30,140,40,0);for(let k=0;k<12;k++){const x=((k*13+T*1.4)%80)-10,y=32+(k%4)*2.4;L('rgba(255,255,255,.55)',.2,x,y,x+2,y)}
 P('#b48a5a',[[-60,28.6],[8,28.6],[9,30.4],[-60,30.4]],.3);
 RR('#1d3f7a',6,-13.4,40,5.6,1,.45);txt(BOARD,26,-10.6,2.4,'#fff');for(let i=0;i<8;i++){const x=12+i*4,y=-4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 /* the team's cut-open cylinder runs faster with every right answer */const a=T*(.9+n*.5);g.save();g.translate(12.5,12);g.scale(.36,.36);g.translate(-190,-12);
 RR('#a7b0ba',176,27,28,19.6,4,.5);O('#2d333d',190,CYY,9.6,.3);L(STL2,1.3,178,-14,202,-14);cylinder(0,a,{smoke:bad,late:bad});g.restore();
 /* rev counter: thousands of revolutions per minute */const gx=38,gy=10,gr=8.6;O('#f4f4f4',gx,gy,gr,.5);for(let k=0;k<=8;k++){const an=PI*.75+k/8*PI*1.5;L(k>6?'#d42a20':DK,.35,gx+cos(an)*gr*.78,gy+sin(an)*gr*.78,gx+cos(an)*gr*.94,gy+sin(an)*gr*.94)}
 g.strokeStyle='#2fa24f';g.lineWidth=.9;g.beginPath();g.arc(gx,gy,gr*.62,PI*.75,PI*.75+PI*1.5*min(n,8)/8);g.stroke();const nd=PI*.75+PI*1.5*min(1,(n+(bad?-.4+sin(T*20)*.15:.12*sin(T*6)))/8);L('#d42a20',.6,gx,gy,gx+cos(nd)*gr*.8,gy+sin(nd)*gr*.8);O(DK,gx,gy,.9,.2);txt('RPM',gx,gy+4.2,1.6,DK);txt('×1000',gx,gy+6,1.1,DK);
 /* the floatplane moves down the lake and lifts off */const lift=done?min(1,age*.35):0,px=mix(21,47,min(n,8)/8)+lift*14;floatplane(px,38.5-lift*14,.3,{sp:2+n,tilt:-lift*.3,spray:n>1&&!done});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',27+k*3,24-q*6,2.4,DK))}if(done)for(let k=0;k<4;k++)star(12+k*9,24+sin(T*3+k),1.4)}
