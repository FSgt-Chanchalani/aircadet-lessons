const S={};
const cyc=(d,o=0)=>((E+o)%d);
/* ---------- the trail world: one hiker, one mountain, camps on the way up ---------- */
MD.alpine=mood(['#5fa8e0','#9fd0f0','#eaf6fb'],['#9db7cf','#7b9bb9'],['#6aa35e','#3f7a47'],'#2e6a46',['#ffffff','#eef6fb','#bcd4e6'],0,0);
MD.alpineD=mood(['#1b4f86','#3576b0','#a3cbe4'],['#5c84aa','#456c93'],['#4b8a52','#2a5e3c'],'#245639',['#ffffff','#d8e8f4','#93b6d2'],0,1);
MD.sunset=mood(['#2b3f7a','#8a6aa0','#ffb070'],['#7b6b98','#57557f'],['#4d6a50','#26433f'],'#2a4a44',['#ffe6c8','#e6b3a8','#9a83ac'],.1,1);
const SUM=[18,-20]; /* summit of the big mountain */
function mount(x,H,W,c1,c2,snow=1){poly(c1,[[x-W,GY+2],[x,GY-H],[x+W,GY+2]]);poly(c2,[[x,GY-H],[x+W,GY+2],[x+W*.2,GY+2],[x+W*.1,GY-H*.45]]);
 if(snow)poly('#fff',[[x,GY-H],[x-W*.24,GY-H*.76],[x-W*.1,GY-H*.8],[x-W*.02,GY-H*.72],[x+W*.1,GY-H*.8],[x+W*.22,GY-H*.77]])}
/* the zig-zag trail from the foot to the summit; u from 0 to 1 */
const TR=[[-40,GY],[-6,GY-7],[-26,GY-15],[4,GY-24],[-8,GY-32],[12,GY-41],[SUM[0],SUM[1]+2]];
const TL=[];{let s=0;TL.push(0);for(let i=1;i<TR.length;i++){s+=Math.hypot(TR[i][0]-TR[i-1][0],TR[i][1]-TR[i-1][1]);TL.push(s)}}
function trailAt(u){const d=clamp(u)*TL[TL.length-1];let i=1;while(i<TL.length-1&&TL[i]<d)i++;const f=(d-TL[i-1])/(TL[i]-TL[i-1]);return[mix(TR[i-1][0],TR[i][0],f),mix(TR[i-1][1],TR[i][1],f),TR[i][0]>TR[i-1][0]?1:-1]}
function bigMount(o={}){mount(SUM[0],GY-SUM[1],46,o.c1||'#7f93b4',o.c2||'#647aa0');
 g.setLineDash([1.6,1.2]);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=.7;g.beginPath();TR.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.setLineDash([])}
function hiker(x,y,s,dir=1,walk=1,o={}){g.save();g.translate(x,y);g.scale(dir,1);const w=walk?sin(T*7):0,c=o.c||'#2b4f86';
 line('#1a2c48',s*.11,0,-s*.42,s*.18*w,0);line('#1a2c48',s*.11,0,-s*.42,-s*.18*w,0);
 box('#a8692e',-s*.36,-s*.92,s*.24,s*.4,s*.06);poly(c,[[-s*.14,-s*.42],[s*.14,-s*.42],[s*.12,-s*.9],[-s*.12,-s*.9]]);
 dot(o.skin||'#e0ab83',s*.02,-s*1.04,s*.14);g.fillStyle=o.hat||'#ffc91f';g.beginPath();g.arc(s*.02,-s*1.08,s*.15,PI,TAU);g.fill();
 line('#7a4a22',s*.05,s*.2,-s*.72,s*.32+s*.1*w,0);line(c,s*.08,s*.08,-s*.82,s*.22,-s*.62);g.restore()}
