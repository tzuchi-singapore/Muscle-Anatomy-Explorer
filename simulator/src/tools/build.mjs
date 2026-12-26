import fs from 'fs';import * as THREE from 'three';import {MeshBVH} from 'three-mesh-bvh';import {MeshoptSimplifier as MS,MeshoptEncoder as ME} from 'meshoptimizer';import {GROUPS} from './groups.mjs';import zlib from 'zlib';
await MS.ready;await ME.ready;const V3=THREE.Vector3;
const raw=fs.readFileSync('raw.bin'),parts=JSON.parse(fs.readFileSync('raw.json'));const GI=Object.fromEntries(GROUPS.map((g,i)=>[g.id,g]));
const ERR={M:.045,B:.035,N:.03,A:.03,S:.05};
function weld(pos,ten,eps=1000){const map=new Map(),P=[],T=[],I=[];const n=pos.length/3;for(let i=0;i<n;i++){const x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2];const k=Math.round(x*eps)+','+Math.round(y*eps)+','+Math.round(z*eps);let j=map.get(k);if(j===undefined){j=P.length/3;map.set(k,j);P.push(x,y,z);T.push(ten[i])}else if(ten[i]!==T[j])T[j]=(T[j]+ten[i])/2;I.push(j)}
 const J=[];for(let i=0;i<I.length;i+=3)if(I[i]!==I[i+1]&&I[i+1]!==I[i+2]&&I[i]!==I[i+2])J.push(I[i],I[i+1],I[i+2]);return{P:new Float32Array(P),T:new Float32Array(T),I:new Uint32Array(J)}}
function compact(m){const mp=new Int32Array(m.P.length/3).fill(-1);let c=0;for(const i of m.I)if(mp[i]<0)mp[i]=c++;const P=new Float32Array(c*3),T=new Float32Array(c);for(let i=0;i<mp.length;i++)if(mp[i]>=0){P.set(m.P.subarray(i*3,i*3+3),mp[i]*3);T[mp[i]]=m.T[i]}return{P,T,I:m.I.map(i=>mp[i])}}
let meshes=[];
// merge skin into one, spine nerve etc separate
const skin=parts.filter(p=>p.cls==='S');
function rd(p){const b=raw.subarray(p.off,p.off+p.n*13);return{pos:new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+p.n*12)),ten:new Uint8Array(b.buffer.slice(b.byteOffset+p.n*12,b.byteOffset+p.n*13))}}
const work=parts.filter(p=>p.cls!=='S').map(p=>({p,...rd(p)}));
{const a=skin.map(rd);const n=a.reduce((s,x)=>s+x.pos.length,0);const pos=new Float32Array(n),ten=new Uint8Array(n/3);let o=0;for(const x of a){pos.set(x.pos,o);o+=x.pos.length}work.push({p:{name:'Skin',side:'',cls:'S'},pos,ten})}
for(const w of work){let m=weld(w.pos,w.ten,w.p.cls==='S'?200:1000);const teeth=/tooth|incisor|canine|premolar/i.test(w.p.name);let e=ERR[w.p.cls];if(teeth)e=.05;if(/interc|face|hyoid|obliq|tra$|tfl|pelvic|hand|foot/.test(w.p.g||''))e=.06;if(w.p.g==='interc')e=.09;if(/hand|foot/.test(w.p.g||''))e=.035;
 const [I]=MS.simplify(m.I,m.P,3,Math.max(36,(m.I.length*(w.p.g==='interc'?.06:.1)/3|0)*3),e,['ErrorAbsolute',...(w.p.g==='interc'?['Prune']:[])]);m.I=I;m=compact(m);
 const nv=m.P.length/3,N=new Float32Array(nv*3);const a=new V3,b=new V3,c=new V3,n=new V3;for(let i=0;i<m.I.length;i+=3){a.fromArray(m.P,m.I[i]*3);b.fromArray(m.P,m.I[i+1]*3);c.fromArray(m.P,m.I[i+2]*3);n.copy(b).sub(a).cross(c.sub(a));for(let k=0;k<3;k++){const j=m.I[i+k]*3;N[j]+=n.x;N[j+1]+=n.y;N[j+2]+=n.z}}
 for(let i=0;i<nv;i++){const l=Math.hypot(N[i*3],N[i*3+1],N[i*3+2])||1;N[i*3]/=l;N[i*3+1]/=l;N[i*3+2]/=l}
 m.N=N;m.p=w.p;meshes.push(m)}
