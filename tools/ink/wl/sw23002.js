const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const CX=28,GY=40.4;
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.6);
function steps(st,list,x=CX,y=44.4,c='#d42a20'){if(st>=1)lb(list[min(st,list.length)-1],x,y,c)}
function ceremony(mood='day',n=3,bug=0){outdoors(mood);BX('#c9c4b4',22,40.2,18,1.4,.3);cenotaph(31,40.4,.9);for(let k=0;k<n;k++)wreath(27+k*4,39,1.1);flag(14,40.4,22,'ca',1);crew(bug?[38.6]:[38.6,42.8],.36)}
function clock(x,y,r){O('#fff',x,y,r,.45);for(let i=0;i<12;i++){const a=i*TAU/12;L(DARK,.3,x+r*.85*cos(a),y+r*.85*sin(a),x+r*.72*cos(a),y+r*.72*sin(a))}L(DARK,.6,x,y,x+r*.5*cos(-PI/2-PI/6),y+r*.5*sin(-PI/2-PI/6));L(DARK,.4,x,y,x,y-r*.78);O(DARK,x,y,.4,0)}
function cal(x,y,top,big){BX('#fff',x-7,y-7,14,14,.45);BX('#d42a20',x-7,y-7,14,3.6,.45);txt(top,x,y-5.2,1.4,'#fff');txt(big,x,y+2,big.length>3?1.8:4,'#14161c')}
function poppies(n=14,w=36){for(let i=0;i<n;i++)poppy(10+((i*7.3)%w),36+((i*3.7)%5),.7)}
function chute(x,y){g.strokeStyle=DARK;g.lineWidth=.2;g.beginPath();g.arc(x,y,2.4,PI,TAU);g.stroke();g.fillStyle='#e8e4d8';g.fill();L(DARK,.15,x-2.4,y,x,y+3.4);L(DARK,.15,x+2.4,y,x,y+3.4);O('#5c6a3c',x,y+3.8,.5,0)}
function memorial(x){BX('#d8d4c8',x-8,20,4,20.4,.4);BX('#d8d4c8',x+4,20,4,20.4,.4);P('#d8d4c8',[[x-8,20],[x+8,20],[x+8,16],[x-8,16]],.4);P('#d8d4c8',[[x-4,20],[x+4,20],[x+4,22],[x-4,22]],.3);BX('#c9c4b4',x-10,40,20,1.4,.3)}
const VIEWS={x:()=>{ceremony();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){ceremony();poppies(5,10)}},
 why:{d(){ceremony();steps(W.ST,["CANADA'S PART IN D-DAY",'WHAT THE PARADES MEAN'],CX,14)}},
 guns:{d(){outdoors();poppies(18);clock(30,22,6);steps(W.ST,['11 O’CLOCK','11 NOVEMBER','1918'],30,32)}},
 loss:{d(){outdoors();for(let r=0;r<3;r++)for(let k=0;k<7;k++){const x=14+k*4.6+r*1.4,y=33+r*3;BX('#f4f2ea',x-.6,y-2.6,1.2,2.6,.2);BX('#f4f2ea',x-1.2,y-2,2.4,.6,.15)}poppies(8);steps(W.ST,['ABOUT 60 000 CANADIANS','THE WAR BEFORE: 267'],CX,20,'#14161c')}},
 motion:{d(){const st=W.ST;outdoors();cal(30,22,'APRIL 1919',st>=3?'NOV 11':st==2?'MONDAY?':'A DAY');poppies(6)}},
 silence:{d(){ceremony();clock(40,16,3.6);steps(W.ST,['A REQUEST FROM THE KING','NOVEMBER 11, 1919','EVERYTHING STOPS AT 11:00'],CX,14)}},
 rename:{d(){const st=W.ST;outdoors();cal(30,22,'1931',st>=2?'REMEMBRANCE DAY':'ARMISTICE DAY');poppies(8);if(st>=3)lb('ALWAYS NOVEMBER 11',30,33)}},
 chk1:{d(){ceremony()}},
 ceno:{d(){const st=W.ST;ceremony('day',3,st>=3);if(st>=3){cad(42.8,40.4,.36,{mouth:'flat',look:[0,0],skin:CSK[2],hair:CHR[1],ph:0});RR('#c9a548',43.6,32.6,2.8,.6,.3,.2)}steps(st,['IN CITIES AND TOWNS','PRAYERS AND READINGS','LAST POST, THEN REVEILLE'],CX,14)}},
 ott:{d(){outdoors();memorial(30);for(let k=0;k<3;k++)wreath(26+k*4,39,1.1);steps(W.ST,['NATIONAL WAR MEMORIAL, OTTAWA','PRIME MINISTER, GOVERNOR GENERAL','THE SILVER CROSS MOTHER'],CX,12.6)}},
 chk2:{d(){ceremony()}},
 dday:{d(){ocean();BX('rgba(120,130,140,.35)',-60,-60,200,92,0);for(let k=0;k<6;k++){const x=((k*9+T*1.5)%48)+4;ship(x,34+(k%3)*3,.35,k%2?'lc':'cargo')}steps(W.ST,['JUNE 6, 1944','ACROSS THE ENGLISH CHANNEL','LATE ONE DAY: BAD WEATHER'],CX,14)}},
 beach:{d(){const st=W.ST;beach();const B=[['UTAH','#1f4fa8'],['OMAHA','#1f4fa8'],['GOLD','#5f6873'],['JUNO','#d42a20'],['SWORD','#5f6873']];B.forEach(([n,c],i)=>{const x=14+i*7.4;if(st>=1&&(i<2?st>=1:st>=2)&&(n!=='JUNO'||st>=3))lb(n,x,28-(i%2)*3.6,c)});for(let k=0;k<4;k++)ship(16+k*8,40+(k%2)*2,.3,'lc')}},
 air:{d(){const st=W.ST;BX(lg(0,-20,0,40,'#1a2240','#3a4a70'),-60,-60,200,102,0);for(let i=0;i<20;i++)O('#fff',8+((i*13)%40),8+((i*7)%14),.15,0);BX('#2f3a28',-60,40,200,20,0);
  across('hali',14,12,3);if(st>=2)for(let k=0;k<5;k++){const q=(T*.12+k/5)%1;chute(16+k*6,16+q*18)}if(st>=3){BX('#7d8792',30,37,16,1,.3);L(DARK,.4,32,38,32,40.4);L(DARK,.4,44,38,44,40.4)}steps(st,['RCAF IN THE SKY','450 CANADIAN PARATROOPERS','THEY TOOK A KEY BRIDGE'],CX,44.4,'#14161c')}},
 cost:{d(){outdoors('evening');poppies(20);steps(W.ST,['340 KILLED','574 WOUNDED','47 TAKEN PRISONER'],CX,20,'#14161c')}},
 chk3:{d(){ocean();for(let k=0;k<5;k++)ship(10+k*8,34+(k%3)*3,.35,k%2?'lc':'cargo')}},
 stripe:{d(){outdoors();war('spit9',CX,GY-2.4,28);steps(W.ST,['BLACK AND WHITE STRIPES','PAINTED THE DAY BEFORE','THEY MEAN: FRIEND'])}},
 hali:{d(){outdoors();across('hali',20,26,2.4);steps(W.ST,['28 MISSIONS IN 1944','BOMBED THE HEAVY GUNS','THEN WEATHER PATROLS'],CX,34)}},
 lanc:{d(){outdoors();across('lanc',20,26,2.4);steps(W.ST,['FOUR ENGINES','THE HEAVIEST BOMB','TWO DAMS, THE TIRPITZ'],CX,34)}},
 lanx:{d(){outdoors();BX('#b8bec4',30,24,22,16.4,.45);P('#8d97a3',[[29,24],[53,24],[41,19]],.45);BX('#3a4048',34,30,14,10.4,.3);war('lanc',24,GY-4.4,26);steps(W.ST,['420 BUILT IN MALTON, ONTARIO','RESCUE AND PHOTOS','RETIRED IN 1964'],CX,14)}},
 chk4:{d(){outdoors();across('lanc',20,26,2.4)}},
 end:{d(){ceremony('evening');poppies(5,10);across('spit9',14,9,3.4)}}
};
const FIT={};const MOOD={end:'evening'};
