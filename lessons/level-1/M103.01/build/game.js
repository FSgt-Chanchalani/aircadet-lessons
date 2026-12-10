/* ---------- questions: first option is correct; order is shuffled in play ---------- */
const LEG=[{n:'Four responsibilities',m:'river',k:6},{n:'Five more responsibilities',m:'meadow',k:6}];
const RQ='Which responsibility is this crew showing?';
/* [question, [options], explanation, scene to show, topic key so one game never asks the same thing twice] */
const BANK=[[
 ['What is constructive criticism?',['Ideas on how to do a task better','Telling someone they failed','Complaining about the leader'],'Constructive criticism is observations or thoughts about ways to improve how a task was done.',,'cc'],
 ['Who often gives constructive criticism to team members?',['Leaders','Nobody','Only parents'],'Leaders often give constructive criticism to help members grow as team members, and one day as leaders.',,'cc'],
 ['What should you do with constructive criticism?',['Use it to improve','Ignore it','Argue about it'],'Members must learn to take it and use it in a helpful way.',,'cc'],
 ['You made a mistake on a team task. What should you do?',['Admit it and learn from it','Hide it','Blame someone else'],'Admitting mistakes and learning from them makes the team stronger and the outcome better.',,'am'],
 ['Admitting mistakes makes the team…',['Stronger','Weaker','Slower'],'When members own their mistakes and learn, the team gets stronger.',,'am'],
 ['Why cooperate with others?',['Together you get much more done','So you can do less work','So the leader is happy'],'Through cooperation, a team gets a great deal more done than working alone.',,'co'],
 ['As a follower, whose opinions should you respect?',['The leader’s and your teammates’','Only the leader’s','Only your own'],'Respect what the leader asks, and respect the views of the other team members.',,'re'],
 [RQ,['Respect the leader and team','Be prepared','Accept others'],'The leader calls “switch sides” and everyone listens. That is respecting the leader and the team.','respect','re'],
 [RQ,['Cooperate with others','Be honest','Assume responsibility'],'The crew paddling in sync goes far. The crew out of sync goes in circles.','coop','co'],
 [RQ,['Admit mistakes and learn','Accept others','Communicate clearly'],'The paddler misses a stroke, says so, and fixes it.','mistake','am'],
 [RQ,['Accept constructive criticism','Be honest','Respect the leader'],'The leader gives a tip, the paddler uses it, and the canoe goes faster.','critic','cc']
],[
 ['The leader gives you a job. What should you do?',['Be ready and willing to take it','Say it is not your job','Wait for someone else'],'Leaders hand out duties and rely on members to be prepared and willing to take them on.',,'ar'],
 ['Why is honesty important in a team?',['Teams need trust to finish the job','So you never get in trouble','It is not important'],'Most people want to work with someone they trust. Team members must trust each other.',,'ho'],
 ['Accepting team members for who they are helps the team…',['Talk and work together','Win every time','Avoid each other'],'Accepting individual differences lets the group communicate and cooperate.',,'ac'],
 ['A good follower knows the team’s…',['Goals','Secrets','Birthdays'],'A good follower knows the group’s goals and is organized and prepared.',,'pr'],
 ['Communication works in how many directions?',['Two: listening and speaking','One: speaking','None'],'Communication goes both ways: you listen and you speak.',,'cm'],
 ['Why is listening so important?',['You get the right information','It is polite, nothing more','So you can talk next'],'Listening is how you get correct information and carry out the team’s plan.',,'cm'],
 [RQ,['Assume responsibility','Be prepared','Cooperate'],'The leader asks for a navigator, and a member takes the map.','resp','ar'],
 [RQ,['Be honest','Admit mistakes','Communicate clearly'],'A member reports the leak right away. Trust goes up.','honest','ho'],
 [RQ,['Accept others for who they are','Cooperate','Be prepared'],'Different people with different strengths make one crew.','accept','ac'],
 [RQ,['Know the job and be prepared','Assume responsibility','Be honest'],'Life jacket, paddle, map, water, and knowing the plan: all ready before the trip.','prep','pr'],
 [RQ,['Communicate clearly','Respect the leader','Admit mistakes'],'One person speaks, the other listens and answers back. Both ways.','comm','cm']
]];

/* ---------- the tasks: put a scrambled responsibility back in order ---------- */
const PHR=[[['Respect the','leader and','other team','members'],['Admit','mistakes and','learn from','experience'],['Cooperate','with others','to get','more done']],
 [['Accept other','team members','for who','they are'],['Know','the job','and be','prepared'],['Communicate','clearly','with','others']]];
const mkLab=l=>{const p=pick(PHR[l]);return{q:'Unscramble this responsibility: tap the pieces in the right order.',ord:p,a:p.join(' '),why:'This is one of the nine responsibilities of a follower in a team.',m:l?'meadow':'river',
 draw(r){water();canoe(r?mix(-10,30,smooth(0,2,T%4)):-10,WY,50,crew5(),{rate:r?2.6:0});pill(r?p.join(' '):'Put the words in order',0,-30,{z:3.2,bg:r?'#c9f2cf':'#fff'})}}};
const PLAYER=floatplane;
