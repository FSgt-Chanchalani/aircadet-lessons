const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.3);
const BNX=35,BNW=14.4,BNY=10.8,BNH=20.2;
function banner(col,u,f){const h=BNH*clamp(u);BX('#8a6238',BNX-BNW/2-1,BNY-1,BNW+2,1,.3);O('#ffcf24',BNX-BNW/2-1.2,BNY-.5,.6,.2);O('#ffcf24',BNX+BNW/2+1.2,BNY-.5,.6,.2);
 if(h<.3)return;g.save();g.beginPath();g.rect(BNX-BNW/2,BNY,BNW,h);g.clip();BX(col,BNX-BNW/2,BNY,BNW,BNH,0);P(col,[[BNX-BNW/2,BNY+BNH],[BNX,BNY+BNH+2],[BNX+BNW/2,BNY+BNH]],0);if(f)f();g.restore();
 g.strokeStyle=DARK;g.lineWidth=.3;g.strokeRect(BNX-BNW/2,BNY,BNW,h);if(u<1)BX('#ffcf24',BNX-BNW/2,BNY+h-.5,BNW,1,.25)}
function crowd(){[[25.4,0],[45,3]].forEach(([x,k],i)=>cad(x,40.4,.32,{mouth:'smile',look:[x<BNX?.6:-.6,-.6],skin:CSK[k],hair:CHR[(k+1)%5],long:i===1,ph:i}))}
function hall(){hallBG();BX("#7a5530",BNX-10,8.8,20,26.8,.4);BX("#efe6d2",BNX-9.2,9.6,18.4,25.2,.25);crowd()}
function roll(){return sm(clamp(W.E/1.2))}
function house(x,y,c){BX(c,x-1.4,y-1.2,2.8,2.4,.25);P('#d42a20',[[x-1.8,y-1.2],[x+1.8,y-1.2],[x,y-3]],.25)}
function mission(st){L('#c9b98f',1.6,BNX-5,28.6,BNX+4.4,13.6);const q=st>=1?sm(clamp((W.E)%6/5)):0;
 if(st>=3){house(BNX+3.2,25.6,'#fff');house(BNX+5.6,27.2,'#f3ecd8')}
 cad(mix(BNX-4.4,BNX+3.6,q),mix(29.4,15.6,q),mix(.17,.25,q),{mouth:'smile',look:[1,0],skin:CSK[1],hair:CHR[2],ph:0});
 if(st>=1)pill('YOUTH',BNX-4,30.4,'#1f6fb5','#fff',.95);if(st>=2)pill('ADULTHOOD',BNX-2.6,12.6,'#2f8a3a','#fff',.95);if(st>=3)pill('COMMUNITY',BNX+3.6,30.4,'#b06a1a','#fff',.95)}
function vision(st){O('#ffcf24',BNX,26,4+sin(T)*.2,.3);for(let i=0;i<9;i++){const a=PI+i*PI/8;L('#ffcf24',.4,BNX+cos(a)*5,26+sin(a)*5,BNX+cos(a)*7,26+sin(a)*7)}BX('#2f8a3a',BNX-BNW/2,26,BNW,6,0);
 const B=['FUN','CHALLENGING','WELL ORGANIZED','SAFE'];if(st>=2)B.forEach((b,i)=>pill(b,BNX-3.6+(i%2)*7.2,15.2+floor(i/2)*2.8,'#fff','#1d3f7a',.85));if(st>=3)lb('LEADERS OF TOMORROW',BNX,29,'#14161c');if(st>=1&&st<2)lb('PROGRAM OF CHOICE',BNX,16,'#14161c')}
function icon3(k,x,y){if(k===0){house(x-1.6,y+.6,'#fff');cad(x+1.4,y+2,.12,{mouth:'smile',look:[-1,0],skin:CSK[2],hair:CHR[1],ph:0})}
 if(k===1){const r=T*4;cad(x,y+2.2,.13,{mouth:'grin',look:[1,0],skin:CSK[4],hair:CHR[3],ph:r})}
 if(k===2){P('#5f6873',[[x-2.6,y+1.4],[x+2.2,y+1.4],[x+1.6,y+2.4],[x-2,y+2.4]],.2);BX('#5f6873',x-1,y,1.6,1.4,.2);P('#fff',[[x-2.4,y-1.6],[x+2.4,y-2.2],[x+2.4,y-1.4]],.2);P('#fff',[[x,y-2.4],[x+.8,y-1.8],[x,y-.8]],.15)}}
const AIM=[['CITIZENS AND LEADERS','#1d3f7a'],['PHYSICAL FITNESS','#d42a20'],['SEA, LAND AND AIR','#2f8a3a']];
function aimPanels(st,only){AIM.forEach(([n,c],i)=>{const x=BNX-5.2+i*5.2,on=only===undefined?(st===0||i<st):i===only;al(on?1:.25,()=>{RR('#fff',x-2.4,15,4.8,8,.4,.25);icon3(i,x,18.4);pill(['CITIZENS','FITNESS','FORCES'][i],x,25.4,c,'#fff',.85)})})}
function crest(st){O("#1d3f7a",BNX,17,4.6,.4);O("#ffcf24",BNX,17,3.4,.3);P('#1f6fb5',[[BNX-2.4,17.4],[BNX+2.4,16.4],[BNX+2.4,17.2]],.2);P('#1f6fb5',[[BNX-.4,15],[BNX+.8,17],[BNX-.2,18.6]],.15);
 ['TO LEARN','TO SERVE','TO ADVANCE'].forEach((m,i)=>{if(st===0||i<st){const y=23.4+i*2.5;RR("#f3ecd8",BNX-5.6,y-1.05,11.2,2.1,.3,.25);txt(m,BNX,y+.4,1.05,'#1d3f7a')}})}
const VIEWS={x:()=>{hall();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){hall();banner('#1d3f7a',1,()=>crest(0))}},
 why:{d(){hall();banner('#1d3f7a',roll(),()=>crest(0))}},
 mission:{d(){hall();banner('#cfe3f4',roll(),()=>mission(W.ST))}},
 qm:{d(){hall();banner('#cfe3f4',1,()=>mission(3))}},
 vision:{d(){hall();banner('#9cc8ea',roll(),()=>vision(W.ST))}},
 qv:{d(){hall();banner('#9cc8ea',1,()=>vision(3))}},
 aim:{d(){hall();banner('#f3ecd8',roll(),()=>aimPanels(W.ST))}},
 lead:{d(){hall();banner('#f3ecd8',1,()=>aimPanels(0,0))}},
 fit:{d(){hall();banner('#f3ecd8',1,()=>aimPanels(0,1))}},
 sla:{d(){hall();banner('#f3ecd8',1,()=>aimPanels(0,2))}},
 qa:{d(){hall();banner('#f3ecd8',1,()=>aimPanels(0))}},
 motto:{d(){hall();banner('#1d3f7a',roll(),()=>crest(W.ST))}},
 qmo:{d(){hall();banner('#1d3f7a',1,()=>crest(0))}},
 end:{d(){hall();banner('#1d3f7a',1,()=>crest(0))}}
};
const FIT={};const MOOD={};
