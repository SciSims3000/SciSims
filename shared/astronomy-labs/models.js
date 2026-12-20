(function(root){
'use strict';
const AU=149597870.7,C=299792.458,YEAR=365.25*86400,LY=C*YEAR,DEG=Math.PI/180,ER=6371,MR=1737.4,SR=695700;
const planets=[['Mercury',4879,.387,'#a8a5a2'],['Venus',12104,.723,'#d7a66c'],['Earth',12756,1,'#5da5f0'],['Mars',6792,1.524,'#d77650'],['Jupiter',142984,5.203,'#daa47e'],['Saturn',120536,9.537,'#ebce85'],['Uranus',51118,19.19,'#81d2d6'],['Neptune',49528,30.07,'#6488ec']].map(([name,diameter,au,colour])=>({name,diameter,au,colour}));
const phases=['New Moon','Waxing crescent','First quarter','Waxing gibbous','Full Moon','Waning gibbous','Last quarter','Waning crescent'];
function phase(angle){const a=((angle%360)+360)%360,elapsed=angle===360?360:a;return {angle:a,days:elapsed/360*29.53,fraction:(1-Math.cos(a*DEG))/2,name:Math.abs(a-Math.round(a/90)*90)<.5?phases[(Math.round(a/90)*2)%8]:phases[2*Math.floor(a/90)+1]};}
function eclipse(kind,tilt,node,distance,observer=0){
 const signed=distance*Math.sin(tilt*DEG)*Math.sin(node*DEG),offset=Math.abs(signed),axial=Math.sqrt(distance**2-signed**2),depth=Math.sqrt(Math.max(0,ER**2-observer**2));
 const solDist=Math.hypot(AU-depth,observer),lunDist=Math.hypot(axial-depth,signed-observer);
 const signedSep=(Math.atan2(signed-observer,axial-depth)-Math.atan2(-observer,AU-depth))/DEG,sep=Math.abs(signedSep),moon=Math.asin(MR/lunDist)/DEG,sun=Math.asin(SR/solDist)/DEG;
 const umbra=ER-distance*(SR-ER)/AU,penumbra=ER+distance*(SR+ER)/AU;
 const moonSun=AU-axial,central=MR-axial*(SR-MR)/moonSun,solarPenumbra=MR+axial*(SR+MR)/moonSun;
 let type;
 if(kind==='solar'){if(sep>=moon+sun)type='No eclipse at observer';else if(sep<=Math.abs(moon-sun))type=moon>=sun?'Total solar eclipse':'Annular solar eclipse';else type='Partial solar eclipse';}
 else if(offset>=penumbra+MR)type='No lunar eclipse';else if(offset>=umbra+MR)type='Penumbral lunar eclipse';else if(offset<=umbra-MR)type='Total lunar eclipse';else type='Partial lunar eclipse';
 const global=offset>ER+solarPenumbra?'Shadow misses Earth':offset>ER+Math.abs(central)?'Partial shadow can intersect Earth':'Central shadow can intersect Earth';
 return {type,offset,signed,signedSep,sep,moon,sun,umbra,penumbra,central,solarPenumbra,global,observer};
}
function scale(earthMM,p){return {diameterMM:p.diameter/12756*earthMM,distanceM:p.au*AU/12756*earthMM/1000};}
function distance(value,unit){return value*({km:1,AU,ly:LY}[unit]);}
function convert(value,from,to){return distance(value,from)/distance(1,to);}
function duration(km,speed=C){return km/speed;}
function csv(rows){return rows.map(r=>r.map(v=>typeof v==='number'&&Number.isFinite(v)?String(v):'"'+String(v??'').replace(/^[\s\t]*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n');}
const api={AU,C,YEAR,LY,DEG,ER,MR,SR,planets,phases,phase,eclipse,scale,distance,convert,duration,csv};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Astro=api;
})(globalThis);
