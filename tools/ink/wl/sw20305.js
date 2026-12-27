const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
/* ===== a board game on green felt: the barrack room is the board ===== */
function fitR([x0,y0,x1,y1],pad=1){const w=x1-x0+pad*2,h=y1-y0+pad*2,s=min(78/w,80/h,2.4);return [s,(x0+x1)/2+3/s,(y0+y1)/2]}
function lab(t,x,y,c='#1d3f7a',sz=1.2){pill(t,x,y,c,'#fff',sz*1.15)}
const kc=(m,lk,k,o={})=>Object.assign({mouth:m,look:lk,skin:CSK[k%5],hair:CHR[(k+2)%5],ph:k},o);
const PUR='#7a3fa0';
let CURID='title';
const ORDERS=['title','why','three','skit1','dir','dirwhen','q1','skit2','per','perwhen','q2','skit3','par','parwhen','q3','mix','talk','end'];
const at=id=>CURID===id,S_=()=>W.ST;
const MODE={skit1:'dir',dir:'dir',dirwhen:'dir',q1:'dir',skit2:'per',per:'per',perwhen:'per',q2:'per',skit3:'par',par:'par',parwhen:'par',q3:'par',mix:'mix',talk:'par'};
const TILES=[[4,14,'bed'],[14,14,'bed'],[24,14,'bed'],[34,14,'bed'],[44,14,'locker'],[52,14,'locker'],[4,30,'bed'],[14,30,'bed'],[24,30,'bed'],[44,30,'door'],[54,30,'mop']];
function tile(x,y,k){BX('#f3ecd8',x,y,8,7,.25);if(k==='bed'){BX('#fff',x+1,y+1.4,6,4.4,.2);BX('#1f6fb5',x+1,y+3.4,6,2.4,.15);BX('#fff',x+1.4,y+1.6,2,1.4,.1)}if(k==='locker'){BX('#9aa4aa',x+1.6,y+.6,4.8,5.8,.25);L(DARK,.2,x+4,y+.6,x+4,y+6.4)}if(k==='door')BX('#8a6238',x+2,y+.4,4,6.2,.25);if(k==='mop'){L('#8a6238',.4,x+3,y+6,x+5.6,y+1);O('#c9b98f',x+5.6,y+1,.9,.15);BX('#9aa4aa',x+1,y+4.6,3,2,.2)}}
const PW=[[10,24],[20,24],[30,24],[40,24],[50,24],[56,38]];
function pawn(x,y,k,m='smile',lk=[0,0],c='#1d3f7a',s=.3){O('rgba(0,0,0,.25)',x,y+.2,1.8,0);cad(x,y,s,kc(m,lk,k,{c}))}
function card(x,y,t,c,on=1,a=0){al(on?1:.25,()=>{g.save();g.translate(x,y);g.rotate(a);RR('#fff',-6,-4,12,8,.6,.3);BX(c,-6,-4,12,2,0);t.split('|').forEach((l,i,A)=>txt(l,0,.9+(i-(A.length-1)/2)*1.4,.85,'#14161c'));g.restore()})}
function table(){BX('#5a3a22',-80,-80,260,200,0);BX('#2f6a3a',-14,-6,96,58,.4);for(let k=0;k<12;k++)L('rgba(0,0,0,.08)',.3,-14,-6+k*5,82,-6+k*5);BX('#e9dcc0',0,10,64,32,.45);BX('#c9b98f',0,10,64,2,0);txt('BARRACK ROOM',32,11.5,1,'#14161c');TILES.forEach(([x,y,k])=>tile(x,y,k));
 /* the one-hour timer and dice */P('#e9d6a8',[[70,6],[76,6],[73,10]],.3);P('#e9d6a8',[[73,10],[70,14],[76,14]],.3);const q=(T*.08)%1;P('#d8b47a',[[70.6+q*2,6.4+q*3],[75.4-q*2,6.4+q*3],[73,9.6]],0);txt('1 HOUR',73,17,1,'#fff');
 RR('#fff',66,24,5,5,.6,.3);O(DARK,67.4,25.4,.4,0);O(DARK,69.6,27.6,.4,0);RR('#fff',72,26,5,5,.6,.3);O(DARK,74.5,28.5,.4,0)}
