/* ---- the leadership field at the training centre: a river crossing, planks and barrels, trails, tents and a campfire ---- */
function river(x0=24,x1=36,y=40.4){P('#4a9ad0',[[x0,y-.2],[x1,y-.2],[x1+2,y+8],[x0-2,y+8]],.35);for(let k=0;k<5;k++){const xx=x0+((T*1.2+k*3)%(x1-x0));L('rgba(255,255,255,.6)',.25,xx,y+2+k,xx+1.6,y+2+k)}}
function plank(x,y,len=10,a=0){g.save();g.translate(x,y);g.rotate(a);BX('#c9a06a',-len/2,-.6,len,1.2,.35);for(let k=1;k<3;k++)L('rgba(90,60,30,.4)',.15,-len/2+k*len/3,-.6,-len/2+k*len/3,.6);g.restore()}
function barrel(x,y=40.4){BX('#5f6873',x-1.6,y-4,3.2,4,.35);L('#3a4048',.3,x-1.6,y-2.6,x+1.6,y-2.6);L('#3a4048',.3,x-1.6,y-1.2,x+1.6,y-1.2)}
function card(x,y,lines,c='#fff'){RR(c,x-6,y-4,12,8,.6,.4);lines.forEach((t,i)=>txt(t,x,y-2+i*2,1.15,'#14161c'))}
function team(xs,o={}){xs.forEach((x,i)=>cad(x,40.4,o.s||.4,{mouth:o.mouth||'smile',look:o.look||[0,0],skin:CSK[(i+1)%5],hair:CHR[(i+3)%5],long:i%2===1,ph:i,walk:o.walk?T*4:undefined,R:o.R&&i===0?o.R:undefined}))}
function leader(x,o={}){cad(x,40.4,o.s||.44,{mouth:o.mouth||'talk',look:o.look||[1,0],skin:CSK[2],hair:CHR[1],ph:9,R:o.R});BX('#d42a20',x-1.8*((o.s||.44)/.44),40.4-(o.s||.44)*24,3.6*((o.s||.44)/.44),.9,0)}
function step(x,y,n,on,lab){O(on?'#ffcf24':'#c9ced4',x,y,1.6,.35);txt(String(n),x,y+.1,1.4,'#14161c');if(lab&&on)pill(lab,x,y-3,'#14161c','#fff',1.2)}
function bigTent(x,s=1,up=1){g.save();g.translate(x,40.4);g.scale(s,s*up);P('#3f7a4a',[[-6,0],[0,-7],[6,0]],.5);P('#2b5534',[[-1.4,0],[0,-3.6],[1.4,0]],.3);g.restore();L(DARK,.3,x,40.4-7*s*up,x,40.4-8.4*s*up)}
function sketch(x,y,f){RR('#fff',x-6,y-4.4,12,8.8,.6,.4);g.save();g.beginPath();g.rect(x-6,y-4.4,12,8.8);g.clip();f(x,y);g.restore()}
function mountain(cx,base,w,h,c='#8a9aa8'){P(c,[[cx-w/2,base],[cx-w*.1,base-h],[cx+w*.05,base-h*.92],[cx+w/2,base]],.45);P('#f4f6f8',[[cx-w*.18,base-h*.72],[cx-w*.1,base-h],[cx+w*.05,base-h*.92],[cx+w*.12,base-h*.74],[cx,base-h*.8]],.3)}
function trailPts(){return [[14,40],[34,37],[18,33.4],[36,29.6],[22,25.8],[30,21.6]]}
function trail(lit){const P2=trailPts();g.strokeStyle='#d8c48a';g.lineWidth=1.4;g.beginPath();P2.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([.8,.6]);g.strokeStyle='#8a6a3a';g.lineWidth=.3;g.beginPath();P2.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([])}
function flagAt(x,y,c,lab){L(DARK,.4,x,y,x,y-5);P(c,[[x,y-5],[x+3.4,y-4.2],[x,y-3.4]],.25);if(lab)txt(lab,x+1.4,y-4.2,1.1,'#fff')}
function hiker(x,y,s=.3,o={}){cad(x,y,s,{mouth:o.mouth||'smile',look:o.look||[1,0],skin:CSK[o.sk??2],hair:CHR[o.h??1],long:o.long,ph:o.ph||0,walk:o.walk?T*4:undefined});BX('#c8302a',x-1.6*s/.3,y-s*26,3.2*s/.3,4*s/.3*.8,.2)}
