const S={};
const cyc=(d,o=0)=>((E+o)%d);
/* ---------- team day on the squadron field ---------- */
MD.field=mood(['#5aa8e6','#98d0f2','#e8f6fb'],['#9cc7b8','#76ad97'],['#5fae56','#348445'],'#2a7044',['#ffffff','#eef6fb','#bcd4e6'],0,0);
MD.fieldD=mood(['#17497f','#2f6fa8','#93c3e0'],['#4c8a84','#376f6b'],['#3f8f4a','#1f5e35'],'#1d5235',['#ffffff','#d6e8f4','#90b5d2'],0,1);
MD.gym=mood(['#2a3150','#3d4772','#6a6f9a'],['#3b4466','#2d3555'],['#c08a4a','#8f6230'],'#5a3f22',['#6d76a0','#4c5684','#323a62'],.05,1);
const TEAM=['#e2402b','#ff8a2b','#ffc91f','#36b37e','#1573d6','#7b4fd6','#e85fa8','#2bb3c0','#8d6e3f','#5aa9ff'];
function person(x,y,s,c,o={}){const sw=o.walk?sin(T*7+x)*.16:0;line('#1a2c48',s*.1,x-s*.07,y-s*.32,x-s*.08+s*sw,y);line('#1a2c48',s*.1,x+s*.07,y-s*.32,x+s*.08-s*sw,y);
 poly(c,[[x-s*.15,y-s*.72],[x+s*.15,y-s*.72],[x+s*.2,y-s*.28],[x-s*.2,y-s*.28]]);dot(o.skin||['#e0ab83','#8d5524','#c68642','#f1c27d','#a86b3c'][abs(floor(x*7))%5],x,y-s*.85,s*.13);
 const la=o.arm??-.4,ra=o.armR??-.4;line(c,s*.08,x-s*.13,y-s*.66,x-s*.13-s*.28*cos(la),y-s*.66-s*.28*sin(la)*-1);line(c,s*.08,x+s*.13,y-s*.66,x+s*.13+s*.28*cos(ra),y-s*.66-s*.28*sin(ra)*-1)}
function board(x,y,w,h,title,o={}){box('rgba(15,39,64,.2)',x+.7,y+.9,w,h,3);box('#fff',x,y,w,h,3);if(title){box(o.tc||'#0f2740',x,y,w,6.4,3);box(o.tc||'#0f2740',x,y+3.2,w,3.2);txt(title,x+w/2,y+3.4,3.2,'#fff',{h:1})}}
function tick2(x,y,s,c='#2f9e4f'){g.lineCap='round';g.lineJoin='round';line(c,s*.22,x-s*.5,y,x-s*.12,y+s*.38,x+s*.55,y-s*.45);g.lineCap='butt';g.lineJoin='miter'}
function kite(x,y,s,ang=0,dir=1){g.save();g.translate(x,y);g.rotate(ang*.4+sin(T*2)*.06);const k=s*.3;
 poly('#e2402b',[[0,-k],[k*.7,0],[0,k*1.3],[-k*.7,0]]);poly('#ffc91f',[[0,-k],[k*.7,0],[0,0]]);poly('#1573d6',[[0,k*1.3],[-k*.7,0],[0,0]]);line('#0f2740',k*.05,0,-k,0,k*1.3);line('#0f2740',k*.05,-k*.7,0,k*.7,0);
 g.strokeStyle='#0f2740';g.lineWidth=k*.04;g.beginPath();g.moveTo(0,k*1.3);for(let i=1;i<=12;i++)g.lineTo(sin(T*5+i*.7)*k*.25*dir*-1-i*k*.12*dir,k*1.3+i*k*.16);g.stroke();
 for(let i=1;i<4;i++){const ty=k*1.3+i*k*.55,tx=sin(T*5+i*2)*k*.25*dir*-1-i*k*.42*dir;poly(['#ff8a2b','#36b37e','#7b4fd6'][i-1],[[tx-k*.12,ty-k*.08],[tx+k*.12,ty-k*.08],[tx,ty+k*.12]])}g.restore()}
const TRANSIT=kite;
function confetti(n=40,a=1){for(let i=0;i<n;i++){const q=R[i+400],f=(q[1]+T*(.12+q[2]*.08))%1,x=-55+q[0]*110+sin(T*2+i)*2,y=-45+f*75;al(a*.9*(1-smooth(.85,1,f)));g.save();g.translate(x,y);g.rotate(T*3+i);box(TEAM[i%10],-.8,-.4,1.6,.8);g.restore()}al(1)}

