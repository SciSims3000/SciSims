(function(root){'use strict';
function acid(ca,va,cb,vb,water){
 const vol=(va+vb+water)/1000;const excess=vol?(ca*va-cb*vb)/1000/vol:0;
 const h=excess>=0?(excess+Math.sqrt(excess*excess+4e-14))/2:2e-14/(-excess+Math.sqrt(excess*excess+4e-14));
 return {ph:-Math.log10(h),acid:ca*va,base:cb*vb,vol:vol*1000,excess};
}
function indicator(ph,type){
 if(type==='litmus')return ph<4.5?['red','#e65465']:ph>8.3?['blue','#4b7cff']:['purple transition','#9562c3'];
 if(type==='phenolphthalein')return ph<8.2?['colourless','#b5dce9']:ph<10?['pale pink','#ef9bbb']:['pink','#d92d82'];
 let colors=['#e52939','#e63e36','#ef6a30','#fb9a32','#f8cc36','#dce449','#8cce58','#43aa71','#2ca6a5','#2e91bf','#516ace','#6553b8','#8148a7','#9d3b9d','#7d378b'];
 return ['pH '+Math.round(ph)+' colour band',colors[Math.max(0,Math.min(14,Math.round(ph)))]];
}
function energy(input,e1,e2=100){let transfer=input*e1/100,useful=transfer*e2/100;return {input,transfer,useful,loss1:input-transfer,loss2:transfer-useful,loss:input-useful,eff:input?100*useful/input:e1*e2/100}}
function force(type,mass,push,mu,tension){let weight=mass*9.8,normal=type==='slide'?weight:0,friction=type==='slide'?mu*normal:0;
 let forces=[{name:'Weight',value:weight,dir:'down'}];
 if(type==='slide'){forces.push({name:'Normal',value:normal,dir:'up'});if(push>0)forces.push({name:'Applied',value:push,dir:'right'});if(friction>0)forces.push({name:'Friction',value:friction,dir:'left'})}
 if(type==='hang'&&tension>0)forces.push({name:'Tension',value:tension,dir:'up'});
 let fx=type==='slide'?push-friction:0,fy=type==='slide'?0:(type==='hang'?tension:0)-weight;return {forces,weight,normal,friction,fx,fy,ax:fx/mass,ay:fy/mass}}
const samples={
 water:{name:'Pure water',ph:7,acid:'No visible change',calcium:'No visible change',conduct:'Very low conductivity'},
 salt:{name:'Sodium chloride solution',ph:7,acid:'No visible change',calcium:'No visible change',conduct:'High conductivity'},
 carbonate:{name:'Sodium carbonate solution',ph:11,acid:'Gas bubbles (CO₂)',calcium:'White precipitate (CaCO₃)',conduct:'High conductivity'},
 hydroxide:{name:'Sodium hydroxide solution',ph:12,acid:'No visible change',calcium:'White precipitate (Ca(OH)₂)',conduct:'High conductivity'}
};
function test(sample,method){let s=samples[sample];return method==='indicator'?'pH about '+s.ph+' · '+(s.ph===7?'neutral':'alkaline'):s[method]}
function csv(rows){return rows.map(r=>r.map(v=>typeof v==='number'&&Number.isFinite(v)?String(v):'"'+String(v??'').replace(/^[\s\t]*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')}
const api={acid,indicator,energy,force,samples,test,csv};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Day3=api;
})(globalThis)
