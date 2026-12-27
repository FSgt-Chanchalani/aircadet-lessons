const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const GY=38.6;
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.5);
function tower(x){BX('#d8d2c4',x-2.2,GY-14,4.4,14,.45);P('#5f6873',[[x-4.6,GY-14],[x+4.6,GY-14],[x+3.8,GY-18],[x-3.8,GY-18]],.45);BX('#9fd4f2',x-3.6,GY-17.6,7.2,3,.3);P('#3b3f48',[[x-5,GY-18],[x+5,GY-18],[x+3.8,GY-19.2],[x-3.8,GY-19.2]],.4);L(DARK,.4,x,GY-19.2,x,GY-21.4);O('#d42a20',x,GY-21.8,.45,0)}
function shed(x,w=26,lab){BX('#b8bec4',x-w/2,GY-16,w,16,.45);P('#8d97a3',[[x-w/2-1,GY-16],[x+w/2+1,GY-16],[x,GY-21]],.45);BX('#3a4048',x-w/2+3,GY-11,w-6,11,.3);if(lab)txt(lab,x,GY-17.6,1.3,'#fff')}
function terminal(x){BX('#e8e2d6',x-14,GY-12,28,12,.45);BX('#9fd4f2',x-12,GY-10,24,5,.3);for(let k=0;k<6;k++)L('#8d97a3',.3,x-12+k*4.8,GY-10,x-12+k*4.8,GY-5);BX('#5f6873',x-15,GY-13.4,30,1.4,.3);BX('#5f6873',x-2,GY-4,4,4,.3)}
function worker(x,vest,o={}){cad(x,GY+1.8,.34,{mouth:'smile',look:[o.look??1,0],skin:CSK[o.sk??2],hair:CHR[o.h??1],ph:o.ph??0,c:o.c,long:o.long,R:o.R});if(vest)P('#ffcf24',[[x-1.9,GY+1.8-.34*27],[x+1.9,GY+1.8-.34*27],[x+1.8,GY+1.8-.34*15],[x-1.8,GY+1.8-.34*15]],.2)}
function cart(x){BX('#5f6873',x-3,GY-2.4,6,2,.3);for(let k=0;k<3;k++)RR(['#d42a20','#1f6fb5','#2f8a3a'][k],x-2.6+k*1.8,GY-4.4,1.6,2,.3,.2);O(DARK,x-2,GY-.2,.6,0);O(DARK,x+2,GY-.2,.6,0)}
function airport(){outdoors('day');g.save();g.translate(220,0);outdoors('day');g.restore();BX('#a3a8ad',-80,29,400,22,0);for(let k=0;k<30;k++)BX('#ffcf24',-60+k*10,37.2,5,.5,0);
 shed(22,24,'ASSEMBLY');P('#e9edf1',[[14,GY-7],[30,GY-7],[32,GY-5.6],[30,GY-4],[14,GY-4]],.35);L(DARK,.3,16,GY-4,16,GY);L(DARK,.3,28,GY-4,28,GY);
 shed(62,24,'MAINTENANCE');park('cessna172',62,GY,13);
 terminal(102);park('b737',142,GY,26);cart(130);BX('#5f6873',133,GY-5,6,.8,.3);
 tower(180);BX('#5f6873',200,GY-.6,60,1.2,0);for(let k=0;k<6;k++)BX('#fff',202+k*9,GY-.2,5,.4,0)}
