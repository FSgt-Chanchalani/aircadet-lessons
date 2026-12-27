/* ---- uniform and rank close-ups ---- */
const GOLDB='#e0b84a',NAVYB='#1d2a44';
function wedgeOn(x,y,s){const hx=x,hy=y-33.4*s,r=5.6*s;g.save();g.translate(hx-r*.3,hy-r*.75);g.rotate(-.12);P('#1d3f7a',[[-r*1.05,r*.2],[r*1.0,r*.25],[r*.75,-r*.55],[-r*.9,-r*.45]],.35*s*2);O('#ffcf24',-r*.55,-r*.05,r*.12,0);O('#ffcf24',-r*.25,-r*.05,r*.12,0);g.restore()}
function chev(x,y,w,n,c=GOLDB){for(let i=0;i<n;i++){const yy=y+i*w*.42;P(c,[[x-w,yy-w*.25],[x,yy+w*.35],[x+w,yy-w*.25],[x+w,yy],[x,yy+w*.6],[x-w,yy]],.25)}}
function crownS(x,y,s){P(GOLDB,[[x-2*s,y],[x-2*s,y-1.6*s],[x-1.1*s,y-.8*s],[x,y-2*s],[x+1.1*s,y-.8*s],[x+2*s,y-1.6*s],[x+2*s,y]],.25);BX('#d42a20',x-2*s,y-.3*s,4*s,.6*s,0)}
function propB(x,y,s){g.save();g.translate(x,y);g.rotate(T*.0);for(let k=0;k<2;k++){g.rotate(PI);P(GOLDB,[[-.5*s,0],[.5*s,0],[.9*s,-3.6*s],[-.3*s,-3.9*s]],.25)}O(GOLDB,0,0,.8*s,.25);g.restore()}
function wreathS(x,y,s){for(const sd of[-1,1]){g.strokeStyle='#5f8a3a';g.lineWidth=.8*s;g.beginPath();g.arc(x,y,2.6*s,sd<0?PI*.55:PI*.05,sd<0?PI*.95:PI*.45);g.stroke()}}
function sleeve(x,y,R,kind){O('#3a68a8',x,y,R,.5);g.save();g.globalAlpha=.15;for(let k=0;k<6;k++)L('#000',.2,x-R,y-R+k*R/3,x+R,y-R+k*R/3+R*.4);g.restore();const s=R/7;
 if(kind==='LAC')propB(x,y+R*.15,s*1.6);if(kind==='CPL')chev(x,y-R*.2,R*.55,2);if(kind==='FCPL'){crownS(x,y-R*.35,s*1.3);chev(x,y,R*.5,2)}if(kind==='SGT')chev(x,y-R*.35,R*.55,3);if(kind==='FSGT'){crownS(x,y-R*.45,s*1.2);chev(x,y-R*.1,R*.48,3)}
 if(kind==='WO2'){wreathS(x,y,s*1.6);crownS(x,y+R*.1,s*1.3)}if(kind==='WO1'){P(GOLDB,[[x-R*.35,y-R*.3],[x+R*.35,y-R*.3],[x+R*.35,y+R*.1],[x,y+R*.45],[x-R*.35,y+R*.1]],.3);crownS(x,y-R*.4,s*1.1);maple(x,y,s*.25)}
 if(kind==='AC'){txt('AIR CADET',x,y,R*.16,'#fff')}}
function slipon(x,y,s,kind){/* an officer's slip-on: navy with gold braid */g.save();g.translate(x,y);g.scale(s,s);RR(NAVYB,-3,-8,6,16,1.4,.4);O(GOLDB,0,-6.2,.6,0);
 const B={OCDT:[.3],'2LT':[.6],LT:[1],CAPT:[1,1],MAJ:[1,.5,1],LCOL:[1,1,1],COL:[1,1,1,1]}[kind];if(B){let yy=6;for(const w of B){BX(GOLDB,-3,yy-w,6,w,0);yy-=w+.9}}
 const ML={BGEN:1,MGEN:2,LGEN:3,GEN:4}[kind];if(ML){for(let i=0;i<ML;i++)maple(0,4.4-i*3,.22)}g.restore()}
function bootC(x,y,s,shine=0){g.save();g.translate(x,y);g.scale(s,s);P('#14161c',[[-5,-8],[1,-8],[2,-4],[7,-2],[8,0],[-5,0]],.4);BX('#2a2f36',-5.4,-.6,13.6,1,.3);for(let k=0;k<4;k++)L('#3a4048',.25,-1,-7+k*1.5,1.6,-7+k*1.5);if(shine)al(shine,()=>{O('#fff',4,-2,.9,0);O('rgba(255,255,255,.6)',-2,-4.6,.6,0)});g.restore()}
function hallBG(){BX(lg(0,0,0,40,'#ece4d3','#ddd2bd'),-80,-60,240,101,0);for(let r=0;r<12;r++)for(let c=0;c<40;c++){const x=-60+c*4.6+(r%2)*2.3,y=12+r*2.4;BX('rgba(120,90,50,.07)',x,y,4.3,2.15,0)}
 for(let i=0;i<4;i++){const x=22+i*12;RR('#8c8170',x-.5,14.6,7,7,.6,0);RR('#bfe0f2',x,15,6,6.2,.5,.35);L('#8c8170',.3,x+3,15,x+3,21.2)}L('#6d6658',.35,20,13.4,140,13.4);for(let k=0;k<18;k++){const x=21+k*3.8,sw=sin(T*1.5+k*.7)*.4;P(['#d42a20','#ffffff','#1f6fb5','#ffcf24'][k%4],[[x,13.6],[x+2.6,13.6],[x+1.3+sw,15.8]],.2)}
 BX('rgba(29,63,122,.85)',-60,27,200,1.6,0);BX('#7a5a3c',-60,39.6,200,1,0);BX(lg(0,40,0,60,'#c9945e','#a8743f'),-60,40.6,200,30,0);L('#ffcf24',.35,-60,45,140,45)}
