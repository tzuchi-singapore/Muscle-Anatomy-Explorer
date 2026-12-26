import {blank,clamp,lerp,sm,S2} from './sim.js';import {W,T,LIM} from './balance.js';
// One muscle at a time: [kind, posture, muscles that tense up to compensate, strain sites, nerve, what you see]
// kind w = shrinks, t = overworks and bulges, b = shrinks and stays tight. S = same side, O = other side.
export const LAB={
uptrap:['t',{shS:9,tiltn:6},'levscapS suboccS','neckS headbackS','','The shoulder hikes up and the head tips to that side. The muscle stands out as a hard band.'],
lotrap:['w',{roundS:12,shS:5,kyph:5},'uptrapS pecminS','shoulderS','','The shoulder blade is no longer held down and back, so the shoulder rounds and the upper trapezius takes over.'],
rhomb:['w',{roundS:13,kyph:5},'pecminS levscapS','upperbackS','','The shoulder blade drifts away from the spine and the shoulder rolls forward.'],
levscap:['t',{shS:6,tiltn:8},'uptrapS','neckS','','The neck feels locked on that side and turning the head is stiff.'],
scm:['t',{tiltn:9,fhead:5},'scalS','neckS headbackS','','A cord stands out at the front of the neck and the head tilts.'],
scal:['t',{tiltn:6},'pecminS','neckS fingersS','brachialS','The side of the neck tightens. In some people this irritates the nerves to the arm.'],
dnf:['w',{fhead:20},'suboccS scmS','neckS','','The chin pokes forward and the muscles at the base of the skull clench to keep the eyes level.'],
subocc:['t',{fhead:12},'uptrapS','headbackS','','The head sits forward and tilts back a little. A common sore spot with tension headache.'],
neckext:['w',{fhead:16,kyph:6},'suboccS uptrapS','neckS','','The head feels heavy and drifts forward, most by evening.'],
hyoid:['w',{fhead:5},'jawS','','','Posture barely changes. Swallowing and voice are what suffer.'],
deltant:['w',{roundS:5,elbS:6},'uptrapS','shoulderS','','Raising the arm forward is weak, so the neck helps lift.'],
deltmid:['w',{shS:7},'uptrapS','shoulderS','','Raising the arm sideways makes the whole shoulder shrug.'],
deltpost:['w',{roundS:11},'pecmajS','shoulderS','','The chest wins the tug of war and the shoulder rolls forward.'],
cuff:['w',{shS:6,roundS:9},'uptrapS levscapS','shoulderS','','The ball is not centred in its socket, so lifting the arm can pinch.'],
pecmaj:['w',{elbS:5},'bicepsS deltantS','','','Posture barely changes. Pushing up from a chair or the floor becomes hard.'],
pecmin:['t',{roundS:15,kyph:5},'scalS','shoulderS','brachialS','It tips the shoulder blade forward and rounds the shoulder.'],
serratus:['w',{roundS:13,shS:3},'pecminS uptrapS','shoulderS','','The shoulder blade lifts off the ribs like a wing.'],
lats:['w',{shS:5},'uptrapS erlumS','','','Small posture change. Pulling yourself up is weaker.'],
biceps:['w',{elbS:-3},'faflexS','elbowinS','','Posture barely changes. The forearm grips harder to lift the same bag.'],
triceps:['w',{elbS:26},'bicepsS','','','The elbow rests bent and pushing up from a chair fails.'],
faflex:['b',{wristS:22,curlS:34},'bicepsS','wristS fingersS','medianS','The forearm hardens, the wrist bends and the fingers curl. The median nerve may tingle.'],
faext:['w',{wristS:20,curlS:12},'faflexS','elbowoutS','','The wrist drops, so grip loses power and the outer elbow is strained.'],
hand:['w',{curlS:34},'faflexS','fingersS','','The fingers claw and fine tasks such as buttons become difficult.'],
erthor:['w',{kyph:26,fhead:12,lat:4},'pecminS suboccS uptrapS','upperbackS neckS','','The upper back rounds and the head follows forward.'],
erlum:['w',{lat:12,kyph:7,lord:-9,shift:2},'qlS hamsS','lowbackS','','The trunk sags to that side and the lower back flattens.'],
multif:['w',{lat:17,shift:2.6},'erlumS qlS','lowbackS foramenS','sciaticS','The joints lose fine control, the larger back muscles clench, and the spine leans. The nerve root may be irritated.'],
ql:['w',{pobl:-7,lat:-6},'erlumS qlO','lowbackS','','The waist cannot hold the pelvis level, so it dips on that side.'],
serpost:['w',{},'','','','No clear posture change. It only assists breathing.'],
interc:['w',{kyph:6},'scalS','','','The ribs open less and breaths become shallow.'],
diaph:['w',{kyph:5},'scalB uptrapB','','','The neck muscles start helping with every breath and tighten.'],
rectab:['w',{ptilt:10,lord:14},'erlumS iliopsoasS','lowbackS','','The pelvis tips forward, the belly drops and the lower back arches.'],
obliq:['w',{lat:-6,ptilt:5,lord:6},'qlO erlumS','lowbackS','','The waist loses its side support and turning is weak.'],
tra:['w',{ptilt:8,lord:11},'erlumB','lowbackS','','The natural corset loosens, so the back muscles brace instead.'],
pelvic:['w',{ptilt:3},'adductB','bladder','','Posture barely changes. Leaks are the usual sign.'],
iliopsoas:['b',{ptilt:13,lord:17,kneeS:8,kyph:6},'erlumS quadrfS','lowbackS hipgroinS','','It shrinks yet stays short, tipping the pelvis forward and arching the back.'],
glmax:['w',{ptilt:9,lord:8,kneeS:9},'hamsS erlumS piriS','lowbackS buttS','','The hip cannot fully straighten, so the hamstring and lower back do the work.'],
glmed:['w',{pobl:11,lat:6,shift:2.6,valgS:9},'tflS qlO','hipS kneeinS','','The pelvis drops on the other side, the trunk leans over and the knee drifts in.'],
tfl:['t',{valgS:8,ptilt:3},'vastiS','hipS kneeinS','','The outer thigh strap pulls tight and the knee is drawn inwards.'],
piri:['t',{archS:.35,valgS:-3},'glmedS','buttS','sciaticS','The deep buttock clamps. In some people it irritates the sciatic nerve.'],
quadrf:['w',{kneeS:9},'iliopsoasS hamsS','kneeS','','Lifting the leg is slow and the knee does not fully straighten.'],
vasti:['w',{kneeS:22,valgS:5,shift:-3,lat:-4},'hamsS gastrocS','kneeS','','The knee stays bent and you lean onto the other leg.'],
sart:['w',{valgS:7},'tflS','kneeinS','','The inner knee loses a stabiliser and drifts inwards.'],
hams:['w',{ptilt:8,lord:9,kneeS:4},'erlumS gastrocS','lowbackS','','The pelvis tips forward and the lower back holds on.'],
adduct:['w',{widen:6},'tflS','hipgroinS','','The feet drift apart for balance and side-steps are unsteady.'],
gastroc:['w',{kneeS:8,archS:.4},'soleusS hamsS','calfS','','Push-off fades, so steps shorten.'],
soleus:['w',{kneeS:14},'gastrocS','calfS','','The shin tips forward and the knee stays bent when standing.'],
tibant:['w',{dropS:18,pobl:5},'gastrocS iliopsoasS','shinS','','The toes hang low. Turn on Walk to see the foot drop and the hip hitch.'],
tibpost:['w',{archS:1,valgS:8},'fibulS','archS kneeinS','','The arch flattens and the leg rolls inwards.'],
fibul:['w',{archS:-.9},'tibantS','ankleS','','The ankle rolls outwards more easily.'],
foot:['w',{archS:.8},'gastrocS','heelS archS','','The arch loses its small helpers and balance suffers.'],
jaw:['t',{},'','templeS','','No posture change. The temple aches and the jaw feels tight.']};
export const REGION=[['Neck',['uptrap','levscap','scm','scal','dnf','subocc','neckext','hyoid','jaw']],['Shoulder and chest',['deltant','deltmid','deltpost','cuff','pecmaj','pecmin','serratus','lotrap','rhomb']],['Arm and hand',['biceps','triceps','faflex','faext','hand']],['Back and core',['erthor','erlum','multif','ql','lats','rectab','obliq','tra','pelvic','diaph','interc','serpost']],['Hip',['iliopsoas','glmax','glmed','tfl','piri']],['Thigh',['quadrf','vasti','hams','adduct','sart']],['Lower leg and foot',['gastroc','soleus','tibant','tibpost','fibul','foot']]];
// every muscle also gets its left-right pull, so training or losing one side always shows
for(const g in LAB){const q=LAB[g][0]==='t'?T[g]:W[g];for(const k in q||{})if(!(k in LAB[g][1]))LAB[g][1][k]=q[k]}
const COR=/^(lat|tiltn|rot|shift|pobl)$/;
// a = {'multifL':{d:damage 0..1, r:training 0..1}}
export function labState(a){const V=blank();const inv=new Set;for(const k in a){const g=k.slice(0,-1),s=k.slice(-1),o=s==='L'?'R':'L',{d,r=0}=a[k];const[kind,pose,ten,pain,nv]=LAB[g];if(d<0){/* built up more than the other side */inv.add(k);const x=-d;V.m[s][g]=Math.max(V.m[s][g],1+.3*x);const q=LAB[g][0]==='t'?W[g]:W[g];for(const p in q){if(COR.test(p))V.p[p]=(V.p[p]||0)-(s==='R'?-1:1)*q[p]*x*1.3;else{const key=p.slice(0,-1)+o;V.p[key]=(V.p[key]||0)+q[p]*x*.7}}continue}if(d<=.001)continue;inv.add(k);
 const tight=d*(1-sm(0,.45,r)),small=d*(1-sm(.08,.95,r)),bend=sm(.05,1,d)*(1-sm(.12,1,r)),ache=sm(.3,1,d)*(1-sm(.02,.7,r));
 V.m[s][g]=Math.min(V.m[s][g],1-(kind==='t'?.06:.55)*small);if(kind!=='w')V.t[s][g]=Math.max(V.t[s][g],tight);
 for(const x of ten.split(' ').filter(Boolean)){const h=x.slice(0,-1),e=x.slice(-1);for(const q of e==='B'?S2:[e==='S'?s:o]){V.t[q][h]=Math.max(V.t[q][h],sm(.15,.9,d)*(1-sm(0,.55,r))*.92);inv.add(h+q)}}
 for(const p in pose){let key=p,v=pose[p];if(/[SO]$/.test(p)&&!/^(lat)$/.test(p))key=p.slice(0,-1)+(p.endsWith('S')?s:o);else if(COR.test(p)&&s==='R')v=-v;V.p[key]=(V.p[key]||0)+v*bend}
 const w=x=>x==='bladder'?x:x.slice(0,-1)+s;for(const x of pain.split(' ').filter(Boolean))V.pain[w(x)]=Math.max(V.pain[w(x)]||0,ache*.85);if(nv)V.nv[nv.slice(0,-1)+s]=Math.max(V.nv[nv.slice(0,-1)+s]||0,ache)}
 for(const k in V.p){const L=LIM[k]??LIM[k.slice(0,-1)]??99;V.p[k]=clamp(V.p[k],-L,L)}V.inv=inv;return V}
