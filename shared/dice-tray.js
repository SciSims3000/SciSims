/* Self-contained WebGL renderer. No network dependencies. Face markings are rendered in the same depth-tested mesh as the dice; canvas supplies contact shadows.
   Returns null if WebGL is unavailable; caller retains the accessible CSS dice. */
import {geometry,renderSurfaces,rotate,dot,add,scale,sub,cross,unit,resultPose,support} from './dice-geometry.js';
import {makeWorld,stepWorld,beginSettle,settleWorld} from './dice-physics.js';
const colours={classic:'#f7f4e9',ruby:'#b72e3e',emerald:'#248365',sapphire:'#2b60aa',obsidian:'#282d37',wood:'#bc9059',gold:'#dcb451',amethyst:'#8556a4'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
let seed=0x89ab8123;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function compile(gl,type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
function program(gl){const p=gl.createProgram(),v=compile(gl,gl.VERTEX_SHADER,'attribute vec3 position;attribute vec3 color;varying vec3 shade;void main(){gl_Position=vec4(position,1.0);shade=color;}'),f=compile(gl,gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 shade;void main(){gl_FragColor=vec4(shade,1.0);}');gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);gl.deleteShader(v);gl.deleteShader(f);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p}
// Compact vector numerals: no floating canvas text or mirrored face labels.
const glyphs={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','010','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111'],'-':['000','000','111','000','000'],'.':['000','000','000','000','010']};
const pipMap=[[],[[0,0]],[[-.25,-.25],[.25,.25]],[[-.25,-.25],[0,0],[.25,.25]],[[-.25,-.25],[-.25,.25],[.25,-.25],[.25,.25]],[[-.25,-.25],[-.25,.25],[0,0],[.25,-.25],[.25,.25]],[[-.25,-.28],[-.25,0],[-.25,.28],[.25,-.28],[.25,0],[.25,.28]]];
export function createDiceTray(host,items,{onDone=()=>{},onImpact=()=>{},camera=()=>55,theme=()=>document.body.dataset.diceTheme||'classic'}={}){
 if(!items.length||items.length>12||items.some(x=>!geometry(x.die?.values?.length)||!x.die.values.every(v=>typeof v==='number'&&Number.isFinite(v)&&String(v).length<=6&&/^-?\d+(\.\d+)?$/.test(String(v)))))return null;
 const specs=items.map((x,i)=>({mesh:geometry(x.die.values.length),faceIndex:x.die.values.findIndex(v=>Object.is(v,x.value)),values:x.die.values,result:x.value,held:!!x.held,item:x,radius:.74}));
 if(specs.some(s=>s.faceIndex<0))return null;
 const layer=document.createElement('div');layer.className='physics-tray is-rolling';layer.setAttribute('role','img');layer.setAttribute('aria-label','Three-dimensional dice rolling tray');
 const canvas=document.createElement('canvas'),overlay=document.createElement('canvas'),under=document.createElement('canvas');under.className='physics-shadow';canvas.className='physics-gl';overlay.className='physics-labels';layer.append(under,canvas,overlay);
 let gl,p,buf,ctx,shadow;try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)return null;p=program(gl);buf=gl.createBuffer();ctx=overlay.getContext('2d');shadow=under.getContext('2d');if(!ctx||!shadow)throw Error('Canvas unavailable')}catch{gl?.getExtension('WEBGL_lose_context')?.loseContext();return null}
 const loc=gl.getAttribLocation(p,'position'),cloc=gl.getAttribLocation(p,'color');
 // Preserve the existing controls and result buttons. Canvas is purely presentational.
 host.prepend(layer);const rect=host.getBoundingClientRect();const width=Math.max(4.8,Math.min(8.4,rect.width/112)),depth=Math.max(3.8,Math.ceil(items.length/Math.max(1,Math.floor(width/1.7)))*1.75+.5),world=makeWorld(specs,width,depth,random);
 for(const b of world.bodies)if(b.held){b.q=resultPose(b.mesh,b.faceIndex,b.yaw);b.p[1]=support(b.mesh,b.q,b.r);b.v=[0,0,0];b.w=[0,0,0]}
 let disposed=false,raf=0,settled=false,last=performance.now(),elapsed=0,acc=0,lastImpact=0,settleStart=0,W=0,H=0,dpr=1;
 function resize(){W=Math.max(240,layer.clientWidth||rect.width);H=Math.max(250,Math.min(470,W*.53));dpr=Math.min(2,window.devicePixelRatio||1);for(const c of [under,canvas,overlay]){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);c.style.height=H+'px'}layer.style.height=H+'px';gl.viewport(0,0,canvas.width,canvas.height)}
 function render(){
 const angle=Math.max(35,Math.min(85,Number(camera())||55))*Math.PI/180,sa=Math.sin(angle),ca=Math.cos(angle),factor=Math.min((W-48)/(width+1.2),(H-45)/(depth*sa+2.6)),cx=W/2,cy=H/2+15;
 const project=v=>[cx+v[0]*factor,cy+(v[2]*sa-v[1]*ca)*factor,Math.max(-.98,Math.min(.98,(v[2]*ca+v[1]*sa)/(-20)))];
 const view=[0,sa,ca],base=rgb(colours[theme()]||colours.classic),light=unit([-.6,1,.35]);const verts=[];
 shadow.setTransform(dpr,0,0,dpr,0,0);shadow.clearRect(0,0,W,H);
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
 for(const b of world.bodies){const ground=project([b.p[0],0,b.p[2]]);const rad=b.r*factor*.85;shadow.save();shadow.translate(ground[0],ground[1]);shadow.scale(1,.55);const grad=shadow.createRadialGradient(0,0,rad*.12,0,0,rad*(1+b.p[1]*.3));grad.addColorStop(0,'rgba(0,0,0,.45)');grad.addColorStop(1,'rgba(0,0,0,0)');shadow.fillStyle=grad;shadow.beginPath();shadow.arc(0,0,rad*(1+b.p[1]*.3),0,Math.PI*2);shadow.fill();shadow.restore();
 for(const panel of renderSurfaces(b.mesh)){const n=rotate(b.q,panel.n);if(dot(n,view)<.005)continue;const shade=.42+.58*Math.max(0,dot(n,light));const c=base.map(v=>Math.min(1,v*shade+(panel.value===null?.055:.025)));const push=v=>{const p=project(add(b.p,scale(rotate(b.q,v),b.r)));verts.push(p[0]/W*2-1,1-p[1]/H*2,p[2],...c)};for(let j=1;j<panel.points.length-1;j++){push(panel.points[0]);push(panel.points[j]);push(panel.points[j+1])}}
 for(const f of b.mesh.faces){
 const n=rotate(b.q,f.n);if(dot(n,view)<.005)continue;
 // Use a true edge direction rather than the face diagonal, which skewed the D6 pip layout.
 const u=unit(sub(b.mesh.vertices[f.ids[1]],b.mesh.vertices[f.ids[0]])),v=cross(f.n,u),ru=rotate(b.q,u),rv=rotate(b.q,v);
 const centre=add(b.p,scale(rotate(b.q,f.centre),b.r)),inradius=Math.min(...f.ids.map((id,i)=>{const a=b.mesh.vertices[id],e=unit(sub(b.mesh.vertices[f.ids[(i+1)%f.ids.length]],a));return Math.hypot(...cross(sub(f.centre,a),e))}))*b.r;
 const dark=['ruby','emerald','sapphire','obsidian','amethyst'].includes(theme())?[.96,.94,.87]:[.045,.055,.065];
 const shade=.65+.35*Math.max(0,dot(n,light));const ink=dark.map(x=>x*shade);
 const anchor=add(centre,scale(n,.003));
 const at=(x,y,origin=anchor,ux=ru,vy=rv)=>add(origin,add(scale(ux,x),scale(vy,y)));
 const push=(p,c=ink)=>{const pp=project(p);verts.push(pp[0]/W*2-1,1-pp[1]/H*2,pp[2],...c)};
 function disk(x,y,r){const c=at(x,y);for(let i=0;i<16;i++){const a=i*Math.PI/8,z=(i+1)*Math.PI/8;push(c);push(at(x+Math.cos(a)*r,y+Math.sin(a)*r));push(at(x+Math.cos(z)*r,y+Math.sin(z)*r))}}
 function number(value,origin,ux,vy,size){const str=String(value),cell=Math.min(size/5.8,size*1.65/(str.length*4-1));for(let k=0;k<str.length;k++){const g=glyphs[str[k]];if(!g)continue;for(let row=0;row<5;row++)for(let col=0;col<3;col++){if(g[row][col]!=='1')continue;const x=(k*4+col-(str.length*4-2)/2)*cell,y=(2-row)*cell,h=cell*.49;const a=at(x-h,y-h,origin,ux,vy),b=at(x+h,y-h,origin,ux,vy),c=at(x+h,y+h,origin,ux,vy),d=at(x-h,y+h,origin,ux,vy);push(a);push(b);push(c);push(a);push(c);push(d)}}}
 const val=b.values[f.value-1];
 if(b.mesh.sides===6&&Number.isInteger(val)&&val>=1&&val<=6){for(const [x,y] of pipMap[val])disk(x*inradius*2.2,y*inradius*2.2,inradius*.17)}
 else if(b.mesh.sides===4){
 // Each vertex receives the value of the opposite face; the upper vertex identifies the result.
 for(const id of f.ids){const opposite=b.mesh.faces.find(ff=>!ff.ids.includes(id));const vertex=rotate(b.q,b.mesh.vertices[id]);const toward=unit(sub(scale(vertex,b.r),scale(rotate(b.q,f.centre),b.r)));const pos=add(anchor,scale(toward,inradius*.86));number(b.values[opposite.value-1],pos,unit(cross(toward,n)),toward,inradius*.43)}
 }else number(val,anchor,ru,rv,inradius*1.4);
 }
 }
 gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(loc);gl.enableVertexAttribArray(cloc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(cloc,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,verts.length/6);

 }
 function frame(now){if(disposed)return;try{const dt=Math.min(.06,(now-last)/1000);last=now;elapsed+=dt;if(elapsed<1.5){acc+=dt;while(acc>=1/120){stepWorld(world,1/120);acc-=1/120;if(world.impact>1.1&&elapsed-lastImpact>.045){lastImpact=elapsed;onImpact(Math.min(.28,world.impact*.035),world.impactType)}}}else{if(!settleStart){settleStart=elapsed;beginSettle(world)}settleWorld(world,(elapsed-settleStart)/.65)}if(elapsed>=2.15){settleWorld(world,1);settled=true;layer.classList.remove('is-rolling');layer.setAttribute('aria-label','Results: '+items.map(x=>x.value).join(', '));try{render()}catch(e){dispose()}onDone();return}render();raf=requestAnimationFrame(frame)}catch(e){console.warn('Dice tray rendering failed; restoring accessible dice.',e);dispose();if(!settled)onDone()}}
 function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);window.removeEventListener('resize',refresh);canvas.removeEventListener('webglcontextlost',lost);gl.deleteBuffer(buf);gl.deleteProgram(p);layer.remove();gl.getExtension('WEBGL_lose_context')?.loseContext()}
 function refresh(){if(disposed)return;try{resize();render()}catch{dispose();if(!settled)onDone()}}
 function lost(e){e.preventDefault();dispose();if(!settled)onDone()}
 canvas.addEventListener('webglcontextlost',lost);window.addEventListener('resize',refresh);try{resize();render();raf=requestAnimationFrame(frame)}catch(e){dispose();return null}return {dispose,refresh,world,layer};
}
