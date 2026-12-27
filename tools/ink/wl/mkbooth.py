import sys,json,subprocess
# mkbooth.py NUM : write the game world and bay for a gallery-walk lesson from its special file
num=sys.argv[1];s=open(f'/tmp/wl/sw{num}.js').read()
stn=s[s.index('const STN='):s.index('\n',s.index('const STN='))]
open(f'/tmp/wl/hbooth{num}.js','w').write(open('/tmp/wl/hbooth.js').read()+"\n"+stn+"\nconst SX=i=>14+i*11;\n")
open(f'/tmp/wl/bay_booth{num}.js','w').write("""function bay(PN,bad,done,age){/* the team's gallery walk: each right answer visits one more station */const n=floor(PN+.001);hallwall(-40,90);
 RR('#1d3f7a',11,-14,34,9,1,.45);txt(BOARD,28,-11.6,1.8,'#fff');for(let i=0;i<8;i++){const x=14.6+i*3.9,y=-7.4;BX('#fff',x-1.2,y-1.2,2.4,2.4,.25);if(i<n){O('#2fa24f',x,y,1,.2);L('#fff',.35,x-.5,y,x-.1,y+.4,x+.6,y-.4)}}
 const pick=[0,2,4,5,8,10,STN.length-3,STN.length-1];g.save();g.translate(0,-4);for(let i=0;i<8;i++){const j=pick[i],x=6+(i%4)*10.6,yo=i<4?-10:4;g.save();g.translate(x,yo);g.scale(.82,.82);g.translate(-x,0);al(i<n?1:.25,()=>{RR('#fff',x-4,18,8,9,.6,.4);icon(STN[j][0],x,22.6,1);RR('#1d3f7a',x-4.6,27.4,9.2,2.6,.4,.3);txt(STN[j][1],x,28.7,.85,'#fff')});g.restore()}g.restore();
 walkers(4+min(n,8)*4.2,2);
 if(bad)for(let k=0;k<3;k++){const q=(age*1.4+k/3)%1;al(1-q,()=>txt('?',38+k*3,30-q*6,2.4,DARK))}if(done)for(let k=0;k<4;k++)star(44,8+k*6+sin(T*3+k),1.4)}
""")