const tot={};for(const m of meshes)tot[m.p.cls]=(tot[m.p.cls]||0)+m.I.length/3;console.log('tris',tot);
// ---- joints
const byN=(re,side)=>meshes.filter(m=>m.p.cls==='B'&&re.test(m.p.name)&&(!side||m.p.side===side));
function cen(ms){const b=new THREE.Box3();const v=new V3;for(const m of ms)for(let i=0;i<m.P.length;i+=3)b.expandByPoint(v.set(m.P[i],m.P[i+1],m.P[i+2]));return{b,c:b.getCenter(new V3)}}
const VN=['L5','L4','L3','L2','L1','T12','T11','T10','T9','T8','T7','T6','T5','T4','T3','T2','T1','C7','C6','C5','C4','C3','C2','C1'];
const joints=[];const J={};function jt(n,p,par){J[n]=joints.length;joints.push({n,p:[p.x,p.y,p.z],par:par===null?-1:J[par]})}
const hj=s=>{const f=byN(/^Femur$/,s)[0];/*head: highest medial region*/const b=cen([f]).b;let sx=0,sy=0,sz=0,c=0;const top=b.max.y;for(let i=0;i<f.P.length;i+=3){const x=Math.abs(f.P[i]);if(f.P[i+1]>top-4.6&&x<Math.min(Math.abs(b.min.x),Math.abs(b.max.x))+4.6){sx+=f.P[i];sy+=f.P[i+1];sz+=f.P[i+2];c++}}return new V3(sx/c,sy/c,sz/c)};
const hL=hj('L'),hR=hj('R');jt('P',new V3(0,(hL.y+hR.y)/2,(hL.z+hR.z)/2),null);
const disc=(lo,hi)=>{const m=byN(new RegExp('^Intervertebral disc '+hi+'-'+lo+'$'));return m.length?cen(m).c:null};
for(let i=0;i<VN.length;i++){const lo=i?VN[i-1]:'S1',hi=VN[i];let c=disc(lo,hi);if(!c){const m=byN(new RegExp(hi==='C1'?'Atlas':hi==='C2'?'Axis':'^Vertebra '+hi+'$'));c=cen(m).c;c.z+=1.2;c.y-=.8}jt(hi,c,i?VN[i-1]:'P')}
const at=cen(byN(/Atlas/)).c;jt('HD',new V3(0,at.y+1.2,at.z+.8),'C1');
const lowEnd=(ms,f=.05)=>{const {b}=cen(ms);const s=new V3;let c=0;for(const m of ms)for(let i=0;i<m.P.length;i+=3)if(m.P[i+1]<b.min.y+(b.max.y-b.min.y)*f){s.x+=m.P[i];s.y+=m.P[i+1];s.z+=m.P[i+2];c++}return s.multiplyScalar(1/c)};
const hiEnd=(ms,f=.05)=>{const {b}=cen(ms);const s=new V3;let c=0;for(const m of ms)for(let i=0;i<m.P.length;i+=3)if(m.P[i+1]>b.max.y-(b.max.y-b.min.y)*f){s.x+=m.P[i];s.y+=m.P[i+1];s.z+=m.P[i+2];c++}return s.multiplyScalar(1/c)};
for(const s of ['L','R']){const sg=s==='L'?1:-1;const cl=byN(/^Clavicle$/,s);const cb=cen(cl);jt('CL'+s,new V3(sg*2,cb.c.y-.3,cen(cl).b.max.z-1.5),'T3');
 const hu=byN(/^Humerus$/,s);const hh=hiEnd(hu,.12);jt('HU'+s,new V3(hh.x-sg*.6,hh.y-1.2,hh.z),'CL'+s);
 const el=lowEnd(hu,.06);jt('FA'+s,el,'HU'+s);const wr=lowEnd(byN(/^Radius$/,s),.05);const wu=lowEnd(byN(/^Ulna$/,s),.05);jt('HA'+s,wr.clone().add(wu).multiplyScalar(.5),'FA'+s);
 const mc=byN(/(Second|Third|Fourth|Fifth) metacarpal/,s);const f=new V3;for(const m of mc)f.add(lowEnd([m],.1));jt('FG'+s,f.multiplyScalar(1/mc.length),'HA'+s);
 jt('TH'+s,s==='L'?hL:hR,'P');const kn=lowEnd(byN(/^Femur$/,s),.07);kn.y+=1.2;jt('SH'+s,kn,'TH'+s);const an=hiEnd(byN(/^Talus$/,s),.4);an.y-=.8;jt('FT'+s,an,'SH'+s);
 const mt=byN(/(First|Second|Third|Fourth|Fifth) metatarsal/,s);const t=new V3;let zz=0;for(const m of mt){const b=cen([m]).b;t.add(new V3(cen([m]).c.x,1.5,b.max.z))}jt('TO'+s,t.multiplyScalar(1/mt.length),'FT'+s)}