/* a ring of cadets holding hands, for the title and the end */
function ring(end){const n=10,cx=6;for(const back of[1,0])for(let i=0;i<n;i++){const a=i/n*TAU+T*.15,x=cx+cos(a)*42,dz=sin(a),s=17+dz*4;if((dz<0)===!!back)person(x,GY+2+dz*5,s,TEAM[i],{arm:.4,armR:.4})}
 if(end)confetti(50,smooth(.5,2,E))}
S.title={z:.62,c:1,dy:-14,m:'dawn',bg:()=>sun(40,GY-12-smooth(0,9,E)*8,6),d:()=>ring(0)};
S.end={z:.62,c:1,dy:-14,m:'gold',d:()=>ring(1)};

/* why: one cadet can't lift the log; the team can */
S.why={m:'field',d(){const t=cyc(9),k=smooth(3,5,t)*(1-smooth(8.4,9,t)),ly=GY-2-k*8;
 g.save();g.translate(4,ly);box('#8d5a2b',-30,-2.6,60,5.2,2.6);for(let i=0;i<7;i++)line('#6b4220',.3,-26+i*8,-1.5,-22+i*8,1.5);dot('#b07a42',30,0,2.6);dot('#d39a5a',30,0,1.6);g.restore();
 if(t<2.8){person(-30,GY,12,TEAM[0],{arm:-.2,armR:-.2});pill('Alone: too heavy',4,GY-16,{z:2.8,bg:'#ffd5cc'})}
 else{for(let i=0;i<6;i++){person(-22+i*10,GY,11+(i%2),TEAM[i],{arm:1.2,armR:1.2})}if(k>.5)pill('Together: easier',4,ly-10,{z:2.8,bg:'#c9f2cf'})}}};

/* human knot: a tangled ring of hands untangles into a circle */
const KN=10,KP=[3,7,1,9,5,0,8,2,6,4];/* tangled seat for each cadet in the ring */
S.knot={steps:3,m:'fieldD',d(){board(-30,-36,64,62,'Human Knot');const cx=2,cy=-2,r=20,t=ST<3?0:smooth(.5,6,SE%9)*(1-smooth(8.3,9,SE%9));
 const pos=i=>{const a0=KP[i]/KN*TAU-PI/2,a1=i/KN*TAU-PI/2,rr=mix(r*.75,r,t);return[cx+cos(mix(a0,a1,t))*rr+sin(T*1.3+i)*(1-t)*1.2,cy+sin(mix(a0,a1,t))*rr+cos(T*1.1+i*2)*(1-t)*1.2]};
 const show=ST>=1;for(let i=0;i<KN;i++){if(!show)break;const[a,b]=pos(i),[c,d]=pos((i+1)%KN);if(ST===1&&i%2)continue;line(ST>=3&&t>.95?'#2f9e4f':'#ff8a2b',1.1,a,b,c,d)}
 for(let i=0;i<KN;i++){const[x,y]=ST===0?[cx+cos(i/KN*TAU)*r,cy+sin(i/KN*TAU)*r]:pos(i);dot('#fff',x,y,2.8);dot(TEAM[i],x,y,2.2)}
 pill(['Stand in a circle','Right hand: grab someone not beside you','Left hand: the same','Don’t let go. Untangle!'][min(ST,3)],cx,30,{z:2.8,bg:ST>=3&&t>.95?'#c9f2cf':'#ffc91f'})}};

