const LIFE={mood:'day'};
function pair(xa,xb,oa={},ob={}){cad(xa,40.4,.78,{look:[1,0],mouth:'talk',ph:1,skin:CSK[0],hair:CHR[1],...oa});cad(xb,40.4,.78,{look:[-1,0],mouth:'smile',ph:2,skin:CSK[3],hair:CHR[0],long:true,...ob})}
const S={
 title:{d(){hall('day');pair(14,30);bubble('I HAVE AN IDEA',12,8,2);bubble('TELL ME MORE',32,4,2);crew([-1,44],.6)}},
 nv:{d(){const st=W.ST;hall('day');pair(14,30,{mouth:'smile',R:st>=3?[8,-26]:undefined},{mouth:'smile',L:[-3,-14]});if(st>=1){g.setLineDash([1,.8]);L('#1f6fb5',.4,15.5,14.6,28.5,14.6);g.setLineDash([])}const L4=['EYE CONTACT','FACE THEM, LEAN IN','GESTURES','FACIAL EXPRESSION'];if(st>0)pill(L4[min(3,st-1)],22,2,DARK)}},
 srr:{d(){const st=W.ST;hall('day');pair(10,34);if(st>=1){const q=(W.T*.6)%1;arrowR(14,10,14+q*16,10,'#1f6fb5',.6);pill('SEND',18,4,'#1f6fb5')}if(st>=2)pill('RECEIVE',30,4,'#1f8a3a');if(st>=3){const q=(W.T*.6)%1;arrowR(30,16,30-q*16,16,'#d42a20',.6);pill('RESPOND',22,22,'#d42a20')}}},
 styles:{d(){const st=W.ST;hall('day');const P3=[['AGGRESSIVE','#d42a20',{mouth:'o',brow:'up',R:[8,-30]}],['PASSIVE','#8a8f98',{mouth:'flat',look:[0,1]}],['ASSERTIVE','#1f8a3a',{mouth:'talk',R:[6,-18]}]];P3.forEach(([s,c,o],i)=>{const x=3+i*15,on=st===0||st>i;al(on?1:.3,()=>{cad(x,40.4,.56,{look:[1,0],ph:i,skin:CSK[i],hair:CHR[i+1],...o});cad(x+6.6,40.4,.56,{look:[-1,0],mouth:'smile',ph:i+3,skin:CSK[i+2],hair:CHR[i]});if(st>i)pill(s,x+3,6,c,'#fff',1.8)})})}},
 istat:{d(){const st=W.ST;hall('day');pair(14,30,{mouth:'talk',R:[3,-22]});const I4=['I\u2019D LIKE…','I\u2019D APPRECIATE…','I THINK…','I FEEL…'];bubble(I4[min(3,max(0,st-1))],12,6,2.2)}},
 body:{d(){const st=W.ST;hall('day');pair(14,30,{mouth:'smile',R:[6,-18],L:[-6,-18]});const B=['GOOD EYE CONTACT','UPRIGHT','OPEN GESTURES','CALM, CLEAR VOICE'];if(st>0)pill(B[min(3,st-1)],22,2,'#1f8a3a')}},
 listen:{d(){const st=W.ST;hall('day');const n=sin(W.T*3)*1.2;pair(12,30,{mouth:'talk'},{mouth:'smile',look:[-1,n*.2]});bubble('SO YOU MEAN…',32,4,2);if(st>=1)pill('REPEAT IT BACK',22,22,'#1f6fb5')}}
};