const VIEWS={x:()=>{airport();return null}};const ROUTE=[];const ORDER=['x'];
const FIT={title:[2,142,31],why:[1.1,110,24],six:[.7,110,18],env1:[2,102,31],env2:[2,102,31],env3:[2,102,31],env4:[2,102,31],eng:[2,24,31],ame:[2,62,31],man:[2,102,31],ramp:[2,138,31],atc:[2,180,31],pil:[2,218,31],chk1:[1.1,110,24],circle:[2,250,31],d1:[2,250,31],d2:[2,250,31],d3:[2,250,31],chk2:[1.1,110,24],end:[2,218,31]};
function envelopes(n){BX('#8a6238',92,30,20,1.2,.35);L(DARK,.4,94,31,94,GY);L(DARK,.4,110,31,110,GY);for(let i=0;i<4;i++){const x=95+i*4.4,on=i<n;P(on?'#f3ecd8':'#e0d4b0',[[x-1.8,29.6],[x+1.8,29.6],[x+1.8,27.4],[x-1.8,27.4]],.25);L(DARK,.2,x-1.8,27.4,x,28.6,x+1.8,27.4);txt(String(i+1),x,28.8,.9,'#d42a20')}for(let i=0;i<3;i++)worker(96+i*6,0,{ph:i,sk:i+1,h:i+2,long:i===1})}
function circle(){for(let i=0;i<6;i++){const a=i*TAU/6+PI/2,x=250+cos(a)*11,y=33+sin(a)*3.4;cad(x,y+7,.3,{mouth:i===floor(T/2)%6?'talk':'smile',look:[-cos(a)*.6,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i})}}
const S={
 title:{d(){airport();const q=(T*.06)%1;park('b737',mix(200,260,q),GY-q*30,24)}},
 why:{d(){airport()}},
 six:{d(){airport();[['ENGINEERS',22],['MAINTENANCE',62],['MANAGERS',102],['RAMP',138],['CONTROLLERS',180],['PILOTS',218]].forEach(([n,x],i)=>lb(n,x,10+(i%2)*4,'#1d3f7a'))}},
 env1:{d(){airport();envelopes(1)}},env2:{d(){airport();envelopes(2)}},env3:{d(){airport();envelopes(3)}},env4:{d(){airport();envelopes(4)}},
 eng:{d(){airport();worker(16,0,{look:1,R:[7,-22]});worker(30,0,{look:-1,ph:1,sk:3});lb('DESIGN AND BUILD AIRCRAFT',24,14,'#1d3f7a')}},
 ame:{d(){airport();worker(52,0,{look:1,R:[8,-20]});lb('MAINTAIN, REPAIR, TEST',62,14,'#1d3f7a')}},
 man:{d(){airport();worker(108,0,{c:OFF,look:-1,sk:3,h:0});RR('#c9a06a',109.6,GY-6.4,2,2.6,.3,.2);lb('RUN THE AERODROME',102,14,'#1d3f7a')}},
 ramp:{d(){airport();const q=(T*.2)%1;worker(mix(124,132,q),1,{ph:2});RR('#d42a20',mix(124,132,q)+1.4,GY-3,1.6,1.4,.2,.2);lb('LOAD CARGO AND BAGGAGE',138,14,'#1d3f7a')}},
 atc:{d(){airport();cad(180,GY-16.2,.12,{mouth:'talk',look:[1,0],skin:CSK[1],hair:CHR[2],ph:0});for(let k=0;k<3;k++){const q=(T*.8+k/3)%1;al(1-q,()=>{g.strokeStyle='#1f6fb5';g.lineWidth=.35;g.beginPath();g.arc(184,GY-20,1+q*4,-.6,.6);g.stroke()})}lb('DIRECT AIR TRAFFIC',178,12.6,'#1d3f7a')}},
 pil:{d(){airport();const q=(T*.07)%1;park('b737',mix(204,240,q),GY-max(0,q-.4)*20,24);worker(206,0,{c:OFF,ph:3,sk:4,h:1});lb('FLY AND TEACH',218,14,'#1d3f7a')}},
 chk1:{d(){airport()}},
 circle:{d(){airport();circle()}},d1:{d(){airport();circle();lb('PICK ONE, SAY WHY',250,18,'#1f6fb5')}},d2:{d(){airport();circle();lb('DO YOU KNOW SOMEONE?',250,18,'#1f6fb5')}},d3:{d(){airport();circle();lb('HOW DO CADETS SPARK IT?',250,18,'#1f6fb5')}},
 chk2:{d(){airport()}},
 end:{d(){airport();const q=(W.E*.06)%1;park('b737',mix(204,250,q),GY-max(0,q-.3)*26,24)}}
};
const MOOD={};