console.log(joints.map(j=>j.n+':'+j.p.map(v=>v.toFixed(1))).join('  '));
// ---- segments surfaces for distance
const segRe={D:/Mandible|Parietal|Temporal|Occipital|Frontal|Sphenoid|Zygomatic|Maxilla|Ethmoid|Nasal|Palatine/,T:/^Vertebra|^Atlas|^Axis|rib$|sternum|Xiphoid|Intervertebral/,P:/^Hip bone|Sacrum|Coccyx/,C:/^Scapula|^Clavicle/,U:/^Humerus/,F:/^Radius|^Ulna/,H:/of hand|metacarpal|Scaphoid|Trapez|Capitate|Lunate|Hamate|Pisiform|Triquetrum/,G:/finger of hand/,L:/^Femur/,S:/^Tibia|^Fibula/,O:/metatarsal|Calcaneus|cuneiform|Cuboid|Talus|Navicular/,E:/of foot/};
const segOf=n=>{if(/finger of hand/.test(n))return 'G';if(/finger of foot|Sesamoid/.test(n))return 'E';if(/Patella|menisc|cruciate/i.test(n))return 'S';if(/Interpubic/.test(n))return 'P';for(const k in segRe)if(segRe[k].test(n))return k;return 'D'};
function mkbvh(ms){let n=0,k=0;for(const m of ms){n+=m.P.length;k+=m.I.length}const P=new Float32Array(n),I=new Uint32Array(k);let o=0,q=0;for(const m of ms){P.set(m.P,o);for(let i=0;i<m.I.length;i++)I[q+i]=m.I[i]+o/3;o+=m.P.length;q+=m.I.length}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(I,1));return new MeshBVH(g,{maxLeafTris:8})}
const bones=meshes.filter(m=>m.p.cls==='B');const segB={};for(const k of Object.keys(segRe))for(const s of 'DTP'.includes(k)?['']:['L','R'])segB[k+s]=mkbvh(bones.filter(m=>segOf(m.p.name)===k&&(!s||m.p.side===s)));
const jOf={C:'CL',U:'HU',F:'FA',H:'HA',G:'FG',L:'TH',S:'SH',O:'FT',E:'TO'};
// vertebral centres for chain
const VC=[[0,J.P,joints[0].p]];const vy=[joints[J.L5].p[1]-2.5],vz=[joints[J.L5].p[2]];for(const n of VN){const a=joints[J[n]].p,b=joints[J[n]+1].p;vy.push((a[1]+b[1])/2);vz.push((a[2]+b[2])/2)}vy.push(joints[J.HD].p[1]+2.2);vz.push(joints[J.HD].p[2]);
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
function chain(x,y,z){let k=.5*sm(100,112,y)*(1-sm(136,150,y));let i=0;const zsp=y=>{for(let i=0;i<vy.length-1;i++)if(y<vy[i+1]){const t=Math.max(0,(y-vy[i])/(vy[i+1]-vy[i]));return vz[i]+(vz[i+1]-vz[i])*t}return vz[vz.length-1]};const s=y+k*Math.max(0,z-zsp(y));
 if(s<=vy[0])return[[0,1]];for(i=0;i<vy.length-1;i++)if(s<vy[i+1]){const t=(s-vy[i])/(vy[i+1]-vy[i]);return[[i,1-t],[i+1,t]]}return[[vy.length-1,1]]}
