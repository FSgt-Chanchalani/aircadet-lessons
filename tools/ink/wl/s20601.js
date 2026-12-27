const se=()=>W.SE||0;const MBLU2='#1f6fb5',GOOD='#2fa24f';
function tableRoom(o={}){rangeRoom('day',{fl:38,targets:true,ty:8,mat:false,...o});if(o.who)o.who();/* the safety table behind the firing line */if(!o.notable){const r=o.tw||44;BX('#7a6a54',-14,24,r+14,2,.4);L(DARK,.8,-10,26,-10,40.4);L(DARK,.8,r-6,26,r-6,40.4)}}
function rcase(x,y,s,open,o={}){/* the rifle case lying on the table, arrow toward the targets */g.save();g.translate(x,y);g.scale(s,s);
 BX('#3c4148',-1,0,46,6,.45);if(open){P('#4a5058',[[-1,0],[45,0],[45,-1.2],[-1,-1.2]],.4);BX('#2a2e34',0,.6,44,4.8,0)}else{BX('#4a5058',-1,-1.4,46,1.6,.4);for(let k=0;k<2;k++)BX('#9aa3ad',10+k*22,-1.8,3,1,.2)}
 if(o.arrow!==false){arrowR(30,3,42,3,'#f2b81c',.6);txt('SAFE DIRECTION',20,3,1.3,'#f2b81c','center',700)}g.restore()}
