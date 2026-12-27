const LIFE={mood:'day'};
function pair(xm=14,xc=24,o={}){cad(xm,40.4,.82,{look:[1,0],mouth:o.mm||'talk',R:o.R||[7,-20],ph:1,skin:CSK[1],hair:CHR[2],pl4:true});cad(xc,40.4,.68,{look:[-1,0],mouth:o.cm||'smile',L:o.L,ph:2,skin:CSK[3],hair:CHR[0],long:true})}
const S={
 title:{d(){hall('day');pair(18,28,{R:[3,-12],mm:'smile'});pill('MENTOR',18,-9,'#1f6fb5');pill('MENTEE',28,-9,'#1f8a3a');crew([40,46],.6,{look:[-1,0]})}},
 what:{d(){const st=W.ST;hall('day');pair(16,28);if(st>=1)pill('SHARES EXPERIENCE',16,-9,'#1f6fb5');if(st>=2)pill('LEARNS AND GROWS',30,-3,'#1f8a3a')}},
 fb:{d(){hall('day');const k=floor(W.T/2.5)%2;pair(16,28,{R:[4,-14],mm:k?'smile':'talk',cm:k?'talk':'smile'});bubble(k?'THAT HELPED ME':'TRY IT THIS WAY',k?28:16,10,2)}},
 talk:{d(){hall('eve');[8,16,24,32,40].forEach((x,i)=>cad(x,40.4,.62,{mouth:floor(W.T/2)%5===i?'talk':'smile',look:[i<2?1:-1,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===0,ph:i}))}}
};
