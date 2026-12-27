const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];
const lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);
function hill(m='day'){outdoors(m);P('#7fae5e',[[4,41],[27,17],[50,41]],.45);P('#6f9a52',[[27,17],[50,41],[41,41]],0);trail()}
const STOPS=trailPts();
function at(i,f=0){const a=STOPS[i],b=STOPS[min(i+1,STOPS.length-1)];return [mix(a[0],b[0],f),mix(a[1],b[1],f)]}
function climber(i,f=0,o={}){const [x,y]=at(i,f);hiker(x,y,mix(.2,.12,(i+f)/5),{walk:o.walk,mouth:o.mouth})}
const SM=[['S','#d42a20'],['M','#1f6fb5'],['A','#2f8a3a'],['R','#b06a1a'],['T','#7a3fa0']];
function flags(n){for(let i=0;i<n;i++){const [x,y]=STOPS[i+1];flagAt(x,y,SM[i][1],SM[i][0])}}
const VIEWS={x:()=>{hill();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){hill();flags(5);flagAt(26.6,17.4,'#ffcf24');climber(0,(T*.05)%1,{walk:1})}},
 why:{d(){hill();climber(1,(T*.08)%1,{walk:1});lb('GROW, STAY MOTIVATED',30,14.4,'#2f8a3a')}},
 goal:{d(){hill();flagAt(26.6,17.4,'#ffcf24');climber(0);lb('AN AIM YOU WORK TOWARD',30,14.4,'#14161c')}},
 short:{d(){hill();const [x,y]=STOPS[1];flagAt(x,y,'#1f6fb5');flagAt(26.6,17.4,'#ffcf24');lb('SHORT-TERM',x,y+3,'#1f6fb5');lb('LONG-TERM',30,14.4,'#b8860b');climber(0)}},
 spec:{d(){hill();flags(1);climber(0,.6,{walk:1});lb('SPECIFIC',34,40.4,'#d42a20')}},
 meas:{d(){hill();flags(2);climber(1,.6,{walk:1});lb('MEASURABLE: HOW OFTEN',30,14.4,'#1f6fb5')}},
 att:{d(){hill();flags(3);climber(2,.6,{walk:1});lb('ATTAINABLE: PEOPLE, THINGS',30,14.4,'#2f8a3a')}},
 real:{d(){hill();flags(4);climber(3,.6,{walk:1});lb('REALISTIC',30,14.4,'#b06a1a')}},
 time:{d(){hill();flags(5);climber(4,.6,{walk:1});lb('START DATE, FINISH DATE',30,14.4,'#7a3fa0')}},
 q1:{d(){hill();flags(5);flagAt(26.6,17.4,'#ffcf24')}},
 example:{d(){hill();flags(5);flagAt(26.6,17.4,'#ffcf24');lb('BY THE CO\u2019S PARADE IN DECEMBER',28,14.4,'#14161c');climber(4,.9)}},
 map:{d(){hill();flags(5);flagAt(26.6,17.4,'#ffcf24');for(let k=0;k<3;k++)climber(k,(T*.06+k*.3)%1,{walk:1})}},
 end:{d(){hill('evening');flags(5);flagAt(26.6,17.4,'#ffcf24');const [x,y]=[30,21.6];hiker(x-2,y,.12,{mouth:'grin'})}}
};
const FIT={};const MOOD={end:'evening'};
