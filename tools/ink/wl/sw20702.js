const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const FL=40.6;
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.6);
function wall(){BX(lg(0,-20,0,40,'#ece4d3','#ddd2bd'),-60,-60,340,101,0);for(let k=0;k<30;k++)L('rgba(120,90,50,.08)',.4,-40+k*10,-60,-40+k*10,40);BX('#7a5a3c',-60,39.6,340,1,0);BX(lg(0,40,0,60,'#c9945e','#a8743f'),-60,40.6,340,30,0);
 /* the timeline ribbon */BX('rgba(29,63,122,.45)',-40,13.6,300,.9,0);for(let y=1941;y<=2000;y+=5){const x=xOf(y);O('#ffcf24',x,14.1,.5,0);txt(String(y),x,16.4,1.05,'#5a3d24')}
 ['A','B','C'].forEach((s,i)=>{const x=[40,115,185][i];RR('#d42a20',x-6,18.4,12,3,.6,.35);txt('STATION '+s,x,20,1.4,'#fff')})}
function xOf(y){return mix(10,210,(y-1941)/60)}
function dframe(x,y,w,h,f,lab){RR('#5a3d24',x-w/2-.8,y-h/2-.8,w+1.6,h+1.6,.4,.35);BX('#f3ecd8',x-w/2,y-h/2,w,h,.2);g.save();g.beginPath();g.rect(x-w/2,y-h/2,w,h);g.clip();f(x,y);g.restore();if(lab)pill(lab,x,y+h/2+2.2,'#14161c','#fff',1.3)}
function sepia(x,y,n){for(let i=0;i<n;i++){const px=x-(n-1)*1.4+i*2.8;O('#8a7458',px,y-1.6,.7,0);P('#8a7458',[[px-1,y+2.4],[px-.8,y-.6],[px+.8,y-.6],[px+1,y+2.4]],0)}}
function crown(x,y,s){P('#ffcf24',[[x-3*s,y],[x-3*s,y-2.4*s],[x-1.6*s,y-1.2*s],[x,y-3*s],[x+1.6*s,y-1.2*s],[x+3*s,y-2.4*s],[x+3*s,y]],.3);BX('#d42a20',x-3*s,y-.4*s,6*s,.8*s,0)}
function manq(x,c,lab){/* a uniform on a stand */L(DARK,.5,x,FL,x,FL-4);BX('#5f6873',x-2,FL-.6,4,.6,.2);P(c,[[x-3,FL-4],[x-3.4,FL-14],[x-1.4,FL-16],[x+1.4,FL-16],[x+3.4,FL-14],[x+3,FL-4]],.45);L('#fff',.3,x,FL-15.6,x,FL-9);for(let k=0;k<3;k++)O('#ffcf24',x+.5,FL-13+k*2,.3,0);P(c,[[x-2,FL-17],[x+2,FL-17],[x+1.4,FL-18.6],[x-1.4,FL-18.6]],.3);pill(lab,x,FL+2.4,'#14161c','#fff',1.3)}
function wedge(x,y,s=1){P('#1d3f7a',[[x-3*s,y],[x+3*s,y],[x+2*s,y-1.8*s],[x-2.4*s,y-1.6*s]],.35);O('#ffcf24',x-1.6*s,y-.9*s,.4*s,0)}
function scroll(x,y){BX('#f3ecd8',x-4,y-5,8,10,.35);O('#e0d4b0',x-4,y-5,.8,.25);O('#e0d4b0',x-4,y+5,.8,.25);for(let k=0;k<5;k++)L('rgba(90,60,30,.5)',.2,x-2.6,y-3+k*1.6,x+2.6,y-3+k*1.6);O('#d42a20',x+2,y+3.4,.9,.2)}
function displays(){dframe(26,27,9,7,(x,y)=>{sepia(x,y,4)},'1941');dframe(38,27,8,7,(x,y)=>crown(x,y+1,1.1),'ROYAL');dframe(50,27,8,7,(x,y)=>{txt('230 000',x,y,1.6,'#5a3d24')},'SERVED');dframe(62,27,8,7,(x,y)=>{maple(x,y,.5)},'1968');dframe(74,27,8,7,(x,y)=>{sepia(x,y,3)},'1975');
 manq(100,'#3f5f9a','1941');manq(112,'#4f6b3c','1976');manq(124,'#1d3f7a','1994');BX('#7a5a3c',130,31,8,1,.3);wedge(134,30.6,.9);
 dframe(168,27,9,9,(x,y)=>scroll(x,y),'APRIL 9, 1941');dframe(182,27,9,7,(x,y)=>{for(let i=0;i<14;i++)O('#d42a20',x-3.4+(i*13%7),y-2.4+(i*7%5),.35,0)},'374 SQUADRONS');dframe(196,27,9,7,(x,y)=>{gliderS(x+1,y,.3)},'1946');dframe(208,27,8,7,(x,y)=>{maple(x,y,.5)},'1968')}
