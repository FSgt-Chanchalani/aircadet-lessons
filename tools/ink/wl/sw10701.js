const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const ZC={r:'#d42a20',b:'#1f6fb5',g:'#2f8a3a'};
const STOPS=[[100,'spk','r'],[101,'cit','r'],[102,'com','r'],[103,'lead','r'],[107,'gck','r'],[108,'drill','r'],[104,'fit','b'],[105,'sport','b'],[106,'mark','b'],[120,'cf','g'],[121,'tour','g'],[129,'radio','g'],[130,'pof','g'],[140,'rocket','g'],[160,'aerodrome','g'],[170,'maint','g'],[190,'surv','g']];
const SXs=[];{let x=82,z='r';STOPS.forEach(s=>{if(s[2]!==z){x+=6;z=s[2]}SXs.push(x);x+=7.4})}
const FP=230,HUTX=256;
const OPTS=['BANDS','DRILL TEAMS','SPORTS TEAMS','INTEREST CLUBS','GROUND SCHOOL','BIATHLON','MARKSMANSHIP','TRIPS AND TOURS','SPECIAL EVENTS'];
function fitAB(a,b){const s=min(80/(b-a),2.2);return [s,(a+b)/2+2/s,10+42/s]}
function land(){BX(lg(0,-40,0,30,'#7fc4f0','#cfeaf9'),-60,-80,360,110,0);O('#fff3b0',150,-22,3.4,0);
 for(let k=0;k<9;k++){const x=((k*37+T*1.2)%320)-40,y=-20+(k%4)*3;O('#fff',x,y,2.6,0);O('#fff',x+2.6,y-.8,2.2,0);O('#fff',x+5,y,2,0)}
 const H=[];for(let k=0;k<=36;k++)H.push([-60+k*10,13+((k*7)%5)]);P('#9fbf8a',[...H,[300,24],[-60,24]],0);
 BX(lg(0,20,0,48,GRASS,GRASS2),-60,21.6,360,30,0);
 BX('#5f6873',-60,40.4,360,4.8,0);for(let k=0;k<74;k++)BX('#fff',-58+k*5,42.6,2.4,.35,0);BX('#9a8f7a',-60,40,360,.6,0)}
function zoneDeco(){const zs={r:[SXs[0],SXs[5]],b:[SXs[6],SXs[8]],g:[SXs[9],SXs[16]]};const N={r:'CADET LIFE',b:'ACTIVE',g:'AIR AND SPACE'};
 for(const z in zs){const [a,b]=zs[z];BX(ZC[z],a-4,39.4,b-a+8,.9,0)}
 for(let i=0;i<5;i++){const x=SXs[0]+i*8+2;BX('#fff',x-1.4,19.6,2.8,2,.2);P('#d42a20',[[x-1.8,19.6],[x+1.8,19.6],[x,18]],.2)}
 [SXs[6]+3,SXs[8]-2].forEach(x=>{L('#fff',.4,x-1.6,21.6,x-1.6,18.6,x+1.6,18.6,x+1.6,21.6)});
 windsock(SXs[12]+3.4,22);g.save();g.translate(SXs[11]+((T*2)%30),15+sin(T)*.6);gliderS(0,0,.28);g.restore()}
function sign(i,on=1){const [n,k,z]=STOPS[i],x=SXs[i];al(on?1:.3,()=>{L('#8a6a3a',.6,x,32.4,x,40.4);RR('#fff',x-3.2,23.4,6.4,6.4,.5,.35);BX(ZC[z],x-3.2,23.4,6.4,1,0);icon(k,x,26.9,.6);pill(String(n),x,31.2,ZC[z],'#fff',1.1)})}
function signs(lit){for(let i=0;i<STOPS.length;i++)sign(i,lit(i))}
function busAt(x){g.save();g.translate(x,44.6);g.scale(.42,.42);bus(0,0);g.restore()}
function drive(a){busAt(mix(a-16,a-7,sm(clamp(W.E/1.6))))}
function mapB(lit){L('#8a6a3a',.7,23,32,23,40.4);L('#8a6a3a',.7,43,32,43,40.4);RR('#fff',20.6,11.6,24.8,21,.6,.4);RR('#1d3f7a',20.6,11.6,24.8,3,.6,.3);txt('YEAR ONE',33,13.5,1.4,'#ffcf24');
 const pos=[];for(let i=0;i<6;i++)pos.push([23.6+i*3.9,18.4]);for(let i=0;i<3;i++)pos.push([42.2-i*3.9*1.6,23.6]);for(let i=0;i<8;i++)pos.push([23.6+i*2.66,29]);
 for(let i=0;i<16;i++){const [a,b]=pos[i],[c,d]=pos[i+1];L('#c9c2b2',.5,a,b,c,d)}
 pos.forEach(([x,y],i)=>{const z=STOPS[i][2],on=lit(i);O(on?ZC[z]:'#fff',x,y,1.1,.25);txt(String(STOPS[i][0]),x,y+2.2,.78,'#14161c')})}
