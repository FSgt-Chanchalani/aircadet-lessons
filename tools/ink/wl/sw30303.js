const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
function lake(m='day'){const ev=m==='evening';BX(lg(0,-20,0,30,ev?'#f2b880':'#7fc4f0',ev?'#f7d9a8':'#d6eefb'),-80,-60,240,92,0);mountain(22,30,24,14,'#8a9aa8');mountain(40,30,20,11,'#7d8d9c');
 BX(lg(0,30,0,40,ev?'#e8a070':'#5aa8e6','#3f8fc8'),-80,30,240,11,0);g.save();g.beginPath();g.rect(-80,30,240,11);g.clip();g.translate(0,60);g.scale(1,-1);g.globalAlpha=.35;mountain(22,30,24,14,'#8a9aa8');mountain(40,30,20,11,'#7d8d9c');g.restore();for(let k=0;k<8;k++){const x=((k*9+T*1.5)%60)-5,y=31+(k%5)*2;L('rgba(255,255,255,.6)',.25,x,y,x+3,y)}
 P('#7fae5e',[[-80,40.4],[160,40.4],[160,70],[-80,70]],0);P('#8a8f86',[[8,40.4],[11,37],[17,36.4],[20,40.4]],.4)}
function sitter(o={}){cad(14,38.2,.34,{mouth:o.mouth||'smile',look:o.look||[1,.2],skin:CSK[2],hair:CHR[1],ph:0,R:[6,-14],L:[-2,-14]});RR('#fff',13.6,33.4,3.2,2.2,.3,.25);if(o.ticks)for(let k=0;k<3;k++){L('#2fa24f',.25,14.2,33.9+k*.6,14.5,34.2+k*.6);L('#2fa24f',.25,14.5,34.2+k*.6,15.2,33.6+k*.6)}}
function rubric(x,y,t1,t2,ticks){RR('#fff',x-6,y-5,12,10,.6,.4);txt(t1,x,y-3.4,1,'#1d3f7a');txt(t2,x,y-2,1,'#1d3f7a');for(let k=0;k<4;k++){L('rgba(20,22,28,.3)',.2,x-5,y+k*1.6,x+5,y+k*1.6);for(let c=0;c<4;c++)BX(k<ticks&&c===(k+1)%4?'#2fa24f':'#fff',x-4+c*2.6,y+k*1.6-.5,1,1,.15)}}
const VIEWS={x:()=>{lake();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){lake();sitter()}},
 why:{d(){lake();sitter({ticks:1});lb('SEE WHERE TO GROW',32,16,'#2f8a3a')}},
 reflect:{d(){lake();sitter({look:[1,.6]});lb('REFLECTION',32,34,'#1f6fb5')}},
 assess:{d(){lake();sitter({ticks:1,look:[0,1]});rubric(34,22,'SELF-','ASSESSMENT',3)}},
 first:{d(){const st=W.ST;lake();sitter({ticks:st>=2,look:st>=2?[0,1]:[1,.6]});lb(st>=2?'THEN: SELF-ASSESS':'FIRST: REFLECT',32,18,st>=2?'#2f8a3a':'#1f6fb5')}},
 q1:{d(){lake();sitter()}},
 base:{d(){lake();L('#8a6a3a',.6,30,40.4,30,32);RR('#2f8a3a',26,28,8,4,.5,.35);txt('YOU ARE HERE',30,30,1.1,'#fff');sitter()}},
 rubrics:{d(){const st=W.ST;lake();sitter({ticks:1,look:[0,1]});rubric(28,22,'CORE','LEADERSHIP',st>=2?4:1);rubric(41,22,'TEAM','DYNAMICS',st>=2?3:0);if(st>=3){O('#fff',22,13.6,2,.3);L(DARK,.3,22,13.6,22,12);txt('8 MIN',22,17,1.1,'#14161c')}}},
 q2:{d(){lake();rubric(28,22,'CORE','LEADERSHIP',4);rubric(41,22,'TEAM','DYNAMICS',3)}},
 fb:{d(){lake();sitter({ticks:1});cad(24,40.4,.34,{mouth:'talk',look:[-1,0],skin:CSK[4],hair:CHR[3],ph:1,R:[7,-22]});lb('A SECOND EYE',30,16,'#1f6fb5')}},
 help:{d(){lake();P('#8a8f86',[[26,40.4],[28,33],[36,32],[38,40.4]],.4);cad(32,32.6,.3,{mouth:'grin',look:[-1,0],skin:CSK[4],hair:CHR[3],ph:1,L:[-6,-8]});cad(26,40.4,.3,{mouth:'smile',look:[1,-.5],skin:CSK[2],hair:CHR[1],ph:0,R:[6,-14]});lb('A SECOND PAIR OF HANDS',30,16,'#2f8a3a')}},
 goals:{d(){const st=W.ST;lake();flagAt(21,17,'#d42a20');if(st>=2)flagAt(39.6,20,'#1f6fb5');lb('PERSONAL: PACER',18,24,'#d42a20');if(st>=2)lb('PROFESSIONAL: INSTRUCTING',38,26,'#1f6fb5');sitter()}},
 talk:{d(){lake();for(let i=0;i<5;i++){const a=i*TAU/5+PI/2,x=28+cos(a)*9,y=33+sin(a)*2.4;cad(x,y+7,.28,{mouth:i===floor(T/2)%5?'talk':'smile',look:[-cos(a)*.6,0],skin:CSK[i%5],hair:CHR[(i+2)%5],long:i%2===1,ph:i})}}},
 q3:{d(){lake();sitter()}},
 end:{d(){lake('evening');sitter({mouth:'grin'})}}
};
const FIT={};const MOOD={end:'evening'};
