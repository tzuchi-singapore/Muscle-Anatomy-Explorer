import fs from 'fs';import * as THREE from 'three';import {FBXLoader} from 'three/examples/jsm/loaders/FBXLoader.js';import {GROUPS} from './groups.mjs';
globalThis.window=globalThis;globalThis.document={createElementNS:()=>({})};
const D='../LluisV_Z-Anatomy/Resources/Models/FBX/';const parts=[],bufs=[];let off=0;
const EXM=/bursa|fascia|sheath|retinac|septum|_bursae|Trochlea|tarsus|raphe|ligament|(arch)|Common_tend|aponeurosisl?$^/i;
const seen={};
function add(o,cls,extra){const g=o.geometry,p=g.attributes.position,n=p.count;const m=o.matrixWorld,flip=m.determinant()<0;const v=new THREE.Vector3();
 const pos=new Float32Array(n*3),ten=new Uint8Array(n);
 for(let i=0;i<n;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);pos[i*3]=v.x;pos[i*3+1]=v.y;pos[i*3+2]=v.z}
 const mats=Array.isArray(o.material)?o.material:[o.material];
 const gr=g.groups.length?g.groups:[{start:0,count:n,materialIndex:0}];
 for(const q of gr){const nm=mats[q.materialIndex]?.name||'';const t=/^Tendon|Cartilage|Ligament/.test(nm)?255:0;for(let i=q.start;i<q.start+q.count&&i<n;i++)ten[i]=t}
 if(flip)for(let i=0;i<n;i+=3){for(let k=0;k<3;k++){const a=pos[(i+1)*3+k];pos[(i+1)*3+k]=pos[(i+2)*3+k];pos[(i+2)*3+k]=a}const a=ten[i+1];ten[i+1]=ten[i+2];ten[i+2]=a}
 let raw=o.name.replace(/[()]/g,'');let side='';const mm=raw.match(/^(.*[^_])(l|r)$/);let cx=0;for(let i=0;i<n;i++)cx+=pos[i*3];cx/=n;
 if(mm&&Math.abs(cx)>.3&&Math.sign(cx)===(mm[2]==='l'?1:-1)){side=mm[2].toUpperCase();raw=mm[1]}
 if(/part_of_trap/.test(raw))raw=raw.startsWith('Asc')?raw.replace('Ascending','Descending'):raw.replace('Descending','Ascending');
 parts.push({name:raw.replace(/_/g,' ').trim(),side,cls,off,n,...extra});bufs.push(Buffer.from(pos.buffer),Buffer.from(ten.buffer));off+=n*13;}
function load(f){const b=fs.readFileSync(D+f+'.fbx');const g=new FBXLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');g.updateMatrixWorld(true);const a=[];g.traverse(o=>{if(o.isMesh&&o.geometry.attributes.position?.count>60)a.push(o)});return a}
const un=[];
for(const o of load('MuscularSystem100')){if(/bursa|fascia[lr]?$|sheath|retinac|septum/i.test(o.name))continue;const nm=o.name.replace(/^\(/,'').replace(')','');const g=GROUPS.find(g=>g.re.test(nm)||g.re.test(o.name));if(/Dorsal.fascia/.test(o.name))continue;if(g)add(o,'M',{g:g.id});else if(/Linea_alba|Inguinal_lig/.test(o.name))add(o,'M',{g:'linea'});else un.push(o.name)}
console.log('unmatched muscles',un.filter(x=>!x.endsWith('r')).join(' '));
for(const o of load('SkeletalSystem100')){const m=(Array.isArray(o.material)?o.material:[o.material]).map(x=>x.name).join('+');if(/^(__|End|Origin)/.test(m))continue;if(/Extensor|Abductor|Scalenus|Latissimus|Stapes|Malleus|Incus|Sinus_|canal/.test(o.name)||/muscle/.test(o.name))continue;add(o,'B',{})}
for(const o of load('Joints100'))if(/^Intervertebral_disc|^(Lateral|Medial)_meniscus|^Interpubic|^Patellar_lig|^(Anterior|Posterior)_cruciate/.test(o.name))add(o,'B',{disc:/disc|menisc/.test(o.name)?1:2});
const NR=/^(White_matter_of_spinal_cord|Cauda_equina|Sciatic_nerve|Tibial_nerve|Common_fibular_nerve|Superficial_fibular_nerve|Deep_fibular_nerve|Sural_nerve|Femoral_nerve|Saphenous_nerve|Obturator_nerve|Superior_gluteal_nerve|Median_nerve|Ulnar_nerve|Radial_nerve|Deep_branch_of_radial|Superficial_branch_of_radial|Posterior_interosseous_nerve|Axillary_nerve|Suprascapular_nerve|Long_thoracic|Accessory_nerve|Greater_occipital|.*brachial_plexus|Anterior_root_of_spinal|Posterior_root_of_spinal|Spinal_ganglion|.*(lumbar|sacral|cervical)_(plexus|nerve|spinal).*|Lumbosacral_trunk|Common_palmar_digital_branches|Proper_palmar_digital_branches|Lateral_plantar_nerve|Medial_plantar_nerve|.*occipital_nerve)/;
const nn=load('NervousSystem100');console.log('occip/lumb',nn.map(o=>o.name).filter(x=>/occip.*nerv|lumb|sacr|ramus|rami/i.test(x)).join(' '));
for(const o of nn)if(NR.test(o.name))add(o,'N',{});
const AR=/^(Ascending_aorta|Aortic_arch|Thoracic_aorta|Abdominal_aorta|Brachiocephalic_trunk|(Left|Right)_(common_carotid|subclavian)_artery|(Internal|External)_carotid|Vertebral_artery|Basilar|Occipital_artery|Superficial_temporal|Axillary_art|Brachial_art|Radial_artery|Ulnar_artery|(Common|External|Internal)_iliac|Femoral_artery|Deep_femoral_artery|Popliteal_art|Anterior_tibial_artery|Posterior_tibial_artery|Fibular_artery|Dorsalis|Transverse_cervical_artery)/;
for(const o of load('CardioVascular41'))if(AR.test(o.name))add(o,'A',{});
const rg=load('Regions of human body100');console.log('REG',rg.map(o=>o.name).filter(x=>!x.endsWith('r')).join(' '));
for(const o of rg)if(!/Nail|Peri|Cross|hair|brow|lash|Penis|Glans|Scrot|Prepuce|Urethr/i.test(o.name))add(o,'S',{});
fs.writeFileSync('raw.bin',Buffer.concat(bufs));fs.writeFileSync('raw.json',JSON.stringify(parts));
const c={};for(const p of parts){const k=p.cls+(p.g?':'+p.g:'');c[k]=(c[k]||0)+p.n/3|0}console.log(c,parts.length);