function tent(x,y,s,c='#e2402b'){poly(c,[[x-s,y],[x,y-s*1.1],[x+s,y]]);poly('rgba(0,0,0,.25)',[[x,y-s*1.1],[x+s,y],[x+s*.25,y]]);poly('#3b2a20',[[x-s*.25,y],[x,y-s*.6],[x+s*.25,y]])}
function flag(x,y,s,c='#e2402b'){line('#e8eef4',s*.06,x,y,x,y-s);const w=i=>sin(i*.9-T*4)*s*.03;g.fillStyle=c;g.beginPath();for(let i=0;i<=8;i++)g.lineTo(x+i/8*s*.6,y-s+w(i));for(let i=8;i>=0;i--)g.lineTo(x+i/8*s*.6,y-s*.62+w(i));g.fill()}
function card(x,y,w,h,title,lines,o={}){box('rgba(15,39,64,.18)',x+.6,y+.8,w,h,2.5);box('#fff',x,y,w,h,2.5);if(title){box(o.tc||'#ffc91f',x,y,w,6,2.5);box(o.tc||'#ffc91f',x,y+3,w,3);txt(title,x+w/2,y+3.2,3.2,'#0f2740',{h:1})}
 lines.forEach((l,i)=>txt(l,x+2.4,y+(title?10:4.5)+i*(o.lh||4.6),o.z||2.6,'#0f2740',{a:'left'}))}
function tick2(x,y,s,c='#2f9e4f'){g.lineCap='round';g.lineJoin='round';line(c,s*.22,x-s*.5,y,x-s*.12,y+s*.38,x+s*.55,y-s*.45);g.lineCap='butt';g.lineJoin='miter'}
/* a hot-air balloon drifts across between slides */
function balloon(x,y,s,ang=0,dir=1){g.save();g.translate(x,y);g.rotate(ang*.3);const r=s*.32;
 ['#e2402b','#ffc91f','#1573d6','#ffc91f','#e2402b'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.ellipse(0,-r*.2,r*(1-i*.2),r*1.15,0,0,TAU);g.fill()});
 line('#5b4032',s*.012,-r*.5,r*.7,-r*.25,r*1.35);line('#5b4032',s*.012,r*.5,r*.7,r*.25,r*1.35);box('#a8692e',-r*.28,r*1.3,r*.56,r*.4,r*.06);g.restore()}
const TRANSIT=balloon;
const LET={S:'#e2402b',M:'#ff8a2b',A:'#2f9e4f',R:'#1573d6',T:'#7b4fd6'};
function letter(L,x,y,r,on=1){al(on);dot('#fff',x,y,r*1.15);dot(LET[L],x,y,r);txt(L,x,y+.2,r*1.2,'#fff',{h:1});al(1)}

/* title and end: the hiker climbs to the flag */
function trailPanorama(end){mount(-60,40,34,'#8aa4c8','#6f8db6');mount(70,46,38,'#8aa4c8','#6f8db6');bigMount();
 for(let i=0;i<12;i++){const q=R[i+210];tree(-90+i*16+q[0]*6,GY+1,7+q[1]*6,1,mc(7),0)}
 const u=end?1:((T*.045)%1.25);const[x,y,d]=trailAt(u);flag(SUM[0]+1,SUM[1]+2,10);hiker(x,y,7,d,u<1);
 if(end){'SMART'.split('').forEach((L,i)=>letter(L,-58+i*9,GY+9,3.4,smooth(.4+i*.3,1+i*.3,E)))}}
S.title={z:.62,c:1,dy:-14,m:'dawn',bg:()=>sun(-44,GY-18-smooth(0,9,E)*8,6),d:()=>trailPanorama(0)};
S.end={z:.62,c:1,dy:-14,m:'sunset',d:()=>trailPanorama(1)};

/* why: a goal pulls you forward */
S.why={m:'alpine',d(){bigMount();flag(SUM[0]+1,SUM[1]+2,10);const t=cyc(12)/12,u=smooth(.05,.9,t);const[x,y,d]=trailAt(u);hiker(x,y,7,d,u<.99);
 pill('Your goal',SUM[0]+8,SUM[1]-8,{z:3,bg:'#ffc91f'})}};

/* a goal: something you aim for */
S.goal={m:'alpine',d(){bigMount();const p=.5+.5*sin(T*2);g.fillStyle=rg(SUM[0]+3,SUM[1]-4,16,`rgba(255,220,110,${.5+.3*p})`,'rgba(255,220,110,0)');g.beginPath();g.arc(SUM[0]+3,SUM[1]-4,16,0,TAU);g.fill();
 flag(SUM[0]+1,SUM[1]+2,12,'#ffc91f');hiker(-46,GY,7,1,0);arrow(-38,GY-8,SUM[0]-6,SUM[1]+6,1.2,'rgba(255,255,255,.85)');pill('An aim you work toward',-4,GY+8,{z:3})}};