function finger(){L('#8a6a3a',1,FP,40.4,FP,7.4);O('#8a6a3a',FP,7.2,.7,.2);const st=W.ST;
 OPTS.forEach((s,i)=>{if(st!==0&&i>=st)return;const r=i%2,yy=9.6+i*3.2,w=s.length*.95+2.6;g.save();g.translate(FP,yy);P(['#1d3f7a','#d42a20','#1f8a3a','#7a3fa0','#b06a1a'][i%5],r?[[-w,-1.2],[0,-1.2],[0,1.2],[-w,1.2],[-w-1.3,0]]:[[0,-1.2],[w,-1.2],[w+1.3,0],[w,1.2],[0,1.2]],.3);txt(s,r?-w/2:w/2,.1,1.15,'#fff');g.restore()})}
function hq(){hut(HUTX,40.4,18,'OUR SQUADRON');BX('#8a6a3a',HUTX+21,28,9,7,.35);BX('#f3ecd8',HUTX+21.6,28.6,7.8,5.8,.2);for(let k=0;k<3;k++)RR(['#ffcf24','#cfe3f4','#d6f0c8'][k],HUTX+22.2+k*2.5,29.6,2,2.4,.2,.15);L('#8a6a3a',.5,HUTX+22,35,HUTX+22,40.4);L('#8a6a3a',.5,HUTX+29,35,HUTX+29,40.4)}
function world(){land();zoneDeco();mapB(()=>1);signs(()=>1);finger0();hq()}
function finger0(){L('#8a6a3a',1,FP,40.4,FP,7.4);O('#8a6a3a',FP,7.2,.7,.2)}
const VIEWS={x:()=>{land();return null}};const ROUTE=[];const ORDER=['x'];
const ALL=()=>1;
function base(lit,showF){land();zoneDeco();mapB(lit||ALL);signs(lit||ALL);if(showF)finger();else finger0();hq()}
const S={
 title:{d(){base();busAt(8+((T*3)%40))}},
 why:{d(){base();busAt(10)}},
 pos:{d(){base(i=>i===0);drive(SXs[0]);al(sm(clamp(W.E-1)),()=>pill('PO = A SUBJECT',SXs[0]+8,15,'#14161c','#fff',1.3))}},
 red1:{d(){const st=W.ST;base(i=>i<4&&(st===0||i<st));drive(SXs[0])}},
 red2:{d(){const st=W.ST;base(i=>(i===4||i===5)&&(st===0||i-4<st));drive(SXs[4])}},
 blue:{d(){const st=W.ST;base(i=>i>=6&&i<=8&&(st===0||i-6<st));drive(SXs[6])}},
 green1:{d(){const st=W.ST;base(i=>i>=9&&i<=12&&(st===0||i-9<st));drive(SXs[9])}},
 green2:{d(){const st=W.ST;base(i=>i>=13&&(st===0||i-13<st));drive(SXs[13])}},
 q1:{d(){const st=W.ST;base(i=>st===0||i<st);busAt(10)}},
 opt:{d(){base(ALL,1);drive(FP-6)}},
 ours:{d(){base(ALL,1);busAt(HUTX-12);[0,1,2].forEach(k=>cad(HUTX+3+k*4,40.4,.3,{mouth:'smile',look:[1,0],skin:CSK[k+1],hair:CHR[k],long:k===1,ph:k}))}},
 q2:{d(){base();busAt(10)}},
 end:{d(){base(ALL,1);busAt(HUTX-12);[0,1,2].forEach(k=>cad(HUTX+3+k*4,40.4,.3,{mouth:'grin',look:[1,0],skin:CSK[k+1],hair:CHR[k],long:k===1,ph:k}))}}
};
const FIT={title:fitAB(8,60),why:fitAB(18,48),pos:fitAB(SXs[0]-6,SXs[3]+4),red1:fitAB(SXs[0]-4,SXs[3]+4),red2:fitAB(SXs[4]-8,SXs[5]+6),blue:fitAB(SXs[6]-4,SXs[8]+4),green1:fitAB(SXs[9]-4,SXs[12]+4),green2:fitAB(SXs[13]-4,SXs[16]+4),q1:fitAB(18,48),opt:fitAB(FP-22,FP+22),ours:fitAB(HUTX-14,HUTX+32),q2:fitAB(18,48),end:fitAB(HUTX-14,HUTX+32)};
const MOOD={};
