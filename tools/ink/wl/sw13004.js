const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.5);
function theatre(dark=1){BX(lg(0,-20,0,40,dark?'#1c2333':'#ece4d3',dark?'#283044':'#ddd2bd'),-80,-60,240,101,0);BX(dark?'#2c261d':'#c9945e',-80,40.6,240,30,0);
 BX('#14161c',13,11,32,19,.4);BX('#f4f2ea',14,12,30,17,0);L('#5f6873',.6,29,30,29,40.6);/* projector beam */if(dark)al(.12+.03*sin(T*7),()=>P('#fff6d8',[[14,12],[44,12],[44,29],[14,29],[29,52]],0))}
function screen(f){g.save();g.beginPath();g.rect(14,12,30,17);g.clip();f();g.restore()}
function rows(){for(let r=0;r<2;r++)for(let i=0;i<6;i++){const x=12+i*6.4+r*3.2,y=46+r*3;back(x,y,.5,{skin:CSK[(i+r)%5],hair:CHR[(i+2*r)%5],long:(i+r)%2===1})}}
function sky1(){BX(lg(0,12,0,29,'#8fb4d0','#d8e6ee'),14,12,30,17,0)}
function film(kind){screen(()=>{sky1();const q=(T*.08)%1;if(kind==='early')war('bris',mix(12,48,q),20,8,0,1);else if(kind==='war'){war('lanc',mix(10,50,q),18,12,0,1);war('spit',mix(16,52,q),25,7,0,1)}else if(kind==='jets'){for(let k=0;k<4;k++)park('tutor',mix(12,50,q)+k*1.6,17+k*2.2,6)}else{war('tri',mix(12,48,q),20,7,0,1)}
 for(let k=0;k<6;k++){const x=(k*7+T*40)%30+14;al(.25,()=>L('#fff',.15,x,12,x,29))}})}
const VIEWS={x:()=>{theatre();rows();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){theatre();film('war');rows()}},
 why:{d(){theatre(1);screen(()=>{sky1();park('hornet',29,22,16)});rows()}},
 early:{d(){theatre();film('early');rows();lb('THE EARLY YEARS',29,9.6,'#d42a20')}},
 war:{d(){theatre();film('war');rows();lb('THE SECOND WORLD WAR',29,9.6,'#d42a20')}},
 jets:{d(){theatre();film('jets');rows();lb('JETS AND TODAY',29,9.6,'#d42a20')}},
 chk1:{d(){theatre(1);screen(()=>{sky1();txt('APRIL 1, 1924',29,20.6,2.4,'#14161c')});rows()}},
 how:{d(){const st=W.ST;theatre(1);if(st>=3)film('early');rows();lb(['','EVERYONE CAN SEE AND HEAR','WATCH THE WHOLE EPISODE','THEN ANSWER QUESTIONS'][st]||'GET READY',29,9.6,'#1f6fb5')}},
 now:{d(){theatre();film(['early','war','jets'][floor(T/6)%3]);rows()}},
 after:{d(){theatre(1);screen(()=>{BX('#f4f2ea',14,12,30,17,0);txt('?',29,21,6,'#1f6fb5')});rows()}},
 end:{d(){theatre();film('jets');rows()}}
};
const FIT={};const MOOD={};
