const se=()=>W.SE||0;const MBLU2='#1f6fb5',GOOD='#2fa24f';
function tableRoom(o={}){rangeRoom('day',{fl:38,targets:true,ty:8,mat:false,...o});if(o.who)o.who();/* the safety table behind the firing line */if(!o.notable){const r=o.tw||44;BX('#7a6a54',-14,24,r+14,2,.4);L(DARK,.8,-10,26,-10,40.4);L(DARK,.8,r-6,26,r-6,40.4)}}
function rcase(x,y,s,open,o={}){/* the rifle case lying on the table, arrow toward the targets */g.save();g.translate(x,y);g.scale(s,s);
 BX('#3c4148',-1,0,46,6,.45);if(open){P('#4a5058',[[-1,0],[45,0],[45,-1.2],[-1,-1.2]],.4);BX('#2a2e34',0,.6,44,4.8,0)}else{BX('#4a5058',-1,-1.4,46,1.6,.4);for(let k=0;k<2;k++)BX('#9aa3ad',10+k*22,-1.8,3,1,.2)}
 if(o.arrow!==false){arrowR(30,3,42,3,'#f2b81c',.6);txt('SAFE DIRECTION',20,3,1.3,'#f2b81c','center',700)}g.restore()}
function tick(x,y,on=1){O(on?GOOD:'#6d737b',x,y,1.3,.3);L('#fff',.45,x-.6,y,x-.1,y+.5,x+.7,y-.5)}
function label(s,x,y,px,py,c=DARK,z=1.7){L(c,.25,x,y,px,py);pill(s,x,y,c,'#fff',z)}
function crowd(xs,s=.7){xs.forEach((x,i)=>cad(x,40.4,s,{mouth:'smile',ph:i,skin:CSK[(i+1)%5],hair:CHR[(i+3)%5],long:i%2===1,look:[1,-.3]}))}
const RX=-1,RY=10,RS=1.15,RP=(lx,ly)=>[RX+lx*RS,RY+ly*RS];/* the close-up rifle and its parts */
/* each part: [local x, local y on the rifle, rifle hi key, label position offset] */
const PT={butt:[-.2,1.6,''],grip:[11.2,2.2,''],stock:[5,1.4,'stock'],sling:[8,5.4,''],trigger:[13.9,2.8,''],catch:[16.2,1.45,'catch'],bolt:[14.8,-1.3,'bolt'],pump:[-8,2,'pump'],front:[38.8,-2.8,''],rear:[15.8,-3,''],barrel:[29,0,''],muzzle:[39.5,0,''],feed:[18,-.9,''],chamber:[20.6,-.1,'']};
function ring(lx,ly,on=1){const p=RP(lx,ly),r=1.8+.3*sin(W.T*4);g.strokeStyle=YEL;g.lineWidth=.6;g.beginPath();g.arc(p[0],p[1],r,0,TAU);g.stroke();return p}
function sling(){g.strokeStyle='#2b3a55';g.lineWidth=.9;g.beginPath();const a=RP(3,4.6),b=RP(31,1.9);g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2,a[1]+6+sin(W.T*1.3)*.4,b[0],b[1]);g.stroke();const c=RP(31,1.6);O('#9aa3ad',c[0],c[1],.5,.2)}
function partTable(){BX('#7a6a54',-6,17.6,62,1.8,.4);BX('#2f5d3a',-2,16.4,54,1.2,.3);L(DARK,.8,-2,19.4,-2,40.4);L(DARK,.8,52,19.4,52,40.4)}
function partScene(keys,labs,o={}){tableRoom({close:true,notable:1});partTable();if(o.sling)sling();const hi=keys.map(k=>PT[k]&&PT[k][2]).find(x=>x)||'';rifle(RX,RY,RS,{bolt:o.bolt||'fwd',catchOn:true,pump:o.pump||'closed',hi});
 keys.forEach((k,i)=>{const t=PT[k];const lx=k==='pump'?28:t[0];const p=ring(lx,t[1]);const up=t[1]<0||o.up;const ly=up?p[1]-6:min(p[1]+7,22.5);const lxp=min(40,max(6,p[0]+(labs.length>1?(i?5:-5):0)));label(labs[i],lxp,ly,p[0],p[1]+(up?-2:2),i?LINE:DARK,1.9)})}
