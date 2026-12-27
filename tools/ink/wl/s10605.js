const se=()=>W.SE||0,GOOD='#2fa24f';
function lane(o={}){rangeRoom('day',{fl:31,...o})}
function crowd(xs,s=.66,o={}){xs.forEach((x,i)=>cad(x,40.4,s,{mouth:'smile',ph:i,skin:CSK[(i+1)%5],hair:CHR[(i+3)%5],long:i%2===1,look:[1,-.3],...o}))}
function prn(o={}){prone(19,40.4,1.12,o)}
function rifleMat(){rifle(16,38.2,.5,{bolt:'rear',pump:'part',catchOn:true})}
function brief(st,list,n0){lane();BX('#f5f7f9',8,-8,14,17,.4);txt('RANGE',15,-4.6,1.8,K);txt('BRIEFING',15,-2.2,1.8,K);for(let k=0;k<5;k++){const on=st>k;L(on?GOOD:'#bbb',.4,10,1.6+k*1.6,20,1.6+k*1.6)}crowd([10,21],.7,{look:[-1,-.3]});rso(-6,.74,{mouth:'talk',R:[9,-26]});if(st>0)pill(list[min(list.length-1,st-1)],33,0,DARK,'#fff',1.7)}
const S={
 title:{d(){lane({lanes:1,hits:floor(W.T/2)%6});prn({mouth:'smile'});rso(-9,.74,{mouth:'smile'})}},
 review:{d(){lane();BX('#f5f7f9',14,-12,22,11,.45);txt('REVIEW',25,-6.4,3,K);crowd([9,21],.72);rso(-6,.74,{L:[-7,-24]})}},
 why:{d(){lane({lanes:1,hits:3});prn({mouth:'grin'});rso(-9,.74,{mouth:'smile'});pill('FUN, DYNAMIC AND SAFE',20,8,GOOD,'#fff',2)}},
 flow:{d(){const st=W.ST;lane();const F=['BRIEFING','HANDLING TEST','FIRING','WASH HANDS'];F.forEach((s,i)=>{const x=-2+i*12,on=st>i;RR(on?(st===i+1?LINE:GOOD):'#f5f7f9',x-5.4,0,10.8,5,1,.4);txt(s,x,2.6,1.5,on?'#fff':DARK);if(i<3)arrowR(x+5.8,2.5,x+6.6,2.5,DARK,.4)});crowd([9,21],.7);rso(-6,.74,{L:[-7,-24]})}},
 b1:{d(){brief(W.ST,['WELCOME AND STAFF','THE RANGE LAYOUT','GENERAL SAFETY RULES','THE COURSE OF FIRE','THE EQUIPMENT'])}},
 b2:{d(){brief(W.ST,['SAFE RIFLE STATUS','RANGE COMMANDS','CEASE FIRE','STOPPAGES','WASH YOUR HANDS'])}},
 b3:{d(){brief(W.ST,['FIRST AID, EMERGENCY PLAN','YOUR RELAY','OTHER ACTIVITIES','TIMES AND BREAKS','QUESTIONS'])}},
 course:{d(){lane();BX('#f6f4ee',8,-8,22,24,.45);txt('COURSE OF FIRE',19,-5,1.9,K);['RELAY','ROUNDS','POSITION','TARGET'].forEach((s,i)=>{txt(s,10,0+i*4,1.4,DARK,'left',700);L('#bbb',.3,18,.4+i*4,28,.4+i*4)});const p=floor(W.T*1.2)%4;O(null,23,p*4,.6,.3);rso(-6,.74,{mouth:'talk',R:[10,-24]})}},
 test:{d(){lane({lanes:1});BX('#7a6a54',2,26,24,1.6,.4);L(DARK,.7,4,27.6,4,40.4);L(DARK,.7,24,27.6,24,40.4);rifle(3,23.4,.48,{bolt:'rear',pump:'part',catchOn:true});cad(14,40.4,.7,{look:[0,.4],mouth:'flat',ph:1,skin:CSK[2],hair:CHR[1]});rso(-8,.74,{mouth:'smile',L:[-7,-22]});tick(30,14,1,floor(W.T/1.5)%2?GOOD:'#9aa3ad');pill('HANDLING TEST',30,10,DARK)}},
 equip:{d(){const st=W.ST;lane({lanes:1,hits:2});rifleMat();BX('#7fc4f0',24,38.6,2.4,1.2,.25);BX('#d0a050',8,38.6,2.4,1.2,.25);crowd([6],.72);const E=['CADET AIR RIFLE','PELLETS','TARGET FRAME','TARGET','MAT','SAFETY GLASSES','SCORING TEMPLATE','SCORING MAGNIFIER','SCORING PLUG','PEN OR PENCIL'];if(st>0){badge(st,12,10);pill(E[min(9,st-1)],24,10,DARK,'#fff',1.7)}}},
 fire:{d(){lane({lanes:1,hits:floor(W.T/1.6)%6});prn({mouth:'flat'});rso(-9,.74,{mouth:floor(W.T*2)%2?'talk':'smile',R:[8,-24]});bubble('COMMENCE FIRING',-9,6,2)}},
 wash:{d(){lane({cease:true,mat:false});cad(15,40.4,.72,{look:[0,.5],mouth:'smile',L:[3,-18],R:[-3,-18],ph:2,skin:CSK[1],hair:CHR[3]});BX('#dfe6ea',7,25,16,4,.45);BX('#c9d3d9',9,25.6,12,1.6,.3);L('#9aa3ad',.7,20,22.4,20,25);L('#9aa3ad',.7,20,22.4,17.6,22.4);for(let k=0;k<3;k++){const q=(W.T*1.5+k/3)%1;O('#7fc4f0',17.6,23+q*2.4,.3,.12)}L(DARK,.7,9,29,9,40.4);L(DARK,.7,21,29,21,40.4);pill('WASH YOUR HANDS',30,8,'#1f6fb5','#fff',2)}},
 end:{d(){lane({cease:true,lanes:1,hits:5});rifleMat();crowd([9,21],.7);rso(-9,.74,{mouth:'smile'})}}
};
const FIT={};const MOOD={};