const adj={D:'DT',T:'TDCP',C:'CTU',U:'UCF',F:'FUH',H:'HFG',G:'GH',P:'PTL',L:'LPS',S:'SLO',O:'OSE',E:'EO'};
const q=new V3,hit={};
function weights(m){const nv=m.P.length/3,W=new Float32Array(nv*joints.length);const nj=joints.length;const add=(i,seg,s,w)=>{if(seg==='T'){for(const[a,b]of chain(m.P[i*3],m.P[i*3+1],m.P[i*3+2]))W[i*nj+a]+=b*w}else W[i*nj+(seg==='P'?0:seg==='D'?J.HD:J[jOf[seg]+s])]+=w};
 const c=m.p.cls,nm=m.p.name;
 if(c==='B'){const sg=segOf(nm),s=m.p.side;const vm=nm.match(/^Vertebra (\w+)$/);const jj=vm?J[vm[1]]:/^Atlas/.test(nm)?J.C1:/^Axis/.test(nm)?J.C2:-1;for(let i=0;i<nv;i++){if(jj>=0)W[i*nj+jj]=1;else if(/Patella/.test(nm)){W[i*nj+J['TH'+s]]=.55;W[i*nj+J['SH'+s]]=.45}else if(/menisc|cruciate/i.test(nm))W[i*nj+J['SH'+s]]=1;else if(/Patellar lig/.test(nm))W[i*nj+J['SH'+s]]=1;else if(/yoid|cartilage$|ricoid/.test(nm)&&!/ostal/.test(nm)&&m.P[i*3+1]<152)add(i,'T',s,1);else if(/ostal cart|rib$/.test(nm))add(i,'T',s,1);else if(/Interpubic/.test(nm))add(i,'P',s,1);else add(i,sg,s,1)}return W}
 const g=m.p.g&&GI[m.p.g];let segs=g?g.segs:null;if(m.p.g==='linea')segs='TP';
 for(let i=0;i<nv;i++){const x=m.P[i*3],y=m.P[i*3+1];let s=m.p.side||(x>=0?'L':'R');q.set(x,y,m.P[i*3+2]);let set=segs;
  if(set==='T'){add(i,'T',s,1);continue}
  if(!set&&/spinal cord|Cauda|root of spinal|ganglion/.test(nm)){add(i,'T',s,1);continue}
  if(!set){let bd=1e9,bk='T';for(const k in segRe){if(c==='S'||c==='N'||c==='A'){const d=segB[k+('DTP'.includes(k)?'':s)].closestPointToPoint(q,hit,0,bd);if(d&&d.distance<bd){bd=d.distance;bk=k}}}set=adj[bk]}
  let tw=0;const ws=[];const pw=c==='S'?2.6:3;for(const k of set){const d=segB[k+('DTP'.includes(k)?'':s)].closestPointToPoint(q,{},0,60)?.distance??60;const w=1/Math.pow(d+.6,pw);ws.push([k,w]);tw+=w}
  for(const[k,w]of ws)add(i,k,s,w/tw)}
 // smooth
 const nb=Array.from({length:nv},()=>new Set);for(let i=0;i<m.I.length;i+=3){const a=m.I[i],b=m.I[i+1],d=m.I[i+2];nb[a].add(b).add(d);nb[b].add(a).add(d);nb[d].add(a).add(b)}m.nb=nb;
 let A=W;const its=c==='S'?14:c==='M'?6:4;for(let it=0;it<its;it++){const B=new Float32Array(A.length);for(let i=0;i<nv;i++){const n=nb[i].size;for(let k=0;k<nj;k++){let s=A[i*nj+k];if(n){let t=0;for(const j of nb[i])t+=A[j*nj+k];s=s*.4+t/n*.6}B[i*nj+k]=s}}A=B}return A}
