const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
const STN=[["cit", "CITIZENSHIP"], ["com", "COMMUNITY"], ["lead", "LEADERSHIP"], ["fit", "FITNESS"], ["sport", "SPORTS"], ["mark", "MARKSMANSHIP"], ["gck", "CADET KNOWLEDGE"], ["drill", "DRILL"], ["instr", "INSTRUCTION"], ["cf", "CF FAMILIARIZATION"], ["pof", "FLIGHT"], ["met", "METEOROLOGY"], ["nav", "NAVIGATION"], ["aero", "AEROSPACE"], ["maint", "MAINTENANCE"], ["surv", "SURVIVAL"]];
const SX=i=>14+i*11;
function hallAll(lit){hallwall(-40,SX(STN.length)+40);STN.forEach(([k,l],i)=>booth(SX(i),i+1,k,l,lit?lit(i):1))}
const VIEWS={x:()=>{hallAll();return null}};const ROUTE=[];const ORDER=['x'];
const FIT={};const S={};
FIT['m1']=[2,36.5,31];S['m1']={d(){const st=W.ST;hallAll(i=>i>=0&&i<0+st||st===0&&i>=0&&i<=3);walkers(10)}};
FIT['m2']=[2,80.5,31];S['m2']={d(){const st=W.ST;hallAll(i=>i>=4&&i<4+st||st===0&&i>=4&&i<=7);walkers(54)}};
FIT['m3']=[2,124.5,31];S['m3']={d(){const st=W.ST;hallAll(i=>i>=8&&i<8+st||st===0&&i>=8&&i<=11);walkers(98)}};
FIT['m4']=[2,168.5,31];S['m4']={d(){const st=W.ST;hallAll(i=>i>=12&&i<12+st||st===0&&i>=12&&i<=15);walkers(142)}};
const EXT=[['bia','BIATHLON'],['rocket','WATER ROCKETS'],['sim','SIMULATOR'],['sar','SEARCH AND RESCUE']];const EX0=SX(STN.length)+8;
function extras(st){EXT.forEach(([k,l],i)=>booth(EX0+i*11,'+',k,l,st===0||i<st))}
const MID=SX(7);
FIT.title=[.95,MID,31];S.title={d(){hallAll();extras(0);walkers(SX(2),3)}};
FIT.why=[1.3,SX(3),31];S.why={d(){hallAll();walkers(SX(1),3)}};
FIT.parts=[2,SX(0)+6,31];S.parts={d(){hallAll();lb('PO: THE SUBJECT',SX(0)+8,14,'#1d3f7a');lb('EO: A TOPIC',SX(1)+4,36.6,'#1f6fb5')}};
FIT.kinds=[.85,MID+8,31];S.kinds={d(){const st=W.ST;hallAll();extras(0);lb('MANDATORY',MID,12,'#1d3f7a');if(st>=2)lb('COMPLEMENTARY',EX0+16,12,'#2f8a3a')}};
FIT.walk=[1.2,SX(5),31];S.walk={d(){hallAll();const q=(T*.03)%1;walkers(mix(SX(0)-6,SX(14),q),3)}};
FIT.comp=[1.5,EX0+16,28];S.comp={d(){hallAll();extras(W.ST);walkers(EX0-6,2)}};
FIT.chk=[1.3,SX(6),31];S.chk={d(){hallAll()}};
FIT.match=[2,SX(0)+6,31];S.match={d(){const st=W.ST;hallAll();for(let i=0;i<4;i++){const x=SX(0)-2+i*5;cad(x,40.4,.32,{mouth:st>=2&&i<2?'grin':'smile',look:[0,0],skin:CSK[i%5],hair:CHR[(i+1)%5],long:i%2===1,ph:i});RR('#fff',x-1.6,32.6,3.2,1.6,.2,.2)}if(st>=3)lb('TAPE IT UP',SX(0)+8,14,'#d42a20')}};
FIT.end=[.95,MID,31];S.end={d(){hallAll();extras(0);walkers(SX(10),3)}};
const MOOD={};