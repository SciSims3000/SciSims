/* DiceLab / Quest3K shared engine, v0.1 */
export function die(sides=6,faces=null,weights=null){
 if(!Number.isInteger(sides)||sides<2||sides>100)throw Error('Choose 2–100 sides');
 const values=faces??Array.from({length:sides},(_,i)=>i+1);
 if(values.length!==sides)throw Error('Face count mismatch');
 const w=weights??values.map(()=>1);
 if(w.length!==sides||w.some(x=>!Number.isFinite(x)||x<0)||!Number.isFinite(w.reduce((a,b)=>a+b,0))||!w.some(x=>x>0))throw Error('Invalid weights');
 return {values:[...values],weights:[...w]};
}
export function roll(d,rng=Math.random){let x=rng()*d.weights.reduce((a,b)=>a+b,0);for(let i=0;i<d.values.length;i++){x-=d.weights[i];if(x<0)return d.values[i]}return d.values[d.values.length-1]}
export const rollAll=(dice,held=[],previous=[],rng=Math.random)=>dice.map((d,i)=>held[i]?previous[i]:roll(d,rng));
export function fiveScores(a){const f=Array.from({length:6},(_,i)=>a.filter(x=>x===i+1).length),t=a.reduce((x,y)=>x+y,0),m=Math.max(...f);return [...f.map((n,i)=>n*(i+1)),m>=3?t:0,m>=4?t:0,f.includes(3)&&f.includes(2)?25:0,[[1,2,3,4],[2,3,4,5],[3,4,5,6]].some(s=>s.every(x=>a.includes(x)))?30:0,[[1,2,3,4,5],[2,3,4,5,6]].some(s=>s.every(x=>a.includes(x)))?40:0,m===5?50:0,t]}
