const FIT={};const MOOD={end:'evening'};
function sc(t,f){room('day',{board(){btxt(t,24,-11,2.4,MK[1]);f()}});teacher(2,.76,{look:[1,0],R:[8,-22]});desks([[14],[24],[34],[44]])}
function layers(hi){const L=[['THERMOSPHERE','#7a6ad0'],['MESOSPHERE','#4a7ad0'],['STRATOSPHERE','#5aa0e0'],['TROPOSPHERE','#9ad0f0']];L.forEach(([n,c],i)=>{const y=-8+i*4.6,on=!hi||hi===n;BX(on?c:'#eef2f5',9,y,30,4.6,.3);btxt(n,24,y+2.3,1.5,on?'#fff':MK[3])});for(let k=0;k<3;k++){const x=12+k*10;P('#7a8a6a',[[x,10.4],[x+4,6.8],[x+8,10.4]],.3)}}
const S={
 title:{d(){sc('THE ATMOSPHERE',()=>layers())}},
 layers:{d(){sc('FOUR LAYERS',()=>layers())}},
 tropo:{d(){sc('TROPOSPHERE',()=>layers('TROPOSPHERE'))}},
 strato:{d(){sc('STRATOSPHERE',()=>layers('STRATOSPHERE'))}},
 meso:{d(){sc('MESOSPHERE',()=>layers('MESOSPHERE'))}},
 thermo:{d(){sc('THERMOSPHERE',()=>layers('THERMOSPHERE'))}},
 mix:{d(){sc('WHAT AIR IS MADE OF',()=>{const a=W.T*.3;g.fillStyle='#5aa0e0';g.beginPath();g.moveTo(24,1);g.arc(24,1,7,a,a+TAU*.78);g.fill();g.fillStyle='#9ad0f0';g.beginPath();g.moveTo(24,1);g.arc(24,1,7,a+TAU*.78,a+TAU*.99);g.fill();g.fillStyle=MK[1];g.beginPath();g.moveTo(24,1);g.arc(24,1,7,a+TAU*.99,a+TAU);g.fill();O(null,24,1,7,.4);btxt('78% NITROGEN',38,-2,1.4,MK[0]);btxt('21% OXYGEN',38,1,1.4,MK[2]);btxt('1% OTHER',38,4,1.4,MK[1])})}}
};
