const GW0=1;
const FIT={};const MOOD={end:'evening'};
const SC=['#d42a20','#1f6fb5','#1f8a3a','#e0a020','#7a3fa0'];
function stn(x,n,c){BX('#8a6a3a',x-4.6,23,9.2,1.3,.25);L('#5a4020',.6,x-3.6,24.3,x-3.6,31);L('#5a4020',.6,x+3.6,24.3,x+3.6,31);BX('#fff',x-4,13,8,9.4,.4);BX(c,x-4,13,8,2.6,.25);txt(String(n),x,14.9,2,'#fff');for(let k=0;k<4;k++)L('#bbb',.35,x-2.8,17.6+k*1.2,x+2.8,17.6+k*1.2)}
function gallery(first,walk=1){room('day',{board(){btxt('THREE STATIONS',24,-11,2.6,MK[1]);btxt('5 MIN EACH',24,-3,3.4,MK[0])}});[-10,6,22].forEach((x,i)=>stn(x,'ABC'[i],SC[i%5]));if(walk){const c=W.T/4,k=floor(c),f=clamp((c-k)*3);[0,1,2].forEach(i=>{const a=(k+i)%3,b=(k+i+1)%3,x=-2+16*(a+(b===0?-a*f:f));stander(x,.5,{walk:f<1?W.T*4+i:0,look:[f<1?1:(i%2?-1:1),0],mouth:'smile'})})}}
const S={
 walk:{d(){gallery(GW0)}},
 stations:{d(){gallery(GW0,0);stander(-2,.5,{look:[-1,0],mouth:'o'});stander(14,.5,{look:[1,0],mouth:'smile'})}}
};