function hl(x,y,w=10,h=11){al(.25+.15*sin(T*4),()=>RR('#ffcf24',x-w/2,y-h/2,w,h,1,0))}
const VIEWS={x:()=>{wall();displays();return null}};const ROUTE=[];const ORDER=['x'];
const FIT={title:[2,40,31],why:[2,40,31],stations:[1.1,110,22],a1:[2,30,31],a2:[2,44,31],a3:[2,50,31],a4:[2,62,31],a5:[2,72,31],b1:[2,104,31],b2:[2,126,31],b3:[2,112,31],c1:[2,170,31],c2:[2,182,31],c3:[2,194,31],c4:[2,204,31],chk1:[2,112,31],disc:[2,232,31],dq:[2,232,31],chk2:[2,112,31],end:[2,40,31]};
function circle(st){BX('rgba(0,0,0,0)',0,0,0,0,0);for(let i=0;i<6;i++){const a=i*TAU/6+PI/2,x=232+cos(a)*11,y=33+sin(a)*3.4;cad(x,y+7,.3,{mouth:i===floor(T/2)%6?'grin':'smile',look:[-cos(a)*.6,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i})}}
const S={
 title:{d(){wall();displays();crew([30,36],.36)}},
 why:{d(){wall();displays();crew([30,36,42],.36)}},
 stations:{d(){wall();displays();const st=W.ST;crew([30+((T*2)%20),105,180],.4)}},
 a1:{d(){wall();displays();hl(26,27);lb('FIRST SQUADRONS: 1941',30,36.6,'#d42a20')}},
 a2:{d(){wall();displays();hl(38,27);hl(50,27);lb('FROM KING GEORGE VI',44,36.6,'#d42a20')}},
 a3:{d(){wall();displays();hl(50,27);lb('ABOUT 75 000 CADETS',50,36.6,'#14161c')}},
 a4:{d(){wall();displays();hl(62,27);lb('UNIFICATION',62,36.6,'#d42a20')}},
 a5:{d(){wall();displays();hl(74,27);lb('JULY 30, 1975: GIRLS MAY JOIN',72,36.6,'#d42a20')}},
 b1:{d(){wall();displays();hl(100,FL-10,9,20);lb('BLUE FOR THE SKY',104,24,'#1f6fb5')}},
 b2:{d(){wall();displays();hl(134,29.6,9,5);lb('THE WEDGE CAP',134,26,'#1f6fb5')}},
 b3:{d(){const st=W.ST;wall();displays();if(st>=1)hl(100,FL-10,9,20);if(st>=2)hl(112,FL-10,9,20);if(st>=3)hl(124,FL-10,9,20)}},
 c1:{d(){wall();displays();hl(168,27,11,13);lb('PARTNER: THE RCAF',170,36.6,'#1f6fb5')}},
 c2:{d(){wall();displays();hl(182,27);lb('29 000 CADETS',182,36.6,'#d42a20')}},
 c3:{d(){wall();displays();hl(196,27);lb('FLYING SCHOLARSHIPS',194,36.6,'#1f6fb5')}},
 c4:{d(){wall();displays();hl(208,27);lb('CANADIAN ARMED FORCES',204,36.6,'#d42a20')}},
 chk1:{d(){wall();displays()}},
 disc:{d(){wall();circle(W.ST);lb(['SIT IN A CIRCLE','SIT IN A CIRCLE','LISTEN WITH RESPECT','ONE AT A TIME','YOU MAY PASS'][W.ST]||'',232,24,'#1f6fb5')}},
 dq:{d(){wall();circle(W.ST)}},
 chk2:{d(){wall();displays()}},
 end:{d(){wall();displays();crew([30,36,42],.36,{mouth:'grin'})}}
};
const MOOD={};