const S={
 title:{d(){tableRoom({lanes:1,who(){rso(46,.72,{mouth:'smile',L:[-8,-22]})}});rcase(-2,21,.9,true,{arrow:false});rifle(-1,22.6,.88,{bolt:'fwd',catchOn:true,pump:'closed'})}},
 why:{d(){tableRoom({who(){rso(46,.72,{L:[-8,-24]})}});rcase(-2,21,.9,true,{arrow:false});rifle(-1,22.6,.88,{catchOn:true});pill('KNOW HOW IT WORKS',16,2,LINE)}},
 butt:{d(){partScene(['butt'],['BUTT PLATE AND SPACERS'])}},
 grip:{d(){partScene(['grip'],['SMALL OF THE BUTT'])}},
 stock:{d(){partScene(['stock','pump'],['STOCK','FORE END'])}},
 sling:{d(){partScene(['sling'],['SLING AND SLING BRACKET'],{sling:1})}},
 trigger:{d(){partScene(['trigger'],['TRIGGER AND TRIGGER GUARD'])}},
 safety:{d(){partScene(['catch'],['SAFETY CATCH: ON'])}},
 bolt:{d(){const r=floor(W.T/2)%2;partScene(['bolt'],[r?'BOLT OPEN':'BOLT CLOSED'],{bolt:r?'rear':'fwd'})}},
 pump:{d(){const r=floor(W.T/2.4)%2;partScene(['pump'],['PUMP HANDLE'],{pump:r?'part':'closed'})}},
 sights:{d(){partScene(['rear','front'],['REAR SIGHT','FRONT SIGHT'],{up:1})}},
 barrel:{d(){partScene(['barrel','muzzle'],['BARREL AND BORE','MUZZLE'])}},
 feed:{d(){partScene(['feed','chamber'],['FEED TRACK','CHAMBER'],{bolt:'rear',up:1})}},
 q1:{d(){tableRoom({close:true,notable:1});partTable();rifle(RX,RY,RS,{catchOn:true});[['catch',1],['bolt',2],['grip',3]].forEach(([k,n])=>{const t=PT[k];const p=RP(t[0],t[1]);const st=W.ST;badge(n,p[0]+(n===2?0:0),p[1]+(t[1]<0?-4:4),st>=n?GOOD:LINE)})}},
 spec1:{d(){const st=W.ST;partScene(st>=4?['catch']:st>=3?['feed']:st>=2?['chamber']:['bolt'],[['STRAIGHT PULL-BOLT','0.177 CALIBRE','5-PELLET CLIP','CROSSBOLT SAFETY'][min(3,max(0,st-1))]],{up:1})}},
 spec2:{d(){const st=W.ST;const k=[['front'],['front'],['rear'],['stock'],['muzzle']][min(4,st)];partScene(k,[['GLOBE FRONT SIGHT','GLOBE FRONT SIGHT','PEEP REAR SIGHT','HARDWOOD STOCK','150.8 M/S'][min(4,st)]],{up:1})}},
 size:{d(){tableRoom({close:true,notable:1});partTable();rifle(RX,RY,RS,{catchOn:true});const a=RP(-.6,7),b=RP(45,7);L(DARK,.4,a[0],a[1],b[0],b[1]);L(DARK,.4,a[0],a[1]-1.5,a[0],a[1]+1.5);L(DARK,.4,b[0],b[1]-1.5,b[0],b[1]+1.5);pill('97.8 CM',(a[0]+b[0])/2,a[1]+5,DARK,'#fff',2.2);pill('2.5 KG',(a[0]+b[0])/2,-1,LINE,'#fff',2.2)}},
 law:{d(){tableRoom({who(){rso(46,.72,{L:[-8,-24]})}});rcase(-2,21,.9,true,{arrow:false});rifle(-1,22.6,.88,{catchOn:true});pill('TREAT IT AS A FIREARM',16,2,LINE)}},
 q2:{d(){tableRoom({tw:16,who(){crowd([4,10]);rso(26,.72,{L:[-7,-24]})}});BX('#f5f7f9',8,-10,22,12,.45);txt('QUICK CHECK',19,-4,3,K)}},
 end:{d(){tableRoom({cease:true});rcase(-2,21,.9,false);rcase(-2,13,.9,false,{arrow:false})}}
};
const FIT={butt:[1.9,27.5,8],grip:[1.9,27.5,8],stock:[1.9,27.5,8],sling:[1.9,27.5,8],trigger:[1.9,27.5,8],safety:[1.9,27.5,8],bolt:[1.9,27.5,8],pump:[1.9,27.5,8],sights:[1.9,27.5,8],barrel:[1.9,27.5,8],feed:[1.9,27.5,8],q1:[1.9,27.5,8],spec1:[1.9,27.5,8],spec2:[1.9,27.5,8],size:[1.9,27.5,8]};const MOOD={};
