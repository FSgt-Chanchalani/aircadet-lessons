"""Add match-up and rapid-fire rounds (and real-time challenges where they fit) to the review games.
Each lesson's rounds are inserted once, just before TeamGame.init(, between /*ROUNDS*/ markers."""
import json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
T, F = True, False
R = {
 'M103.01': dict(
  match=('Match each responsibility to what it means.', [['Respect','Respect the leader and what teammates think'],['Cooperate','Together you get more done'],['Admit mistakes','Learn from experience'],['Accept criticism','Use ideas to do better'],['Assume responsibility','Take on the jobs the leader gives you']], 'These are five of a follower\'s responsibilities.'),
  rapid=('True or false? Go fast.', [['Being honest builds trust in a team',T],['A good follower ignores the team\'s goal',F],['Communication means speaking and listening',T],['You should hide your mistakes from the team',F],['Accept team members for who they are',T],['Constructive criticism should be ignored',F],['Knowing the job means being organized and prepared',T],['Only the leader needs to know the goal',F]], 'A good follower is honest, communicates both ways, owns mistakes and knows the goal.')),
 'M103.02': dict(
  match=('Match each SMART letter to its meaning.', [['Specific','Say exactly what you want'],['Measurable','How often, how long, how you\'ll track it'],['Attainable','People and things that can help'],['Realistic','Can you really do it?'],['Timely','A start date and a finish date']], 'SMART: Specific, Measurable, Attainable, Realistic, Timely.'),
  rapid=('True or false? Go fast.', [['A goal is an aim you work toward',T],['Short-term goals can lead to long-term goals',T],['A SMART goal has no finish date',F],['Measurable means you can track progress',T],['If a goal is too big, make it smaller',T],['Realistic means as hard as possible',F],['Running 2 km in two months can be a step toward 5 km',T]], 'Goals are aims you work toward; SMART goals are specific, measurable, attainable, realistic and timely.')),
 'M103.03': dict(
  match=('Match each part of a successful team to what it looks like.', [['Communication','Sharing information both ways'],['Cooperation and support','Helping each other get it done'],['Common goal','Everyone working toward the same aim'],['Esprit de corps','Pride and belonging']], 'A successful team has communication, cooperation and support, a common goal and esprit de corps.'),
  rapid=('True or false? Go fast.', [['Teamwork includes everyone for a better outcome',T],['Teamwork makes tasks harder',F],['Esprit de corps means pride and belonging',T],['A successful team needs a common goal',T],['Teambuilding activities build communication',T],['Good teams don\'t need to talk',F]], 'Teamwork includes everyone, makes tasks easier and builds communication.')),
 'M106.01': dict(
  match=('Match each characteristic of the Daisy 853C to its value.', [['Calibre','0.177 (4.5 mm)'],['Muzzle velocity','150.8 m per second'],['Weight','2.5 kg'],['Length','97.8 cm'],['Action','Single pump pneumatic, straight pull-bolt']], 'These are the characteristics from the lesson.'),
  rapid=('True or false? Go fast.', [['Red showing on the safety catch means ready to fire',T],['The bolt must be open to fire',F],['The pump handle is left partially open for safe rifle status',T],['The Military Police treat the air rifle as a firearm',T],['The front sight is a globe sight',T],['It loads one pellet at a time or with a 5-pellet clip',T],['The trigger guard is at the muzzle',F],['Keep the bolt closed when the rifle is out of the case and not firing',F]], 'Review of the parts and characteristics.')),
 'M106.02': dict(
  match=('Match each rifle status to what you check.', [['In the case','Bolt forward, action not cocked'],['On the firing line','Safety ON, bolt to the rear, pump partly open'],['Off the firing line','Safety rod in the barrel, seen in the feed track'],['Safety catch ON','Pushed right, no red'],['Safety catch OFF','Pushed left, red showing']], 'Safe rifle status changes with where the rifle is.'),
  rapid=('True or false? Go fast.', [['Treat the air rifle as if it is loaded',T],['It\'s fine to point an empty rifle at a friend',F],['Carry the rifle vertically to and from the firing point',T],['Rest your finger on the trigger while walking',F],['Wear safety glasses or goggles',T],['Wash your hands after every practice',T],['The arrow on the case shows the direction of the rifle inside',T],['Take the safety rod out before you reach the firing line',F]], 'The safety rod comes out once you are on the firing line.'),
  custom='safe'),
 'M106.03': dict(
  match=('Match each part of the body to the prone position rule.', [['Spine','Straight'],['Left leg','Parallel with the spine'],['Right foot','Turned out to the right'],['Butt plate','In the hollow of the right shoulder'],['Eye','5 to 15 cm from the rear sight']], 'These are the prone position, holding and aiming rules.'),
  rapid=('True or false? Go fast.', [['Pump only once per shot',T],['Pause 3 seconds with the pump handle fully extended',T],['Put the safety OFF while you load',F],['Sight alignment is eye, rear sight and front sight',T],['The line of white is light around the front sight tube',T],['Grip the fore end tightly with your left hand',F],['When unloading, move the bolt forward without a pellet',T],['On the shoulder, the muzzle points behind you',F]], 'Dry fire review of loading, firing and unloading.'),
  custom='drill'),
 'M106.04': dict(
  match=('Match each range command to what you do.', [['Cover off your firing point','Stand behind the firing point and wait'],['Place your equipment down and stand back','Equipment on the mat, stand back'],['Adopt the prone position','Lie down, pick up the rifle, eye protection on'],['Relay, cease fire','Stop, safety ON, rifle down'],['Change targets','Walk down the lane, replace targets, come back']], 'Each command has one action.'),
  rapid=('True or false? Go fast.', [['Horseplay is allowed between relays',F],['Rifles always point down range',T],['You can eat near the pellets if you are careful',F],['The RSO\'s orders are obeyed at all times',T],['Prove a rifle safe when someone hands it to you',T],['Everyone reads or is briefed on the Range Standing Orders',T],['Rifles not in use need a safety rod in the barrel',T],['Only the RSO needs to know the commands',F]], 'The general range rules.')),
 'M106.05': dict(
  match=('Match each part of the range briefing to what it covers.', [['Range layout','Danger areas, facilities, ways in and out'],['Course of fire','Type, distance, targets, rounds, scoring'],['Relays','How many, which one, when'],['First aid and emergencies','First aid point, first aider, emergency plan'],['Personal hygiene','Wash your hands after ammo or rifles']], 'The range briefing comes before any firing.'),
  rapid=('True or false? Go fast.', [['You must pass the handling test before firing pellets',T],['The RSO normally gives the range briefing',T],['You can skip the briefing if you fired last week',F],['No red showing means the safety catch is ON',T],['ACTS: Assume every firearm is loaded',T],['Washing hands is only needed if they look dirty',F],['The briefing ends with your questions',T]], 'Briefing, handling test, firing, wash hands.')),
 'M107.01': dict(
  match=('Match each PO number to its subject.', [['101','Citizenship'],['103','Leadership'],['106','Air Rifle Marksmanship'],['108','Drill and Ceremonial'],['190','Aircrew Survival']], 'Each subject area is a performance objective with a number.'),
  rapid=('True or false? Go fast.', [['PO stands for performance objective',T],['Band can be optional training',T],['Aircrew Survival includes an overnight exercise',T],['Radio Communication teaches the phonetic alphabet',T],['Leadership is PO 108',F],['You build a model rocket in Aerospace',T],['Optional training replaces mandatory training',F]], 'Level One has seventeen POs plus optional training.')),
 'M107.02': dict(
  match=('Match each cadet rank to its badge.', [['Leading Air Cadet','A propeller'],['Corporal','Two chevrons'],['Sergeant','Three chevrons'],['Flight Sergeant','Three chevrons and a crown'],['Warrant Officer Second Class','A crown in a wreath']], 'Cadet rank badges from LAC to WO II.'),
  rapid=('True or false? Go fast.', [['A Captain wears two thick braids',T],['An Officer Cadet wears one thick braid',F],['A Lieutenant wears one thick and one thin braid',T],['A Major wears three thick braids',F],['A Colonel wears four thick braids',T],['A General has four maple leaves in a diamond',T],['WO I is the highest cadet rank',T],['An Air Cadet wears one chevron',F]], 'Officer braid and general officer maple leaves.')),
 'M107.03': dict(
  match=('Match each situation to the right compliment.', [['Addressing a cadet NCO','Attention, no salute'],['Addressing a commissioned officer','Attention and a salute'],['Officer in a hallway','Turn your head, polite greeting'],['Entering an office','Attention in the doorway, ask to enter'],['Officer not in uniform','Pay compliments']], 'Who you salute depends on the commission and the place.'),
  rapid=('True or false? Go fast.', [['Subordinate officers are saluted',F],['You salute a commissioned officer after you approach',T],['Salutes are usually not given inside buildings',T],['Dismiss yourself from an NCO by turning left',F],['Salute when the national flag is raised',T],['Only Canada\'s anthem gets compliments',F],['Pay compliments to the quarterdeck when boarding a navy ship',T]], 'Commissioned officers are saluted; cadet NCOs and subordinate officers are not.')),
 'M107.04': dict(
  match=('Match each part to what it means.', [['To Learn','From qualified people in many fields'],['To Serve','In your community and your squadron'],['To Advance','Gain knowledge, then pass it on'],['The mission','Prepare youth for the move to adulthood'],['The vision','Prepare the leaders of tomorrow']], 'The motto, mission and vision.'),
  rapid=('True or false? Go fast.', [['The motto is To Learn, To Serve, To Advance',T],['The aim includes promoting physical fitness',T],['The aim includes interest in sea, land and air activities',T],['The vision describes boring, unsafe activities',F],['The mission is delivered through a community-based program',T],['To Advance means keeping what you learn to yourself',F]], 'Aim, mission, vision and motto.')),
 'M107.05': dict(
  match=('Match each uniform rule to its measurement.', [['Wedge front edge above the right eyebrow','2.5 cm'],['Most extra jacket belt left of the buckle','8 cm'],['Shoulder badge top below the shoulder seam','2 cm'],['Nametag length','6.3 cm'],['Longest taper-trimmed hair','15 cm']], 'Measurements from the dress instructions.'),
  rapid=('True or false? Go fast.', [['The wedge sits on the right side of the head',T],['The nametag shows your full name',F],['Boots are laced side to side',T],['Shoulder flashes also go on the short sleeve shirt',F],['Carry a briefcase in your left hand',T],['Jacket sleeves have a sharp crease',F],['Grey wool socks go with boots',T],['Mirrored sunglasses are allowed in uniform',F]], 'Wear and care of the uniform.')),
 'M107.06': dict(
  match=('Match each course to the first summer you can take it.', [['General Training','The summer after Level One'],['Basic Survival','Summer of year 2'],['Glider Pilot Scholarship','Summer of year 3'],['Oshkosh Trip','Summer of year 4'],['International Air Cadet Exchange','Summer of year 5']], 'From the official guide. Check this year\'s list with your squadron.'),
  rapid=('True or false? Go fast.', [['GT is two weeks long',T],['Whitehorse is a GT location',T],['Power Pilot Scholarship is three weeks',F],['Most basic courses are three weeks',T],['Drill is common training shared with sea and army cadets',F],['GT includes an aircrew survival exercise',T]], 'GT and summer program areas.')),
 'M108.01': dict(
  match=('Match each word of command to the action.', [['STAND AT EASE BY NUMBERS, SQUAD—ONE','Bend the left knee'],['STAND—EASY','Close hands, arms to attention, relax'],['SQUAD (at stand easy)','Back to stand at ease'],['ATTEN—TION (from stand at ease)','Both movements at once, timing ONE']], 'Words of command for the three positions.'),
  rapid=('True or false? Go fast.', [['At attention the feet are turned out at 30 degrees',T],['At stand at ease the heels are 25 cm apart',T],['At stand at ease the thumbs are hooked together',F],['Stand easy can be ordered from attention',F],['At stand easy you may talk',F],['At attention the thumbs line up with the trouser seam',T],['Coming to attention, the foot goes down toe first, then heel',T]], 'Attention, stand at ease and stand easy.'),
  custom='command'),
}

