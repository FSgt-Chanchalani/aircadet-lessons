const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const CX=28,GY=40.4;
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.6);
function big(k,x=CX,w=30,y=GY-2){war(k,x,y,w)}
function steps(st,list,x=CX,y=44.4,c='#d42a20'){if(st>=1)lb(list[min(st,list.length)-1],x,y,c)}
const VIEWS={x:()=>{field1918();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){field1918();war('tri',24,GY-2.4,17);across('spit',16,12,3.4)}},
 why:{d(){england();for(let k=0;k<3;k++)across('spit',15+k*2.6,8,4,k*5);crew([16,24,32],.5)}},
 tri:{d(){field1918();big('tri',25,20);steps(W.ST,['BRITISH FIGHTER, ONE SEAT','THREE WINGS','NICKNAME: THE TRIPE'])}},
 black:{d(){field1918();for(let k=0;k<5;k++)across('tri',16+k*3.2,8,3.4,k*3.4);steps(W.ST,['ALL CANADIAN','FIVE BLACK TRIPLANES','87 ENEMY AIRCRAFT'],CX,44.4,'#14161c')}},
 bris:{d(){field1918();big('bris',25,20);steps(W.ST,['TWO SEATS, TWO WINGS','NICKNAME: BRISFIT','EASY TO TURN'])}},
 advice:{d(){const st=W.ST;field1918();for(let k=0;k<6;k++){const lost=st>=3&&k>=2;al(lost?.3:1,()=>across('bris',16+k*3,7,3,k*4.6))}steps(st,['TOLD: NO HARD TURNS','SIX MET THE RED BARON','FOUR WERE SHOT DOWN'],CX,44.4,'#14161c')}},
 chk1:{d(){field1918();big('tri',25,20)}},
 atl:{d(){ocean();ship(20,36,.6);ship(36,38,.7);ship(28,34,.45,'corvette');steps(W.ST,['1939 TO 1945','THE LONGEST CAMPAIGN','ALLIES AGAINST AXIS'],CX,46)}},
 convoy:{d(){const st=W.ST;ocean();if(st>=1)uboat(16,40);if(st>=2){ship(26,36,.55);ship(38,38,.6);ship(32,34,.45)}if(st>=3){ship(44,40,.5,'corvette');across('lib',17,16,3)}}},
 navy:{d(){const st=W.ST;ocean();const n=st<=1?3:st==2?9:14;for(let k=0;k<n;k++)ship(14+(k*7)%32,33+((k*3)%5)*2.4,.32,k%3?'corvette':'cargo');steps(st,['START: 13 VESSELS','END: 373 FIGHTING SHIPS','OVER 90 000 PEOPLE'],CX,46.4)}},
 cost:{d(){ocean('evening');ship(30,38,.6,'corvette');poppy(18,42,1.1);steps(W.ST,['OVER 700 U-BOATS','MORE THAN 3000 SHIPS','72 000 SEAMEN'],CX,46.4,'#14161c')}},
 chk2:{d(){ocean();ship(22,36,.55);ship(36,38,.6);ship(30,34,.45,'corvette')}},
 lib:{d(){ocean();ship(34,40,.45);across('lib',20,26,2.4);steps(W.ST,['BOMBER, TEN SEATS','FLEW A LONG WAY','SUBMARINE HUNTER'],CX,30)}},
 kit:{d(){outdoors();big('kit',CX,26);steps(W.ST,['DEFENDED THE EAST COAST','THEN WEST TO ALASKA','FOUR MACHINE GUNS'])}},
 chk3:{d(){ocean();across('lib',20,26,2.4)}},
 brit:{d(){england();contrail(10,10,40,16);contrail(16,14,46,8);across('spit',19,10,4);across('hur',25,10,4,14);steps(W.ST,['1940','WHOLLY IN THE AIR',"GERMANY'S FIRST FAILURE"],CX,44.4)}},
 phase:{d(){const st=W.ST;england();for(let k=0;k<st;k++)contrail(8+k*6,10+k*2,40+k*2,14+k*2);const L4=['JULY 10: THE CHANNEL','AUG 8: COASTAL AIRFIELDS','AUG 24: MORE AIRFIELDS','SEPT 7: TOWNS AND CITIES'];for(let i=0;i<st;i++)lb(L4[i],CX,30+i*4.2,i==st-1?'#d42a20':'#14161c')}},
 chk4:{d(){england();contrail(10,10,40,16);contrail(16,14,46,8)}},
 hur:{d(){england();big('hur',CX,28);steps(W.ST,['A STEADY GUN PLATFORM','SENT AFTER BOMBERS','WEAK POINT: FUEL TANK'])}},
 spit:{d(){england();big('spit',CX,28);steps(W.ST,['BEST VIEW FOR THE PILOT','SENT AFTER FIGHTERS','SAME MERLIN ENGINE'])}},
 race:{d(){const st=W.ST;england();across('hur',19,14,3.4);across('spit',29,14,3.6,3);if(st>=1)lb('HURRICANE: 539 KM/H',CX,12.6,'#14161c');if(st>=2)lb('SPITFIRE: 589 KM/H',CX,36,'#d42a20');if(st>=3)lb('BOTH SHAKE BEFORE A STALL',CX,44.4,'#1f6fb5')}},
 chk5:{d(){england();war('hur',18,GY-3,14);war('spit',38,GY-3,14)}},
 end:{d(){field1918('evening');war('tri',18,GY-2.4,12);war('spit',36,GY-3,14);crew([4,10],.45)}}
};
const FIT={};const MOOD={end:'evening'};
