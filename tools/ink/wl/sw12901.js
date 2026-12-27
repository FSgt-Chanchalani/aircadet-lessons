const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const GY=38.6;
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.5);
const AL='ALFA BRAVO CHARLIE DELTA ECHO FOXTROT GOLF HOTEL INDIA JULIETT KILO LIMA MIKE NOVEMBER OSCAR PAPA QUEBEC ROMEO SIERRA TANGO UNIFORM VICTOR WHISKEY X-RAY YANKEE ZULU'.split(' ');
function tower(x){BX('#d8d2c4',x-2.2,GY-14,4.4,14,.45);P('#5f6873',[[x-4.6,GY-14],[x+4.6,GY-14],[x+3.8,GY-18],[x-3.8,GY-18]],.45);BX('#9fd4f2',x-3.6,GY-17.6,7.2,3,.3);P('#3b3f48',[[x-5,GY-18],[x+5,GY-18],[x+3.8,GY-19.2],[x-3.8,GY-19.2]],.4);L(DARK,.4,x,GY-19.2,x,GY-21.4);O('#d42a20',x,GY-21.8,.45,0);BX('#8a6a3a',x-1,GY-3,2,3,.3)}
function waves(x,y,dir){for(let k=0;k<3;k++){const q=(T*.8+k/3)%1;al(1-q,()=>{g.strokeStyle='#1f6fb5';g.lineWidth=.35;g.beginPath();g.arc(x,y,1+q*4,dir>0?-.6:PI-.6,dir>0?.6:PI+.6);g.stroke()})}}
function bubble(x,y,w,h,lines,tail){RR('#fff',x-w/2,y-h/2,w,h,1.2,.4);if(tail)P('#fff',[[x+tail[0],y+h/2-.2],[x+tail[0]+tail[1],y+h/2+2.4],[x+tail[0]+tail[1]*0+1.6,y+h/2-.2]],.4);BX('#fff',x+tail?.0:0,y,0,0,0);lines.forEach((t,i)=>txt(t,x,y-(lines.length-1)*1.3+i*2.6,1.6,'#14161c'))}
function scene(){apron('day');tower(42);park('cessna172',20,GY,16);txt('C-FABC',17,GY-3.6,.85,'#1f4fa8')}
function grid(i0,n){BX('rgba(255,255,255,.92)',10,10,25.6,19,.4);for(let i=0;i<n;i++){const k=i0+i,x=13.2+(i%3)*8.4,y=13.4+floor(i/3)*5.6,on=floor(T/1.2)%n===i;RR(on?'#d42a20':'#1f4fa8',x-1.4,y-1.6,3,3.2,.5,.25);txt(AL[k][0],x+.1,y+.1,2,'#fff');txt(AL[k],x+4.4,y+.1,1.05,'#14161c')}}
const VIEWS={x:()=>{scene();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){scene();waves(27,GY-5,1);waves(37.6,GY-16,-1)}},
 why:{d(){scene();waves(27,GY-5,1);waves(37.6,GY-16,-1);bubble(24,18,14,5,['SAY IT CLEARLY'],[-2,-2])}},
 mn:{d(){scene();const k=floor(T/2)%2;bubble(26,18,16,6,k?['M OR N?']:['MIKE, NOVEMBER'],[-4,-2]);waves(27,GY-5,1)}},
 a1:{d(){scene();grid(0,9)}},a2:{d(){scene();grid(9,9)}},a3:{d(){scene();grid(18,8)}},
 call:{d(){scene();waves(27,GY-5,1);bubble(26,16,24,8,['CHARLIE FOXTROT','ALFA BRAVO CHARLIE'],[-6,-2]);lb('PILOT TO TOWER',26,24,'#1f6fb5')}},
 nums:{d(){scene();BX('rgba(255,255,255,.92)',10,10,25.6,19,.4);const N=['ZE-RO','WUN','TOO','TREE','FOW-ER','FIFE','SIX','SEV-EN','AIT','NIN-ER'];N.forEach((w,i)=>{const x=12.8+(i%5)*5.2,y=14+floor(i/5)*8,on=floor(T/1.2)%10===i;txt(String(i),x,y,2.6,on?'#d42a20':'#1f4fa8');txt(w,x,y+3,1.1,'#14161c')})}},
 digits:{d(){const st=W.ST;scene();bubble(26,17,26,7,st<=1?['2 5 7: TOO FIFE SEV-EN']:['3000: TREE TOU-SAND'],[-6,-2])}},
 decimal:{d(){scene();waves(37.6,GY-16,-1);bubble(30,16,24,7,['118.3: WUN WUN AIT','DAY-SEE-MAL TREE'],[8,2])}},
 chk:{d(){scene();const st=W.ST;bubble(26,17,20,6,[st>=3?'FOW-ER':st>=2?'YANKEE':'SOUNDS ALIKE'],[-4,-2])}},
 name:{d(){const st=W.ST;scene();crew([10,14],.4);bubble(26,16,24,7,['SIERRA ALFA MIKE'],[-8,-2]);if(st>=2)lb('NAME: 1 POINT',36,26,'#2f8a3a');if(st>=3)lb('NUMBER: 1 POINT',36,30,'#2f8a3a')}},
 hang:{d(){const st=W.ST;scene();BX('#fff',12,10,22,18,.4);L(DARK,.4,17,26,25,26);L(DARK,.4,19,26,19,13);L(DARK,.4,19,13,25,13);L(DARK,.3,25,13,25,15);if(st>=2){O(null,25,16.4,1.4,.3)}if(st>=3){L(DARK,.3,25,17.8,25,21.6)}for(let i=0;i<5;i++)L(DARK,.3,28+i*2,22,29.4+i*2,22);txt('A',28.7,21,1.4,'#d42a20');txt('A',32.7,21,1.4,'#d42a20');lb('ASK PHONETICALLY',26,30.6,'#1f6fb5')}},
 end:{d(){apron('evening');tower(42);park('cessna172',20,GY,16);waves(37.6,GY-16,-1)}}
};
const FIT={};const MOOD={end:'evening'};
