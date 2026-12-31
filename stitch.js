// The Stitch view: a needle and holder that show one bite at a time, or numbered points round a ring. Points, words and sources come from data/stitch.json.
import * as T from 'three';
export const COL={F:'#1f6fd6',B:'#d97500',O:'#7b3fc4',E:'#4a5058',N:'#4a5058'},NAME={F:'Forehand',B:'Backhand',O:'Overhand forehand',E:'Forehand or backhand',N:'Hand not stated',FB:'Forehand, then backhand',OB:'Overhand forehand or backhand'};
const FL={F:'B',B:'F',O:'O',E:'E',N:'N',FB:'FB',OB:'OB'},v3=a=>new T.Vector3(...a),V=(x,y,z)=>new T.Vector3(x,y,z),S1=new T.Vector3(-1,-.7,.6).normalize();
export const nameOf=(g,left)=>!left?NAME[g]:g=='FB'?'Backhand, then forehand':g=='OB'?'Overhand forehand or forehand':NAME[FL[g]];
export function makeStitch(S,draw,calm){
 const G=new T.Group();S.add(G);G.visible=false;let N=null,on=null,k=0,t0=0,last=0,run=0;
 const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.35,metalness:.55,...o}),steel=M('#aeb6bd'),dark=M('#2b3238',{metalness:.2,roughness:.6}),thr=M('#1747b5',{metalness:0,roughness:.6}),
 ghost=c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.5,depthTest:false,depthWrite:false}),gS=ghost('#3c4650'),gT=ghost('#1747b5');
 const clear=()=>{G.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material?.map){o.material.map.dispose();o.material.dispose()}});G.clear();N=null};
 const both=(g,m,x,p=G)=>{const a=new T.Mesh(g,m);p.add(a);if(x){const b=new T.Mesh(g,x);b.renderOrder=6;p.add(b)}return a};
 const tube=(pts,r,m,x,p,sg)=>both(new T.TubeGeometry(new T.CatmullRomCurve3(pts),sg||Math.max(8,pts.length*5),r,8),m,x,p);
 const label=(txt,c,p,s)=>{const q=document.createElement('canvas');q.width=q.height=96;const g=q.getContext('2d');g.fillStyle=c;g.beginPath();g.arc(48,48,44,0,7);g.fill();g.lineWidth=5;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.font='700 50px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,48,51);const tx=new T.CanvasTexture(q);tx.colorSpace=T.SRGBColorSpace;const m=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:false,toneMapped:false}));m.position.copy(p);m.scale.setScalar(s);m.renderOrder=9;G.add(m);return m};
 const geom=q=>{const i=v3(q[0]),o=v3(q[1]),n=v3(q[2]),d=o.clone().sub(i),c=d.length();d.normalize();n.addScaledVector(d,-n.dot(d)).normalize();return{i,o,n,d,c}};
 // the thread already laid: over the surface between bites, under it through each bite
 function thread(set,upto,r){for(let j=0;j<=upto&&j<set.pts.length;j++){const a=geom(set.pts[j]);if(j<upto)tube([a.i,a.i.clone().add(a.o).multiplyScalar(.5).addScaledVector(a.n,-a.c*.28),a.o],r,thr,gT);if(j<upto&&set.pts[j+1]&&!(set.split==j+1)){const b=geom(set.pts[j+1]),m=a.o.clone().add(b.i).multiplyScalar(.5).addScaledVector(a.n,r*2.4);tube([a.o,m,b.i],r,thr,0)}}}
 function needle(q,g,left,sm){const a=geom(q),R=Math.max(sm?2.1:4.9,a.c*.8),h=Math.sqrt(R*R-a.c*a.c/4),e=Math.asin(a.c/2/R),C=a.i.clone().add(a.o).multiplyScalar(.5).addScaledVector(a.n,h),r=sm?.16:.42;
  // the holder lies along the axis that the needle turns on. A right-hander's forehand puts it at n x d.
  let H=a.n.clone().cross(a.d);let back=g=='B';if(g=='E'||g=='N')back=H.dot(S1)<0;if(back)H.negate();if(left&&0)H.negate();
  const ang=g=='O'?.95:.5,sh=H.clone().multiplyScalar(Math.cos(ang)).addScaledVector(a.n,Math.sin(ang)).normalize(),L=sm?20:58,w=sm?.42:1;
  const P=new T.Group();G.add(P);const at=x=>C.clone().addScaledVector(a.d,Math.sin(x)*R).addScaledVector(a.n,-Math.cos(x)*R);
  const rot=new T.Group();rot.position.copy(C);P.add(rot);const pt=[];for(let x=0;x<=24;x++){const z=-Math.PI*x/24;pt.push(a.d.clone().multiplyScalar(Math.sin(z)*R).addScaledVector(a.n,-Math.cos(z)*R))}
  const cv=new T.CatmullRomCurve3(pt),tg=new T.TubeGeometry(cv,48,r,8),ps=tg.attributes.position,rad=9;for(let s=0;s<=48;s++){const f=Math.min(1,.12+s/9);if(f<1){const c=cv.getPointAt(s/48);for(let y=0;y<rad;y++){const id=s*rad+y;ps.setXYZ(id,c.x+(ps.getX(id)-c.x)*f,c.y+(ps.getY(id)-c.y)*f,c.z+(ps.getZ(id)-c.z)*f)}}}tg.computeVertexNormals();both(tg,steel,gS,rot);
  const hold=new T.Group();P.add(hold);const cyl=(r1,r2,l,z,m)=>{const g=new T.CylinderGeometry(r1,r2,l,14);g.rotateX(Math.PI/2);g.translate(0,0,z);const q=new T.Mesh(g,m);hold.add(q)};cyl(1.25*w,1*w,7*w,2.2*w,dark);cyl(1.5*w,1.25*w,L*.32,2.2*w+3.5*w+L*.16,steel);cyl(2*w,1.5*w,L*.68,5.7*w+L*.32+L*.34,steel);
  hold.quaternion.setFromUnitVectors(V(0,0,1),sh);const ax=a.n.clone().multiplyScalar(-1).cross(a.d).normalize(),tail=new T.Mesh(new T.BufferGeometry(),thr);P.add(tail);
  const pose=u=>{const x0=-e-.55,x1=Math.max(e+.25,1.73-e),x=x0+(x1-x0)*u;rot.quaternion.setFromAxisAngle(ax,x);hold.position.copy(at(x-1.85));const s=at(x-Math.PI),f=s.clone().addScaledVector(a.n,R*.5).addScaledVector(a.d,-R*.6),z=f.clone().addScaledVector(a.d,-R*1.2).addScaledVector(a.n,R*.1);tail.geometry.dispose();tail.geometry=new T.TubeGeometry(new T.CatmullRomCurve3([s,f,z]),14,r*.55,6)};
  pose(.62);return{pose}}
 const api={G,hide(){G.visible=false;on=null;clear();draw()},
  show(set,j,o={}){clear();on=set;k=j;G.visible=true;const s=set.small?1.05:set.kind=='map'?2.7:2.3;
   if(set.line)tube(set.line.map(v3),set.small?.09:.3,dark,ghost('#111'),G,60);
   if(set.kind=='map'){const idx=(b,i)=>b[2]||[i];set.b.forEach((b,i)=>idx(b,i).forEach((p,n)=>{const c=b[0]=='FB'?(n?'B':'F'):b[0][0],q=o.left?FL[c]:c,a=v3(set.pts[p]),hot=i==j;label(set.num?p+1:q,COL[q],a,s*(hot?1.45:.95))}))}
   else{const r=set.small?.09:.26;if(o.prev)thread(o.prev,o.prev.pts.length,r);thread(set,j,r);set.pts.forEach((q,i)=>{const a=geom(q),c=o.left?FL[set.b[i][0]]:set.b[i][0],m=a.i.clone().add(a.o).multiplyScalar(.5).addScaledVector(a.n,i==j?s*.9:s*.55);if(i!=j)label(i+1,COL[c],m,s*.8);else for(const[p,z]of[[a.i,1],[a.o,0]]){const g=new T.Mesh(new T.SphereGeometry(set.small?.17:.55,14,10),new T.MeshBasicMaterial({color:z?COL[c]:'#ffffff',depthTest:false}));g.position.copy(p);g.renderOrder=7;G.add(g)}});
    N=needle(set.pts[j],set.b[j][0],o.left,set.small);t0=performance.now();run=calm?0:1;if(!run)N.pose(.95)}
   draw()},
  replay(){if(N){t0=performance.now();run=1}},
  tick(n){if(!on||!run||!N||n-last<30)return;last=n;const u=(n-t0)/2600,c=Math.floor(u);if(c>=3){run=0;N.pose(.95)}else{const x=Math.min(1,(u-c)/.86);N.pose(x*x*(3-2*x))}draw()},
  box(set){const b=new T.Box3();(set.kind=='map'?set.pts:set.pts.flatMap(q=>[q[0],q[1]])).forEach(p=>b.expandByPoint(v3(p)));const c=b.getCenter(V(0,0,0)),f=set.focus||20;return new T.Box3(c.clone().subScalar(f*.72),c.clone().addScalar(f*.72))}};
 return api}