/* memory: a collage for 15 seconds, then hidden */
const ICONS=[
 (x,y)=>sun(x,y,2.2),(x,y)=>tree(x,y+4,8,1,[47,122,75],0),(x,y)=>house(x,y+3.5,7,0),(x,y)=>glider(x,y,9,0),(x,y)=>moon(x,y,2.4),
 (x,y)=>cloud(x,y+1,6,2,1,[[255,255,255],[220,232,244],[170,195,220]]),(x,y)=>flake(x,y,3,T*.2,'#1573d6',.12,2),(x,y)=>ball(x,y,2.6),(x,y)=>{dot('#e2402b',x,y+.5,2.6);line('#5b4032',.5,x,y-2,x+.6,y-3.4);ell('#36b37e',x+1.6,y-3,1.3,.6,-.4)},
 (x,y)=>{dot('#0f2740',x,y,3);dot('#fff',x,y,2.5);line('#0f2740',.4,x,y,x,y-2);line('#0f2740',.4,x,y,x+1.5,y)},
 (x,y)=>{g.fillStyle='#ffc91f';g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU-PI/2,r=i%2?1.3:3;g.lineTo(x+cos(a)*r,y+sin(a)*r)}g.fill()},
 (x,y)=>{dot('#c9a227',x-1.4,y,1.8);dot('#fff',x-1.4,y,.8);box('#c9a227',x,y-.4,4,.8);box('#c9a227',x+2.6,y,.6,1.4)},
 (x,y)=>{box('#1573d6',x-2,y-2,4,4.4,.5);g.strokeStyle='#1573d6';g.lineWidth=.6;g.beginPath();g.arc(x+2.2,y,1.2,-PI/2,PI/2);g.stroke()},
 (x,y)=>{line('#7a4a22',.5,x-2,y+3,x-2,y-3);poly('#e2402b',[[x-2,y-3],[x+2.6,y-1.6],[x-2,y-.2]])},
 (x,y)=>{poly('#36b37e',[[x-3,y+2.4],[x,y-2.6],[x+3,y+2.4]]);poly('#1f7a4a',[[x,y-2.6],[x+3,y+2.4],[x+.8,y+2.4]])}];
S.memory={steps:4,m:'field',d(){const sh=ST===1&&SE<15;board(-34,-36,72,58,sh?'Look for 15 seconds':ST===0?'Memory':'What do you remember?');
 if(sh){ICONS.forEach((f,i)=>{const x=-26+(i%5)*14,y=-22+floor(i/5)*14;f(x,y)});const left=max(0,15-SE);box('#e6eef5',-30,14,64,3,1.5);box('#e2402b',-30,14,64*left/15,3,1.5);txt(Math.ceil(left)+' s',2,18.5,3,'#0f2740',{h:1})}
 else if(ST===0){for(let i=0;i<15;i++){const x=-26+(i%5)*14,y=-22+floor(i/5)*14;box('#e6eef5',x-4.5,y-4.5,9,9,1.5);txt('?',x,y,4,'#9fb2c4',{h:1})}}
 else if(ST>=2){for(let i=0;i<5;i++)line('#c8d6e3',.4,-28,-20+i*6,34,-20+i*6);
  const me=ST>=2?min(5,floor(SE*1.2)):0,team=ST>=3?min(11,floor(SE*1.6)):0;
  pill('You alone: '+(ST>=2?Math.max(me,ST>2?5:me):0),-14,12,{z:3,bg:'#fff3c4'});if(ST>=3)pill('Your team: '+(ST>=4?11:team),18,12,{z:3,bg:'#c9f2cf'})}}};

/* silent birthdays: line up oldest to youngest without talking */
const BD=[[7,'Jul'],[2,'Feb'],[11,'Nov'],[4,'Apr'],[9,'Sep'],[1,'Jan'],[6,'Jun']];
const SW=(()=>{const a=BD.map((b,i)=>i),s=[];for(let i=0;i<a.length;i++)for(let j=0;j<a.length-1-i;j++)if(BD[a[j]][0]>BD[a[j+1]][0]){s.push(j);[a[j],a[j+1]]=[a[j+1],a[j]]}return s})();
S.bday={m:'gym',d(){const per=1.1,t=cyc(SW.length*per+6),k=min(SW.length,floor(t/per)),f=smooth(0,.8,(t/per)%1);
 const ord=BD.map((b,i)=>i);for(let i=0;i<k;i++){const j=SW[i];[ord[j],ord[j+1]]=[ord[j+1],ord[j]]}
 const xs=new Array(BD.length);ord.forEach((p,slot)=>xs[p]=slot);if(k<SW.length){const j=SW[k];const a=ord[j],b=ord[j+1];xs[a]=mix(j,j+1,f);xs[b]=mix(j+1,j,f)}
 const done=k>=SW.length;BD.forEach(([m,n],i)=>{const x=-36+xs[i]*12,y=GY;person(x,y,13,TEAM[i],{arm:done?.3:-.1+sin(T*4+i)*.5,armR:-.6});
  if(done)pill(n,x,y-17,{z:2.5,bg:'#fff'});else{al(.85);for(let d=0;d<min(m,4);d++)dot('#fff',x-1.8+d*1.2,y-17,.45);al(1)}});
 pill(done?'Oldest to youngest!':'No talking. Use hands.',0,GY+8,{z:2.8,bg:done?'#c9f2cf':'#ffc91f'});
 g.save();g.translate(38,-26);dot('#fff',0,0,5);line('#e2402b',1.2,-3.5,3.5,3.5,-3.5);txt('Shh',0,-.1,2.6,'#0f2740',{h:1});g.restore()}};

