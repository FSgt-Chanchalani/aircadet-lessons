
/* ---- the field weather station, close up, through a day and the seasons ---- */
function rn(i){const x=sin(i*127.1)*43758.5;return x-floor(x)}
const SKYC={dawn:['#f6b98a','#fde4c8'],day:['#4d9fe0','#d4ecfb'],storm:['#5b6a7c','#a9b4c0'],dusk:['#3a3a6a','#f2a66a'],night:['#0f1a3a','#2a3a64'],winter:['#9fb8cf','#e6eef5']};
function bg(m='day',o={}){const c=SKYC[m];BX(lg(0,-20,0,40,c[0],c[1]),-120,-60,360,102,0);
 if((m==='day'||m==='winter')&&!o.nosun)O('#fff3b0',o.sunx??40,o.suny??11,2.6,0);if(m==='dawn')O('#ffd27a',o.sunx??40,30,3,0);if(m==='night'){O('#f4f1e0',20,12,1.8,0);for(let i=0;i<30;i++)O('#fff',8+rn(i)*44,6+rn(i+9)*20,.18,0)}
 const snow=m==='winter'||o.snow;P(snow?'#eef3f8':'#8fbf6a',[[-120,40],[-120,35],[0,35.6],[30,34.8],[60,35.4],[240,35],[240,70],[-120,70]],0);BX(snow?'#e2eaf2':'#6fa257',-120,40,360,30,0);
 if(!o.nostation)stationKit(m,snow)}
function stationKit(m,snow){/* Stevenson screen on legs, rain gauge, wind mast */const x=36;L(DARK,.45,x-2.4,40,x-2.4,33.6);L(DARK,.45,x+2.4,40,x+2.4,33.6);BX('#f7f6f1',x-3.4,27,6.8,6.6,.45);for(let k=0;k<5;k++)L('#bfc4c8',.25,x-3,28.2+k*1.1,x+3,28.2+k*1.1);P('#f7f6f1',[[x-4,27],[x+4,27],[x,25.4]],.4);if(snow)BX('#fff',x-4,26.6,8,.7,0);
 BX('#c9ced4',22,37,2,3,.35);BX('#5f6873',21.7,36.6,2.6,.6,.25);L(DARK,.4,44,40,44,22);for(let k=0;k<3;k++){const a=T*5+k*TAU/3;L(DARK,.25,44,22,44+cos(a)*1.4,22+sin(a)*.4);O(DARK,44+cos(a)*1.4,22+sin(a)*.4,.3,0)}}
function lb(t,x,y,c='#14161c'){pill(t,x,y,c,'#fff',1.6)}
function vap(n=30,x0=12,x1=35,y0=11,y1=23,sp=1){for(let i=0;i<n;i++){const x=x0+((rn(i)*(x1-x0)+T*1.4*sp*(.5+rn(i+3)))%(x1-x0)),y=y0+rn(i+7)*(y1-y0)+sin(T+i)*.6;O('#5aa8e6',x,y,.45,0)}}
function precip(k,x0=14,x1=46,yt=16,yb=40,n=24){for(let i=0;i<n;i++){const sp={driz:.5,rain:1.3,hail:1.6,pell:1,snow:.25,prism:.08,ice:1.4}[k],q=((T*sp*.5+rn(i))%1),x=x0+rn(i+5)*(x1-x0)+(k==='snow'?sin(T+i)*1.2:0),y=mix(yt,yb,q);
 if(k==='driz')O('#4a7fb0',x,y,.18,0);else if(k==='rain')L('#3a6fa8',.35,x,y,x-.3,y+1.6);else if(k==='hail'){O('#fff',x,y,.7,.25)}else if(k==='pell'){O('#fff',x,y,.45,.15)}else if(k==='ice'){O('rgba(220,240,255,.9)',x,y,.45,.2)}else if(k==='snow'){g.save();g.translate(x,y);g.rotate(T+i);for(let a=0;a<3;a++){g.rotate(PI/3);L('#fff',.25,-.9,0,.9,0)}g.restore()}else if(k==='prism'){al(.5+.5*sin(T*6+i*3),()=>{L('#fff',.2,x-.8,y,x+.8,y);L('#fff',.2,x,y-.8,x,y+.8)})}}}
function bounce(k){/* pellets and hail bounce off the ground */for(let i=0;i<8;i++){const q=(T*.9+i/8)%1,x=16+i*3.6,y=40-sin(q*PI)*3*(1-q);O(k==='ice'?'rgba(220,240,255,.9)':'#fff',x,y,k==='hail'?.7:.45,.2)}}
function hygro(x,y,r,v){O('#fff',x,y,r,.45);for(let i=0;i<=10;i++){const a=PI*.8+i*PI*1.4/10;L(DARK,.25,x+r*.85*cos(a),y+r*.85*sin(a),x+r*.7*cos(a),y+r*.7*sin(a))}const a=PI*.8+v*PI*1.4;L('#d42a20',.45,x,y,x+r*.8*cos(a),y+r*.8*sin(a));O(DARK,x,y,.4,0);txt(Math.round(v*100)+'%',x,y+r*.45,r*.28,DARK)}
function therm(x,y,v,c='#d42a20'){BX('#fff',x-.8,y-10,1.6,10,.3);O(c,x,y+.6,1.4,.3);BX(c,x-.4,y-1-v,.8,1+v,0)}
function heat(x0,x1){for(let i=0;i<6;i++){const x=x0+i*(x1-x0)/5,ph=T*2+i;g.strokeStyle='rgba(255,140,60,.7)';g.lineWidth=.35;g.beginPath();for(let s=0;s<=10;s++){const y=38-s*1.4-((T*2)%1.4);s?g.lineTo(x+sin(ph+s*.8)*.6,y):g.moveTo(x+sin(ph)*.6,y)}g.stroke()}}
function cup(x,y,lev){P('rgba(255,255,255,.6)',[[x-5,y-12],[x+5,y-12],[x+4,y],[x-4,y]],.45);const h=min(12,lev*12);P('rgba(90,168,230,.7)',[[x-4-h/12,y-h],[x+4+h/12,y-h],[x+4,y],[x-4,y]],0);if(lev>1)for(let k=0;k<4;k++){const q=(T*.8+k/4)%1;O('#5aa8e6',x+5+q*1.2,y-12+q*12,.35,0)}}
