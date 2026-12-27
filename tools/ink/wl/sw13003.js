const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const BY=34;
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.5);
function shop(){BX(lg(0,-10,0,40,'#d9c9a8','#c9b490'),-80,-60,240,100,0);for(let i=0;i<30;i++)for(let j=0;j<10;j++)O('rgba(90,60,30,.25)',-20+i*3,6+j*2.6,.25,0);
 /* tools on the pegboard */L('#5f6873',.5,18,9,22,15);L('#5f6873',.5,22,9,18,15);O('#d42a20',17.6,15.6,1,.3);O('#d42a20',22.4,15.6,1,.3);RR('#f4f4f4',26,9,2.4,6,.5,.3);RR('#ffcf24',26,8,2.4,1.4,.4,.2);for(let k=0;k<4;k++)RR(['#d42a20','#1f6fb5','#2f8a3a','#14161c'][k],31+k*1.8,8.6,1.2,6,.4,.25);
 /* bench and cutting mat */BX('#a07444',-80,BY,240,3,.45);BX('#8a6238',-80,BY+3,240,30,0);P('#3f7a4a',[[10,BY+.2],[48,BY+.2],[50,BY+2.6],[8,BY+2.6]],.3);for(let k=0;k<10;k++)L('rgba(255,255,255,.3)',.15,10+k*4,BY+.3,9+k*4.2,BY+2.5)}
const PAPER='#f6f1e2',EDGE='#b89a6a';
function model(step,x=28,y=BY-6,s=1,col){y=BY-(step>=7?4.5:1.3)*s-(y<BY-9?BY-9-y:0);g.save();g.translate(x,y);g.scale(s,s);const c=col||PAPER;
 if(step>=2){for(let k=3;k>=0;k--)P(k?'#ece4cc':c,[[-12+k*.3,-1-k*.25],[-8,-2.6-k*.25],[6,-2.8-k*.25],[10,-1.6-k*.25],[10.6,0],[6,1.2+k*.2],[-10,.6+k*.2],[-12,-0]],.3)}
 if(step>=4){for(let k=0;k<3;k++)RR(k?'#ece4cc':c,-3-k*.2,-4.4-k*.6,10+k*.4,.8,.3,.25)}
 if(step>=5){P(c,[[-11,-1],[-13.6,-6.6],[-11.6,-6.6],[-8.6,-1.6]],.3);RR(c,-13.4,-1.6,5,.8,.3,.25)}
 if(step>=6){O('#c9ced4',11,-.6,.6,.25);g.save();g.translate(11.6,-.6);g.rotate(T*2);RR('#d42a20',-.4,-4,.8,8,.3,.25);g.restore()}
 if(step>=7){BX('#14161c',1,1.2,2.4,1.4,.25);L('#9aa3ad',.3,1.4,2.6,.6,4.4);L('#9aa3ad',.3,3,2.6,3.8,4.4)}
 g.restore()}