/* short-term and long-term: camps on the way to the summit */
S.short={m:'alpineD',d(){bigMount();flag(SUM[0]+1,SUM[1]+2,10);const C=[.28,.6];C.forEach((u,i)=>{const[x,y]=trailAt(u);tent(x+3,y,3.2,'#ffc91f')});
 const t=cyc(14)/14,u=smooth(.03,.95,t);const[x,y,d]=trailAt(u);hiker(x,y,7,d,1);
 pill('Short-term: 2 km in 2 months',-26,GY-12,{a:'right',z:2.6,bg:'#ffc91f'});const[a,b]=trailAt(.6);pill('Short-term',a-8,b-4,{a:'right',z:2.6,bg:'#ffc91f'});
 pill('Long-term: 5 km by the end of the year',SUM[0]-4,SUM[1]-9,{z:2.6,bg:'#fff'})}};

/* S: specific — a blurry goal comes into focus */
S.spec={m:'alpine',d(){const t=cyc(8),k=smooth(2,4,t)*(1-smooth(7.4,8,t));
 g.save();g.globalAlpha*=1-k;for(let i=0;i<6;i++){g.globalAlpha=SA*(1-k)*.25;card(-24+sin(i)*2,-18+cos(i)*2,44,16,'',['Do better at cadets'],{z:3.6})}g.restore();al(1);
 al(k);card(-26,-20,52,20,'Specific',['Sew all my badges on','in the correct positions.'],{z:3,tc:LET.S});al(1);letter('S',-32,-30,4.5)}};

/* M: measurable — track the progress */
S.meas={m:'alpine',d(){letter('M',-32,-30,4.5);const t=cyc(10),n=floor(clamp(t/1.6,0,5));
 card(-26,-22,54,30,'Measurable',['How often? How long?','How will I track it?'],{z:2.8,tc:LET.M});
 for(let i=0;i<5;i++){const x=-22+i*10,y=0;box(i<n?LET.M:'#e6eef5',x,y,8,5,1.2);if(i<n)tick2(x+4,y+2.5,3,'#fff')}pill(n+' of 5 Thursday nights',1,12,{z:2.8})}};

/* A: attainable — the resources and people who help */
S.att={m:'meadow',d(){letter('A',-32,-30,4.5);hiker(-4,GY,9,1,0);
 const H=[[-24,'#5aa9ff','Flight Sergeant'],[16,'#36b37e','Fellow cadets'],[34,'#b07cff','Family']];H.forEach(([x,c,n],i)=>{hiker(x,GY,8,x<0?1:-1,0,{c,hat:'#0f2740'});const a=(T*.8+i*2)%3<1.5;pill(n,x,GY+6,{z:2.5});if(a)arrow(x+(x<0?3:-3),GY-6,x<0?-8:0,GY-6,1,'#ffc91f')});
 card(-26,-26,52,12,'Attainable',['Who and what can help me?'],{z:2.8,tc:LET.A})}};

/* R: realistic — the giant peak, or the hill you can climb */
S.real={m:'alpine',d(){letter('R',-32,-30,4.5);const t=cyc(10),k=smooth(4,5.5,t)*(1-smooth(9.4,10,t));
 al(1-k*.6);mount(-4,64,40,'#7f93b4','#647aa0');al(1);pill('Run a marathon?',-4,-40,{z:2.8,bg:k>.5?'#e6eef5':'#ffd5cc'});
 mount(32,22,20,'#8fb08a','#6d936a',0);flag(32,GY-21,8,'#1573d6');pill('Join a running club',32,GY-34,{z:2.8,bg:'#c9f2cf'});
 if(k>.5){const[x,y]=[mix(20,30,(T*.3)%1),GY];hiker(x,y,6,1,1)}}};

