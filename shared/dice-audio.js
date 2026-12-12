/* Procedural dice Foley: short resonant impacts, felt friction and wooden rim.
   No media requests; gameplay RNG is never used. */
let context=null,master=null,buffer=null,seed=0x417bc913;
const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1};
const enabled=()=>document.getElementById('sound')?.checked!==false;
const volume=()=>Math.max(0,Math.min(1,Number(document.getElementById('diceVolume')?.value??70)/100));
export function setDiceVolume(){if(master&&context)master.gain.setTargetAtTime(enabled()?volume()*.8:0,context.currentTime,.02)}
export function unlockDiceSound(){
 if(!enabled())return Promise.resolve(false);
 try{if(!context){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return Promise.resolve(false);context=new AC();master=context.createGain();const limiter=context.createDynamicsCompressor();limiter.threshold.value=-12;limiter.ratio.value=5;master.connect(limiter);limiter.connect(context.destination);buffer=context.createBuffer(1,Math.ceil(context.sampleRate*.24),context.sampleRate);const d=buffer.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=noise()}setDiceVolume();return Promise.resolve(context.resume()).then(()=>context.state==='running').catch(()=>false)}catch{return Promise.resolve(false)}
}
function transient(time,level,type='floor'){
 if(!enabled()||!context||context.state!=='running'||!master)return;
 const c=context, t=Math.max(time,c.currentTime),g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.0015);g.gain.exponentialRampToValueAtTime(.0001,t+.11);g.connect(master);
 const n=c.createBufferSource(),f=c.createBiquadFilter();n.buffer=buffer;f.type='bandpass';f.frequency.value=type==='wall'?1100:type==='dice'?3000:750;f.Q.value=.8;n.connect(f);f.connect(g);n.start(t,0,.08);
 const modes=type==='wall'?[380,690,1230]:type==='dice'?[1450,2600,4100]:[230,510,1150];for(let i=0;i<modes.length;i++){const o=c.createOscillator(),v=c.createGain();o.type='sine';o.frequency.value=modes[i]*(1+noise()*.12);v.gain.setValueAtTime(level*(.26/(i+1)),t);v.gain.exponentialRampToValueAtTime(.0001,t+.055/(1+i*.2));o.connect(v);v.connect(master);o.start(t);o.stop(t+.065)}
 n.onended=()=>{n.disconnect();f.disconnect();g.disconnect()};
}
export function impactDice(strength=.12,type='floor'){if(!context)return;transient(context.currentTime,Math.max(.06,Math.min(.7,strength*3.1)),type)}
export function rollDiceSound(count=1,quick=false){
 if(!enabled())return;
 unlockDiceSound().then(ok=>{if(!ok||!enabled())return;const now=context.currentTime,n=Math.min(8,Math.max(2,count+2));for(let i=0;i<n;i++)transient(now+i*(quick?.035:.048),(.28-i*.018)/Math.sqrt(Math.max(1,count*.4)),i%3===0?'floor':'dice')});
}
export function settleDiceSound(){if(context&&enabled())transient(context.currentTime,.17,'dice')}
export async function previewDiceSound(){if(await unlockDiceSound()){const t=context.currentTime;transient(t,.4,'floor');transient(t+.08,.28,'dice');transient(t+.16,.35,'wall');transient(t+.25,.20,'dice');transient(t+.36,.13,'floor');return true}return false}
