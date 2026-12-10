/* ---------- questions: first option is correct; order is shuffled in play ---------- */
const LEG=[{n:'The activities',m:'field',k:5},{n:'Successful teams',m:'fieldD',k:7}];
const AQ='Which activity is this?';
/* [question, [options], explanation, scene to show, topic key so one game never asks the same thing twice] */
const BANK=[[
 [AQ,['Human Knot','Memory','Silent Birthdays'],'Hands joined across the circle, then untangled without letting go.','knot','hk'],
 [AQ,['Silent Birthdays','Human Knot','Memory'],'Lining up by birthday, oldest to youngest, without talking.','bday','sb'],
 ['In the Human Knot, what must you never do?',['Let go of hands','Talk','Move your feet'],'The rule is to never let go while the team untangles the knot.',,'hk'],
 ['In the Human Knot, whose hand do you take?',['Anyone not beside you','Only the person beside you','Nobody'],'Take the hand of anyone except the person on either side of you.',,'hk2'],
 ['Why use a flat, open area for the Human Knot?',['So nobody falls or bumps into things','So it is quiet','So it is harder'],'The guide’s safety note: flat and open avoids falls and collisions.',,'hs'],
 ['In Memory, how long do you look at the picture?',['15 seconds','2 minutes','5 seconds'],'Cadets look at the collage for 15 seconds before writing.',,'me'],
 ['In Memory, who usually remembers more things?',['The team','One person alone','Nobody'],'A group list beats individual lists. That is the point of the activity.',,'me2'],
 ['In Silent Birthdays, what can you use if you get stuck?',['Pens and paper','Your phone','Talking quietly'],'The instructor can lay out pens and paper to help.',,'sb2'],
 ['How do you check the Silent Birthdays line?',['Each cadet says their birthday','The instructor guesses','You can’t check it'],'Starting at the front, each cadet says their birthday.',,'sb3']
],[
 ['Which is a characteristic of a successful team?',['Clear communication','Keeping ideas secret','Working alone'],'Team members must feel comfortable sharing ideas and concerns.',,'c1'],
 ['Esprit de corps means…',['Pride in and belonging to the team','Being the fastest','Following orders'],'When members feel pride and belonging, the team is more cohesive.',,'c2'],
 ['Why does sharing a common goal help?',['The team is more motivated to work together','It makes the task shorter','It is a rule'],'When a team understands the purpose of a task, they are more motivated.',,'c3'],
 ['A teammate disagrees with your idea. What is true?',['They object to the idea, not to you','They don’t like you','You should stop sharing ideas'],'Mutual cooperation and support: objections are to ideas, not people.',,'c4'],
 ['Why are tasks easier in a team?',['The work is shared and people help each other','Someone else does it all','Teams get more time'],'When the load is shared, the team supports those who need it.',,'a1'],
 ['How does teamwork include everyone?',['Everyone’s ideas count, for a better outcome','Only the leader decides','Everyone does the same job'],'People feel their contributions matter, and different ideas make a sound outcome.',,'a2'],
 ['Teamwork builds communication because…',['You work with new people in new ways','You talk less','You use a radio'],'Teamwork means forming relationships and talking with new people.',,'a3'],
 ['Which is NOT a characteristic of a successful team?',['Gossip and backstabbing','Communication','A common goal'],'Teams need trust, not gossip or behaviour aimed at making someone look bad.',,'c5'],
 [AQ,['A successful team','Silent Birthdays','Memory'],'Four pillars hold up a successful team: communication, cooperation and support, a common goal, esprit de corps.','chars','c6']
]];

/* ---------- the tasks ---------- */
const mkLab=l=>[
 ()=>({q:'Put the Memory activity in order.',ord:['Look at the picture for 15 seconds','Write what you remember alone','Make a list as a group','Compare the lists'],a:'look, write alone, group list, compare',why:'Look for 15 seconds, write alone, make a group list, then compare. The team remembers more.',m:'field',
   draw(r){board(-30,-30,60,50,r?'The team remembers more':'Memory');if(r){pill('Alone: 5',-12,0,{z:3,bg:'#fff3c4'});pill('Team: 11',14,0,{z:3,bg:'#c9f2cf'})}else ICONS.slice(0,10).forEach((f,i)=>f(-20+(i%5)*10,-12+floor(i/5)*14))}}),
 ()=>({q:'Put the Human Knot steps in order.',ord:['Stand in a circle','Right hand: take someone’s hand across','Left hand: the same','Untangle without letting go'],a:'circle, right hand, left hand, untangle',why:'Circle, right hands in, left hands in, then untangle without letting go.',m:'fieldD',
   draw(r){board(-28,-30,58,52,'Human Knot');for(let i=0;i<KN;i++){const a=(r?i:KP[i])/KN*TAU,b=(r?(i+1)%KN:KP[(i+1)%KN])/KN*TAU;line(r?'#2f9e4f':'#ff8a2b',1,1+cos(a)*16,-2+sin(a)*16,1+cos(b)*16,-2+sin(b)*16)}for(let i=0;i<KN;i++){const a=(r?i:KP[i])/KN*TAU;dot(TEAM[i],1+cos(a)*16,-2+sin(a)*16,2)}}})
][l]();
const PLAYER=kite;
