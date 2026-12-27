const DEFFIT=[2.3,28,33];const TAGCOL=[31,3,4.2];
const NAME={herc:'CC-130 HERCULES',globemaster:'CC-177 GLOBEMASTER III',twinotter:'CC-138 TWIN OTTER',polaris:'CC-150 POLARIS',hornet:'CF-188 HORNET',tutor:'CT-114 TUTOR',harvard2:'CT-156 HARVARD II',griffon:'CH-146 GRIFFON',chinook:'CH-147 CHINOOK',cyclone:'CH-148 CYCLONE',cormorant:'CH-149 CORMORANT',aurora:'CP-140 AURORA',cessna172:'CESSNA 172',piper:'PIPER PA-28',b737:'BOEING 737',a320:'AIRBUS A320',waterbomber:'BOMBARDIER 415',glider233:'SGS 2-33A',scout:'BELLANCA SCOUT',birddog:'L-19 BIRD DOG',c182:'CESSNA 182P'};
const BIGW=k=>({herc:32,globemaster:32,polaris:32,b737:32,a320:32,aurora:33,chinook:30,griffon:28,cyclone:28,cormorant:28,hornet:28,tutor:24,harvard2:22,glider233:28}[k]||22);
function spotter(x=-2,look=[.5,-.8]){cad(x,40.4,.5,{mouth:'smile',look,skin:CSK[2],hair:CHR[1],ph:1});/* binoculars */RR(DARK,x+1,40.4-.5*22,2,1,.3,.2)}
function star1(k,st,lab){/* one aircraft on the apron, big, with its name */park(k,28,38.6,BIGW(k));if(lab!==false)pill(lab||NAME[k],28,43.6,'#d42a20','#fff',1.8)}
function cycle(list,st,lab){const i=max(0,min(list.length-1,st-1));apron();star1(list[i],st,lab&&lab[i]);return i}
function trio(list,st){apron();const f=min(st,2),k=list[f];park(k,27,38.6,BIGW(k));pill(String(f+1),27,25.4,'#14161c','#fff',2.2);if(st>f)pill(NAME[k],27,43.6,'#d42a20','#fff',1.8)}
const VIEWS={x:()=>{apron();return null}};const ROUTE=[];const ORDER=['x'];
const S={
 title:{d(){apron();park('herc',22,38.6,24);flyby('tutor',12,.05,7);flyby('tutor',15,.05,7,.035);spotter(39)}},
 why:{d(){apron();park('tutor',35,38.6,14);[0,1,2].forEach(i=>flyby('tutor',11+i*3,.045,7,i*.03));spotter(22);cad(14,40.4,.56,{mouth:'grin',look:[.4,-.9],skin:CSK[4],hair:CHR[3],long:1,ph:2})}},
 mil:{d(){apron();park('herc',19,38.6,17);park('cormorant',37,38.6,12.5);pill('GREY',19,43.6,'#5f6873','#fff',1.7);pill('SAR: YELLOW, RED',37,43.6,'#d42a20','#fff',1.6)}},
 codes:{d(){const L5=['herc','hornet','griffon','tutor','aurora'],C=['CC','CF','CH','CT','CP'];const i=cycle(L5,W.ST,false);RR('#14161c',21,20,14,6,1,.4);txt(C[i],28,23.4,3.6,'#ffcf24');pill(NAME[L5[i]],28,43.6,'#d42a20','#fff',1.8)}},
 cc:{d(){cycle(['herc','globemaster','twinotter','polaris'],W.ST)}},
 cfct:{d(){const i=cycle(['hornet','tutor','harvard2'],W.ST);if(i==1){[0,1].forEach(j=>flyby('tutor',12+j*3,.05,7,j*.03))}}},
 ch:{d(){cycle(['griffon','chinook','cyclone','cormorant'],W.ST)}},
 cp:{d(){apron();park('aurora',29,38.6,32,1);pill('TAIL BOOM',15,27.4,'#ffcf24','#14161c',1.7);g.setLineDash([.8,.6]);L(DARK,.3,14,28.6,12.4,33.2);g.setLineDash([]);pill(NAME.aurora,29,43.6,'#d42a20','#fff',1.8)}},
 chk1:{d(){trio(['herc','tutor','griffon'],W.ST)}},
 civ:{d(){apron();BX('#f2ede2',28,16,13,11,.45);P('#c43a2c',[[27,16],[34.5,12.4],[42,16]],.45);BX(GLASS,30,18.6,9,3.2,.3);windsock(16,29);park('cessna172',20,38.6,12.5);park('piper',36.5,38.6,12)}},
 civ2:{d(){cycle(['cessna172','piper','b737','a320','waterbomber'],W.ST)}},
 chk2:{d(){trio(['piper','b737','cessna172'],W.ST)}},
 cadet:{d(){const i=cycle(['glider233','scout','birddog','c182'],W.ST);if(i==0)flyby('glider233',14,.03,10)}},
 chk3:{d(){trio(['birddog','glider233','scout'],W.ST)}},
 game:{d(){apron();const ks=['herc','tutor','griffon','cessna172','glider233','b737','scout','aurora'];const st=W.ST;
  RR('#8a6a3a',7.4,24.2,35,1.2,.5,.4);for(let i=0;i<8;i++){const x=12.4+(i%4)*8.4,y=17.2+floor(i/4)*6.4,up=(i<2&&st>=1)||(i>=2&&i<4&&st>=2)||(st>=3&&i<6);
   RR(up?'#fff':'#1f4fa8',x-4,y-3,8,6,.8,.4);if(up){g.save();g.beginPath();g.rect(x-3.6,y-2.6,7.2,5.2);g.clip();BX(GLASS,x-3.6,y-2.6,7.2,5.2,0);park(ks[i],x,y+2,6.2);g.restore()}else txt('?',x,y+.6,3,'#fff')}
  crew([17,27,37],.32)}},
 end:{d(){apron('evening');park('herc',30,38.6,26);[0,1,2,3].forEach(i=>{const q=flyby('tutor',3+i*2.6,.04,7,i*.025);});crew([-6,4],.56)}}
};
const FIT={};const MOOD={end:'evening'};
