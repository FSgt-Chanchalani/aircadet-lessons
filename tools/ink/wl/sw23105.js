const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const CX=29,CY=28.5,GY=38.6;

function onApron(o,x=CX,s=.6){apron('day');bigSide(x,GY-5.6*s,s,o)}
function topA(o,a=0){birdApron();bigTop(CX,CY,.6,o,a)}
function tail(o){skyBG('day',.5,0);g.save();g.translate(CX+2,CY);g.scale(1.25,1.25);const e=o.elev||0,sh=e>0?'#ffffff':'#b9c0c8',bl=o.bal;
 P(AW,[[0,-2],[20,-3],[20,3],[0,2]],.45);P(AR,[[0,-.5],[20,-.7],[20,.7],[0,.5]],0);
 P(HC(o,'stab',AW),bl?[[2,-12.4],[8,-11.6],[8,11.6],[2,12.4],[2,10],[-2,10],[-2,-10],[2,-10]]:[[-2,-14],[8,-12.6],[8,12.6],[-2,14]],.45);
 P(HC(o,'elev',sh),bl?[[-7,-14],[2,-14],[2,-10],[-2,-10],[-2,10],[2,10],[2,14],[-7,14]]:[[-2,-14],[-7,-13.6],[-7,13.6],[-2,14]],.4);
 if(bl)for(const sd of[-1,1])P(HC(o,'bal',AR),[[-2,sd*10],[2,sd*10],[2,sd*14],[-2,sd*14]],.35);
 g.setLineDash([.8,.6]);L(DARK,.3,-2,-15,-2,15);g.setLineDash([]);
 if(o.trim!==undefined)P(HC(o,'trim',HI),[[-7,3],[-9.6,3],[-9.6,8],[-7,8]],.35);L(DARK,1,2,0,-8,0);
 const q=(T*.7)%1;for(let k=0;k<3;k++)al(1-q,()=>arrowR(-10-q*8,-6+k*6,-16-q*8,-6+k*6,'#1f6fb5',.45));g.restore();pill('HINGE',CX-.5,CY-20,'#14161c','#fff',1.3)}
