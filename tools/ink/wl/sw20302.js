const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
function night(){outdoors('night');P('#1f3030',[[-60,40.4],[140,40.4],[140,60],[-60,60]],0);for(let k=0;k<4;k++)tent(8+k*12,40.4,.5,'#2b5534')}
function camp(){night();const f=1+.1*sin(T*7);al(.25+.05*sin(T*5),()=>O('#ff9a3a',30,39,10*f,0));fire(30,40.4);for(let i=0;i<5;i++){const x=[20,24,36,40,44][i];cad(x,40.4,.3,{mouth:i===floor(T/2)%5?'talk':'smile',look:[x<30?1:-1,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i})}}
function story(f){RR('rgba(255,255,255,.95)',14,10,30,17,3,.45);O('rgba(255,255,255,.95)',30,29,1.2,.3);O('rgba(255,255,255,.95)',30,31.6,.7,.3);g.save();g.beginPath();g.rect(15,11,28,15);g.clip();f();g.restore()}
function bear(){BX(lg(0,11,0,26,'#bfe0b0','#8fbf6a'),15,11,28,15,0);for(let k=0;k<6;k++){const x=16+k*5;BX('#5c4a32',x,13,.8,13,0);O('#3f7a4a',x+.4,13,3,0)}const b=sin(T*2)*.4;P('#f4f2ea',[[26,24],[26,21],[28,19.6+b],[33,19.6],[35,21],[35,24]],.35);O('#f4f2ea',36,20.6,1.6,.35);O(DARK,36.6,20.2,.2,0)}
function schools(n){BX('#d6eefb',15,11,28,15,0);BX('#c9b37a',15,23,28,3,0);for(let i=0;i<n;i++){const x=18+i*6;BX('#e8d8b8',x,18,5,5,.3);P('#d42a20',[[x-.6,18],[x+2.5,15.6],[x+5.6,18]],.3);BX('#7fb6dd',x+1,19.5,1.2,1.2,.15);BX('#5c4a32',x+3,20.6,1.2,2.4,.15)}}
function green(st){BX('#e8f4e0',15,11,28,15,0);if(st>=1){RR('#2f8a3a',18,17,4,6,.4,.3);RR('#1f6fb5',23,17,4,6,.4,.3)}if(st>=2){RR('#fff',30,15,7,8,.3,.3);for(let k=0;k<4;k++)L('rgba(20,22,28,.4)',.2,31,17+k*1.5,36,17+k*1.5)}if(st>=3)team([40],{s:.2})}
function poe(st){BX('#d6eefb',15,11,28,15,0);BX('#8fbf6a',15,22,28,4,0);if(st>=2){RR('#2a2f36',17,13,9,7,.4,.3);BX('#9fd4f2',18,14,7,5,0)}const n=st>=3?6:st>=1?2:0;for(let i=0;i<n;i++){const x=28+i*2.4;L('#5c4a32',.4,x,24,x,21);O('#3f7a4a',x,20.4,1.3,.2)}}
const VIEWS={x:()=>{camp();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){camp()}},
 why:{d(){camp();lb('A SKILL YOU CAN SEE',30,16,'#ffcf24')}},
 p1:{d(){camp();for(let k=0;k<3;k++){const q=(T*.3+k/3)%1;al(1-q,()=>{g.strokeStyle='#ffcf24';g.lineWidth=.4;g.beginPath();g.ellipse(30,40,4+q*16,1+q*3,0,0,TAU);g.stroke()})}lb('LEADERSHIP IS INFLUENCE',30,16,'#ffcf24')}},
 p2:{d(){const st=W.ST;camp();if(st<=1){arrowR(24,30,24,22,'#2fa24f',.8);lb('POSITIVE',24,19,'#2f8a3a')}if(st>=2){arrowR(24,22,24,30,'#2fa24f',0);arrowR(36,22,36,30,'#d42a20',.8);lb('NEGATIVE',36,19,'#d42a20');arrowR(24,30,24,22,'#2fa24f',.8);lb('POSITIVE',24,19,'#2f8a3a')}}},
 p3:{d(){const st=W.ST;camp();for(let i=0;i<st;i++){BX('#c9a06a',20+i*5,30-i*3,5,1,.3)}lb('BIGGER CHANCES',30,16,'#ffcf24')}},
 q1:{d(){camp()}},
 pick:{d(){camp();story(()=>{BX('#f3ecd8',15,11,28,15,0);txt('ONE TRUE STORY',29,18.6,2,'#14161c')})}},
 simon:{d(){camp();story(bear);lb('THE SPIRIT BEAR',29,9,'#2f8a3a')}},
 craig:{d(){const st=W.ST;camp();story(()=>schools(st>=3?4:st>=1?2:1));lb('CHILDREN HELPING CHILDREN',29,9,'#d42a20')}},
 green:{d(){const st=W.ST;camp();story(()=>green(st));lb('FOR KIDS, BY KIDS',29,9,'#2f8a3a')}},
 face:{d(){const st=W.ST;camp();story(()=>poe(st));lb('A CLEAN ENVIRONMENT',29,9,'#1f6fb5')}},
 q2:{d(){camp()}},
 talk:{d(){camp();lb('PEER LEADERS NEAR YOU',30,16,'#ffcf24')}},
 end:{d(){camp()}}
};
const FIT={};const MOOD={};
