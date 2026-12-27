const FIT={};const MOOD={end:'evening'};
const SC=['#d42a20','#1f6fb5','#1f8a3a','#e0a020','#7a3fa0'];
function stn(x,n,c){BX('#8a6a3a',x-4,24,8,1.2,.25);L('#5a4020',.5,x-3,25.2,x-3,31);L('#5a4020',.5,x+3,25.2,x+3,31);BX('#fff',x-3.4,15,6.8,8,.35);BX(c,x-3.4,15,6.8,2,.2);txt(String(n),x,16.4,1.6,'#fff');for(let k=0;k<3;k++)L('#bbb',.3,x-2.4,18.6+k*1.3,x+2.4,18.6+k*1.3)}
function gallery(first,walk=1){room('day',{board(){btxt('GALLERY WALK',24,-11,2.6,MK[1]);btxt('10 MIN',24,-3,4,MK[0])}});[8,20,32,44].forEach((x,i)=>stn(x,first+i,SC[i%5]));if(walk)[0,1,2].forEach(i=>{const q=((W.T*.08+i/3)%1),x=4+q*44;stander(x,.56,{walk:W.T*4+i,look:[1,0],mouth:'smile'})})}
const S={
 walk:{d(){gallery(GW0)}},
 t1:{d(){gallery(GW0,0);stander(14,.6,{look:[1,0],mouth:'o'});stander(38,.6,{look:[-1,0],mouth:'smile'})}}
};