/* T: timely — a start date and a finish date */
S.time={m:'alpineD',d(){letter('T',-32,-30,4.5);const t=cyc(10);
 box('#fff',-24,-22,56,40,3);box(LET.T,-24,-22,56,7,3);box(LET.T,-24,-18,56,3);txt('Training year',4,-18.5,3.2,'#fff',{h:1});
 const M=['Sep','Oct','Nov','Dec'];M.forEach((m,i)=>{const x=-20+i*13.5;txt(m,x+5,-10,2.8,'#0f2740',{h:1});for(let k=0;k<4;k++){const on=i*4+k<=t*1.6;box(on?'#d9ccf7':'#eef2f6',x,-6+k*5.4,10,4.4,1)}});
 pill('Start: this week',-14,22,{z:2.6,bg:'#c9f2cf'});pill('Finish: CO’s parade',22,22,{z:2.6,bg:'#ffc91f'})}};

/* the quick check banner hangs from a summit flagpole */
const quiz=m=>({y:HI,c:1,m,d(v){const y=v.sy(wide?.1:.12)+sin(T*.9)*1,x=wide?34:36,k=wide?1:1.1;
 cloud(-72,52,28,1,.8);cloud(70,54,32,4,.8);cloud(-72,-26,15,5,.7);
 const L=46*k,H=9*k,x1=x-2,n=40,W=i=>sin(i*.32-T*4)*(.3+i*.028);line('#e8eef4',1,x,y-8,x,y+30);dot('#ffc91f',x,y-8,1.2);
 g.beginPath();for(let i=0;i<=n;i++)g.lineTo(x1-i/n*L,y-H/2+W(i));g.lineTo(x1-L-3,y-H/4+W(n));g.lineTo(x1-L+.5,y+W(n));g.lineTo(x1-L-3,y+H/4+W(n));for(let i=n;i>=0;i--)g.lineTo(x1-i/n*L,y+H/2+W(i));g.closePath();g.fillStyle='#e2402b';g.fill();
 const s='Quick check',f=6.6*k*ZS;g.save();g.font=`700 ${f}px "Barlow Condensed","Arial Narrow",sans-serif`;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#fff';const tw=g.measureText(s).width/ZS;let cx=x1-L/2-tw/2;for(const ch of s){const cw=g.measureText(ch).width/ZS,i=(x1-cx-cw/2)/L*n;g.save();g.translate(cx,y+W(i)+.4);g.scale(1/ZS,1/ZS);g.fillText(ch,0,0);g.restore();cx+=cw}g.restore()}});
S.q1=quiz('alpine');

/* the official example, line by line */
S.example={m:'meadow',d(){const L=[['S','All badges sewn on, in the right spots.'],['M','Sew every Thursday. Check with my Flight Sgt.'],['A','Ask fellow cadets and my Flight Sgt.'],['T','Start this week. Done by CO’s parade.']];
 box('#fff',-34,-30,82,50,3);txt('By CO’s parade in December,',7,-24,3,'#0f2740',{h:1});txt('all my badges will be sewn on correctly.',7,-19.5,3,'#0f2740',{h:1});
 L.forEach(([k,s],i)=>{const on=smooth(.5+i*1.2,1+i*1.2,E%8.5);al(on);letter(k,-28,-9+i*7.5,2.6);txt(s,-23,-9+i*7.5,2.6,'#0f2740',{a:'left'});al(1)})}};

/* goal mapping: the handout fills in */
S.map={steps:4,m:'alpine',d(){const st=ST;const rows=['S  What do I want to do?','M  How much and how often?','A  How will I do it?','R  Can I do it?','T  When will I do it?'];
 box('#fff',-30,-32,70,62,3);txt('My SMART goal',5,-26,3.4,'#0f2740',{h:1});
 rows.forEach((r,i)=>{const y=-18+i*9.6;letter(r[0],-25,y,2.4);txt(r.slice(3),-21,y-1.6,2.4,'#4b5f72',{a:'left'});box('#eef2f6',-21,y+.6,56,3.4,1);if(st>=2&&SE>i*.5)box('rgba(21,115,214,.55)',-20,y+1.4,mix(8,48,R[i][0])*clamp((SE-i*.5)/1.2),1.8,.9)});
 if(st>=3){al(smooth(0,.6,SE));tick2(32,-26,5);al(1)}}};
