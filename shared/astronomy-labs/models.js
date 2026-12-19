(function(root){
'use strict';
const AU=149597870.7, C=299792.458, YEAR=365.25*86400, LY=C*YEAR, DEG=Math.PI/180;
const planets=[['Mercury',4879,0.387,'#a8a5a2'],['Venus',12104,0.723,'#d7a66c'],['Earth',12756,1,'#5da5f0'],['Mars',6792,1.524,'#d77650'],['Jupiter',142984,5.203,'#daa47e'],['Saturn',120536,9.537,'#ebce85'],['Uranus',51118,19.19,'#81d2d6'],['Neptune',49528,30.07,'#6488ec']].map(([name,diameter,au,colour])=>({name,diameter,au,colour}));
const phases=['New Moon','Waxing crescent','First quarter','Waxing gibbous','Full Moon','Waning gibbous','Last quarter','Waning crescent'];
function phase(angle){let a=((angle%360)+360)%360;return {angle:a,days:a/360*29.53,fraction:(1-Math.cos(a*DEG))/2,name:Math.abs(a-Math.round(a/90)*90)<.5?phases[(Math.round(a/90)*2)%8]:phases[2*Math.floor(a/90)+1]};}
function eclipse(kind,tilt,node,distance){
 const offset=Math.abs(distance*Math.sin(tilt*DEG)*Math.sin(node*DEG)), sep=Math.asin(Math.min(1,offset/distance))/DEG, moon= Math.asin(1737.4/distance)/DEG, sun=Math.asin(695700/AU)/DEG;
 const umbra=6371-distance*(695700-6371)/AU, penumbra=6371+distance*(695700+6371)/AU;
 let type, detail;
 if(kind==='solar'){if(sep>=moon+sun)type='No eclipse at reference observer';else if(sep<=Math.abs(moon-sun))type=moon>=sun?'Total solar eclipse':'Annular solar eclipse';else type='Partial solar eclipse';detail='Angular separation: '+sep.toFixed(3)+'°';}
 else {if(offset>=penumbra+1737.4)type='No lunar eclipse';else if(offset>=umbra+1737.4)type='Penumbral lunar eclipse';else if(offset<=umbra-1737.4)type='Total lunar eclipse';else type='Partial lunar eclipse';detail='Offset from shadow centre: '+Math.round(offset).toLocaleString('en-AU')+' km';}
 return {type,detail,offset,sep,moon,sun,umbra,penumbra};
}
function scale(earthMM,p){return {diameterMM:p.diameter/12756*earthMM,distanceM:p.au*AU/12756*earthMM/1000};}
function distance(value,unit){return value*({km:1,AU,ly:LY}[unit]);}
function duration(km,speed=C){return km/speed;}
const api={AU,C,YEAR,LY,DEG,planets,phases,phase,eclipse,scale,distance,duration};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Astro=api;
})(globalThis);
