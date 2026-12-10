/* ---------- questions: first option is correct; order is shuffled in play ---------- */
const LEG=[{n:'Humidity',m:'day',k:3},{n:'Temperature',m:'hot',k:4},{n:'Temperature and humidity',m:'meadow',k:3},{n:'Clouds and precipitation',m:'rain',k:3},{n:'Types of precipitation',m:'winter',k:4}];
const HP='Which heating process is this?',CP='Which cooling process is this?',PP='Which type of precipitation is this?';
/* [question, [options], explanation, scene to show, topic key so one game never asks the same thing twice] */
const BANK=[[
 ['What does humidity describe?',['Water vapour in the air','Heat in the air','Movement of the air'],'Humidity is the moisture, or water vapour, in an air mass.'],
 ['Condensation is a change from…',['Gas to liquid','Liquid to gas','Gas to solid'],'In condensation, a gas becomes denser and turns into a liquid.',,'co'],
 ['Deposition is a change from…',['Gas to solid','Gas to liquid','Solid to liquid'],'The gas turns straight into a solid without becoming a liquid first.'],
 ['Sublimation is a change from…',['Solid to gas','Gas to solid','Liquid to gas'],'Sublimation is the reverse of deposition: ice turns straight into vapour.'],
 ['Which change is this?',['Condensation','Deposition','Evaporation'],'The vapour cools and packs together into liquid drops. That is condensation.','cond','co'],
 ['What usually causes condensation?',['Cooling','Heating','Drying'],'When air cools enough, its water vapour condenses into liquid.',,'co'],
 ['Air that cools to its dew point becomes…',['Saturated','Dry','Frozen'],'Dew point is the temperature air must be cooled to, at constant pressure, to become saturated.',,'dp'],
 ['The air is 12 °C and the dew point is 11 °C. The air is…',['Nearly saturated','Very dry','Below freezing'],'A small gap between temperature and dew point means the air is nearly saturated.',,'dp'],
 ['What does 100% relative humidity mean?',['The air is saturated','The air is dry','The air is freezing'],'At 100%, the air holds all the water it can at that temperature and pressure.'],
 ['Which surface gives an air mass the most water?',['An ocean','A pond','A dry field'],'A larger body of water has more water available to evaporate.']
],[
 ['How is the atmosphere heated?',['From below','From above','Evenly at all heights'],'The sun warms the ground, and the ground warms the air above it.',,'src'],
 ['What heats the troposphere?',['Terrestrial radiation','Heat from clouds','Heat from the stratosphere'],'The ground absorbs solar radiation, then gives off heat as terrestrial radiation.',,'src'],
 ['What is the daily cycle of heating and cooling called?',['Diurnal variation','Seasonal variation','Lapse rate'],'Diurnal variation is the warming by day and cooling by night.'],
 ['What causes the seasons?',['The tilt of Earth’s axis','Earth’s distance from the sun','Earth’s daily rotation'],'The tilt changes how much solar radiation each hemisphere receives.'],
 ['What does the lapse rate describe?',['Temperature change with height','Temperature change by season','Wind change with height'],'Temperature usually falls as altitude increases. The lapse rate is how fast it changes.'],
 [HP,['Convection','Advection','Compression'],'Warm air rises and cooler air moves in below. That is convection.','conv'],
 [HP,['Advection','Convection','Turbulence'],'Cool air moves sideways over a warm surface and is heated from below. That is advection.','adv'],
 [HP,['Turbulence','Compression','Advection'],'Friction with rough ground mixes the warm air upward. That is turbulence.','turb'],
 [HP,['Compression','Convection','Turbulence'],'Air forced down a mountain is squeezed and warms. That is compression, or subsidence.','comp'],
 [CP,['Radiation cooling','Advection cooling','Adiabatic process'],'At night the ground loses heat and cools the air touching it. That is radiation cooling.','rad'],
 [CP,['Advection cooling','Radiation cooling','Adiabatic process'],'Warm air moves over a cold region and cools. That is advection cooling.','advc'],
 [CP,['Adiabatic process','Radiation cooling','Advection cooling'],'Rising air expands and cools. That is the adiabatic process.','adia']
],[
 ['Air warms up and no water is added. Its relative humidity…',['Drops','Climbs','Stays the same'],'Warmer air has a higher capacity for water, so the same water fills less of it.'],
 ['Air cools down and no water is added. Its relative humidity…',['Climbs','Drops','Stays the same'],'Cooler air has a lower capacity for water, so the same water fills more of it.'],
 ['Why does warming lower relative humidity?',['The air can hold more water','Water leaves the air','The air contracts'],'The amount of water is the same, but the capacity is higher.'],
 ['When an air mass cools, it…',['Contracts','Expands','Stays the same size'],'Cooling air contracts, and its capacity for water falls.'],
 ['In the cup activity, what does the spilled water represent?',['Precipitation','Evaporation','Sublimation'],'The water that no longer fits in the cooled air falls as precipitation.'],
 ['In the cup activity, what does the larger cup represent?',['Warmer air','Colder air','Drier ground'],'Pouring into the larger cup represents raising the temperature of the air mass.']
],[
 ['Air is at 100% relative humidity, then cools. What happens?',['Precipitation','Evaporation','The air dries out'],'Once air is saturated, any drop in temperature or added water causes precipitation.'],
 ['As air cools toward its dew point, it becomes…',['More saturated','Less saturated','Completely dry'],'Relative humidity rises as temperature nears the dew point, and clouds can form.',,'nd'],
 ['Which air is most likely to form cloud?',['Air 8 °C, dew point 8 °C','Air 15 °C, dew point 2 °C','Air 20 °C, dew point 8 °C'],'When the temperature equals the dew point, the air is saturated.',,'nd'],
 ['Snow falls when the air mass is…',['Below freezing','Above freezing','Perfectly dry'],'Below freezing gives snow. Above freezing gives rain.'],
 ['How can hail fall in summer?',['Air is colder higher up','The ground is frozen','The sun is farther away'],'Temperature changes with altitude, so water can freeze high in the air mass.'],
 ['What determines cloud formation and precipitation?',['Temperature and humidity','Wind and sunlight','Season and time of day'],'Together, temperature and humidity determine cloud formation and precipitation.']
],[
 [PP,['Drizzle','Rain','Snow pellets'],'Drizzle is small water droplets that appear to float.','driz'],
 [PP,['Rain','Drizzle','Ice pellets'],'Rain is large drops of liquid water.','rain'],
 [PP,['Hail','Snow pellets','Rain'],'Strong vertical currents keep the stone in the cloud while it grows. That is hail.','hail','ha'],
 [PP,['Snow pellets','Ice prisms','Hail'],'Snow pellets are soft and have no hard shell.','pell','pe'],
 [PP,['Snow','Ice prisms','Snow pellets'],'Snowflakes are ice crystals clumped together, often with six sides.','snow','sn'],
 [PP,['Ice prisms','Snow','Ice pellets'],'Ice prisms are tiny needles of ice that can form without cloud.','prism','pr'],
 ['Raindrops freeze before landing, then bounce. What are they?',['Ice pellets','Freezing rain','Snow pellets'],'Ice pellets freeze before contact. Freezing rain freezes after contact.',,'ip'],
 ['Which one freezes after it touches an object?',['Freezing rain','Ice pellets','Hail'],'Freezing rain stays liquid until it makes contact, then freezes.',,'ip'],
 ['Which one needs strong vertical currents?',['Hail','Drizzle','Ice prisms'],'Strong currents, as in thunderstorms, hold hail up while it grows.',,'ha'],
 ['Which process creates snow?',['Deposition','Condensation','Compression'],'Water vapour turns directly into ice crystals. That is deposition.',,'sn'],
 ['Which one can form without cloud?',['Ice prisms','Hail','Rain'],'Ice prisms form in stable air at very low temperatures, with or without cloud.',,'pr'],
 ['Which one has no hard shell?',['Snow pellets','Hail','Ice pellets'],'Snow pellets stay soft, unlike hailstones.',,'pe']
]];
/* ---------- the five tasks ---------- */
const DEPTH=['None','Very thin','Thin','Deep','Very deep'];
const mkLab=l=>[
 ()=>{const d=6+floor(Math.random()*9);return{q:`The dew point is ${d} °C. Set the warmest temperature at which this air is saturated.`,min:0,max:25,st:1,v:25,lab:'Air temperature',f:v=>v+' °C',ok:v=>v===d,a:`${d} °C`,why:`Air becomes saturated when it cools to its dew point, ${d} °C.`,m:'day',draw(r){const k=val/25;cloud(-14,-22,22,2,r&&val<=d?1:0);dot('rgba(255,255,255,.92)',-14,2,17);g.fillStyle=heat(k,.45);g.beginPath();g.arc(-14,2,16.2,0,TAU);g.fill();for(let i=0;i<16;i++){const a=i*2.4+T*(.2+k*.4),q=Math.sqrt((i+.5)/16)*13;ball(-14+cos(a)*q,2+sin(a)*q,1.5)}thermo(27,-32,46,k,{r:2.1});txt(val+' °C',41,-8,6,'#0f2740',{h:1})}}},
 ()=>({q:'Put the steps in order to show how the air is heated.',ord:['The sun sends out solar radiation','The ground absorbs it','The ground gives off heat','The air above the ground warms'],a:'sun, ground absorbs, ground gives off heat, air warms',why:'Solar radiation warms the ground first. Terrestrial radiation then warms the air from below.',m:'day',draw(r){if(r){E=20;S.below.d()}else{sun(36,-30,7);tree(34,GY,10,0,mc(7),0);tree(42,GY,13,1,mc(7),0);house(-20,GY+.2,14,0);cloud(-14,-22,15,2)}}}),
 ()=>{const x=pick([40,60,80]);return{q:`The small cup is ${x}% full. Pour it into a cup twice the size. How full is the big cup?`,min:0,max:100,st:5,v:0,lab:'Water in the big cup',f:v=>v+'%',ok:v=>v===x/2,a:`${x/2}%`,why:`Twice the capacity with the same water halves the level, from ${x}% to ${x/2}%. Warming air does the same to relative humidity.`,m:'meadow',draw(){box('#b5793f',-48,24,100,3.4,1);cup(-24,24,16,23,x/100);cup(18,24,22.6,32.5,val/100);txt(x+'%',-24,-6,7,'#0f2740',{h:1});txt(val+'%',18,-15,7,'#0f2740',{h:1})}}},
 ()=>{const s=Math.random()<.5;return{q:s?'Place the freezing level so that snow reaches the ground.':'Place the freezing level so that rain reaches the ground.',min:0,max:2000,st:100,v:s?1600:0,lab:'Height of the freezing level',f:v=>v?v.toLocaleString('en-CA')+' m':'At the ground',ok:v=>s?v<=200:v>=800,a:s?'at or near the ground':'well above the ground',why:s?'The air must be below freezing almost all the way down, or the snow melts into rain.':'The falling snow needs enough air above freezing to melt into rain.',m:s?'winter':'dayD',draw(r){const fy=GY-val/2000*44;g.fillStyle='rgba(70,150,255,.35)';g.fillRect(-200,-100,400,fy+100);g.fillStyle='rgba(255,130,50,.4)';g.fillRect(-200,fy,400,GY-fy);house(-30,GY+.2,13,.6);tree(34,GY,13,1,mc(7),s?1:0);if(r)for(let i=0;i<110;i++){const q=R[i],f=(q[1]+T*(.2+q[2]*.06))%1,x=-40+q[0]*82,y=-26+f*54;if(y<fy+4)flake(x,y,1.7,T*.5+i,'#fff',.16,1);else line('#b9ebff',.7,x,y,x,y+2.8)}cloud(-20,-28,22,1);cloud(24,-28,23,3);cloud(2,-28,27,2);g.setLineDash([2.4,1.6]);line('#fff',.9,-200,fy,200,fy);g.setLineDash([]);pill('Below 0 °C',-46,fy-4.5,{a:'left',bg:'#9fd2ff'});if(GY-fy>9)pill('Above 0 °C',-46,fy+4.5,{a:'left',bg:'#ffbd66'});pill('0 °C',48,fy,{a:'right',bg:'#0f3d7a',c:'#fff'})}}},
 ()=>{const p=Math.random()<.5;return{q:p?'Rain falls from warm air. Set the freezing layer below it to make ice pellets.':'Rain falls from warm air. Set the freezing layer below it to make freezing rain.',min:0,max:4,st:1,v:p?0:4,lab:'Freezing layer',f:v=>DEPTH[v],ok:v=>p?v>=3:v===1||v===2,a:p?'a deep freezing layer':'a thin freezing layer',why:p?'The drops need time in freezing air to turn to ice before they land.':'The drops stay liquid through a thin freezing layer, then freeze when they touch something.',m:'winter',draw(r){const fy=GY-[0,6,12,29,39][val];g.fillStyle='rgba(255,140,60,.6)';g.fillRect(-200,-26,400,fy+26);g.fillStyle='rgba(40,120,235,.65)';g.fillRect(-200,fy,400,GY-fy);tree(40,GY,14,1,mc(7),1);for(let i=0;i<30;i++){const q=R[i+5],t=(q[1]*2.4+T)%2.4,x=-44+(i+.5)*2.5,f=min(1,t/1.5),y=-24+f*(GY-1.6+24),u=t-1.5;if(!r){if(y<fy&&u<0)ball(x,y,1.4);continue}if(val>=3){const yy=u>0?GY-1.6-abs(sin(u*PI/.5))*8*Math.pow(.42,floor(u/.5)):y;if(y>fy+16||u>0){al(1-smooth(2.1,2.4,t));poly('#fff',[[x-1.7,yy-.5],[x-.6,yy-1.7],[x+1,yy-1.5],[x+1.7,yy+.2],[x+.8,yy+1.6],[x-1,yy+1.5]]);al(1)}else ball(x,yy,1.4)}else{if(u<0)ball(x,y,1.4);else if(val>0)ell('#e9f8ff',x,GY-.3,2+u*2,.9)}}if(r&&(val===1||val===2))box('#e2f5ff',-48,GY-.8,100,1.6,.8);cloud(-26,-25,20,1);cloud(24,-25,21,3);cloud(0,-25,24,2);pill('Above 0 °C',-46,-13.5,{a:'left',bg:'#ffbd66'});if(val)pill('Below 0 °C',48,max(fy+4,-6)+(val===1?-1:0),{a:'right',bg:'#9fd2ff'})}}}
][l]();
