// Dark arrowheads that travel along the lines of a heart-lung circuit, in the direction of the blood. They move for a few seconds after a step opens and then rest.
import * as T from 'three';
const GAP=44,V=52,RUN=9000,N=220;
export function makeCirc(J,S,draw,calm){
 const g=new T.ConeGeometry(1,2.5,16);g.rotateX(Math.PI/2);
 const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#ffffff',roughness:.5}),N);m.frustumCulled=false;m.visible=false;m.count=0;m.raycast=()=>{};S.add(m);
 const L=[];for(const id in J)for(const p of J[id].p){const v=p.map(q=>new T.Vector3(...q)),s=[0];for(let i=1;i<v.length;i++)s.push(s[i-1]+v[i].distanceTo(v[i-1]));L.push({id,v,s,l:s.at(-1),r:J[id].r,c:new T.Color({b:'#0c2c63',r:'#6d0a10',g:'#39424c'}[J[id].c])})}
 let on=[],t0=0,last=0,key='';const a=new T.Vector3(),b=new T.Vector3(),M=new T.Matrix4(),Q=new T.Quaternion(),Z=new T.Vector3(0,0,1),k=new T.Vector3();
 const at=(q,d,o)=>{let i=1;while(i<q.s.length-1&&q.s[i]<d)i++;const f=(d-q.s[i-1])/((q.s[i]-q.s[i-1])||1);return o.lerpVectors(q.v[i-1],q.v[i],Math.min(1,Math.max(0,f)))};
 const put=d=>{let n=0;for(const q of on){const c=Math.max(1,Math.round(q.l/GAP)),g=q.l/c;for(let i=0;i<c&&n<N;i++){const x=((i+.5)*g+d)%q.l,e=Math.min(1,x/9,(q.l-x)/9);at(q,x,a);at(q,Math.min(q.l,x+4),b);b.sub(a);if(b.lengthSq()<1e-6)continue;Q.setFromUnitVectors(Z,b.normalize());const r=(q.r*1.12+2.6)*Math.max(.05,e);M.compose(a,Q,k.set(r,r,r*1.05));m.setColorAt(n,q.c);m.setMatrixAt(n++,M)}}m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true};
 return{ids:new Set(L.map(q=>q.id)),
  show(ids){const s=[...ids].sort().join();if(s==key)return;key=s;on=L.filter(q=>ids.has(q.id));m.visible=!!on.length;if(on.length){t0=performance.now();put(0);draw()}},
  tick(n){if(!on.length||calm||n-t0>RUN||n-last<32)return;last=n;put((n-t0)/1000*V);draw()}}}
