const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const GX=29,GY=24,GR=12;
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.5);
function G(o={},lon0){room();stand(GX,GY,GR);globe(GX,GY,GR,lon0??(-80+T*6),o)}
const TRN=[44.1,-77.5];
const VIEWS={x:()=>{G();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){G({mark:TRN})}},
 why:{d(){room();chart(12,18,32,20,{routes:'gc'});pill('EVERY FLIGHT PLAN STARTS HERE',28,42.5,'#14161c','#fff',1.4)}},
 mer:{d(){const st=W.ST;G({prime:st>=2,date:st>=3},st>=3?-150:st>=2?-20:-80+T*6);lb(st<=1?'POLE TO POLE':st==2?'0°: GREENWICH':'180°: DATE LINE',GX,GY+GR+6.4,st==2?'#d42a20':st==3?'#8a3fc0':'#14161c')}},
 dms:{d(){room();BX('#f6f1e2',12,14,32,24,.45);for(let i=0;i<=6;i++){L('rgba(31,79,168,.4)',.2,12+i*32/6,14,12+i*32/6,38)}L('#d42a20',.5,12,26,44,26);lb('1° = 60′',22,32,'#1f6fb5');lb("1′ = 60″",36,32,'#1f6fb5')}},
 lat:{d(){const st=W.ST;G({equator:st>=1},-80);lb(st<=1?'EQUATOR: 0°':st==2?'PARALLEL CIRCLES':'UP TO 90° N AND S',GX,GY+GR+6.4,'#b8860b')}},
 mnem:{d(){const st=W.ST;room();if(st<=1){for(let i=0;i<6;i++)L('#8a6a3a',.6,20,14+i*4,36,14+i*4);L('#8a6a3a',.8,20,12,20,38);L('#8a6a3a',.8,36,12,36,38);lb('LAT IS FLAT: A LADDER',28,42,'#b8860b')}else{const a=.4*sin(T*1.4);L('#8a6a3a',.8,16,10,40,10);g.save();g.translate(28,10);g.rotate(a);L('#8a6a3a',.4,-4,0,-4,22);L('#8a6a3a',.4,4,0,4,22);BX('#c9a06a',-5,22,10,1.6,.35);g.restore();lb('LONGITUDE IS LONG: A SWING',28,42,'#1f6fb5')}}},
 coord:{d(){room();const c=chart(12,14,32,24,{mark:TRN});lb('WHERE THE LINES CROSS',28,42,'#d42a20')}},
 trenton:{d(){const st=W.ST;room();chart(12,14,32,24,{mark:TRN});lb('TRENTON',27,22,'#d42a20');if(st>=1)lb('44°07′ N',20,41,'#14161c');if(st>=2)lb('77°32′ W',36,41,'#14161c')}},
 time:{d(){const st=W.ST;G({night:T*20},-80+T*20);lb(st<=1?'24 H = 360°':st==2?'1 H = 15°':'1° = 4 MINUTES',GX,GY+GR+6.4,'#1f6fb5')}},
 utc:{d(){const st=W.ST;G({prime:1},0);zclock(15,15,3,12,'UTC','#d42a20');if(st>=2)zclock(43,15,3,13,'EAST: AHEAD','#2f8a3a');if(st>=3)zclock(43,32,3,7,'WEST: BEHIND','#1f6fb5')}},
 zones:{d(){const st=W.ST;G({zones:1},-80+T*4);lb(st<=1?'24 ZONES, 15° WIDE':st==2?'WEST: BACK 1 H':'NEWFOUNDLAND: ½ HOUR',GX,GY+GR+6.4,'#b8860b')}},
 chk1:{d(){G({prime:1,equator:1})}},
 gc:{d(){const st=W.ST;G({equator:st>=2},-60);const pts=[];for(let la=-90;la<=90;la+=5)pts.push([la,-60]);gline(GX,GY,GR,pts,-60,'#d42a20',.8);lb(st>=2?'THE EQUATOR IS ONE':'TWO EQUAL HALVES',GX,GY+GR+6.4,'#d42a20')}},
 short:{d(){const lon0=-40;G({},lon0);gline(GX,GY,GR,gcPts([45,-75],[51.5,0]),lon0,'#d42a20',.8);lb('THE SHORTER ARC',GX,GY+GR+6.4,'#d42a20')}},
 rhumb:{d(){const lon0=-40;G({},lon0);gline(GX,GY,GR,rlPts([45,-75],[51.5,0]),lon0,'#1f6fb5',.8,[1,.6]);lb('SAME ANGLE TO EVERY MERIDIAN',GX,GY+GR+6.4,'#1f6fb5')}},
 compare:{d(){room();chart(12,14,32,24,{routes:1});lb('GREAT CIRCLE: SHORTER',22,41,'#d42a20');lb('RHUMB LINE: ONE HEADING',36,44.4,'#1f6fb5')}},
 chk2:{d(){room();chart(12,14,32,24,{routes:1})}},
 dir:{d(){const st=W.ST;room();const h=[0,0,90,180,270][st]+(st?0:(T*20)%360);rose(29,26,11,h);lb(String([0,0,90,180,270][st]).padStart(3,'0')+'°',29,41,'#d42a20')}},
 hdg:{d(){room();const h=60+20*sin(T*.5);rose(29,26,11,h);lb('TRUE HEADING '+String(Math.round(h)).padStart(3,'0')+'°',29,41,'#d42a20')}},
 brg:{d(){room();rose(29,26,11,null,130);BX('#5f6873',39,34,2,4,.3);lb('BEARING 130°',29,41,'#1f6fb5')}},
 chk3:{d(){room();rose(29,26,11,60,130)}},
 act:{d(){const st=W.ST;room();rose(29,26,11,st<=2?45:null,st>=3?210:undefined);lb(['','MAGNETIC NORTH','SECTION 1: HEADINGS','TRUE NORTH','SECTION 2: BEARINGS'][st]||'TAKE HEADINGS',29,41,'#14161c')}},
 end:{d(){G({mark:TRN,night:T*20})}}
};
const FIT={};const MOOD={};
