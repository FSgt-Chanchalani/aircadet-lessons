const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
const TR=[{end:[15,24],c:'#1f6fb5',n:8,lab:'LOGICAL ANALYSIS'},{end:[30,21],c:'#2f8a3a',n:5,lab:'IRISE'},{end:[42,24],c:'#d42a20',n:5,lab:'TEACH'}];
const J=[28,44];
function woods(){outdoors('day');for(let k=0;k<14;k++){const x=6+k*3.4,h=6+((k*7)%4);P('#3f7a4a',[[x-2,30],[x,30-h],[x+2,30]],.3)}
 TR.forEach((t,i)=>{const [ex,ey]=t.end;P('#d8c48a',[[J[0]-3,J[1]],[J[0]+3,J[1]],[ex+.8,ey],[ex-.8,ey]],0)})}
function stones(i,lit,letters){const t=TR[i],[ex,ey]=t.end;for(let k=0;k<t.n;k++){const f=(k+.6)/(t.n+.4),x=mix(J[0],ex,f),y=mix(J[1]-1,ey+.6,f),r=mix(1.6,.6,f),on=k<lit;O(on?t.c:'#c9ced4',x,y,r,.25);if(letters)txt(letters[k],x,y+.1,r*1.1,'#fff');else txt(String(k+1),x,y+.1,r*1.05,'#fff')}}
function sign(i,on){const t=TR[i],[ex,ey]=t.end;L('#8a6a3a',.5,ex,ey,ex,ey-5);al(on?1:.45,()=>pill(t.lab,ex,ey-5.6,t.c,'#fff',1.3))}
function scene(hi,lit=0,letters){woods();for(let i=0;i<3;i++){stones(i,i===hi?lit:0,i===hi?letters:null);sign(i,hi===undefined||i===hi)}}
const VIEWS={x:()=>{scene();return null}};const ROUTE=[];const ORDER=['x'];
const LA=['CONFIRM THE TASK','IDENTIFY THE PROBLEM','CRITICAL FACTOR','ALTERNATIVES','COMPARE','BEST SOLUTION','IMPLEMENT','EVALUATE'];
const IR=['IDENTIFY THE PROBLEM','RESEARCH THE OPTIONS','IDENTIFY THE CONSEQUENCES','SELECT THE BEST','EVALUATE'],TE=['TIME','EXPOSURE','ASSISTANCE','CREATIVITY','HIT IT'];
const S={
 title:{d(){scene();crew([13,16.4],.34)}},
 why:{d(){scene();crew([11,14.2,17.4],.32)}},
 la:{d(){const st=W.ST;scene(0,st);if(st>=1)lb(LA[st-1],28,47,'#1f6fb5')}},
 q1:{d(){scene(0,8)}},
 ir0:{d(){scene(1,0);crew([13,16.4],.34)}},
 ir:{d(){const st=W.ST;scene(1,st,'IRISE');if(st>=1)lb(IR[st-1],28,47,'#2f8a3a')}},
 q2:{d(){scene(1,5,'IRISE')}},
 te0:{d(){scene(2,0);crew([13,16.4],.34)}},
 te:{d(){const st=W.ST;scene(2,st,'TEACH');if(st>=1)lb(TE[st-1],28,47,'#d42a20')}},
 q3:{d(){scene(2,5,'TEACH')}},
 act:{d(){const st=W.ST;scene();if(st>=2){crew([16,19],.3);crew([29,32],.3);crew([40,43],.3)}else crew([11,14.2,17.4],.32);if(st>=3)lb('EACH GROUP PRESENTS',28,47,'#14161c')}},
 end:{d(){scene();crew([13,16.4],.34,{mouth:'grin'})}}
};
const FIT={};const MOOD={};
