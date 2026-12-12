/* Lightweight visual rigid-body solver. Floor/wall support uses rotated mesh vertices;
   pair collision uses bounding spheres, not full convex contact manifolds. */
import {add,sub,scale,dot,cross,length,unit,qnorm,qmul,axisQ,rotate,slerp,support,resultPose} from './dice-geometry.js';
export function makeWorld(specs,width,depth,random){
 const bodies=specs.map((s,i)=>{const r=s.radius||.55;const columns=Math.max(1,Math.floor(width/(2.25*r))),col=i%columns,row=Math.floor(i/columns);
 return {...s,r,p:[(col-(Math.min(specs.length,columns)-1)/2)*2.1*r,r+.45+random()*.35,(row-(Math.ceil(specs.length/columns)-1)/2)*2.1*r],v:[(random()-.5)*8,1.1+random()*1.3,(random()-.5)*7],q:axisQ(unit([random()-.5,random()-.5,random()-.5]),random()*Math.PI*2),w:[(random()-.5)*15,(random()-.5)*15,(random()-.5)*15],yaw:random()*Math.PI*2,settle:null}});
 return {bodies,width,depth,time:0,contacts:0,impact:0};
}
export function stepWorld(world,dt){
 const {bodies,width,depth}=world;world.time+=dt;world.impact=0;world.impactType='floor';
 const hit=(s,type='floor')=>{world.contacts++;if(s>world.impact){world.impact=s;world.impactType=type}};
 for(const b of bodies){if(b.held)continue;b.v[1]-=19*dt;b.p=add(b.p,scale(b.v,dt));b.q=qnorm(add(b.q,scale(qmul([...b.w,0],b.q),.5*dt)));b.w=scale(b.w,Math.exp(-.62*dt));b.v[0]*=Math.exp(-.45*dt);b.v[2]*=Math.exp(-.45*dt);
 const vertices=b.mesh.vertices.map(v=>scale(rotate(b.q,v),b.r));const low=vertices.reduce((a,v)=>v[1]<a[1]?v:a,vertices[0]);if(b.p[1]+low[1]<0){b.p[1]=-low[1];if(b.v[1]<-.45){const speed=-b.v[1];b.v[1]*=-.38;const tangent=[b.v[0],0,b.v[2]];b.w=add(scale(b.w,.65),scale(cross([0,1,0],tangent),.42/b.r));hit(speed)}else b.v[1]=0;b.v[0]*=Math.exp(-5*dt);b.v[2]*=Math.exp(-5*dt);b.w=scale(b.w,Math.exp(-4.7*dt));}
 for(const [axis,bound] of [[0,width/2],[2,depth/2]]){const min=Math.min(...vertices.map(v=>v[axis])),max=Math.max(...vertices.map(v=>v[axis]));if(b.p[axis]+min<-bound){b.p[axis]=-bound-min;if(b.v[axis]<0){hit(-b.v[axis],'wall');b.v[axis]*=-.55;b.w[(axis+1)%3]+=b.v[axis]*.55}}if(b.p[axis]+max>bound){b.p[axis]=bound-max;if(b.v[axis]>0){hit(b.v[axis],'wall');b.v[axis]*=-.55;b.w[(axis+1)%3]+=b.v[axis]*.55}}}
 }
 for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){const a=bodies[i],b=bodies[j];if(a.held&&b.held)continue;const delta=sub(b.p,a.p),dist=length(delta),limit=.86*(a.r+b.r);if(dist>=limit)continue;const n=dist>.0001?scale(delta,1/dist):[1,0,0],wa=a.held?0:1,wb=b.held?0:1,w=wa+wb,penetration=limit-dist;
 if(wa)a.p=sub(a.p,scale(n,penetration*wa/w));if(wb)b.p=add(b.p,scale(n,penetration*wb/w));const speed=dot(sub(b.v,a.v),n);if(speed<0){const impulse=-1.4*speed/w;if(wa){a.v=sub(a.v,scale(n,impulse));a.w=add(a.w,scale(cross(n,a.v),.22))}if(wb){b.v=add(b.v,scale(n,impulse));b.w=add(b.w,scale(cross(n,b.v),-.22))}hit(-speed,'dice')}}
 // Resolve floor and walls again after pair separation.
 for(const b of bodies){if(b.held)continue;const verts=b.mesh.vertices.map(v=>scale(rotate(b.q,v),b.r));b.p[1]=Math.max(b.p[1],support(b.mesh,b.q,b.r));for(const [axis,bound] of [[0,width/2],[2,depth/2]])b.p[axis]=Math.max(-bound-Math.min(...verts.map(v=>v[axis])),Math.min(bound-Math.max(...verts.map(v=>v[axis])),b.p[axis]));}
}
export function beginSettle(world){for(const b of world.bodies){if(b.held)continue;let target=null,best=-1;for(let i=0;i<24;i++){const q=resultPose(b.mesh,b.faceIndex,i*Math.PI/12),similarity=Math.abs(dot(b.q,q));if(similarity>best){best=similarity;target=q}}b.settle={q:[...b.q],y:b.p[1],target};b.v=[0,0,0];b.w=[0,0,0]}}
export function settleWorld(world,t){t=Math.min(1,Math.max(0,t));const ease=t*t*(3-2*t);for(const b of world.bodies){if(!b.settle)continue;b.q=slerp(b.settle.q,b.settle.target,ease);b.p[1]=Math.max(support(b.mesh,b.q,b.r),b.settle.y*(1-ease)+support(b.mesh,b.settle.target,b.r)*ease);const verts=b.mesh.vertices.map(v=>scale(rotate(b.q,v),b.r));for(const [axis,bound] of [[0,world.width/2],[2,world.depth/2]])b.p[axis]=Math.max(-bound-Math.min(...verts.map(v=>v[axis])),Math.min(bound-Math.max(...verts.map(v=>v[axis])),b.p[axis]))}}