function scene(){table();const md=MODE[CURID],s=S_();
 const px=at('mix')?32:(md==='par'?32:8),py=md==='par'?38:38;
 /* the other pawns */const work=['skit1','skit2','skit3','dir','per','par'].includes(CURID);
 for(let i=0;i<5;i++){let [x,y]=PW[i];if(md==='par'||at('talk')){const a=i/5*TAU+PI/2;x=32+cos(a)*17;y=26+sin(a)*7}else if(work){x=[8,18,28,38,48][i]+sin(T+i)*.6;y=21}pawn(x,y,i+1,md==='par'?'talk':'smile',[md==='par'?(32-x)/17:0,0],'#1d3f7a')}
 pawn(md==='par'||at('talk')?32:px,md==='par'||at('talk')?33:py,0,['dir','per','par'].includes(md)?'talk':'smile',[1,0],PUR,.34);
 const PX=md==='par'||at('talk')?32:px,PY=md==='par'||at('talk')?33:py;
 if(md==='dir'&&['skit1','dir'].includes(CURID)){for(let i=0;i<5;i++){const tx=[8,18,28,38,48][i];L('#d42a20',.4,PX+2,PY-8,tx,24);P('#d42a20',[[tx-1,23.4],[tx+1,23.4],[tx,25]],0)}if(at('dir'))lab('A SIMPLE REQUEST',30,4,'#d42a20')}
 if(md==='per'&&['skit2','per'].includes(CURID)){for(let k=0;k<3;k++){const q=(T*.5+k/3)%1;g.strokeStyle='rgba(31,111,181,'+(1-q)+')';g.lineWidth=.4;g.beginPath();g.arc(PX,PY-9,4+q*26,-PI*.9,-PI*.1);g.stroke()}if(at('per')){O('#ffcf24',PX+5,PY-15,1.6,.3);lab('FACTS AND LOGIC, OR INSPIRE',36,4,'#1f6fb5',.95)}}
 if(md==='par'&&['skit3','par'].includes(CURID)){for(let i=0;i<5;i++){const a=i/5*TAU+PI/2,x=32+cos(a)*17,y=26+sin(a)*7;if((floor(T*1.2)+i)%3===0){O('#ffcf24',x,y-12,1.1,.25)}}if(at('par'))lab('CONSULTATION, JOINT DECISION',32,4,'#2f8a3a',.95)}
 if(at('three')){card(14,4,'DIRECTIVE|TELL','#d42a20');card(32,4,'PERSUASIVE|EXPLAIN','#1f6fb5');card(50,4,'PARTICIPATIVE|DECIDE TOGETHER','#2f8a3a')}
 const W3={dirwhen:[["SUPERIOR'S|OBJECTIVE",'ASSIGN AND|CO-ORDINATE','EMERGENCIES'],'#d42a20'],perwhen:[['AGREEMENT OR|COMMITMENT','HIGH OR|LONG EFFORT','PROBLEMS,|COUNSELLING'],'#1f6fb5'],parwhen:[['TIME TO|INVOLVE OTHERS','KEY|KNOWLEDGE','TEAM-BUILDING,|CONFLICT'],'#2f8a3a']}[CURID];
 if(W3)W3[0].forEach((t,i)=>card(14+i*18,4,t,W3[1],s>i,(i-1)*.05));
 if(at('mix')){[['#d42a20',-1],['#1f6fb5',0],['#2f8a3a',1]].forEach(([c,i])=>{const a=T*1.4+i*2.1;O(c,32+cos(a)*6,4+sin(a)*2,1.8,.3)});lab('CHOOSE BY THE SITUATION',32,9,'#14161c',.95)}
 if(at('talk')){const Q=['DIRECTIVE?','PERSUASIVE?','PARTICIPATIVE?','THE DIFFERENCE?'];if(s>0)lab(Q[min(s,4)-1],32,4,['#d42a20','#1f6fb5','#2f8a3a','#7a3fa0'][min(s,4)-1])}
 if(at('why'))lab('PICK THE RIGHT BEHAVIOUR',32,4,PUR);
 if(['skit1','skit2','skit3'].includes(CURID))lab(['FIRST YEAR','SECOND YEAR','SENIOR'][['skit1','skit2','skit3'].indexOf(CURID)]+' CADETS',32,4,PUR)}
const VIEWS={x:()=>{table();return null}};const ROUTE=[];const ORDER=['x'];
const S={};const FIT={};
ORDERS.forEach(id=>{S[id]={d(){CURID=id;scene()}};FIT[id]=fitR([-2,-2,66,42])});
Object.assign(FIT,{title:fitR([-14,-8,84,54]),end:fitR([-14,-8,84,54]),dir:fitR([0,0,56,42]),per:fitR([0,-2,60,42]),par:fitR([8,0,58,42]),talk:fitR([8,-2,58,42])});
const MOOD={};
