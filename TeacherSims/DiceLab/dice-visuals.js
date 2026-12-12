// Presentation-only rolling animation. Never changes the actual roll result.
const ns='http://www.w3.org/2000/svg';
const pipPositions=[[],[[35,35]],[[18,18],[52,52]],[[18,18],[35,35],[52,52]],[[18,18],[18,52],[52,18],[52,52]],[[18,18],[18,52],[52,18],[52,52],[35,35]],[[18,15],[18,35],[18,55],[52,15],[52,35],[52,55]]];
export function drawFace(node,value,die){
 node.replaceChildren();node.classList.toggle('word',typeof value==='string');
 const n=die?.values?.length||6;
 if(typeof value!=='number'){node.textContent=String(value);return}
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 70 70');svg.setAttribute('aria-hidden','true');
 const shape=(tag,attrs)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);svg.append(e);return e};
 if(n===6&&Number.isInteger(value)&&value>=1&&value<=6){for(const [x,y] of pipPositions[value])shape('circle',{cx:x,cy:y,r:5.8,fill:'#17364b'});}
 else{
 const outlines={4:'35,4 65,60 5,60',8:'35,3 66,35 35,67 4,35',10:'35,3 65,23 60,53 35,67 10,53 5,23',12:'20,4 50,4 67,25 67,48 50,66 20,66 3,48 3,25',20:'35,3 62,18 68,46 35,67 2,46 8,18'};
 if(outlines[n]){shape('polygon',{points:outlines[n],fill:'#d4e9f3',stroke:'#54839c','stroke-width':1.5});shape('path',{d:n===4?'M35 4L35 60':n===8?'M4 35H66': 'M8 18L35 12L62 18M2 46L35 58L68 46',stroke:'#8eb4c7',fill:'none','stroke-width':1.2});}
 const t=shape('text',{x:35,y:43,'text-anchor':'middle','font-size':String(value).length>4?16:26,'font-weight':'750',fill:'#17364b'});t.textContent=value;
 }
 node.append(svg);
}
export function animateDice(items,{duration=790,onDone=()=>{}}={}){
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced||!items.length){onDone();return ()=>{}}
 let cancelled=false,frame=0;const start=performance.now(),timings=items.map((item,i)=>{const delay=Math.min(170,i*32),length=duration+(i%4)*45;return {item,delay,length,last:-1,finished:false,dir:i%2===0?1:-1}});
 for(const {item} of timings){item.node.classList.add('dice-in-motion');item.node.setAttribute('aria-busy','true')}
 const cleanup=()=>{for(const {item} of timings){item.node.style.transform='';item.node.style.boxShadow='';item.node.classList.remove('dice-in-motion');item.node.removeAttribute('aria-busy');drawFace(item.node,item.value,item.die)}};
 function tick(now){
 if(cancelled)return;let all=true;
 for(const t of timings){const {node,value,die}=t.item;if(t.finished)continue;const p=Math.max(0,Math.min(1,(now-start-t.delay)/t.length));if(p>=1){t.finished=true;drawFace(node,value,die);node.style.transform='';node.style.boxShadow='';node.classList.remove('dice-in-motion');node.removeAttribute('aria-busy');continue}all=false;
 const bounce=Math.abs(Math.sin(p*Math.PI*3))*(1-p)*30;const rot=t.dir*(Math.sin(p*Math.PI*5)*(1-p)*43+Math.sin(p*Math.PI)*(1-p)*24);const tilt=Math.sin(p*Math.PI*4)*(1-p)*42;const slide=Math.sin(p*Math.PI*2)*(1-p)*13*t.dir;
 node.style.transform='perspective(420px) translate('+slide+'px,'+(-bounce)+'px) rotate('+rot+'deg) rotateY('+tilt+'deg) scale('+(1+Math.sin(p*Math.PI)*.07)+')';node.style.boxShadow='0 '+(5+bounce*.45)+'px '+(3+bounce*.65)+'px rgba(20,55,75,.24)';
 const phase=Math.floor((1-Math.pow(1-p,1.7))*11);if(phase!==t.last){t.last=phase;const f=die?.values||[1,2,3,4,5,6];drawFace(node,p>.84?value:f[Math.floor(Math.random()*f.length)],die)}
 }
 if(all){cleanup();onDone()}else frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick);return ()=>{cancelled=true;cancelAnimationFrame(frame);cleanup()};
}
