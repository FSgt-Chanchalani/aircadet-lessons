const FIT={};const MOOD={end:'evening'};
function poppy(x,y,s){g.save();g.translate(x,y);g.scale(s,s);for(let k=0;k<4;k++){g.save();g.rotate(k*PI/2+.3);O('#d42a20',0,-2,2.2,.3);g.restore()}O('#14161c',0,0,1.1,0);g.restore()}
function sc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
const S={
 title:{d(){sc('WE REMEMBER',()=>poppy(24,1,1.6+.05*sin(W.T*2)))}},
 guns:{d(){sc('11:00, 11 NOVEMBER 1918',()=>{O(null,24,1,6,.45);bline(MK[0],.5,24,1,24,-3.6);bline(MK[0],.5,24,1,24+cos(-PI/2)*3,1+sin(-PI/2)*3);btxt('11',24,-3.2,1.4,MK[1])})}},
 silence:{d(){sc('TWO MINUTES OF SILENCE',()=>poppy(24,1,1.5))}},
 rename:{d(){sc('REMEMBRANCE DAY',()=>{poppy(24,1,1.4);btxt('NOVEMBER 11',24,8,2,MK[0])})}},
 dday:{d(){sc('JUNE 6, 1944',()=>{['UTAH','OMAHA','GOLD','JUNO','SWORD'].forEach((b,i)=>{const x=10+i*7;BX(b==='JUNO'?'#ffcf24':null,x-3,-2,6,4,.35);btxt(b,x,0,1.2,b==='JUNO'?MK[1]:MK[0])})})}},
 beach:{d(){sc('ONE CANADIAN BEACH: JUNO',()=>{['UTAH','OMAHA','GOLD','JUNO','SWORD'].forEach((b,i)=>{const x=10+i*7;BX(b==='JUNO'?'#ffcf24':null,x-3,-2,6,4,.35);btxt(b,x,0,1.2,b==='JUNO'?MK[1]:MK[0])})})}},
 stripe:{d(){sc('INVASION STRIPES',()=>{BX(null,10,-2,28,5,.4);for(let k=0;k<5;k++)BX(k%2?'#fff':'#14161c',18+k*2.4,-2,2.4,5,0)})}}
};