const VIEWS={x:()=>{apron();return null}};const ROUTE=[];const ORDER=['x'];
const lab=(t,x,y,c='#d42a20')=>pill(t,x,y,c,'#fff',1.6);
const S={
 title:{d(){onApron({spin:0},CX+4);cad(13,40.4,.5,{mouth:'smile',look:[1,0],skin:CSK[3],hair:CHR[2],ph:1})}},
 why:{d(){const k=['ail','flap','elev','rud'][floor(T/1.6)%4];topA({hi:k,ailL:k=='ail'?1:0,ailR:k=='ail'?-1:0,flap:k=='flap'?1:0,elev:k=='elev'?1:0,rud:k=='rud'?.4*sin(T*3):0});lab(k=='ail'?'AILERONS':k=='flap'?'FLAPS':k=='elev'?'ELEVATOR':'RUDDER',CX,CY+17)}},
 tail:{d(){const st=W.ST;const hi=st<=1?['fin','stab']:st==2?'rud':'elev';onApron({hi,rud:st==2?.6*sin(T*2):0,elev:st==3?.4*sin(T*2):0,spin:0});lab(st<=1?'FIN AND TAILPLANE':st==2?'RUDDER: YAW':'ELEVATOR: PITCH',CX,GY+4)}},
 chk1:{d(){onApron({hi:['fin','stab','rud','elev'],rud:.5*sin(T*2),elev:.35*sin(T*2+1),spin:0})}},
 stab:{d(){const st=W.ST;skyBG('day',1,0);bigSide(CX,CY,.6,{hi:st<=1?'fin':'stab'},st<=1?0:.08*sin(T*3)*.5);const q=(T*.6)%1;for(let k=0;k<3;k++)al(1-q,()=>arrowR(CX-20+q*6,CY-8+k*3,CX-15+q*6,CY-8+k*3,'#1f6fb5',.5));lab(st<=1?'FIN: STOPS UNWANTED YAW':'TAILPLANE: STOPS UNWANTED PITCH',CX,CY+12,'#14161c')}},
 chk2:{d(){skyBG('day',1,0);bigSide(CX,CY,.6,{hi:['fin','stab']});const q=(T*.6)%1;for(let k=0;k<3;k++)al(1-q,()=>arrowR(CX-20+q*6,CY-8+k*3,CX-15+q*6,CY-8+k*3,'#1f6fb5',.5))}},
 rudder:{d(){const st=W.ST,r=st<=1?1:-1,u=min(1,(T%4)/1.5);skyBG('day',1,0);bigTop(CX,CY,.6,{hi:'rud',rud:-.5*r},.22*r*u);lab(st<=1?'RUDDER RIGHT: NOSE RIGHT':'RUDDER LEFT: NOSE LEFT',CX,CY+17)}},
 pedals:{d(){const st=W.ST,p=st<=1?-1:1;skyBG('day',1,0);pedals(CX,CY+7,.8,p);bigTop(CX,CY-7,.3,{rud:-p*.5},p*.3*min(1,(T%4)/1.5));lab(p<0?'LEFT PEDAL: NOSE LEFT':'RIGHT PEDAL: NOSE RIGHT',CX,CY+18.4,'#14161c')}},
 chk3:{d(){skyBG('day',1,0);bigTop(CX,CY,.6,{hi:'rud',rud:.5*sin(T*2)},-.12*sin(T*2-.6))}},
 elev:{d(){const st=W.ST,up=st<=1?1:-1;skyBG('day',1,1);bigSide(CX,CY,.6,{hi:'elev',elev:.45*up},.18*up);stick(CX-14,CY+11,.5,0,up);lab(up>0?'PULL BACK: CLIMB':'PUSH FORWARD: DESCEND',CX+5,CY+14)}},
 chk4:{d(){skyBG('day',1,1);const e=sin(T*1.4);bigSide(CX,CY,.6,{hi:'elev',elev:.4*e},.14*e)}},
 act:{d(){const st=W.ST;apron('day');const a=sin(T*2);cad(CX-8,40.4,.55,{mouth:'grin',look:[0,0],skin:CSK[1],hair:CHR[2],ph:0,R:[st>=2?6:8,-24+6*a]});bigSide(CX+10,22,.3,{elev:st>=2?.4*a:0,rud:.6*a});lab(st<=1?'LEFT ARM: RUDDER':'BOTH ARMS AT ONCE',CX,GY+4,'#14161c')}},
 wing:{d(){const st=W.ST;topA({hi:st<=1?'ail':'flap',ailL:st<=1?sin(T*2):0,ailR:st<=1?-sin(T*2):0,flap:st>=2?1:0});lab(st<=1?'AILERONS: NEAR THE TIPS':'FLAPS: NEAR THE FUSELAGE',CX,CY+17)}},
 chk5:{d(){const v=sin(T*2)>0?1:-1;topA({hi:'ail',ailL:v,ailR:-v})}},
 ail:{d(){const st=W.ST;skyBG('day',1,0);const ph=st<=1?min(1,(T%5)/2):st==2?1:1-min(1,(T%5)/2);bigFront(CX,CY,.6,.5*ph,{hi:'ail',ail:st==1?1:st==3?-1:0});stick(CX,CY+13,.5,st==1?1:st==3?-1:0,0);lab(st<=1?'STICK RIGHT: ROLL RIGHT':st==2?'STICK CENTRE: STAY BANKED':'OPPOSITE: BACK TO LEVEL',CX,CY-14,'#14161c')}},
 chk6:{d(){skyBG('day',1,0);const v=sin(T*1.2);bigFront(CX,CY,.6,.45*v,{hi:'ail',ail:cos(T*1.2)>0?1:-1})}},
 flaps:{d(){const st=W.ST;if(st<=1){skyBG('day',.6,1);bigSide(CX,CY,.6,{hi:'flap',flap:.7},-.06);lab('LIFT AND DRAG',CX,CY+12)}else{apron('day');const q=(T*.2)%1;bigSide(mix(18,34,min(1,q*1.4)),GY-3.4,.6,{flap:.7,hi:'flap'});lab('SHORTER, SAFER LANDING',CX,GY+4)}}},
 chk7:{d(){topA({hi:'flap',flap:1})}},
 trim:{d(){tail({hi:W.ST<=1?'trim':['trim','elev'],elev:.3*sin(T*1.2),trim:-.5});lab('TRIM TAB',CX-14,CY+14)}},
 chk8:{d(){tail({hi:'trim',elev:.3*sin(T*1.2),trim:-.5})}},
 bal:{d(){tail({hi:'bal',bal:1,elev:.3*sin(T*1.2)});lab('AHEAD OF THE HINGE',CX+2,CY+21)}},
 chk9:{d(){tail({hi:['bal','elev'],bal:1,elev:.3*sin(T*1.2)})}},
 colour:{d(){topA({cols:{ail:'#d42a20',flap:'#1f6fb5',elev:'#2f8a3a',rud:'#ff8a1a',stab:'#a9d8f2',wing:'#fff'},rud:.3*sin(T*2)});lab('AILERONS',CX+12,CY-17);lab('FLAPS',CX+12,CY-7.6,'#1f6fb5');lab('ELEVATOR',CX-8,CY+10,'#2f8a3a')}},
 end:{d(){apron('evening');const q=(W.E*.06)%1;bigSide(mix(16,50,q),GY-3.4-max(0,q-.4)*20,.5,{},max(0,q-.4)*.3)}}
};
const FIT={};const MOOD={end:'evening'};