function tick(x,y,on=1){O(on?GOOD:'#6d737b',x,y,1.3,.3);L('#fff',.45,x-.6,y,x-.1,y+.5,x+.7,y-.5)}
function label(s,x,y,px,py,c=DARK,z=1.7){L(c,.25,x,y,px,py);pill(s,x,y,c,'#fff',z)}
function crowd(xs,s=.7){xs.forEach((x,i)=>cad(x,40.4,s,{mouth:'smile',ph:i,skin:CSK[(i+1)%5],hair:CHR[(i+3)%5],long:i%2===1,look:[1,-.3]}))}
const RX=-1,RY=10,RS=1.15,RP=(lx,ly)=>[RX+lx*RS,RY+ly*RS];/* the close-up rifle and its parts */
function lane(o={}){rangeRoom('day',{fl:31,...o})}
function prn(o={}){prone(19,40.4,1.12,o)}
function rifleMat(){rifle(16,38.2,.5,{bolt:'rear',pump:'part',catchOn:true})}
function cmdB(t){rso(-9,.74,{mouth:floor(W.T*2.4)%2?'talk':'smile',R:[8,-24]});bubble(t,-9,6,2)}
const S0={
 case:{d(){const st=W.ST;tableRoom({close:true});const open=st>=2,out=st>=7;rcase(-2,22,1.1,open);
  const r={bolt:st>=3?'rear':'fwd',catchOn:true,pump:st>=5?'part':'closed',rod:st>=6&&st<8,hi:['','','','bolt','catch','pump','',''][min(7,st)]};const ry=out?10-min(1,se()/1.2)*2:22.8;if(open)rifle(-1,ry,1.08,r);
  if(st===6){const q=min(1,(se()%2.4)/1.6);L('#d6d0c4',.6,44-q*4,ry,48,ry)}if(st===8)al(min(1,se()),()=>{L('#d6d0c4',.6,44,ry-3,50,ry-6);L(LINE,1,50,ry-7.8,50,ry-4.2)});
  const L8=['PLACE THE CASE ON A FLAT SURFACE','OPEN THE CASE','COCK THE ACTION, BOLT TO THE REAR','CONFIRM THE SAFETY CATCH IS ON','PUMPING LEVER PARTIALLY OPEN','SLIDE THE SAFETY ROD TOWARD THE BOLT','REMOVE THE RIFLE FROM THE CASE','REMOVE THE SAFETY ROD ON THE FIRING LINE'];if(st>0){badge(st,2,34);pill(L8[st-1],22,34,DARK,'#fff',1.7)}}},
 catch:{d(){tableRoom({close:true,notable:1});/* the cross-bolt safety catch seen from below the trigger guard: ON pushed right, OFF pushed left with red showing */
  [[10,'ON: PUSHED RIGHT, NO RED',true],[33,'OFF: PUSHED LEFT, RED SHOWS',false]].forEach(([x,lab,on])=>{BX('#f5f7f9',x-10,-4,20,24,.4);BX(DARK,x-7,4,14,6,.4);const dx=on?2.6:-2.6;BX('#9aa3ad',x-6+dx,5.6,12,2.8,.3);if(!on)BX(LINE,x+4.4+dx-1.6,5.6,1.6,2.8,0);
   g.strokeStyle=K;g.lineWidth=.5;g.beginPath();g.arc(x,10,4,0,PI);g.stroke();L(K,.6,x,10,x-.6,13.4);arrowR(x+(on?-4:4),1,x+(on?4:-4),1,on?GOOD:LINE,.6);pill(lab,x,17,on?GOOD:LINE,'#fff',1.4)});
  pill('LOCKS THE TRIGGER',21.5,30,DARK)}},
 rod:{d(){tableRoom({close:true,notable:1});rifle(RX,RY,RS,{bolt:'rear',catchOn:true,pump:'part',rod:true});/* the rod by itself, big */L('#d6d0c4',1,4,26,40,26);L(LINE,1.6,40,22.6,40,29.4);BX(LINE,3,25.4,2.4,1.2,0);
  label('A T-SHAPED ROD',24,31.6,24,26.6);const p=RP(17.6+.5,-.9);label('RED TIP IN THE FEED TRACK',p[0]-8,p[1]-7,p[0],p[1],LINE)}},
 isp:{d(){const st=W.ST;tableRoom({close:true,notable:1});rifle(RX,RY,RS,{bolt:st>=1?'rear':'fwd',catchOn:true,pump:st>=3?'part':'closed',rod:st>=4,hi:['','bolt','catch','pump',''][min(4,st)]});
  ['BOLT FULLY TO THE REAR','SAFETY CATCH ON','PUMP LEVER PARTIALLY OPEN','SAFETY ROD IN THE BARREL'].forEach((s,i)=>{if(st>i){tick(2,26+i*3.4);txt(s,4.6,26.1+i*3.4,1.7,st===i+1?LINE:DARK,'left',700)}})}}
};
const S={
 title:{d(){lane({lanes:1,hits:floor(W.T/2)%6});prn({mouth:'smile'});rso(-9,.74,{mouth:'smile'})}},
 why:{d(){lane({lanes:1,hits:3});prn({mouth:'grin'});rso(-9,.74,{mouth:'smile'});pill('KEEP YOUR SKILLS SHARP',20,8,GOOD,'#fff',2)}},
 acts:{d(){const st=W.ST;tableRoom({who(){rso(46,.72,{L:[-8,-24]})}});rcase(-2,21,.9,true,{arrow:false});rifle(-1,22.6,.88,{catchOn:true});const A=['ASSUME IT IS LOADED','CONTROL THE MUZZLE','TRIGGER FINGER OFF','SEE THAT IT IS SAFE'];if(st>0){badge(st,4,4);pill(A[min(3,st-1)],18,4,LINE,'#fff',1.8)}}},
 case1:{d(){S0.case.d()}},
 case2:{d(){const s0=W.ST;W.ST=s0+4;try{S0.case.d()}finally{W.ST=s0}}},
 catch:S0.catch,rod:S0.rod,isp:S0.isp,
 q1:{d(){tableRoom({tw:16,who(){crowd([4,10]);rso(26,.72,{L:[-7,-24]})}});BX('#f5f7f9',8,-10,22,12,.45);txt('QUICK CHECK',19,-4,3,K)}},
 cmd:{d(){lane({lanes:1});cmdB('COVER OFF');prn({mouth:'flat'})}},
 grit:{d(){const st=W.ST;lane({lanes:1});cmdB('G.R.I.T.');prn({mouth:'flat'});const G=['GROUP: THE RELAY','RANGE: THE DISTANCE','INDICATION: ROUNDS','TYPE: GROUPING'];if(st>0)pill(G[min(3,st-1)],22,14,DARK,'#fff',1.8)}},
 load:{d(){const st=W.ST;lane({lanes:1});cmdB('LOAD');prn({mouth:'flat',r:{bolt:st>=4?'fwd':'rear',catchOn:true,pump:st===3?'open':'closed'}})}},
 fire:{d(){lane({lanes:1,hits:floor(W.T/1.6)%6});cmdB('FIRE');prn({mouth:'flat',r:{bolt:'fwd',catchOn:false,pump:'closed'}})}},
 rules:{d(){lane();crowd([9,21],.7);rso(-6,.74,{mouth:'talk'});pill('ALWAYS POINTED DOWN RANGE',18,4,LINE,'#fff',1.9)}},
 cease:{d(){lane({lanes:1,cease:true});cmdB('CEASE FIRE');prn({mouth:'o'})}},
 clear:{d(){lane({cease:true,lanes:1});rifleMat();crowd([9],.72);rso(-6,.74,{mouth:'talk',L:[-7,-24]})}},
 q2:{d(){lane();BX('#f5f7f9',14,-12,22,11,.45);txt('QUICK CHECK',25,-6.4,3,K);crowd([9,21],.72);rso(-6,.74,{L:[-7,-24]})}},
 pick:{d(){lane({targets:false});const T=['STAR','BEACH BALL','NUMBER BLOCK','CARDS'];T.forEach((t,i)=>{const x=6+i*9,on=floor(W.T/1.5)%4===i;BX(on?'#fff':'#f6f4ee',x-3.6,-6,7.2,9,.4);txt(t,x,5,1.2,on?LINE:DARK,'center',700);O(null,x,-1.6,2.2,.35)});rso(-8,.74,{mouth:'talk',R:[8,-24]})}},
 run:{d(){lane({lanes:1,hits:floor(W.T/1.4)%6});prn({mouth:'flat'});rso(-9,.74,{mouth:'smile'})}},
 after:{d(){lane({cease:true});BX('#f6f4ee',8,-8,14,16,.45);O(null,15,0,5,.4);O(null,15,0,3,.35);O(K,15,0,1,0);[[14,-1],[16,1],[15.4,.4]].forEach(([x,y])=>O('#e8e0c8',x,y,.35,.12));crowd([26],.72,{look:[-1,-.3]});rso(-8,.74,{mouth:'smile'})}},
 end:{d(){lane({cease:true,lanes:1,hits:5});rifleMat();crowd([9,21],.7);rso(-9,.74,{mouth:'smile'})}}
};
const FIT={};const MOOD={};
