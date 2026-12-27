const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
const LEAGUE='#1d3f7a',CIV='#4a4f56';
function acr(){hallBG();RR(LEAGUE,12,15,10,7,.6,.4);txt('ACLC',17,18.6,1.8,'#ffcf24');RR('#fff',34,15,10,7,.6,.4);maple(39,18.4,.4);txt('DND',39,21,1,'#d42a20')}
function civ(x,o={}){cad(x,40.4,o.s||.38,{c:CIV,mouth:o.m||'smile',look:o.look||[0,0],skin:CSK[o.sk??0],hair:CHR[o.h??4],long:o.long,ph:o.ph||0})}
function off(x,o={}){cad(x,40.4,o.s||.38,{c:OFF,mouth:o.m||'smile',look:o.look||[0,0],skin:CSK[o.sk??3],hair:CHR[o.h??0],ph:o.ph||0})}
function dais(){BX('#8a6238',12,38,32,2.4,.4)}
function panel(x,y,f,lab,on=1){al(on?1:.3,()=>{RR('#fff',x-5,y-5,10,10,.6,.4);f(x,y);pill(lab,x,y+6.6,'#14161c','#fff',1.1)})}
function bldg(x,y){BX('#d8d2c4',x-3.4,y-1,6.8,4,.3);P('#5f6873',[[x-4,y-1],[x+4,y-1],[x,y-3.6]],.3);L(DARK,.3,x,y-3.6,x,y-5);P('#d42a20',[[x,y-5],[x+1.6,y-4.6],[x,y-4.2]],0)}
function mapd(x,y){P('#cfe3c0',[[x-4,y-2],[x+4,y-3],[x+4.4,y+2],[x-3.6,y+3]],.3);for(let i=0;i<12;i++)O('#d42a20',x-3+(i%4)*2,y-1.4+floor(i/4)*1.6,.35,0)}
function sqn(x,y){BX('#e8e2d6',x-3.6,y-1.6,7.2,4.4,.3);RR(LEAGUE,x-2.6,y-3.6,5.2,1.6,.3,.2);txt('SPONSOR',x,y-2.8,.7,'#fff')}
function cards(st){RR(LEAGUE,12,14,14,20,.6,.4);txt('ACLC',19,16.6,1.8,'#ffcf24');RR('#fff',30,14,14,20,.6,.4);txt('DND',37,16.6,1.8,'#d42a20');for(let i=0;i<min(st*2,6);i++){const left=i%2===0;RR('#ffcf24',(left?14:32)+.5,19+floor(i/2)*4.4,9,3,.3,.25)}}
const VIEWS={x:()=>{acr();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){acr();dais();civ(24,{s:.34});off(31,{s:.34});squadMarch(-2+((T*2)%14),3,.34)}},
 why:{d(){acr();dais();civ(24,{s:.34,m:'talk'});off(31,{s:.34,m:'talk'});lb('TWO PARTNERS, ONE PROGRAM',28,12,'#1d3f7a')}},
 levels:{d(){const st=W.ST;acr();panel(16,28,bldg,'NATIONAL',st===0||st>=1);panel(28,28,mapd,'PROVINCIAL',st===0||st>=2);panel(40,28,sqn,'LOCAL',st===0||st>=3)}},
 national:{d(){const st=W.ST;acr();panel(20,27,bldg,'OTTAWA');if(st>=2)for(let i=0;i<15;i++)O(CIV,30+(i%5)*2.4,24+floor(i/5)*2.4,.7,0);if(st>=2)lb('15 GOVERNORS',35,32,LEAGUE)}},
 prov:{d(){const st=W.ST;acr();panel(20,27,mapd,'12 COMMITTEES');if(st>=2){gliderS(36,26,.4);lb('GLIDERS AND TOW PLANES',36,32,LEAGUE)}}},
 local:{d(){const st=W.ST;acr();panel(18,27,sqn,'SPONSOR');if(st>=2){civ(32,{s:.32});civ(37,{s:.32,sk:2,h:1,long:1,ph:1});lb('SPONSORING COMMITTEE',35,22,LEAGUE)}}},
 spc:{d(){const st=W.ST;acr();const I=[['TRAINING AIDS',(x,y)=>{BX('#d42a20',x-2,y-1,4,2.4,.3)}],['FUN ACTIVITIES',(x,y)=>{O('#fff',x,y,1.6,.3)}],['TRANSPORTATION',(x,y)=>{RR('#ffcf24',x-3,y-1.2,6,2.4,.4,.3)}],['SUMMER APPLICATIONS',(x,y)=>{RR('#fff',x-2,y-2,4,4,.3,.3)}]];I.forEach(([n,f],i)=>panel(14+i*9.4,27,f,n,st===0||i<st))}},
 chk1:{d(){acr();panel(16,28,bldg,'NATIONAL');panel(28,28,mapd,'PROVINCIAL');panel(40,28,sqn,'LOCAL')}},
 roles:{d(){const st=W.ST;acr();panel(20,27,(x,y)=>{RR('#f3ecd8',x-3,y-2.4,6,4.8,.3,.3);O('#d42a20',x+2,y+1.6,.8,.2)},'SCHOLARSHIPS');if(st>=2)panel(36,27,(x,y)=>{RR(LEAGUE,x-2.4,y-2.4,4.8,4.8,.6,.3);txt('★',x,y+.2,2,'#ffcf24')},'NATIONAL COURSES')}},
 schol:{d(){acr();panel(28,27,(x,y)=>{RR('#f3ecd8',x-3,y-2.4,6,4.8,.3,.3);O('#d42a20',x+2,y+1.6,.8,.2)},'SCHOOL SCHOLARSHIPS');cad(40,40.4,.36,{mouth:'grin',look:[-1,0],skin:CSK[2],hair:CHR[1],ph:0})}},
 pilot:{d(){acr();panel(26,27,(x,y)=>{gliderS(x+1,y,.3)},'KEEP FLYING');cad(40,40.4,.36,{mouth:'grin',look:[-1,0],skin:CSK[4],hair:CHR[2],ph:0})}},
 board:{d(){acr();BX('#8a6238',14,33,16,1.2,.35);civ(16,{s:.32});civ(21,{s:.32,sk:2,h:1,long:1});civ(26,{s:.32,sk:4,h:3});cad(38,40.4,.34,{mouth:'talk',look:[-1,0],skin:CSK[1],hair:CHR[2],ph:2});lb('THE REVIEW BOARD',24,22,LEAGUE)}},
 chk2:{d(){acr();panel(28,27,(x,y)=>{RR('#f3ecd8',x-3,y-2.4,6,4.8,.3,.3)},'SCHOLARSHIPS')}},
 aclc1:{d(){const st=W.ST;acr();civ(14,{s:.38,m:'talk'});const T4=['FORM OR DISBAND SQUADRONS','MONEY AS NEEDED','SUPERVISE COMMITTEES','OVERSEE WITH DND'];for(let i=0;i<min(st,4);i++)lb(T4[i],32,24+i*3.6,LEAGUE)}},
 aclc2:{d(){const st=W.ST;acr();civ(14,{s:.38,m:'talk'});const T3=['TRUST ACCOUNTS FOR AWARDS','OTHER AWARDS','NATIONAL COURSES, EXCHANGES'];for(let i=0;i<min(st,3);i++)lb(T3[i],32,24+i*3.6,LEAGUE)}},
 chk3:{d(){acr();civ(14,{s:.38})}},
 dnd1:{d(){const st=W.ST;acr();off(14,{s:.38,m:'talk'});const T4=['SUPERVISION, ADMINISTRATION','MATERIEL','CIC TRAINING AND PAY','FUNDING, TRAINING BONUSES'];for(let i=0;i<min(st,4);i++)lb(T4[i],32,24+i*3.6,'#d42a20')}},
 dnd2:{d(){const st=W.ST;acr();off(14,{s:.38,m:'talk'});const T4=['TRANSPORTATION','SUMMER TRAINING CENTRES','SYLLABI, TRAINING AIDS','MEDICAL CARE'];for(let i=0;i<min(st,4);i++)lb(T4[i],32,24+i*3.6,'#d42a20')}},
 dnd3:{d(){const st=W.ST;acr();off(14,{s:.38,m:'talk'});const T3=['LIAISON WITH SQUADRONS','REVIEWING OFFICERS','POLICY'];for(let i=0;i<min(st,3);i++)lb(T3[i],32,24+i*3.6,'#d42a20')}},
 sort:{d(){acr();cards(W.ST||3)}},
 chk4:{d(){acr();cards(3)}},
 end:{d(){acr();dais();civ(24,{s:.34});off(31,{s:.34});squadMarch(-2+((W.E*2)%14),3,.34)}}
};
const FIT={};const MOOD={};
