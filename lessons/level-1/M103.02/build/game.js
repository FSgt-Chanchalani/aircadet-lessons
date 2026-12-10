/* ---------- questions: first option is correct; order is shuffled in play ---------- */
const LEG=[{n:'Goal setting',m:'alpine',k:5},{n:'SMART goals',m:'meadow',k:7}];
const LQ='Which SMART letter is this?';
/* [question, [options], explanation, scene to show, topic key so one game never asks the same thing twice] */
const BANK=[[
 ['What is a goal?',['An aim you work toward','A rule you must follow','A prize you win'],'A goal is an aim a person or group works toward.',,'gl'],
 ['Short-term goals are…',['Met in a short time','Never finished','Only for leaders'],'Short-term goals can be met in a short time, often on the way to a long-term goal.',,'st'],
 ['Why set short-term goals?',['To see your progress toward a long-term goal','To replace long-term goals','To make goals harder'],'Reaching short-term goals lets you measure progress toward the long-term goal.',,'st'],
 ['Long-term goal: run 5 km by the end of the year. Which is a short-term goal?',['Run 2 km within two months','Run 5 km tomorrow','Stop running'],'This is the guide’s own example: 2 km in two months is a step toward 5 km.',,'ex'],
 ['Why set goals?',['They help you grow and keep you motivated','So you never make mistakes','Because it is a rule'],'Goals encourage personal development and motivate you to complete tasks.',,'wy'],
 ['Good goals should be…',['Measurable and achievable','Secret and vague','As big as possible'],'Goals should have a specific purpose, be measurable and achievable, and keep you motivated.',,'hw'],
 ['What does SMART stand for?',['Specific, measurable, attainable, realistic, timely','Simple, medium, active, ready, tough','Small, many, any, really, today'],'SMART: specific, measurable, attainable, realistic, timely.',,'sm']
],[
 [LQ,['Specific','Measurable','Timely'],'A vague goal comes into focus: say exactly what you want.','spec','S'],
 [LQ,['Measurable','Attainable','Realistic'],'Ticking off each Thursday night tracks progress.','meas','M'],
 [LQ,['Attainable','Specific','Timely'],'Find the people and resources that can help you.','att','A'],
 [LQ,['Realistic','Measurable','Specific'],'A marathon may be too big. Joining a running club is realistic.','real','R'],
 [LQ,['Timely','Realistic','Attainable'],'A start date and a finish date make a goal timely.','time','T'],
 ['“How often will I work on it?” checks if a goal is…',['Measurable','Specific','Timely'],'Measurable: how often, how long, and how will you track progress.',,'M'],
 ['“Is my goal too big?” checks if a goal is…',['Realistic','Specific','Attainable'],'Realistic: can you really do it? A smaller goal may help you succeed.',,'R'],
 ['“When will I finish?” checks if a goal is…',['Timely','Measurable','Realistic'],'Timely: goals work better with a start and finish time.',,'T'],
 ['“Who can help me?” checks if a goal is…',['Attainable','Timely','Specific'],'Attainable: find the resources and people who can help.',,'A'],
 ['Which goal is the most specific?',['Have all my badges sewn on correctly','Be a better cadet','Do stuff at cadets'],'Specific goals say exactly what you will do.',,'S'],
 ['After the activity, what do you do with your SMART Goal handout?',['Keep it','Throw it out','Give it to another cadet'],'Cadets keep their completed form.',,'ho']
]];

/* ---------- the tasks ---------- */
const mkLab=l=>[
 ()=>({q:'Put the steps of the goal mapping activity in order.',ord:['List possible goals as a group','Pick one goal','Fill in the SMART handout','Get it checked, then keep it'],a:'list, pick, fill in, check and keep',why:'Brainstorm goals, pick one, complete the SMART Goal handout, have it checked, and keep it.',m:'alpine',
   draw(r){bigMount();flag(SUM[0]+1,SUM[1]+2,10);const[x,y,d]=trailAt(r?.99:.1);hiker(x,y,7,d,!r)}}),
 ()=>({q:'Put the letters of SMART in order.',ord:['Specific','Measurable','Attainable','Realistic'],a:'Specific, Measurable, Attainable, Realistic (then Timely)',why:'SMART: specific, measurable, attainable, realistic, timely.',m:'meadow',
   draw(r){'SMART'.split('').forEach((L,i)=>letter(L,-24+i*12,-6,4.6,r||i===4?1:.25))}})
][l]();
const PLAYER=balloon;
