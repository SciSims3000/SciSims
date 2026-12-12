/* Convex polyhedral dice meshes. Coordinates are right-handed, Y up. */
export const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), scale=(a,k)=>a.map(v=>v*k), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], length=a=>Math.hypot(...a), unit=a=>scale(a,1/(length(a)||1));
export const qnorm=q=>q.map(x=>x/(Math.hypot(...q)||1));
export const qmul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-dot(a.slice(0,3),b.slice(0,3))];
export const axisQ=(axis,angle)=>[...scale(unit(axis),Math.sin(angle/2)),Math.cos(angle/2)];
export function rotate(q,v){const u=q.slice(0,3),t=scale(cross(u,v),2);return add(v,add(scale(t,q[3]),cross(u,t)))}
export function fromTo(a,b){a=unit(a);b=unit(b);const d=dot(a,b);if(d<-0.99999)return axisQ(cross(a,Math.abs(a[0])<.8?[1,0,0]:[0,1,0]),Math.PI);return qnorm([...cross(a,b),1+d])}
export function slerp(a,b,t){let d=dot(a,b);if(d<0){b=scale(b,-1);d=-d}if(d>.9995)return qnorm(add(scale(a,1-t),scale(b,t)));const theta=Math.acos(Math.min(1,d)),s=Math.sin(theta);return add(scale(a,Math.sin((1-t)*theta)/s),scale(b,Math.sin(t*theta)/s))}
export function hull(points){
 const faces=[],seen=new Set(),eps=1e-6;
 for(let i=0;i<points.length-2;i++)for(let j=i+1;j<points.length-1;j++)for(let k=j+1;k<points.length;k++){
 let n=cross(sub(points[j],points[i]),sub(points[k],points[i]));if(length(n)<eps)continue;n=unit(n);let d=dot(n,points[i]);const ds=points.map(p=>dot(n,p)-d);if(ds.some(x=>x>eps)&&ds.some(x=>x<-eps))continue;if(ds.some(x=>x>eps)){n=scale(n,-1);d=-d}
 const ids=points.map((p,l)=>Math.abs(dot(n,p)-d)<eps?l:-1).filter(l=>l>=0),key=ids.join(',');if(seen.has(key))continue;seen.add(key);
 const centre=scale(ids.reduce((a,l)=>add(a,points[l]),[0,0,0]),1/ids.length),u=unit(sub(points[ids[0]],centre)),v=cross(n,u);ids.sort((a,b)=>Math.atan2(dot(sub(points[a],centre),v),dot(sub(points[a],centre),u))-Math.atan2(dot(sub(points[b],centre),v),dot(sub(points[b],centre),u)));faces.push({ids,n,centre,d});
 }return faces;
}
const phi=(1+Math.sqrt(5))/2;
const ico=[];for(const a of [-1,1])for(const b of [-phi,phi])ico.push([0,a,b],[a,b,0],[b,0,a]);
const dual=p=>hull(p).map(f=>scale(f.n,1/f.d));
const cube=[];for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])cube.push([x,y,z]);
const antiprism=[];for(let i=0;i<5;i++){let a=2*Math.PI*i/5;antiprism.push([Math.cos(a),.48,Math.sin(a)]);a+=Math.PI/5;antiprism.push([Math.cos(a),-.48,Math.sin(a)])}
const raw={4:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],6:cube,8:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],10:dual(antiprism),12:dual(ico),20:ico};
const cache=new Map();
export function geometry(sides){if(!raw[sides])return null;if(cache.has(sides))return cache.get(sides);const radius=Math.max(...raw[sides].map(length)),vertices=raw[sides].map(p=>scale(p,1/radius)),faces=hull(vertices);
 if(sides===6){const order=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],values=[1,6,2,5,3,4];faces.forEach(f=>f.value=values[order.findIndex(n=>dot(n,f.n)>.99)])}else faces.forEach((f,i)=>f.value=i+1);
 const mesh={vertices,faces,sides};cache.set(sides,mesh);return mesh}
export function resultPose(mesh,index,yaw=0){const f=mesh.faces.find(f=>f.value===index+1)||mesh.faces[index];return qmul(axisQ([0,1,0],yaw),fromTo(f.n,mesh.sides===4?[0,-1,0]:[0,1,0]))}
export function support(mesh,q,r=1){return Math.max(...mesh.vertices.map(v=>-rotate(q,v)[1]*r))}

// A small chamfer on all edges and vertices. The original hull remains the collision envelope.
const surfaceCache=new Map();
export function renderSurfaces(mesh){
 if(surfaceCache.has(mesh.sides))return surfaceCache.get(mesh.sides);
 const inset=.075,surfaces=[],edges=new Map(),corners=mesh.vertices.map(()=>[]);
 const centreOf=ps=>scale(ps.reduce((a,p)=>add(a,p),[0,0,0]),1/ps.length);
 function panel(ps,n,value=null){surfaces.push({points:ps,n,value})}
 for(const f of mesh.faces){
 const ps=f.ids.map(i=>add(scale(mesh.vertices[i],1-inset),scale(f.centre,inset)));
 panel(ps,f.n,f.value);
 for(let j=0;j<f.ids.length;j++){const a=f.ids[j],b=f.ids[(j+1)%f.ids.length],key=[Math.min(a,b),Math.max(a,b)].join(',');if(!edges.has(key))edges.set(key,[]);edges.get(key).push({a,b,pa:ps[j],pb:ps[(j+1)%ps.length],n:f.n});corners[a].push(ps[j])}
 }
 for(const pair of edges.values()){if(pair.length!==2)continue;const [a,b]=pair;panel([a.pa,a.pb,b.a===a.b?b.pa:b.pb,b.a===a.a?b.pa:b.pb],unit(add(a.n,b.n)))}
 for(let i=0;i<corners.length;i++){const ps=corners[i];if(ps.length<3)continue;const c=centreOf(ps),n=unit(mesh.vertices[i]),u=unit(sub(ps[0],c)),v=cross(n,u);ps.sort((a,b)=>Math.atan2(dot(sub(a,c),v),dot(sub(a,c),u))-Math.atan2(dot(sub(b,c),v),dot(sub(b,c),u)));panel(ps,n)}
 surfaceCache.set(mesh.sides,surfaces);return surfaces;
}
