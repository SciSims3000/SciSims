import {createDiceTray} from '../../shared/dice-tray.js?v=0.5.0';
// Presentation only. Gameplay results are selected by the shared dice engine.
const ns='http://www.w3.org/2000/svg';
const pips=[[],[[35,35]],[[18,18],[52,52]],[[18,18],[35,35],[52,52]],[[18,18],[18,52],[52,18],[52,52]],[[18,18],[18,52],[52,18],[52,52],[35,35]],[[18,15],[18,35],[18,55],[52,15],[52,35],[52,55]]];
const poses={1:[0,0],6:[0,180],2:[0,-90],5:[0,90],3:[-90,0],4:[90,0]};
const placements={1:'translateZ(var(--half))',6:'rotateY(180deg) translateZ(var(--half))',2:'rotateY(90deg) translateZ(var(--half))',5:'rotateY(-90deg) translateZ(var(--half))',3:'rotateX(90deg) translateZ(var(--half))',4:'rotateX(-90deg) translateZ(var(--half))'};
const standard=d=>d?.values?.length===6&&[1,2,3,4,5,6].every(v=>d.values.includes(v));
const preferences=()=>({mode:document.getElementById('motionMode')?.value||'realistic',tray:document.getElementById('trayMode')?.checked!==false,sound:document.getElementById('sound')?.checked===true});
let seed=0x6d2b79f5;
function vr(){seed=(seed+0x6d2b79f5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296}
function svgFace(value,n){const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 70 70');svg.setAttribute('aria-hidden','true');const shape=(tag,attrs)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);svg.append(e);return e};
 if(n===6&&Number.isInteger(value)&&value>=1&&value<=6){for(const [x,y] of pips[value])shape('circle',{cx:x,cy:y,r:5.6,fill:'currentColor'});}
 else{const outlines={4:'35,4 65,60 5,60',8:'35,3 66,35 35,67 4,35',10:'35,3 65,23 60,53 35,67 10,53 5,23',12:'20,4 50,4 67,25 67,48 50,66 20,66 3,48 3,25',20:'35,3 62,18 68,46 35,67 2,46 8,18'};if(outlines[n]){shape('polygon',{points:outlines[n],fill:'var(--die-body,#d4e9f3)',stroke:'currentColor','stroke-width':1.5});shape('path',{d:n===4?'M35 4L35 60':n===8?'M4 35H66':'M8 18L35 12L62 18M2 46L35 58L68 46',stroke:'currentColor',opacity:.3,fill:'none'})}const t=shape('text',{x:35,y:43,'text-anchor':'middle','font-size':String(value).length>4?16:26,'font-weight':750,fill:'currentColor'});t.textContent=value}return svg}
function orientation(cube,value,x=0,y=0,z=0){const [rx,ry]=poses[value]||[0,0];cube.style.transform='rotateX(-13deg) rotateY(17deg) rotateX('+(x+rx)+'deg) rotateY('+(y+ry)+'deg) rotateZ('+z+'deg)'}
export function drawFace(node,value,die){
 node._dicePresentation={value,die};node.replaceChildren();node.classList.toggle('word',typeof value==='string');node.classList.toggle('cube-die',standard(die)&&typeof value==='number');node.classList.toggle('poly-die',!standard(die)&&typeof value==='number'&&[4,8,10,12,20].includes(die?.values?.length));
 if(typeof value!=='number'){node.textContent=String(value);return}
 if(standard(die)){const cube=document.createElement('div');cube.className='dice-cube';cube.setAttribute('aria-hidden','true');for(let v=1;v<=6;v++){const face=document.createElement('div');face.className='dice-cube-face';face.style.transform=placements[v];face.append(svgFace(v,6));cube.append(face)}orientation(cube,value);node.append(cube)}
 else node.append(svgFace(value,die?.values?.length||6));
}
let ctx=null;
function impact(volume=.15){if(!preferences().sound)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')return;const n=Math.floor(ctx.sampleRate*.065),buf=ctx.createBuffer(1,n,ctx.sampleRate),a=buf.getChannelData(0);for(let i=0;i<n;i++)a[i]=(vr()*2-1)*Math.exp(-i/(n*.14));const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=buf;f.type='lowpass';f.frequency.value=1500;g.gain.value=volume;s.connect(f);f.connect(g);g.connect(ctx.destination);s.start()}catch{}}
export function unlockDiceSound(){if(!preferences().sound)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume()?.catch(()=>{})}catch{}}
export function animateDice(items,{duration=850,onDone=()=>{}}={}){
 const pref=preferences(),reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced||pref.mode==='instant'||!items.length){onDone();return ()=>{}}
 const large=items.length>20,real=['realistic','physics'].includes(pref.mode)&&!large;
 const host=items[0]?.node.parentElement;const allItems=host?Array.from(host.children).filter(n=>n._dicePresentation).map(n=>({...n._dicePresentation,node:n,held:!items.some(x=>x.node===n)})):items;
 if(host&&pref.mode==='physics'&&pref.tray&&allItems.length<=12){try{host._physicsTray?.dispose();const tray=createDiceTray(host,allItems,{onDone,onImpact:impact,camera:()=>document.getElementById('cameraAngle')?.value||55});if(tray){host._physicsTray=tray;return ()=>{tray.dispose();if(host._physicsTray===tray)host._physicsTray=null}}}catch(e){console.warn('3D tray unavailable; using CSS dice.',e)}}
 let cancelled=false,frame=0;const start=performance.now(),timings=items.map((item,i)=>({item,delay:large?0:Math.min(150,i*24+vr()*18),length:large?360:real?1050+vr()*320:Math.min(duration,650)+vr()*110,last:-1,finished:false,dir:vr()<.5?-1:1,spinX:1+Math.floor(vr()*2),spinY:1+Math.floor(vr()*3),startX:35+vr()*110,startY:25+vr()*120,dx:(vr()-.5)*46,dy:(vr()-.5)*16,hit:-1}));
 for(const t of timings){const {item}=t;item.node.classList.add('dice-in-motion');item.node.setAttribute('aria-busy','true');const cube=item.node.querySelector('.dice-cube');if(cube)orientation(cube,item.value,-t.startX,-t.startY*t.dir,12*t.dir)}
 const finish=t=>{const {node,value,die}=t.item;node.style.transform='';node.style.removeProperty('--lift');node.classList.remove('dice-in-motion');node.removeAttribute('aria-busy');const cube=node.querySelector('.dice-cube');if(cube)orientation(cube,value);else drawFace(node,value,die)};
 function tick(now){if(cancelled)return;let all=true;
 for(const t of timings){const {node,value,die}=t.item;if(t.finished)continue;if(now<start+t.delay){all=false;continue}const p=Math.min(1,(now-start-t.delay)/t.length);if(p>=1){t.finished=true;finish(t);continue}all=false;
 const ease=1-Math.pow(1-p,2.3),amp=real?44:22,bounce=Math.abs(Math.sin(p*Math.PI*3))*(1-p)*amp,slide=t.dx*Math.sin(p*Math.PI)*(1-p*.4),drift=t.dy*Math.sin(p*Math.PI*2)*(1-p);node.style.setProperty('--lift',String(bounce));node.style.transform='translate3d('+slide+'px,'+(drift-bounce)+'px,0)';
 const cube=node.querySelector('.dice-cube');if(cube){orientation(cube,value,(360*t.spinX+t.startX)*(ease-1),(360*t.spinY+t.startY)*t.dir*(ease-1),Math.sin(p*Math.PI)*55*t.dir)}else{node.style.transform+=' rotate('+360*t.dir*(ease-1)+'deg)';const phase=Math.floor(ease*9);if(phase!==t.last){t.last=phase;const f=die?.values||[1,2,3,4,5,6];drawFace(node,p>.87?value:f[Math.floor(vr()*f.length)],die)}}
 const hit=Math.floor(p*3);if(hit>t.hit){t.hit=hit;if(!large&&hit>0)impact(.12/Math.sqrt(items.length)*(1-p*.6))}
 }if(all){onDone()}else frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick);return ()=>{cancelled=true;cancelAnimationFrame(frame);for(const t of timings)finish(t)};
}
