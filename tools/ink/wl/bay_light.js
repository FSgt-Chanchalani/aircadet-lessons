function bay(PN,bad,done,age){/* each team keeps its own lighthouse: every right answer raises the barometer, clears the storm and brings the team's boat closer to harbour */const n=floor(PN+.001),f=min(n,8)/8;
 const sk=f<.5?[mix(89,127,f*2),mix(101,194,f*2),mix(122,238,f*2)]:[127,194,238];BX(lg(0,-20,0,30,`rgb(${sk[0]|0},${sk[1]|0},${sk[2]|0})`,'#e6f4fb'),-60,-40,140,71,0);
 if(done)sun(36,-2);for(let k=0;k<4;k++)cloud(((k*29+T*1.2)%90)-20,-2+k*3,.6);
 /* the storm clears with every right answer */for(let k=0;k<8-n;k++)al(.95,()=>stormcloud(((k*17+T*(2+(8-n)*.5))%90)-20,2+(k%3)*3,.55));if(n<4)rain(-10,60,6,31,26-n*5,.5);if(n<3||bad)bolt(10+((floor(T*.7)*13)%30),4,.8);
 /* the sea, rough at first and calm at the end */BX(lg(0,30,0,60,'#6bb4e6','#2f7fb8'),-60,30,140,40,0);for(let k=0;k<14;k++){const x=((k*13+T*(1.4+(8-n)*.4))%80)-10,y=32+(k%4)*2.4;L('rgba(255,255,255,.6)',.2+(8-n)*.03,x,y,x+2+(8-n)*.3,y-(8-n)*.08)}
 /* the headland with the lighthouse */P('#8cc46a',[[30,28],[80,28],[80,60],[34,60],[31,32]],.4);P('#9a8f80',[[29,28.4],[34,29],[35,33],[30,34]],.35);for(let k=0;k<3;k++)spruce(56+k*4,28.2,5,'#2f6b45');
 g.save();g.translate(44,28.4);g.scale(.4,.4);g.translate(-44,-28);lighthouse(44,28,{lit:n>=4,beam:done,vane:T});g.restore();
 /* the team's barometer: the needle rises from rain to fair */const hpa=990+40*f+(bad?-3+sin(T*20)*1.2:sin(T*2)*.6);aneroid(10,18,6.4,hpa);
 RR('#1d3f7a',6,-13.4,40,5.6,1,.45);txt(BOARD,26,-10.6,2.4,'#fff');for(let i=0;i<8;i++){const x=12+i*4,y=-4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 /* the team's boat sails home to the harbour under the light */const bx=mix(2,26,f)+(bad?-1.5*sin(age*6):0);boat(bx,33,.55,{rough:(8-n)/8});
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',22+k*3,22-q*6,2.4,DK))}if(done)for(let k=0;k<4;k++)star(12+k*9,10+sin(T*3+k),1.4)}
