const se=()=>W.SE||0,GOOD='#2fa24f';
function lane(o={}){rangeRoom('day',{fl:31,...o})}
function crowd(xs,s=.66,o={}){xs.forEach((x,i)=>cad(x,40.4,s,{mouth:'smile',ph:i,skin:CSK[(i+1)%5],hair:CHR[(i+3)%5],long:i%2===1,look:[1,-.3],...o}))}
function cmd(n,o={}){rso(o.rx||-9,.74,{mouth:floor(W.T*2.4)%2?'talk':'smile',R:[8,-24]});bubble('COMMAND '+n,o.rx||-9,6,2.2)}
function stepPill(s,x,y){pill(s,x,y,DARK,'#fff',1.7)}
function prn(o={}){prone(19,40.4,1.12,o)}
function rifleMat(){rifle(16,38.2,.5,{bolt:'rear',pump:'part',catchOn:true})}
function board(t,lines){BX('#f5f7f9',6,-12,26,8+lines*0,.45);txt(t,19,-8,2.2,K)}
const S={
 title:{d(){lane({lanes:1,hits:2});prn({mouth:'flat'});rso(-9,.74,{mouth:'smile'})}},
 review:{d(){lane();BX('#f5f7f9',14,-12,22,11,.45);txt('REVIEW',25,-6.4,3,K);crowd([9,21],.72);rso(-6,.74,{L:[-7,-24]})}},
 why:{d(){lane();crowd([8,19],.7);rso(-6,.74,{L:[-7,-24],mouth:'talk'});pill('SAFETY IS NUMBER ONE',16,4,LINE,'#fff',2)}},
 rso:{d(){lane();BX('#f5f7f9',8,-14,14,18,.4);txt('RANGE',15,-10.6,1.8,K);txt('STANDING',15,-8.2,1.8,K);txt('ORDERS',15,-5.8,1.8,K);for(let k=0;k<5;k++)L('#aaa',.3,10,-2.4+k*1.2,20,-2.4+k*1.2);crowd([9,21],.7,{look:[-1,-.3]});rso(-6,.74,{R:[9,-26]})}},
 rules:{d(){const st=W.ST;lane();crowd([9,21],.7);rso(-6,.74,{mouth:'talk'});const R=['PROVE IT SAFE','NEVER AT A PERSON','SAFETY RODS IN','NO HORSEPLAY','DOWN RANGE','NO EATING','READ THE ORDERS'];if(st>0){badge(st,4,2);stepPill(R[min(6,st-1)],18,2)}}},
 cmds:{d(){lane({lanes:1});crowd([9,21],.7);rso(-6,.74,{mouth:'talk',R:[8,-24]});bubble('WATCH, THEN COPY',-4,6,2.2)}},
 cover:{d(){lane({lanes:1});cmd(1);rifleMat();crowd([7],.72)}},
 equip:{d(){lane({lanes:1});cmd(2);rifleMat();crowd([7],.72);BX('#7fc4f0',22,38.6,2.4,1.2,.25)}},
 prone:{d(){lane({lanes:1});cmd(3);prn({mouth:'flat'})}},
 type:{d(){lane({lanes:1});cmd(4);prn({mouth:'flat'});pill('LISTEN FOR THE DETAILS',18,16,DARK)}},
 load:{d(){const st=W.ST;lane({lanes:1});cmd(5);const R=['PICK UP THE RIFLE','SAFETY CATCH ON','PUMP, PAUSE 3 SECONDS','PUMP HANDLE CLOSED','LOAD (SIMULATED)','CLOSE THE BOLT','SAFETY OFF, AIM','FIRE'];prn({mouth:'flat',r:{bolt:st>=6?'fwd':'rear',catchOn:st<7,pump:st===3?'open':'closed'}});if(st>0){badge(st,8,14);stepPill(R[min(7,st-1)],22,14)}}},
 cease:{d(){lane({lanes:1,cease:true});rso(-9,.74,{mouth:'talk',R:[8,-24]});bubble('CEASE FIRE',-9,6,2.4);prn({mouth:'o'});pill('STOP. SAFETY ON. RIFLE DOWN.',22,14,LINE)}},
 un1:{d(){const st=W.ST;lane({lanes:1});cmd(6);const R=['PICK UP THE RIFLE','REMOVE THE CLIP','PUMP AND CLOSE','BOLT FORWARD','SAFETY CATCH OFF','AIM AT THE TARGET','PULL THE TRIGGER'];prn({mouth:'flat',r:{bolt:st>=4?'fwd':'rear',catchOn:st<5,pump:'closed'}});if(st>0){badge(st,8,14);stepPill(R[min(6,st-1)],22,14)}}},
 un2:{d(){const st=W.ST;lane({lanes:1});cmd(6);const R=['OPEN THE BOLT','SAFETY CATCH ON','PUMP OPEN 5 TO 8 CM','ON THE SHOULDER, DOWN RANGE','WAIT FOR THE RSO','LAY THE RIFLE DOWN','EYE PROTECTION OFF'];prn({mouth:'flat',r:{bolt:'rear',catchOn:st>=2,pump:st>=3?'part':'closed'}});if(st>0){badge(st+7,8,14);stepPill(R[min(6,st-1)],22,14)}}},
 stand:{d(){lane({lanes:1});cmd(7);rifleMat();crowd([7],.72)}},
 targets:{d(){const q=(W.T*.08)%1,go=q<.5,x=go?10+q*2*30:40-(q-.5)*2*30;lane({lanes:1});cmd(8);rifleMat();cad(x,40.4,.66,{walk:W.T*4,look:[go?1:-1,0],mouth:'smile',ph:2,skin:CSK[2],hair:CHR[1]})}},
 relays:{d(){const q=(W.T*.1)%1;lane({lanes:1});cmd(9);rifleMat();cad(14-q*24,40.4,.66,{walk:W.T*4,look:[-1,0],mouth:'grin',ph:1,skin:CSK[1],hair:CHR[2]});cad(-14+q*24,40.4,.66,{walk:W.T*4+1,look:[1,0],mouth:'smile',ph:3,skin:CSK[4],hair:CHR[0],long:true})}},
 q1:{d(){lane();BX('#f5f7f9',14,-12,22,11,.45);txt('QUICK CHECK',25,-6.4,3,K);crowd([9,21],.72);rso(-6,.74,{L:[-7,-24]})}},
 q2:{d(){lane();BX('#f5f7f9',14,-12,22,11,.45);txt('QUICK CHECK',25,-6.4,3,K);crowd([9,21],.72);rso(-6,.74,{L:[-7,-24]})}},
 end:{d(){lane({cease:true,lanes:1});rifleMat();crowd([9,21],.7);rso(-9,.74,{mouth:'smile'})}}
};
const FIT={title:[1.2,19,19],review:[1.2,19,19],why:[1.2,19,19],rso:[1.2,19,19],rules:[1.2,19,19],cmds:[1.2,19,19],cover:[1.2,19,19],equip:[1.2,19,19],prone:[1.2,19,19],type:[1.2,19,19],load:[1.2,19,19],cease:[1.2,19,19],un1:[1.2,19,19],un2:[1.2,19,19],stand:[1.2,19,19],targets:[1.2,19,19],relays:[1.2,19,19],q1:[1.2,19,19],q2:[1.2,19,19],end:[1.2,19,19]};const MOOD={};
