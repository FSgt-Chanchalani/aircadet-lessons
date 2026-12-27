const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
const STN=[["com", "COMMUNITY"], ["lead", "LEADERSHIP"], ["fit", "FITNESS"], ["sport", "SPORTS"], ["mark", "MARKSMANSHIP"], ["gck", "CADET KNOWLEDGE"], ["drill", "DRILL"], ["instr", "INSTRUCTION"], ["cf", "CF FAMILIARIZATION"], ["pof", "FLIGHT"], ["prop", "PROPULSION"], ["met", "METEOROLOGY"], ["nav", "NAVIGATION"], ["aero", "AEROSPACE"], ["surv", "SURVIVAL"]];
const SX=i=>14+i*11;
function hallAll(lit){hallwall(-40,SX(STN.length)+40);STN.forEach(([k,l],i)=>booth(SX(i),i+1,k,l,lit?lit(i):1))}
const VIEWS={x:()=>{hallAll();return null}};const ROUTE=[];const ORDER=['x'];
const FIT={};const S={};
FIT['h1']=[2,36.5,31];S['h1']={d(){const st=W.ST;hallAll(i=>i>=0&&i<0+st||st===0&&i>=0&&i<=3);walkers(10)}};
FIT['h2']=[2,80.5,31];S['h2']={d(){const st=W.ST;hallAll(i=>i>=4&&i<4+st||st===0&&i>=4&&i<=7);walkers(54)}};
FIT['h3']=[2,124.5,31];S['h3']={d(){const st=W.ST;hallAll(i=>i>=8&&i<8+st||st===0&&i>=8&&i<=11);walkers(98)}};
FIT['h4']=[2,163.0,31];S['h4']={d(){const st=W.ST;hallAll(i=>i>=12&&i<12+st||st===0&&i>=12&&i<=14);walkers(142)}};
const EXT=[['cit','CITIZENSHIP'],['fit','NUTRITION'],['radio','RADIO'],['bia','BIATHLON'],['sim','SIMULATOR'],['rocket','ROCKETS'],['maint','SMALL ENGINE'],['surv','SHELTERS']];const EX0=SX(STN.length)+8;
function extras(a,b,st){EXT.forEach(([k,l],i)=>booth(EX0+i*11,'+',k,l,(i>=a&&i<=b)&&(st===0||i-a<st)))}
const MID=SX(7),END=EX0+EXT.length*11+16;
function circle(){for(let i=0;i<6;i++){const a=i*TAU/6+PI/2,x=END+cos(a)*10,y=33+sin(a)*3;cad(x,y+7,.3,{mouth:i===floor(T/2)%6?'talk':'smile',look:[-cos(a)*.6,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i})}}
FIT.title=[.95,MID,31];S.title={d(){hallAll();extras(0,7,0);walkers(SX(2),3)}};
FIT.why=[1.3,SX(3),31];S.why={d(){hallAll();walkers(SX(1),3)}};
FIT.po=[2,SX(0)+6,31];S.po={d(){const st=W.ST;hallAll();if(st>=1)lb('PO: THE SUBJECT',SX(0)+8,14,'#1d3f7a');if(st>=2)lb('EO: A TOPIC',SX(1)+4,36.6,'#1f6fb5');if(st>=3)lb('MANDATORY AND COMPLEMENTARY',SX(1),11,'#2f8a3a')}};
FIT.walk=[1.2,SX(5),31];S.walk={d(){hallAll();const q=(T*.03)%1;walkers(mix(SX(0)-6,SX(14),q),3)}};
FIT.q1=[1.3,SX(6),31];S.q1={d(){hallAll()}};
FIT.comp=[1.1,EX0+38,31];S.comp={d(){hallAll();extras(0,7,0);walkers(EX0-6,2)}};
FIT.c1=[1.6,EX0+18,30];S.c1={d(){hallAll();extras(0,3,W.ST);walkers(EX0-6,2)}};
FIT.c2=[1.6,EX0+62,30];S.c2={d(){hallAll();extras(4,7,W.ST);walkers(EX0+38,2)}};
FIT.q2=[1.1,EX0+38,31];S.q2={d(){hallAll();extras(0,7,0)}};
FIT.aa=[2,END,31];S.aa={d(){const st=W.ST;hallAll();extras(0,7,0);cad(END-6,40.4,.4,{mouth:'smile',look:[1,0],skin:CSK[1],hair:CHR[2],ph:0});RR('#fff',END-4,31,3,2,.2,.2);lb('ASSIGNMENT: ONE TASK',END-6,20,'#1f6fb5');if(st>=2){cad(END+6,40.4,.42,{mouth:'grin',look:[-1,0],skin:CSK[3],hair:CHR[0],ph:1});BX('#d42a20',END+4.2,40.4-.42*24,3.6,.9,0);lb('APPOINTMENT: A MAJOR DUTY',END+5,14,'#d42a20')}}};
FIT.types=[2,END,31];S.types={d(){const st=W.ST;hallAll();extras(0,7,0);const R=[['FLIGHT SERGEANT','#1d3f7a'],['SURVIVAL INSTRUCTOR','#2f8a3a'],['CANTEEN STEWARD','#b06a1a']];R.forEach(([n,c],i)=>{const x=END-10+i*10,on=st===0||i<st;al(on?1:.25,()=>{cad(x,40.4,.36,{mouth:'smile',look:[0,0],skin:CSK[(i+1)%5],hair:CHR[(i+2)%5],long:i===1,ph:i});pill(n,x,22+(i%2)*3,c,'#fff',1.1)})})}};
FIT.talk=[2,END,31];S.talk={d(){hallAll();extras(0,7,0);circle()}};
FIT.end=[.95,MID,31];S.end={d(){hallAll();extras(0,7,0);walkers(SX(10),3)}};
const MOOD={};