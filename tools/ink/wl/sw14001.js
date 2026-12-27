const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const GY=40.4,PX=30;
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.6);
function bottle(x,y,s=1,a=0,water=0,spray=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
 if(spray){for(let k=0;k<10;k++){const q=(T*3+k/10)%1;al(1-q,()=>O('#7fc4f0',(rnd2(k)-.5)*q*3,1+q*8,.5+q*.6,0))}}
 P('rgba(200,230,245,.85)',[[-1.6,0],[-1.6,-7],[-1,-8.4],[1,-8.4],[1.6,-7],[1.6,0]],.4);if(water)BX('rgba(70,150,220,.7)',-1.5,-7*water,3,7*water,0);
 P('#d42a20',[[-1.2,-8.4],[0,-11],[1.2,-8.4]],.35);for(const sd of[-1,1])P('#ffcf24',[[sd*1.6,-.4],[sd*3.4,1.4],[sd*3.4,-.4],[sd*1.6,-3]],.3);BX('#5f6873',-.6,0,1.2,.8,.2);g.restore()}
function rnd2(i){const x=sin(i*91.7)*4375.5;return x-floor(x)}
function pad(x,hose=1){BX('#5f6873',x-3,GY-1,6,1,.3);L(DARK,.4,x-2.6,GY,x-3.4,GY-.6);L(DARK,.4,x+2.6,GY,x+3.4,GY-.6);if(hose)L('#1f4fa8',.4,x+2,GY-.6,x+12,GY-.2)}
function pump(x){BX('#1f4fa8',x-.6,GY-5,1.2,5,.3);L(DARK,.5,x,GY-5,x,GY-6.6);L(DARK,.6,x-1.4,GY-6.6,x+1.4,GY-6.6);BX('#1f4fa8',x-2,GY-.6,4,.6,.2);O('#fff',x+1.4,GY-3,.7,.2)}
function line(x){for(let k=0;k<6;k++){const xx=x-10+k*4;L(DARK,.3,xx,GY,xx,GY-2.6)}L('#ffcf24',.3,x-10,GY-2.4,x+10,GY-2.4)}
function site(o={}){outdoors(o.mood||'day');pad(PX,!o.nopump);if(!o.nopump)pump(PX+12)}
function flight(water){const t=(T%6)/6,h=water?(t<.5?t*2:1-(t-.5)*2)*(water?26:12):0;const up=t<.5;bottle(PX,GY-1-h*(water?1:.5)-(t<.5?0:0),.7,up?0:PI*.06,water?max(0,.33-t):0,up&&water&&t<.15)}
const VIEWS={x:()=>{site();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){site();const t=(T%5)/5,h=t<.55?t*40:max(0,(1-t)*48);bottle(PX,GY-1-h,.7,0,0,t<.12);crew([12,17],.42)}},
 why:{d(){site();bottle(PX,GY-1,.7,0,.33);crew([12,17],.42)}},
 force:{d(){site();const q=.5+.5*sin(T*1.4);bottle(PX,GY-1,.7,0,.33);arrowR(PX-9+q*2,GY-6,PX-3+q*2,GY-6,'#d42a20',.6);arrowR(PX+9-q*2,GY-12,PX+3-q*2,GY-12,'#1f6fb5',.6);lb('A PUSH OR A PULL',PX,GY+3.6)}},
 first:{d(){const st=W.ST;site();if(st<=1){bottle(PX,GY-1,.7,0,.33);lb('AT REST, IT STAYS',PX,GY+3.6)}else{const q=(T*.2)%1;bottle(mix(PX-12,PX+14,q),GY-14,.6,PI/2);lb(st==2?'MOVING, IT KEEPS GOING':'THIS IS INERTIA',PX,GY+3.6,'#1f6fb5')}}},
 second:{d(){const st=W.ST;site({nopump:1});const F=st>=2?3:1,M=st>=3?5:1,acc=F/M,q=((T*.25*acc)%1);bottle(PX-12+q*q*26,GY-1,.7,PI/2,0);arrowR(PX-18,GY-4,PX-18+F*2.4,GY-4,'#d42a20',.6);if(st>=3)lb('5× THE MASS',PX,GY-12,'#14161c');lb(st<=1?'MOVES THE WAY IT IS PUSHED':st==2?'3× FORCE, 3× ACCELERATION':'1/5 THE ACCELERATION',PX,GY+3.6,'#d42a20')}},
 lighter:{d(){site();const q=(T*.3)%1;bottle(PX-6,GY-1-q*18,.6,0,0,1);bottle(PX+6,GY-1-q*8,.6,0,.9,1);lb('LESS MASS, MORE SPEED',PX,GY+3.6,'#d42a20')}},
 third:{d(){site();const t=(T%4)/4,h=t*14;bottle(PX,GY-1-h,.7,0,.2,1);arrowR(PX,GY-h-12,PX,GY-h-18,'#d42a20',.6);arrowR(PX,GY-h+2,PX,GY-h+7,'#1f6fb5',.6);lb('EQUAL AND OPPOSITE',PX+10,GY-16,'#14161c')}},
 chk1:{d(){site();bottle(PX,GY-1,.7,0,.33)}},
 site:{d(){const st=W.ST;site({nopump:1});bottle(PX,GY-1,.6,0,.33);if(st>=1){g.setLineDash([1,.7]);g.strokeStyle='#d42a20';g.lineWidth=.35;g.strokeRect(PX-6,GY-3,12,5);g.setLineDash([])}if(st>=2){L(DARK,.3,19,GY,19,GY-2.6);L(DARK,.3,19,GY+2,19,GY-.6);L('#ffcf24',.35,19,GY-2.4,19,GY+2);crew([13,15.6],.28)}if(st>=3){L(DARK,.4,42,GY,42,GY-7);RR('#2f8a3a',39,GY-10,6,3,.4,.3);txt('RV',42,GY-8.4,1.5,'#fff')}if(st>=4){arrowR(PX+10,16,PX+2,16,'#5f6873',.5);lb('TOWER ON THE WINDWARD SIDE',PX,12.6)}lb(['','10 M BY 20 M','SPECTATORS 20 M BACK','RENDEZVOUS POINT','WIND'][st]||'THE LAUNCH SITE',PX,GY+4.4)}},
 safety:{d(){const st=W.ST;site();bottle(PX,GY-1,.6,0,.33);crew([14,18,22],.36,{mouth:st==2?'grin':'flat'});lb(['','SAFE MODE','"HEADS UP"','NO HORSEPLAY','RENDEZVOUS POINT'][st]||'SAFETY BRIEFING',PX,GY+4.4,'#d42a20')}},
 launch1:{d(){const st=W.ST;site();if(st<=1){bottle(PX,GY-1,.7,0,0);O('#fff',PX+13.4,GY-3,.7,.2);lb('50 TO 60 PSI',PX,GY+4.4)}else{const t=(T%5)/5,h=t<.5?t*24:max(0,(1-t)*24);bottle(PX,GY-1-h,.7,0,0,t<.08);lb('5, 4, 3, 2, 1',PX,GY+4.4,'#d42a20')}}},
 launch2:{d(){const st=W.ST;site();if(st<=1){bottle(PX,GY-1,.7,0,.33);lb('ONE THIRD WATER',PX,GY+4.4,'#1f6fb5')}else{const t=(T%5)/5,h=t<.5?t*56:max(0,(1-t)*56);bottle(PX,GY-1-h,.7,0,max(0,.33-t),t<.2);lb('SAME PRESSURE, COUNT DOWN',PX,GY+4.4,'#d42a20')}}},
 compare:{d(){site();const t=(T%5)/5;bottle(PX-6,GY-1-(t<.5?t*24:max(0,(1-t)*24)),.6,0,0);bottle(PX+6,GY-1-(t<.5?t*52:max(0,(1-t)*52)),.6,0,max(0,.33-t),t<.2);lb('EMPTY',PX-6,GY+4.4,'#14161c');lb('WATER: HIGHER',PX+7,GY+4.4,'#1f6fb5')}},
 end:{d(){site({mood:'evening'});const t=(W.E*.2)%1,h=t<.55?t*40:max(0,(1-t)*48);bottle(PX,GY-1-h,.7,0,0,t<.12);crew([12,17],.42)}}
};
const FIT={};const MOOD={end:'evening'};