/* the discussion: four questions on a flipchart */
S.discuss={steps:3,m:'fieldD',d(){board(-30,-36,62,60,'Talk about it',{tc:'#1573d6'});
 const Q=['Advantages of teamwork you noticed?','What made the team successful?','What was frustrating?','Why is teamwork important?'];
 Q.forEach((q,i)=>{al(i<=ST?1:.25);dot('#1573d6',-25,-22+i*11,2);txt(String(i+1),-25,-21.8,2.4,'#fff',{h:1});txt(q,-21,-22+i*11,2.6,'#0f2740',{a:'left'});al(1)});
 for(let i=0;i<4;i++){const x=-22+i*14;person(x,GY+2,9,TEAM[i+3],{armR:i===ST%4?1.3:-.4})}}};

/* four pillars hold up the bridge */
S.chars={m:'field',d(){const P=[['Communication','#1573d6'],['Cooperation and support','#36b37e'],['A common goal','#ffc91f'],['Esprit de corps','#e2402b']];
 const n=floor(clamp(E/1.3,0,4.99));box('#8d5a2b',-44,-12,96,5,1.5);txt('A successful team',4,-9.6,3,'#fff',{h:1});
 P.forEach(([s,c],i)=>{const x=-34+i*25,h=smooth(i*1.3,i*1.3+1,E%14);box(c,x-4,-7+(1-h)*35,8,35*h,1);if(h>.9){g.save();g.translate(x,10);g.rotate(-PI/2);txt(s,0,0,2.4,'#fff',{h:1});g.restore()}});
 for(let i=0;i<4;i++)person(-20+i*16,-12,7,TEAM[i])}};

/* advantages: everyone in, lighter load, more talking */
S.adv={m:'field',d(){const A=[['Includes everyone','#1573d6'],['Tasks are easier','#36b37e'],['Better communication','#ff8a2b']];
 A.forEach(([s,c],i)=>{const x=-30+i*30,on=smooth(i*1.2,i*1.2+.8,E%12);al(on);pill(s,x,-28,{z:2.8,bg:c,c:'#fff'});al(1)});
 g.save();g.translate(2,GY-16);box('#8d5a2b',-34,-2,68,4,2);g.restore();for(let i=0;i<7;i++)person(-30+i*10,GY,12,TEAM[i],{arm:1.2,armR:1.2,walk:1});
 for(let i=0;i<3;i++){const f=(T*.5+i/3)%1;al(sin(PI*f));dot('#fff',-20+i*20,GY-28-f*6,1.4);dot('#fff',-18+i*20,GY-29-f*6,1);al(1)}}};

/* quick check banner towed by a kite string */
const quiz=m=>({y:HI,c:1,m,d(v){const y=v.sy(wide?.1:.12)+sin(T*.9)*1,x=wide?30:33,k=wide?1:1.1;
 cloud(-72,52,28,1,.8);cloud(70,54,32,4,.8);cloud(76,-22,13,2,.7);cloud(-72,-26,15,5,.7);
 const L=46*k,H=9*k,x1=x-13*k,n=40,W=i=>sin(i*.32-T*4)*(.3+i*.028);line(ink(),.25,x-4*k,y,x1,y);
 g.beginPath();for(let i=0;i<=n;i++)g.lineTo(x1-i/n*L,y-H/2+W(i));g.lineTo(x1-L-3,y-H/4+W(n));g.lineTo(x1-L+.5,y+W(n));g.lineTo(x1-L-3,y+H/4+W(n));for(let i=n;i>=0;i--)g.lineTo(x1-i/n*L,y+H/2+W(i));g.closePath();g.fillStyle='#e2402b';g.fill();
 const s='Quick check',f=6.6*k*ZS;g.save();g.font=`700 ${f}px "Barlow Condensed","Arial Narrow",sans-serif`;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#fff';const tw=g.measureText(s).width/ZS;let cx=x1-L/2-tw/2;for(const ch of s){const cw=g.measureText(ch).width/ZS,i=(x1-cx-cw/2)/L*n;g.save();g.translate(cx,y+W(i)+.4);g.scale(1/ZS,1/ZS);g.fillText(ch,0,0);g.restore();cx+=cw}g.restore();
 kite(x,y-3,22*k,0,1)}});
S.q1=quiz('field');