function pieces(n){const L2=['1F','2-7','8W','9M','10B','11S','12P'];for(let i=0;i<n;i++){const x=12+i*5,y=BY+1.4;P(PAPER,[[x-2,y-1],[x+2,y-1],[x+2.2,y+.8],[x-2.2,y+.8]],.25);txt(L2[i],x,y,.9,'#14161c')}}
function hands(x,y){O(CSK[2],x-3,y,1.4,.35);O(CSK[2],x+3,y,1.4,.35)}
function wingLayers(st){g.save();g.translate(28,22);const names=['8W','9M','10B'];for(let k=0;k<3;k++){if(st>k||st===0){const yy=k*2.6,w=22-k*4;RR(k?'#ece4cc':PAPER,-w/2,yy-1,w,2,.5,.3);txt(names[k],w/2+2,yy,1.1,'#14161c')}}L('#d42a20',.3,0,-2,0,7);g.restore()}
const VIEWS={x:()=>{shop();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){shop();model(7,28,BY-6,1.1);pieces(0)}},
 why:{d(){shop();model(7,28,BY-6,1.1)}},
 review:{d(){const st=W.ST;shop();model(7,28,BY-8,1.05);const P5=[['FUSELAGE',20,BY+1.5],['WINGS',30,21],['EMPENNAGE',14,23],['LANDING GEAR',32,BY+1.4],['PROPULSION',42,24]];P5.forEach(([n,x,y],i)=>{if(st>i)lb(n,x,y,i===st-1?'#d42a20':'#14161c')})}},
 kit:{d(){shop();pieces(7);RR('#f4f4f4',36,BY-4,2.4,4,.5,.3)}},
 safe:{d(){shop();O('#c9ced4',20,BY-1,1,.3);L('#5f6873',.6,30,BY-1,34,BY-4);RR('#f4f4f4',38,BY-4,2.4,4,.5,.3);lb('TAKE CARE',28,20,'#d42a20')}},
 nofly:{d(){shop();model(7,28,BY-6,1.1);g.strokeStyle='#d42a20';g.lineWidth=.7;g.beginPath();g.arc(28,BY-7,9,0,TAU);g.stroke();L('#d42a20',.7,21.6,BY-13.4,34.4,BY-.6)}},
 cut:{d(){shop();pieces(7);const q=(T*.3)%1;L('#5f6873',.6,20+q*16,BY-3,24+q*16,BY-6)}},
 fus:{d(){const st=W.ST;shop();model(st>=2?2:1,28,BY-6,1.05);if(st<=1)P(PAPER,[[16,BY-7],[38,BY-7],[38,BY-5],[16,BY-5]],.3);lb(st<=1?'START WITH 1F':st==2?'ADD 2 TO 7':'LINE UP THE EDGES',28,25,'#1f6fb5')}},
 glue:{d(){shop();model(2,28,BY-6,1.05);RR('#f4f4f4',38,20,2.4,6,.5,.3);for(let k=0;k<5;k++){const q=(T*.8+k/5)%1;al(1-q,()=>O('rgba(255,255,255,.9)',39.2,26+q*5,.4,0))}}},
 chk1:{d(){shop();model(2,28,BY-6,1.05)}},
 wing:{d(){shop();wingLayers(W.ST);model(2,28,BY-4,.8)}},
 edge:{d(){shop();g.save();g.translate(28,22);g.scale(.8,.8);P(PAPER,foilPts({thick:.1}),.45);g.restore();lb('LEADING EDGE: FRONT',18,28,'#1f6fb5');lb('TRAILING EDGE: BACK',38,28,'#d42a20')}},
 fit:{d(){const st=W.ST;shop();model(st>=3?4:2,28,BY-6,1.05);if(st<3)wingLayers(3)}},
 tail:{d(){const st=W.ST;shop();model(st>=3?5:4,28,BY-6,1.05)}},
 chk2:{d(){shop();model(5,28,BY-6,1.05)}},
 prop:{d(){const st=W.ST;shop();model(st>=2?6:5,28,BY-6,1.05);if(st<2){RR('#d42a20',40,14,1.2,8,.3,.25);O('#c9ced4',40.6,18,.5,0)}}},
 gear:{d(){shop();model(7,28,BY-6,1.05)}},
 chk3:{d(){shop();model(7,28,BY-6,1.05)}},
 colour:{d(){shop();const c=['#ffcf24','#7fc4f0','#f4a0a0'][floor(T/2)%3];model(7,28,BY-6,1.05,c);for(let k=0;k<3;k++)RR(['#d42a20','#1f6fb5','#2f8a3a'][k],40+k*2,BY-6,1.2,5,.4,.25)}},
 clean:{d(){shop();model(7,28,BY-6,1.1);BX('#5f6873',40,BY-6,6,6,.4)}},
 talk:{d(){shop();model(7,20,BY-6,.9);crew([34,40],.38,{mouth:'talk'})}},
 last:{d(){const st=W.ST;shop();model(7,28,BY-8,1.05);if(st>=1)lb('LANDING GEAR',32,BY+1.4,'#d42a20');if(st>=2)lb('AILERONS: TRAILING EDGE',28,15,'#1f6fb5')}},
 end:{d(){shop();const q=sin(T*.8)*.1;model(7,28,BY-10,1.2+q*.1);crew([12,16],.38,{mouth:'grin'})}}
};
const FIT={};const MOOD={};
