const PX=21,PY=28,PS=1.3;
function hl(poly,c){al(.55+.25*sin(T*4),()=>{g.save();g.translate(PX,PY);g.scale(PS,PS);P(c||'#ffcf24',poly,.4);g.restore()})}
const PART={fus:[[-26,-4],[-6,-6],[12,-6],[18,-4],[19,0],[12,2],[-6,2],[-26,-1.6]],wing:[[-6,-6.5],[10,-6.5],[10,-7.8],[-6,-7.8]],ail:[[-6,-6.5],[-1,-6.5],[-1,-7.8],[-6,-7.8]],flap:[[3,-6.5],[10,-6.5],[10,-7.8],[3,-7.8]],emp:[[-26,-4],[-28,-13],[-24,-13],[-19,-4.6]],rud:[[-28,-13],[-26.4,-13],[-25,-4],[-26,-4]],gear:[[2,2],[4.6,2],[4.6,9],[1.4,9]],tgear:[[-21,-1],[-19,-1],[-19,4.8],[-21,4.8]],prop:[[19,-8.5],[21,-8.5],[21,4.5],[19,4.5]]};
function view(k,lab,o={}){hangar('bay');plane(PX,PY,PS,{spin:o.spin||0,open:o.open});(Array.isArray(k)?k:[k]).forEach(p=>hl(PART[p]));return []}
const DEFFIT=[1.5,24,22];const TAGCOL=[31,4,4.2];
const VIEWS={
 whole:(d,st)=>{hangar('bay');plane(PX,PY,PS,{spin:1});cad(6,40.4,.6,{look:[1,-.3],mouth:'grin',R:[7,-26],ph:1,skin:CSK[1],hair:CHR[2]});return []},
 fus:()=>view('fus'),wing:()=>view('wing'),ail:()=>view('ail'),flap:()=>view('flap'),emp:()=>view(['emp']),move:()=>view(['rud']),gear:()=>view(['gear','tgear']),prop:()=>view('prop',0,{spin:1}),
 five:(d,st)=>{const k=['fus','wing','emp','gear','prop'][floor(T/1.6)%5];return view(k)}
};
const ROUTE=[['puzzle|five main','five'],['aileron','ail'],['flap','flap'],['pitch and yaw|elevator|rudder','move'],['empennage|tail','emp'],['landing gear|gear','gear'],['propulsion|propeller|engine','prop'],['wing','wing'],['fuselage|cockpit|body','fus']];
const ORDER=['whole','fus','wing','emp','gear','prop'];
const S={
 title:{d(){VIEWS.whole()}},
 end:{d(){hangar('bay');const q=(W.E*.08)%1;plane(mix(10,40,q),30,1.2,{spin:1})}}
};
const FIT={};const MOOD={end:'day'};