console.time('w');for(const m of meshes)m.W=weights(m);console.timeEnd('w');
// ---- thickness
console.time('t');const ray=new THREE.Ray;for(const m of meshes){const nv=m.P.length/3;m.th=new Float32Array(nv);if(m.p.cls!=='M')continue;const bv=mkbvh([m]);for(let i=0;i<nv;i++){ray.direction.set(-m.N[i*3],-m.N[i*3+1],-m.N[i*3+2]);ray.origin.set(m.P[i*3],m.P[i*3+1],m.P[i*3+2]).addScaledVector(ray.direction,.02);const h=bv.raycastFirst(ray,THREE.DoubleSide);m.th[i]=h?Math.min(8,h.distance):.2}
 for(let it=0;it<8;it++){const b=m.th.slice();for(let i=0;i<nv;i++){let t=0;for(const j of m.nb[i])t+=m.th[j];if(m.nb[i].size)b[i]=m.th[i]*.4+t/m.nb[i].size*.6}m.th=b}}console.timeEnd('t');
// ---- AO
console.time('ao');const dep=m=>m.p.cls==='B'?9:m.p.cls==='M'?(GI[m.p.g]?.depth||1):0;const occ={};const mus=meshes.filter(m=>m.p.cls==='M');for(const d of[1,2,3,4])occ[d]=mkbvh([...mus.filter(m=>dep(m)>=d),...bones]);occ[9]=mkbvh(bones);
const dirs=[];for(let i=0;i<20;i++){const u=(i+.5)/20,a=i*2.39996;const r=Math.sqrt(u);dirs.push([r*Math.cos(a),r*Math.sin(a),Math.sqrt(1-u)])}
const n=new V3,t1=new V3,t2=new V3;for(const m of meshes){const nv=m.P.length/3;m.ao=new Float32Array(nv).fill(1);const d=dep(m);if(!d)continue;for(let i=0;i<nv;i++){n.fromArray(m.N,i*3);t1.set(Math.abs(n.x)>.8?0:1,Math.abs(n.x)>.8?1:0,0).cross(n).normalize();t2.crossVectors(n,t1);let o=0;for(const e of dirs){ray.direction.copy(n).multiplyScalar(e[2]).addScaledVector(t1,e[0]).addScaledVector(t2,e[1]);ray.origin.set(m.P[i*3],m.P[i*3+1],m.P[i*3+2]).addScaledVector(n,.12);const h=occ[d].raycastFirst(ray,THREE.DoubleSide,0,9);if(h)o+=1-h.distance/9}m.ao[i]=1-o/dirs.length}}console.timeEnd('ao');
// ---- pack
const pl=[];const streams={M:[],B:[],N:[],S:[]};for(const m of meshes)streams[m.p.cls==='A'?'N':m.p.cls].push(m);
const out={scale:1/200,joints:joints.map(j=>({n:j.n,p:j.p.map(v=>+v.toFixed(2)),q:j.par})),parts:pl,groups:GROUPS.map(g=>({id:g.id,label:g.label,lay:g.lay,d:g.depth})),streams:{}};const bin=[];let bo=0;const nj=joints.length;
for(const s in streams){let nv=0,ni=0;for(const m of streams[s]){nv+=m.P.length/3;ni+=m.I.length}const vb=new ArrayBuffer(nv*24),dv=new DataView(vb);const idx=new Uint32Array(ni);let v0=0,i0=0;for(const m of streams[s]){const id=pl.length,k=m.P.length/3;let ax=[0,1,0];// principal axis
  {const c=[0,0,0];for(let i=0;i<k;i++)for(let a=0;a<3;a++)c[a]+=m.P[i*3+a]/k;const M=[[0,0,0],[0,0,0],[0,0,0]];for(let i=0;i<k;i++)for(let a=0;a<3;a++)for(let b=0;b<3;b++)M[a][b]+=(m.P[i*3+a]-c[a])*(m.P[i*3+b]-c[b])/k;let v=[.3,1,.2];for(let t=0;t<60;t++){const w=M.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);const l=Math.hypot(...w)||1;v=w.map(x=>x/l)}ax=v}
  // label anchor: thickest, least occluded, outward vertex near centroid
  let best=0,bs=-1e9;const cc=[0,0,0];for(let i=0;i<k;i++)for(let a=0;a<3;a++)cc[a]+=m.P[i*3+a]/k;for(let i=0;i<k;i++){const d=Math.hypot(m.P[i*3]-cc[0],m.P[i*3+1]-cc[1],m.P[i*3+2]-cc[2]);const sc=m.ao[i]*6+m.th[i]*.5-d*.35;if(sc>bs){bs=sc;best=i}}
  pl.push({n:m.p.name,s:m.p.side,c:m.p.cls,g:m.p.g,x:m.p.disc,a:ax.map(v=>+v.toFixed(3)),v:v0+best,m:+Math.max(.2,...m.th).toFixed(2),i:[i0,m.I.length]});
  for(let i=0;i<k;i++){const o=(v0+i)*24;for(let a=0;a<3;a++)dv.setInt16(o+a*2,Math.max(-32767,Math.min(32767,Math.round((m.P[i*3+a]-(a===1?86:0))*300))),true);dv.setInt16(o+6,Math.round(m.th[i]*1000),true);for(let a=0;a<3;a++)dv.setInt8(o+8+a,Math.round(m.N[i*3+a]*127));dv.setInt8(o+11,Math.round(m.ao[i]*127));
   const w=[];for(let j=0;j<nj;j++){const x=m.W[i*nj+j];if(x>.004)w.push([j,x])}w.sort((a,b)=>b[1]-a[1]);w.length=Math.min(4,w.length);const t=w.reduce((s,x)=>s+x[1],0)||1;let left=255;for(let a=0;a<4;a++){const x=w[a];let b=0;if(x){b=a===w.length-1?left:Math.min(left,Math.round(x[1]/t*255));left-=b}dv.setUint8(o+12+a,x?x[0]:0);dv.setUint8(o+16+a,b)}
   dv.setUint16(o+20,id,true);dv.setUint8(o+22,Math.round(m.T[i]))}
  for(let i=0;i<m.I.length;i++)idx[i0+i]=m.I[i]+v0;v0+=k;i0+=m.I.length}
 const V=ME.encodeVertexBuffer(new Uint8Array(vb),nv,24),I=ME.encodeIndexBuffer(new Uint8Array(idx.buffer),ni,4);out.streams[s]={nv,ni,v:[bo,V.length],i:[bo+V.length,I.length]};bin.push(Buffer.from(V),Buffer.from(I));bo+=V.length+I.length}
fs.mkdirSync('out',{recursive:true});const B=Buffer.concat(bin);fs.writeFileSync('out/anatomy.bin',B);fs.writeFileSync('out/anatomy.json',JSON.stringify(out));console.log(out.streams,'bin',B.length,'gz',zlib.gzipSync(B).length,'json',JSON.stringify(out).length,'parts',pl.length);
