function pill(s,x,y,c=K,fg='#fff',z=2.2){g.font=`700 ${z}px "Barlow Condensed",sans-serif`;const w=g.measureText(s).width+z*1.4;RR(c,x-w/2,y-z*.95,w,z*1.6,z*.8,.35);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y-z*.12)}
function card(s,x,y,w,c=WH,fg=K,z=1.9){RR(c,x-w/2,y-z*1.2,w,z*2.4,.6,.45);g.font=`700 ${z}px "Barlow Condensed",sans-serif`;g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)}
function tick(x,y,s=1,c=GRN){O(c,x,y,1.4*s,.4);L('#fff',.5*s,x-.6*s,y,x-.1*s,y+.5*s,x+.7*s,y-.5*s)}
function star(x,y,r,c=YEL){g.beginPath();for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,rr=k%2?r*.45:r;g.lineTo(x+cos(a)*rr,y+sin(a)*rr)}g.closePath();ink(c,.4)}
function bubble(s,x,y,z=1.7){g.font=`700 ${z}px "Barlow Condensed",sans-serif`;const w=g.measureText(s).width+z*1.6;RR(WH,x-w/2,y-z*1.1,w,z*2.2,z*.7,.45);P(WH,[[x-1,y+z*1.05],[x+1,y+z*1.05],[x-.6,y+z*2]],.45);g.fillStyle=K;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)}
function txt(s,x,y,z,c=K,a='center',w=800){g.fillStyle=c;g.font=`${w} ${z}px "Barlow Condensed",sans-serif`;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)}