CUSTOM = {
# ---- M106.02: make an unsafe rifle safe, fast ----
'safe': r"""{type:'custom',make:()=>{let iv,st={bolt:Math.random()<.5?'fwd':'rear',safety:Math.random()<.5?'OFF':'ON',pump:['closed','open'][Math.floor(Math.random()*2)],rod:'out'};if(st.bolt==='rear'&&st.safety==='ON')st.safety='OFF';
 const need={bolt:'rear',safety:'ON',pump:'partly open',rod:'in barrel'},cyc={bolt:['fwd','rear'],safety:['ON','OFF'],pump:['closed','partly open','open'],rod:['out','in barrel']},lab={bolt:'Bolt',safety:'Safety catch',pump:'Pump lever',rod:'Safety rod'};
 return {q:'Real time: make this rifle safe. Individual safety precautions, 20 seconds.',why:'Bolt open fully to the rear, safety catch ON, pump lever partially open, safety rod in the barrel.',answer:'Bolt to the rear, safety ON, pump partly open, rod in the barrel',
 stop(){clearInterval(iv)},
 mount(box,done){box.style.gridTemplateColumns='1fr 1fr';const t0=performance.now(),secs=20,btn={};
  const info=document.createElement('div');info.className='piece';info.style.gridColumn='1 / -1';info.dataset.n='!';info.textContent='Tap each part until it is in safe rifle status.';
  Object.keys(cyc).forEach(k=>{const b=document.createElement('button');b.type='button';b.className='piece';b.onclick=()=>{const c=cyc[k];st[k]=c[(c.indexOf(st[k])+1)%c.length];draw()};btn[k]=b});
  const go=document.createElement('button');go.type='button';go.className='check';go.textContent='Rifle is safe';go.style.gridColumn='1 / -1';
  const draw=()=>{Object.keys(btn).forEach(k=>{btn[k].textContent=lab[k]+': '+st[k];btn[k].dataset.n=st[k]===need[k]?'✓':'';btn[k].classList.toggle('in',st[k]===need[k])})};
  go.onclick=()=>{const n=Object.keys(need).filter(k=>st[k]===need[k]).length;clearInterval(iv);done(n===4,n/4*(n===4?Math.max(.6,1-(performance.now()-t0)/1000/secs*.4):1))};
  iv=setInterval(()=>{const left=Math.max(0,secs-(performance.now()-t0)/1000);info.textContent=Math.ceil(left)+' s left. Tap each part until it is in safe rifle status.';if(left<=0){clearInterval(iv);const n=Object.keys(need).filter(k=>st[k]===need[k]).length;done(n===4,n/4)}},200);
  box.replaceChildren(info,...Object.values(btn),go);draw()}}}}""",
# ---- M106.03: real-time load, aim and fire (dry fire drill) ----
'drill': r"""{type:'custom',make:()=>{let iv,raf,dead=false;
 const LOAD=['Pick up the rifle (left hand)','Safety catch ON','Pump: hold 3 seconds','Close the pump handle','Load the pellet','Close the bolt'];
 return {q:'Real time: “Relay, load, commence firing.” Load in order, then aim and fire.',why:'Pick up, safety ON, pump and hold 3 seconds, close the pump, load, close the bolt; then safety OFF, aim, squeeze.',answer:'Load in order, safety OFF, aim, squeeze',
 stop(){dead=true;clearInterval(iv);cancelAnimationFrame(raf)},
 mount(box,done){box.style.gridTemplateColumns='1fr 1fr';let step=0,errs=0,phase='load',hold=0,holdT=0;const t0=performance.now(),secs=45;
  const info=document.createElement('div');info.className='piece';info.style.gridColumn='1 / -1';info.dataset.n='RSO';
  const btns=LOAD.map((s,i)=>{const b=document.createElement('button');b.type='button';b.className='piece';b.textContent=s;b.dataset.i=i;return b});
  const order=btns.slice().sort(()=>Math.random()-.5);
  const flash=m=>{info.textContent=m;info.classList.add('no');setTimeout(()=>info.classList.remove('no'),500)};
  btns.forEach((b,i)=>{
   if(i===2){b.onpointerdown=e=>{if(phase!=='load')return;if(step!==2){errs++;flash('Cease fire! Wrong order.');return}hold=performance.now();holdT=0};
    const up=()=>{if(!hold)return;const d=(performance.now()-hold)/1000;hold=0;if(d>=3){b.classList.add('in');b.dataset.n='✓';step=3;info.textContent='Pump handle closed next.'}else{errs++;flash('Hold the pump for the full 3 seconds.');b.textContent=LOAD[2]}};
    b.onpointerup=up;b.onpointerleave=up}
   else b.onclick=()=>{if(phase!=='load')return;if(i!==step){errs++;flash('Cease fire! Wrong order.');return}b.classList.add('in');b.dataset.n='✓';step++;info.textContent=step<LOAD.length?'Good. Next step.':'Loaded. Safety OFF, aim, squeeze.';if(step===LOAD.length)fire()}});
  const cv=document.createElement('canvas');cv.style.gridColumn='1 / -1';cv.style.width='100%';cv.style.height='190px';cv.style.display='none';cv.style.touchAction='none';
  const sq=document.createElement('button');sq.type='button';sq.className='check';sq.textContent='Safety OFF';sq.style.gridColumn='1 / -1';sq.style.display='none';
  let off=false,wx=0,wy=0;
  function fire(){phase='fire';btns.forEach(b=>b.style.display='none');cv.style.display='block';sq.style.display='';const g=cv.getContext('2d');
   const draw=t=>{if(dead)return;const W=cv.clientWidth,H=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);if(cv.width!==W*d){cv.width=W*d;cv.height=H*d}g.setTransform(d,0,0,d,0,0);
    g.fillStyle='#e9e6dc';g.fillRect(0,0,W,H);const k=t/1000;wx=Math.sin(k*1.3)*.5+Math.sin(k*2.9)*.35;wy=Math.cos(k*1.7)*.45+Math.sin(k*3.7)*.3;
    const R=H*.42,cx=W/2,cy=H/2;g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();g.fillStyle='#f6f3ea';g.fillRect(0,0,W,H);
    const bx=cx+wx*R*.55,by=cy+wy*R*.55;g.fillStyle='#111';g.beginPath();g.arc(bx,by,R*.26,0,7);g.fill();g.restore();
    g.lineWidth=R*.13;g.strokeStyle='#222';g.beginPath();g.arc(cx,cy,R*.62,0,7);g.stroke();g.lineWidth=R*.2;g.strokeStyle='#555';g.beginPath();g.arc(cx,cy,R+R*.1,0,7);g.stroke();
    g.font='700 13px system-ui';g.fillStyle='#111';g.textAlign='left';g.fillText(off?'SAFETY OFF: squeeze when the bull is centred':'Safety is ON',8,18);raf=requestAnimationFrame(draw)};raf=requestAnimationFrame(draw)}
  sq.onclick=()=>{if(phase!=='fire')return;if(!off){off=true;sq.textContent='Squeeze the trigger';info.textContent='Aim: bull centred in the front sight, then squeeze.';return}
   phase='done';const dist=Math.hypot(wx,wy)*.55,ring=Math.max(0,Math.min(10,Math.round(10-dist*10)));cancelAnimationFrame(raf);clearInterval(iv);
   const time=(performance.now()-t0)/1000,frac=Math.max(.1,Math.min(1,ring/10-errs*.1-Math.max(0,time-25)/100));info.textContent='Shot scored '+ring+'. Mistakes: '+errs+'.';setTimeout(()=>done(ring>=7&&errs<=1,frac,'Shot scored '+ring+', mistakes '+errs),700)};
  iv=setInterval(()=>{const left=Math.max(0,secs-(performance.now()-t0)/1000);if(phase==='load')info.textContent=info.classList.contains('no')?info.textContent:Math.ceil(left)+' s. Step '+(step+1)+' of 6: tap the next step'+(step===2?' (press and HOLD for 3 s)':'')+'.';
   if(left<=0&&phase!=='done'){phase='done';cancelAnimationFrame(raf);clearInterval(iv);done(false,step/12,'Out of time at step '+(step+1)+' of 6')}},250);
  box.replaceChildren(info,...order,cv,sq)}}}}""",
# ---- M108.01: react to the word of command ----
'command': r"""{type:'custom',make:()=>{let tm,dead=false;
 return {q:'Real time: listen for the word of command and tap the right position, fast.',why:'ATTEN—TION, STAND AT EASE, STAND—EASY (only from stand at ease), SQUAD (back to stand at ease).',answer:'Attention / Stand at ease / Stand easy, on each command',
 stop(){dead=true;clearTimeout(tm)},
 mount(box,done){box.style.gridTemplateColumns='1fr 1fr 1fr';const seq=[];let cur='att';for(let i=0;i<7;i++){const opts=cur==='att'?[['STAND AT EASE','ease']]:cur==='ease'?[['ATTEN—TION','att'],['STAND—EASY','easy']]:[['SQUAD','ease']];const o=opts[Math.floor(Math.random()*opts.length)];seq.push(o);cur=o[1]}
  let n=0,good=0;const cmd=document.createElement('div');cmd.className='piece';cmd.style.gridColumn='1 / -1';cmd.style.fontSize='1.4em';cmd.style.minHeight='80px';cmd.dataset.n='📣';
  const names={att:'Attention',ease:'Stand at ease',easy:'Stand easy'},bs={};['att','ease','easy'].forEach(k=>{const b=document.createElement('button');b.type='button';b.className='opt';b.textContent=names[k];b.dataset.n=k==='att'?'1':k==='ease'?'2':'3';b.onclick=()=>pick(k);bs[k]=b});
  const say=t=>{try{const u=new SpeechSynthesisUtterance(t.replace('—',' '));u.rate=1.1;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
  const next=()=>{if(dead)return;if(n>=seq.length){done(good>=5,good/seq.length,good+' of '+seq.length+' commands right');return}cmd.textContent=seq[n][0];say(seq[n][0]);Object.values(bs).forEach(b=>b.classList.remove('ok','no'));clearTimeout(tm);tm=setTimeout(()=>{n++;next()},3000)};
  const pick=k=>{if(n>=seq.length)return;const ok=k===seq[n][1];if(ok)good++;bs[k].classList.add(ok?'ok':'no');clearTimeout(tm);n++;setTimeout(next,450)};
  box.replaceChildren(cmd,bs.att,bs.ease,bs.easy);setTimeout(next,600)}}}}""",
}

def js(v): return json.dumps(v, ensure_ascii=False)
for lid, d in R.items():
    f = root / 'lessons/level-1' / lid / 'game.html'
    s = f.read_text()
    s = re.sub(r'/\*ROUNDS\*/.*?/\*ROUNDS\*/\n?', '', s, flags=re.S)
    mq, mp, mw = d['match']; rq, ri, rw = d['rapid']
    first = 'sections[0]'; last = 'sections[sections.length-1]'
    code = '/*ROUNDS*/\n'
    code += f"{first}.rounds=({first}.rounds||[]).concat([{{type:'match',make:()=>({{q:{js(mq)},pairs:{js(mp)},why:{js(mw)}}})}}]);\n"
    code += f"{last}.rounds=({last}.rounds||[]).concat([{{type:'rapid',make:()=>({{q:{js(rq)},items:{js(ri)},secs:25,why:{js(rw)}}})}}]);\n"
    if d.get('custom'):
        code += f"{last}.rounds.push({CUSTOM[d['custom']]});\n"
    code += '/*ROUNDS*/\n'
    i = s.index('TeamGame.init(')
    s = s[:i] + code + s[i:]
    f.write_text(s)
    print('rounds added', lid)
