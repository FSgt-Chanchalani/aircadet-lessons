/* ===== EO M336.03 game world: the team's own stretch of coast, from the lesson's lighthouse world ===== */
const GL=28,SL=32,CLX=62,DK='#2a2f36',WOOD='#b48a5a',WOOD2='#8a6238',GLS='#bfe0f2';const NAVY_='#1d3f7a',BLUE='#1f6fb5';
function cloud(x,y,s,c='rgba(255,255,255,.94)'){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.ellipse(0,0,7,2.6,0,0,TAU);g.ellipse(-3.4,-1.6,3.4,2.6,0,0,TAU);g.ellipse(2.2,-2.4,3.8,3,0,0,TAU);g.fillStyle=c;g.fill();g.strokeStyle='rgba(20,22,28,.35)';g.lineWidth=.3;g.stroke();g.restore()}
function spruce(x,y,h,c='#2f6b45',bend=0){L('#5a3a22',.5,x,y,x,y-h*.2);for(let k=0;k<3;k++){const yy=y-h*.18-k*h*.26,w=h*(.3-k*.07),b=bend*(k+1)*.5;P(c,[[x-w,yy],[x+w,yy],[x+b,yy-h*.42]],.25)}}
function sun(x,y,c='#ffe58a'){O('rgba(255,250,210,.55)',x,y,9,0);O(c,x,y,5,.4);for(let k=0;k<10;k++){const a=k*TAU/10+T*.2;L('#f2b32a',.4,x+cos(a)*6.4,y+sin(a)*6.4,x+cos(a)*8.2,y+sin(a)*8.2)}}
function moon(x,y){O('rgba(230,236,255,.25)',x,y,8,0);O('#f4f1df',x,y,4.4,.4);O('#d9d4bd',x+1.4,y-1,1,0);O('#d9d4bd',x-1.2,y+1.4,.7,0)}
function lighthouse(x,y,o={}){const n=o.night;
 /* tower: tapered, red and white bands */const yb=y,yt=y-56,wb=7.5,wt=5;
 for(let k=0;k<5;k++){const y0=yb-k*11.2,y1=yb-(k+1)*11.2,w0=mix(wb,wt,k/5),w1=mix(wb,wt,(k+1)/5);P(k%2?'#d42a20':'#f6f2ea',[[x-w0,y0],[x+w0,y0],[x+w1,y1],[x-w1,y1]],.5)}
 P('rgba(20,22,28,.12)',[[x+1.5,yb],[x+wb,yb],[x+wt,yt],[x+1,yt]],0);
 for(let k=0;k<3;k++){BX(n?'#ffd77a':'#2a3a5a',x-1,yb-14-k*14,2,3,.3)}BX('#5a3a22',x-2,yb-6,4,6,.35);
 /* gallery and lantern */BX('#2a2f36',x-7.5,yt-1.2,15,1.6,.35);for(let k=0;k<7;k++)L(DK,.25,x-7+k*2.3,yt-1.2,x-7+k*2.3,yt-3.6);L(DK,.35,x-7.5,yt-3.6,x+7.5,yt-3.6);
 BX(n||o.lit?'#fff2a8':'#d8ecf6',x-4,yt-9.4,8,7.8,.4);for(let k=1;k<3;k++)L(DK,.25,x-4+k*8/3,yt-9.4,x-4+k*8/3,yt-1.6);
 const fl=(sin(T*1.6)+1)/2;O(`rgba(255,230,120,${.4+.6*fl})`,x,yt-5.6,1.8,0);
 P('#2a2f36',[[x-4.6,yt-9.4],[x+4.6,yt-9.4],[x,yt-13.8]],.4);L(DK,.4,x,yt-13.8,x,yt-16.6);
 /* the weather vane on top */g.save();g.translate(x,yt-16.6);const va=o.vane||0;g.scale(cos(va)||.01,1);P(DK,[[-3,-.3],[2,-.3],[2,-1.4],[3.4,0],[2,1.4],[2,.3],[-3,.3]],0);P(DK,[[-3,-.3],[-4.2,-1.4],[-3.6,0],[-4.2,1.4],[-3,.3]],0);g.restore();
 if(n||o.beam){const a=T*1.1,c=cos(a),L_=150*abs(c),sgn=c>0?1:-1,yy=yt-5.6;g.save();g.fillStyle=`rgba(255,240,170,${.22*abs(c)+.04})`;g.beginPath();g.moveTo(x,yy-1.2);g.lineTo(x+sgn*L_,yy-6-abs(sin(a))*4);g.lineTo(x+sgn*L_,yy+6+abs(sin(a))*4);g.lineTo(x,yy+1.2);g.closePath();g.fill();g.restore()}}
