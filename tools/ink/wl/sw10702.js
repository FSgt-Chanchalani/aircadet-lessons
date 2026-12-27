const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.6);
function rankScene(k,lab){hallBG();cad(17,40.4,.56,{mouth:'smile',look:[1,0],skin:CSK[2],hair:CHR[1],ph:1,pl4:k==='SGT'||k==='FSGT'});sleeve(34,24,9,k);L('rgba(20,22,28,.35)',.3,20,23,26,24);lb(lab,34,36.4,'#1d3f7a')}
function offScene(ks,st){hallBG();cad(14,40.4,.5,{c:OFF,mouth:'smile',look:[1,0],skin:CSK[3],hair:CHR[0],ph:0});const n=ks.length,sc=n>3?.85:1.05;ks.forEach((k,i)=>{const on=st===0||i<st,x=24+(i+.5)*20/n;al(on?1:.25,()=>{slipon(x,24,sc,k);txt(k,x,35,1.3,'#14161c')})})}
const VIEWS={x:()=>{hallBG();return null}};const ROUTE=[];const ORDER=['x'];
const RANKS=['AC','LAC','CPL','FCPL','SGT','FSGT','WO2','WO1'];
const S={
 title:{d(){hallBG();RANKS.forEach((k,i)=>cad(14+i*4.2,40.4,.34,{mouth:'smile',look:[0,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i}));sleeve(36,18,5,'FSGT')}},
 why:{d(){hallBG();cad(16,40.4,.5,{mouth:'smile',look:[1,0],skin:CSK[1],hair:CHR[2],ph:0,R:[6.4,-34]});cad(34,40.4,.5,{c:OFF,mouth:'smile',look:[-1,0],skin:CSK[3],hair:CHR[0],ph:1});lb('MARKS OF RESPECT',25,14,'#d42a20')}},
 cad:{d(){hallBG();RANKS.forEach((k,i)=>{const x=13+i*4.4;cad(x,40.4,.32,{mouth:'smile',look:[0,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i});sleeve(x,24-(i%2)*4.4,2.1,k)})}},
 AC:{d(){rankScene('AC','AIR CADET')}},LAC:{d(){rankScene('LAC','A PROPELLER')}},CPL:{d(){rankScene('CPL','TWO CHEVRONS')}},FCPL:{d(){rankScene('FCPL','TWO CHEVRONS AND A CROWN')}},
 SGT:{d(){rankScene('SGT','THREE CHEVRONS')}},FSGT:{d(){rankScene('FSGT','THREE CHEVRONS AND A CROWN')}},WO2:{d(){rankScene('WO2','A CROWN IN A WREATH')}},WO1:{d(){rankScene('WO1','THE HIGHEST CADET RANK')}},
 slip:{d(){hallBG();cad(28,40.4,.6,{mouth:'smile',look:[0,0],skin:CSK[2],hair:CHR[1],ph:0});for(const sd of[-1,1]){RR('#3a68a8',28+sd*3.2-1.2,40.4-.6*27.6,2.4,1.6,.4,.3);chev(28+sd*3.2,40.4-.6*27.6+.5,.9,2)}lb('BOTH SHOULDERS',28,14,'#1d3f7a')}},
 q1:{d(){hallBG();sleeve(24,24,6,'WO1');sleeve(38,24,6,'SGT')}},
 act1:{d(){const st=W.ST;hallBG();crew([16,22,28,34],.42,{mouth:st>=4?'grin':'talk'});RR('#fff',26,13,6,6,.6,.35);sleeve(29,16,2.4,'CPL');lb(['','DON\u2019T PEEK','ASK YES-OR-NO QUESTIONS','ONE QUESTION EACH','WORKED IT OUT?','PRESENT YOUR RANK'][st]||'',26,10.4,'#1f6fb5')}},
 off:{d(){hallBG();cad(16,40.4,.56,{c:OFF,mouth:'smile',look:[1,0],skin:CSK[3],hair:CHR[0],ph:0});slipon(34,24,1.5,'CAPT');lb('GOLD BRAID',34,38,'#b8860b')}},
 OCDT:{d(){hallBG();cad(16,40.4,.56,{c:OFF,mouth:'smile',look:[1,0],skin:CSK[1],hair:CHR[2],ph:0});slipon(34,24,1.5,'OCDT');lb('ONE THIN GOLD BRAID',34,38,'#b8860b')}},
 junior:{d(){offScene(['2LT','LT','CAPT'],W.ST)}},senior:{d(){offScene(['MAJ','LCOL','COL'],W.ST)}},general:{d(){offScene(['BGEN','MGEN','LGEN','GEN'],W.ST)}},
 q2:{d(){offScene(['OCDT','LT','CAPT'],0)}},
 act2:{d(){const st=W.ST;hallBG();for(let i=0;i<5;i++){const x=14+i*6.4;cad(x,40.4,.38,{mouth:'talk',look:[0,0],skin:CSK[i%5],hair:CHR[(i+1)%5],long:i%2===0,ph:i});slipon(x,22,.42,['LT','CAPT','MAJ','LT','CAPT'][i])}lb(['','EVERYONE GETS ONE','INTRODUCE AND TRADE','GROUP BY RANK','LINE UP IN ORDER'][st]||'RANK TRADE',28,12,'#1f6fb5')}},
 end:{d(){hallBG();RANKS.forEach((k,i)=>cad(14+i*4.2,40.4,.34,{mouth:'grin',look:[0,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i}))}}
};
const FIT={};const MOOD={};
