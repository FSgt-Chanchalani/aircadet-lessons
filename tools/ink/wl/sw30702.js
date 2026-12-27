const DEFFIT=[1.75,26,26];const TAGCOL=[31,3,4.2];
const VIEWS={
 gate:(d,st)=>{outdoors('day');square(-10,60);bus(-26,40.4);gate(28);flag(46,40.4,24,'ca');const q=(T*.08)%1;[0,1].forEach(i=>cad(2+i*8+q*8,40.4,.56,{walk:T*4+i,look:[1,0],mouth:'grin',L:[-4,-14],ph:i,skin:CSK[i+1],hair:CHR[i+2],long:i===1}));return [[24,10],[38,4],[12,12],[30,16],[40,12]]},
 square:(d,st)=>{outdoors('day');square();hut(-6,30,14);flag(24,40.4,26,'ca');[5,16,33,44].forEach((x,i)=>cad(x,40.4,.6,{look:[0,0],mouth:'flat',ph:i,skin:CSK[i%5],hair:CHR[(i+1)%5],long:i%2===0}));return [[12,16],[36,16],[12,21],[36,21],[30,8]]},
 barracks:(d,st)=>{outdoors('day');hut(4,40.4,20,'BARRACKS');hut(28,40.4,18);[14,22].forEach((x,i)=>cad(x+((T*.5)%1)*0,40.4,.56,{look:[1,0],mouth:'grin',L:[-4,-14],ph:i,skin:CSK[i+1],hair:CHR[i+2],long:i===1}));BX('#3a5a8a',17,34,3,3,.3);return [[14,18],[37,18],[14,23],[37,23],[26,14]]},
 air:(d,st)=>{outdoors('day');P('#a8a090',[[-20,34],[70,34],[70,38],[-20,38]],0);for(let k=0;k<8;k++)BX('#fff',-14+k*10,35.6,4,.6,0);const q=(T*.07)%1;gliderS(46-q*44,8+q*20,1,.08);windsock(44,40.4);cad(8,40.4,.58,{look:[1,-.6],mouth:'grin',R:[6,-30],ph:1,skin:CSK[2],hair:CHR[1]});return [[28,20],[28,25],[18,15],[38,15],[30,30]]},
 sports:(d,st)=>{outdoors('day');g.save();g.translate(39,40.4);g.scale(1.4,1.4);g.translate(-39,-40.4);goal(34,40.4);g.restore();const q=(T*.25)%1;ball(10+q*26,38-sin(q*PI)*8);[6,22].forEach((x,i)=>cad(x+sin(T+i)*2,40.4,.6,{walk:T*6+i,look:[1,0],mouth:'grin',ph:i,skin:CSK[i*2],hair:CHR[i+1],c:'#7a8590'}));return [[30,16],[30,21],[40,26],[14,16],[24,26]]},
 range:(d,st)=>{outdoors('day');BX('#cfc6b4',-10,24,60,16.6,.4);P('#7a6a54',[[-12,24],[22,18],[52,24]],.4);[30,38].forEach(x=>target(x,38));BX('#2f5d3a',2,38.6,18,1.4,.3);cad(4,40.4,.6,{c:OFF,look:[1,0],mouth:'talk',R:[8,-22],ph:3});return [[34,20],[34,15],[14,12],[24,10],[14,17]]},
 band:(d,st)=>{outdoors('day');square();[10,19,28,37].forEach((x,i)=>{cad(x,40.4,.58,{look:[1,0],mouth:i%2?'o':'smile',ph:i,skin:CSK[i%5],hair:CHR[(i+2)%5],L:[3,-18],R:[5,-18]});if(i%2===0)drum(x+3,27+sin(T*6+i)*.3,.9);else{L('#d8b23a',.8,x+2,22,x+8,20);O('#d8b23a',x+8.6,20,1.4,.3)}});for(let k=0;k<3;k++){const q=(T*.6+k/3)%1;al(1-q,()=>txt('\u266a',20+k*8,10-q*8,2.4,'#1d3f7a'))}return [[24,12],[24,7],[12,14],[36,14],[24,2]]},
 survival:(d,st)=>{outdoors('evening');tent(30,40.4,1.2);fire(16);[8,22].forEach((x,i)=>cad(x,40.4,.56,{look:[i?-1:1,0],mouth:'smile',ph:i,skin:CSK[i+2],hair:CHR[i],long:i===1}));return [[36,22],[36,27],[16,24],[24,18],[16,29]]},
 map:(d,st)=>{outdoors('day');signpost(18,['WHITEHORSE','ALBERT HEAD','PENHOLD','TRENTON','BAGOTVILLE','GREENWOOD']);cad(32,40.4,.6,{look:[-1,-.3],mouth:'smile',R:[-6,-26],ph:2,skin:CSK[1],hair:CHR[3]});return [[38,-8],[38,-3],[38,2],[38,7],[38,12]]},
 night:(d,st)=>{outdoors('night');hut(4,40.4,20);flag(36,40.4,22,'ca',.3);return [[24,10],[24,15],[24,20],[24,25],[24,5]]}
};
const ROUTE=[['fitness|sport|athlet','sports'],['music|band|pipe|drum|musician','band'],['marksman|rifle|range','range'],['aviation|glid|pilot|flight|aerospace|power|scholarship|wings|airport|aircraft','air'],['survival','survival'],['leadership|ceremonial|drill|instructor','square'],['where|centres|locations|training centre','map'],['barrack|life at|two weeks|three weeks|six weeks|first summer','barracks'],['prerequisite|apply|application|consent|paperwork|form','gate']];
const ORDER=['gate','square','barracks','air','sports','band'];
const S={
 title:{d(){VIEWS.gate({},0)}},
 end:{d(){outdoors('evening');square();flag(24,40.4,26,'ca',.6);squadMarch(4,6,.54,0)}}
};
const FIT={};const MOOD={end:'evening'};