function boat(x,y,s,o={}){g.save();g.translate(x,y+sin(T*1.6+x)*.4*(1+(o.rough||0)*2));g.rotate(sin(T*1.3+x)*.05*(1+(o.rough||0)*3));g.scale(s,s);
 P('#1f6fb5',[[-9,-2],[9,-2],[6,2.4],[-7,2.4]],.4);L('#fff',.5,-8.5,-1,8.3,-1);BX('#f6f2ea',-3,-6,6,4,.35);BX(GLS,-2,-5.2,2,1.8,.2);L(DK,.4,1,-6,1,-12);P('#d42a20',[[1,-12],[5,-11],[1,-10]],.25);g.restore()}
function gulls(n,x0,y0,sp=4){for(let k=0;k<n;k++){const x=x0+((k*67+T*sp)%220),y=y0+(k%3)*5+sin(T*2+k)*1.2,f=sin(T*6+k)*.9;L(DK,.3,x-2,y-f,x,y,x+2,y-f)}}
function stormcloud(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.ellipse(0,0,10,3.6,0,0,TAU);g.ellipse(-5,-2.4,5,4,0,0,TAU);g.ellipse(3,-3.6,6,4.6,0,0,TAU);g.fillStyle='#6d7686';g.fill();g.strokeStyle=K;g.lineWidth=.35;g.stroke();g.restore()}
function rain(x0,x1,y0,y1,dens=30,ang=.3){for(let k=0;k<dens;k++){const x=x0+R(k)*(x1-x0),q=(T*1.6+R(k+7))%1,y=y0+q*(y1-y0);L('rgba(200,220,240,.8)',.25,x+q*ang*8,y,x+q*ang*8+ang*1.6,y+2.4)}}
function bolt(x,y,s){if((T*.7)%1>.12)return;P('#ffe14a',[[x,y],[x+2*s,y],[x+.6*s,y+4*s],[x+2.6*s,y+4*s],[x-1*s,y+10*s],[x+.2*s,y+5.4*s],[x-1.6*s,y+5.4*s]],.3)}
function windsock(x,y,v,dir=1,sc=1){if(sc!==1){g.save();g.translate(x,y);g.scale(sc,sc);g.translate(-x,-y);windsock(x,y,v,dir,1);g.restore();return}L(DK,.7,x,y,x,y-18);O(DK,x,y-18,.6,0);const a=PI/2*(1-v),wob=sin(T*(3+v*6))*.08*(.3+v);
 g.save();g.translate(x,y-17.4);g.scale(dir,1);g.rotate(a+wob);const len=9;for(let k=0;k<5;k++){const x0=k*len/5,x1=(k+1)*len/5,h0=1.6-k*.22,h1=1.6-(k+1)*.22,wv=sin(T*8-k)*.25*v;P(k%2?'#fff':'#ff7a2a',[[x0,-h0+wv],[x1,-h1+wv],[x1,h1+wv],[x0,h0+wv]],.3)}g.restore()}
function aneroid(x,y,r,hpa){O('#b08a3a',x,y,r+1.4,.5);O('#f8f4e8',x,y,r,.35);for(let v=960;v<=1060;v+=10){const a=PI*.75+(v-960)/100*PI*1.5;L(DK,.3,x+cos(a)*r*.8,y+sin(a)*r*.8,x+cos(a)*r*.95,y+sin(a)*r*.95);if(v%20===0)txt(String(v),x+cos(a)*r*.62,y+sin(a)*r*.62,r*.13,DK)}
 txt('RAIN',x-r*.5,y+r*.55,r*.12,'#2f4fb5');txt('FAIR',x+r*.5,y+r*.55,r*.12,'#d42a20');txt('hPa',x,y+r*.35,r*.13,DK);
 const a=PI*.75+(hpa-960)/100*PI*1.5;L('#14161c',.6,x,y,x+cos(a)*r*.84,y+sin(a)*r*.84);O('#b08a3a',x,y,.9,.25)}
function arrow(x1,y1,x2,y2,c,w=.6){L(c,w,x1,y1,x2,y2);const a=atan2(y2-y1,x2-x1);P(c,[[x2,y2],[x2-cos(a-.5)*w*3.2,y2-sin(a-.5)*w*3.2],[x2-cos(a+.5)*w*3.2,y2-sin(a+.5)*w*3.2]],.25)}
