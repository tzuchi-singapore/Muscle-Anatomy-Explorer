import {CHAINS} from './content.js';
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
// typical loss %/yr averaged over age 25–75. [men, women, measured?]  Measured = Naruse 2023; others are modelled from neighbouring muscles.
export const RATE={quadrf:[.65,.68,1],vasti:[.51,.54,1],hams:[.37,.32,1],adduct:[.16,.26,1],gastroc:[.36,.6,1],soleus:[.12,.24,1],tibant:[.09,.25,1],erlum:[.47,.55,1],erthor:[.47,.55,1],multif:[.5,.6,1],iliopsoas:[.58,.58,1],triceps:[.39,.39,1],biceps:[.38,.38,1],
glmax:[.42,.48],glmed:[.42,.5],tfl:[.25,.25],piri:[.3,.3],sart:[.35,.38],ql:[.4,.46],rectab:[.5,.58],obliq:[.45,.5],tra:[.4,.5],uptrap:[.18,.22],lotrap:[.4,.48],rhomb:[.4,.48],levscap:[.15,.18],scm:[.18,.2],scal:[.2,.2],dnf:[.38,.42],subocc:[.15,.15],neckext:[.3,.38],hyoid:[.3,.3],deltant:[.33,.36],deltmid:[.35,.38],deltpost:[.35,.4],cuff:[.42,.45],pecmaj:[.36,.36],pecmin:[.2,.2],serratus:[.35,.4],lats:[.4,.42],faflex:[.33,.33],faext:[.33,.33],hand:[.45,.5],serpost:[.25,.25],interc:[.25,.28],diaph:[.22,.22],pelvic:[.3,.55],tibpost:[.28,.32],fibul:[.28,.32],foot:[.42,.45],jaw:[.25,.3],face:[.15,.15]};
export const GID=Object.keys(RATE);
const Z={leg:['quadrf','vasti','hams','gastroc','soleus','tibant','tibpost','fibul','foot','adduct','sart'],hip:['glmax','glmed','tfl','piri','iliopsoas'],core:['erlum','multif','ql','rectab','obliq','tra','pelvic','diaph'],back:['erthor','lotrap','rhomb','neckext','serpost','lats'],sh:['deltant','deltmid','deltpost','cuff','serratus','pecmaj'],arm:['biceps','triceps','faflex','faext','hand'],neck:['uptrap','levscap','scm','scal','dnf','subocc','pecmin','hyoid','jaw','interc','face']};
const mk=(z,o={})=>{const u={};for(const k in Z)for(const g of Z[k])u[g]=z[k]??.05;return Object.assign(u,o)};
export const ACT={
sit:{n:'Mostly sitting',ic:'sofa',u:mk({leg:.02,hip:.02,core:.02,back:.02,sh:.03,arm:.04,neck:.05}),bone:[.02,.02,.02],bal:0,cardio:0,flex:0,tight:{iliopsoas:.55,hams:.4,pecmin:.5,uptrap:.45,subocc:.4},clip:'sit',
 d:'Little load on any muscle. Loss runs ahead of the typical rate everywhere.',good:'Rest',miss:'Everything'},
walk:{n:'Walking only',ic:'walk',u:mk({leg:.4,hip:.32,core:.22,back:.12,sh:.07,arm:.06,neck:.06},{gastroc:.55,soleus:.6,tibant:.5,vasti:.27,quadrf:.25,adduct:.25}),bone:[.18,.35,.02],bal:.4,cardio:.7,flex:.1,tight:{gastroc:.2},clip:'walk',
 d:'Calves, shins and hips slow their loss and the heart benefits. The chest, arms and upper back are hardly trained, so they keep shrinking.',good:'Calves, hips, heart',miss:'Arms, chest, upper back'},
strength:{n:'Full-body strength',ic:'dumbbell',u:mk({leg:.82,hip:.82,core:.72,back:.8,sh:.8,arm:.8,neck:.35},{lotrap:.8,dnf:.45,foot:.5,tibant:.45}),bone:[.75,.75,.55],bal:.4,cardio:.25,flex:.25,tight:{},clip:'thruster',
 d:'The strongest signal for muscle and bone at any age. Add walking for the heart and balance work for falls.',good:'All muscles, bone',miss:'Heart, balance (partly)'},
upper:{n:'Upper body only',ic:'arm',u:mk({leg:.05,hip:.06,core:.3,back:.75,sh:.8,arm:.8,neck:.3},{lotrap:.75}),bone:[.3,.05,.5],bal:.05,cardio:.15,flex:.1,tight:{iliopsoas:.3},clip:'press',
 d:'Shoulders, arms and upper back hold up well. Thighs and hips, the muscles that prevent falls, still shrink.',good:'Arms, chest, upper back',miss:'Thighs, hips, balance'},
lower:{n:'Lower body only',ic:'leg',u:mk({leg:.8,hip:.82,core:.45,back:.18,sh:.07,arm:.08,neck:.06}),bone:[.55,.75,.03],bal:.4,cardio:.3,flex:.1,tight:{pecmin:.25},clip:'squat',
 d:'Protects walking, stairs and hip bone. The upper back and arms fade, so stooping can still develop.',good:'Thighs, hips, hip bone',miss:'Arms, upper back, wrists'},
dance:{n:'Dancing',ic:'dance',u:mk({leg:.48,hip:.45,core:.36,back:.25,sh:.22,arm:.12,neck:.12}),bone:[.25,.42,.05],bal:.8,cardio:.7,flex:.4,tight:{},clip:'dance',
 d:'Excellent for balance, side hips, heart and memory of steps. The load is light, so heavy muscles are only partly kept.',good:'Balance, hips, heart',miss:'Arms, heavy strength'},
swim:{n:'Swimming',ic:'swim',u:mk({leg:.3,hip:.33,core:.42,back:.6,sh:.6,arm:.42,neck:.35},{lats:.68,triceps:.55,cuff:.55}),bone:[.06,.03,.06],bal:.12,cardio:.85,flex:.5,tight:{},clip:'swim',
 d:'Very good for back, shoulders, heart and sore joints. Water carries your weight, so bone gets little signal.',good:'Back, shoulders, heart',miss:'Bone, standing balance'},
chores:{n:'House chores',ic:'broom',u:mk({leg:.2,hip:.2,core:.2,back:.2,sh:.32,arm:.4,neck:.3},{faflex:.5,faext:.46,uptrap:.4}),asym:{faflex:.12,faext:.12,biceps:.12,deltant:.12,uptrap:.1},bone:[.12,.12,.15],bal:.2,cardio:.3,flex:.05,tight:{erlum:.6,ql:.45,uptrap:.65,levscap:.5,faflex:.7,faext:.55,pecmin:.3},side:.25,strain:.7,clip:'mop',
 d:'Forearms and shoulders do most of the work and the lower back strains in a bent position. It is activity, but one-sided and not enough to keep the legs strong.',good:'Forearms, daily movement',miss:'Thighs, back posture'},
taichi:{n:'Tai chi',ic:'taichi',u:mk({leg:.4,hip:.38,core:.33,back:.22,sh:.18,arm:.1,neck:.2}),bone:[.15,.25,.02],bal:.85,cardio:.35,flex:.6,tight:{},clip:'taichi',
 d:'Slow weight shifts train balance and ankles very well. The load is too light to rebuild big muscles alone.',good:'Balance, ankles, calm',miss:'Arms, heavy strength'},
cycle:{n:'Cycling',ic:'bike',u:mk({leg:.42,hip:.35,core:.16,back:.1,sh:.08,arm:.1,neck:.1},{vasti:.55,quadrf:.5,glmax:.42}),bone:[.03,.06,.02],bal:.15,cardio:.85,flex:.02,tight:{iliopsoas:.4,pecmin:.3,uptrap:.3},clip:'cycle',
 d:'Kind to sore knees, good for thighs and heart. Bone and upper body get little, and the hips stay bent.',good:'Thighs, heart',miss:'Bone, upper body'},
yoga:{n:'Yoga and stretching',ic:'yoga',u:mk({leg:.28,hip:.3,core:.36,back:.3,sh:.25,arm:.18,neck:.2}),bone:[.12,.12,.08],bal:.6,cardio:.1,flex:.95,tight:{},clip:'warrior',
 d:'Eases tight muscles and improves balance. On its own it slows muscle loss only a little.',good:'Flexibility, balance',miss:'Muscle size, heart'}};
const af=a=>a<30?.0:a<50?.6:a<65?1.1:a<80?1.8:2.2;
export const S2=['L','R'];
export function mix(ids){const list=ids.length?ids.map(i=>ACT[i]):[ACT.sit];const u={L:{},R:{}},t={L:{},R:{}};let bone=[0,0,0],bal=0,cardio=0,flex=0,strain=0;
 for(const s of S2)for(const g of GID){let k=1,tt=0;for(const a of list){let v=a.u[g]||0;if(s==='R'&&a.asym?.[g])v+=a.asym[g];k*=1-v*.96;let q=a.tight[g]||0;if(a.side)q*=s==='R'?1:1-a.side*1.6;tt=Math.max(tt,q)}u[s][g]=1-k;t[s][g]=tt}
 const c=f=>1-list.reduce((k,a)=>k*(1-f(a)),1);bone=[0,1,2].map(i=>c(a=>a.bone[i]));bal=c(a=>a.bal);cardio=c(a=>a.cardio);flex=c(a=>a.flex);strain=Math.max(...list.map(a=>a.strain||0));
 return{u,t,bone,bal,cardio,flex,strain}}
export function fresh(sex){const m={L:{},R:{}},D={L:{},R:{}},n={L:{},R:{}},t={L:{},R:{}};for(const s of S2)for(const g of GID){m[s][g]=1;D[s][g]=0;n[s][g]=1;t[s][g]=0}return{sex,age:25,m,D,n,t,b:[1,1,1],cum:0,bal:1,heart:1,weeks:0}}
export function clone(s){return JSON.parse(JSON.stringify(s))}
export function step(S,M,dt){const A=af(S.age),i=S.sex==='f'?1:0;const ag=lerp(1,.5,sm(60,95,S.age));
 for(const s of S2)for(const g of GID){const r=RATE[g][i]/100,u=M.u[s][g];const f=u<.25?1.35-1.4*u:1-.733*(u-.25);const loss=r*A*f;
  S.D[s][g]+=loss*.86*dt;const gain=.13*clamp((u-.35)/.65)*ag;const hold=1+gain-S.D[s][g]*(1+.24*clamp((f-.45)/.6,0,1.4));const m=S.m[s][g];S.m[s][g]=Math.max(.18,m+(hold-m)*(1-Math.exp(-(hold>m?1.8:.6)*dt)));
  const nt=1-.42*sm(40,100,S.age)*(1-.72*u)-(u<.1?.05:0);S.n[s][g]+=(nt-S.n[s][g])*(1-Math.exp(-(nt>S.n[s][g]?5:1)*dt));
  const T=clamp(M.t[s][g]*lerp(.45,1,sm(30,65,S.age))*(1-.6*M.flex));S.t[s][g]+=(T-S.t[s][g])*(1-Math.exp(-3*dt))}
 const a=S.age,w=i===1;const br=[0,1,2].map(k=>{let x=a<40?0:w?(a>=50&&a<58?[2,1.5,1.6][k]:a<50?.3:[.6,.8,.8][k]):a<50?.15:a<70?.4:.7;return x/100});
 for(let k=0;k<3;k++){const l=br[k]*(1-.62*M.bone[k])*dt;S.b[k]=Math.max(.4,S.b[k]-l+.004*Math.max(0,M.bone[k]-.5)*dt*(a>45?1:0))}
 const bt=clamp(1-.75*sm(45,100,a)*(1-.6*M.bal)-(1-avg(S,['glmed','vasti','tibant','foot']))*.4);S.bal+=(bt-S.bal)*(1-Math.exp(-2.5*dt));const ht=clamp(1-.62*sm(30,100,a)*(1-.55*M.cardio));S.heart+=(ht-S.heart)*(1-Math.exp(-2*dt));S.age+=dt;return S}
export const avg=(S,l,k='m')=>l.reduce((s,g)=>s+(S[k].L[g]+S[k].R[g])/2,0)/l.length;
const BIG=['quadrf','vasti','hams','glmax','gastroc','soleus','adduct','erlum','lats','pecmaj','deltmid','triceps','biceps','rectab'];
export const totals=S=>({mus:avg(S,BIG),str:BIG.reduce((s,g)=>s+(S.m.L[g]*S.n.L[g]+S.m.R[g]*S.n.R[g])/2,0)/BIG.length});
const POSE0=()=>({kyph:0,fhead:0,lord:0,lat:0,shift:0,pobl:0,ptilt:0,tiltn:0,widen:0,shL:0,shR:0,roundL:0,roundR:0,kneeL:0,kneeR:0,valgL:0,valgR:0,archL:0,archR:0,dropL:0,dropR:0,wristL:0,wristR:0,curlL:0,curlR:0,elbL:0,elbR:0});
export function blank(){const m={L:{},R:{}},t={L:{},R:{}};for(const s of S2)for(const g of GID){m[s][g]=1;t[s][g]=0}return{m,t,p:POSE0(),pain:{},nv:{},b:[1,1,1],tr:{L:{},R:{}}}}
// ageing state -> visible body, with compensation chain
export function present(S,M){const V=blank();const w=(g,s)=>1-S.m[s][g]*S.n[s][g];const W=g=>(w(g,'L')+w(g,'R'))/2;const p=V.p;
 for(const s of S2)for(const g of GID){V.m[s][g]=S.m[s][g];V.t[s][g]=S.t[s][g]}V.b=S.b.slice();
 p.kyph=clamp(62*Math.max(0,W('erthor')-.16)+30*Math.max(0,1-S.b[0]-.08)+6*S.t.L.pecmin,0,44);p.fhead=clamp(p.kyph*.55+34*Math.max(0,W('dnf')-.14),0,30);
 const hipT=(S.t.L.iliopsoas+S.t.R.iliopsoas)/2;p.lord=clamp(12*hipT-34*Math.max(0,W('erlum')-.2),-16,14);p.ptilt=9*hipT-14*Math.max(0,W('erlum')-.25)+4*Math.max(0,W('tra')-.2);
 for(const s of S2){p['knee'+s]=clamp(46*Math.max(0,w('vasti',s)-.24)+p.kyph*.12,0,26);p['valg'+s]=clamp(26*Math.max(0,w('glmed',s)-.22),0,10);p['arch'+s]=clamp(2.2*Math.max(0,w('tibpost',s)-.15));p['round'+s]=clamp(40*Math.max(0,W('lotrap')-.14)+8*S.t[s].pecmin,0,17);p['sh'+s]=7*S.t[s].uptrap;p['drop'+s]=clamp(22*Math.max(0,w('tibant',s)-.22),0,8);p['elb'+s]=clamp(24*Math.max(0,w('triceps',s)-.2),0,14);p['curl'+s]=clamp(26*S.t[s].faflex+20*Math.max(0,w('hand',s)-.25),0,26);p['wrist'+s]=8*S.t[s].faflex}
 const as=(S.t.R.ql-S.t.L.ql)*9+(w('multif','R')-w('multif','L'))*20;p.lat=-as;p.shift=-as*.12;
 // compensation: what tightens because something else is weak
 const add=(s,g,v)=>V.t[s][g]=clamp(Math.max(V.t[s][g],v));for(const s of S2){add(s,'subocc',p.fhead/26);add(s,'uptrap',p.fhead/34+Math.max(0,W('lotrap')-.2)*1.2);add(s,'levscap',p.fhead/34);add(s,'pecmin',p.kyph/38);add(s,'hams',p['knee'+s]/24);add(s,'gastroc',p['knee'+s]/34);add(s,'tfl',Math.max(0,w('glmed',s)-.25)*2.2);add(s,'erlum',Math.max(0,w('multif',s)-.28)*1.9);add(s,'iliopsoas',Math.max(0,w('glmax',s)-.28)*1.6);add(s,'scm',p.fhead/34);if(M)for(const g of GID)V.t[s][g]*=1-.35*M.flex}
 const P=V.pain;const P2=(k,v)=>{if(v>.12)P[k]=clamp(v)};P2('neck',p.fhead/34);P2('upperback',p.kyph/52);for(const s of S2){P2('knee'+s,p['knee'+s]/24);P2('lowback'+s,V.t[s].erlum*.8);P2('shoulder'+s,Math.max(0,w('cuff',s)-.25)*1.9);P2('hip'+s,Math.max(0,w('glmed',s)-.32)*2);if(V.t[s].faflex>.45)P2('wrist'+s,V.t[s].faflex*.7);if(V.t[s].faext>.4)P2('elbowout'+s,V.t[s].faext*.7)}
 return V}
const res=(k,side)=>k.endsWith('S')?k.slice(0,-1)+side:k.endsWith('O')?k.slice(0,-1)+(side==='L'?'R':'L'):k;
// chain state at progress q (0..steps); r = rehab weeks/26 (0..1); cover = {release,train} 0..1
export function chainState(id,side,q,r=0,cover={rel:1,tr:1}){const c=CHAINS[id],V=blank();if(!c)return V;const n=c.steps.length;const cur={m:{},p:{},pain:{},nv:{}};
 for(let i=0;i<n;i++){const t=sm(0,1,clamp(q-i));if(t<=0)break;const st=c.steps[i];
  for(const k in st[5]){const g=k.slice(0,-1),e=k.slice(-1);const ss=e==='B'?S2:[res(k,side).slice(-1)];for(const s of ss){const key=g+s,o=cur.m[key]||[1,0];cur.m[key]=[lerp(o[0],st[5][k][0],t),lerp(o[1],st[5][k][1],t)]}}
  for(const k in st[6]){const key=res(k,side);let v=st[6][k];if((k==='lat'||k==='shift'||k==='tiltn'||k==='pobl')&&side==='R')v=-v;cur.p[key]=lerp(cur.p[key]||0,v,t)}
  const pn={};for(const k in st[7])pn[res(k,side)]=st[7][k];for(const k of new Set([...Object.keys(cur.pain),...Object.keys(pn)]))cur.pain[k]=lerp(cur.pain[k]||0,pn[k]||0,t);
  const nn={};for(const k in st[8])nn[res(k,side)]=st[8][k];for(const k of new Set([...Object.keys(cur.nv),...Object.keys(nn)]))cur.nv[k]=lerp(cur.nv[k]||0,nn[k]||0,t)}
 const rel=cover.rel,tr=cover.tr;const tk=1-sm(0,.34,r)*lerp(.35,.95,(rel*.45+tr*.55));const back=1-sm(.2,1,r)*Math.min(1-c.fix.keep,lerp(.15,1,tr*.75+rel*.25));const pk=1-sm(.02,.6,r)*lerp(.25,.92,(rel+tr)/2);
 for(const k in cur.m){const g=k.slice(0,-1),s=k.slice(-1);const on=cover.set?cover.set.has(g+s):true;const main=c.fix.train.includes(g);const rec=sm(.12,.95,r)*(on?.92:main?.12:.5*tr);V.m[s][g]=lerp(cur.m[k][0],1,rec);V.t[s][g]=cur.m[k][1]*tk}
 for(const k in cur.p)V.p[k]=cur.p[k]*back;for(const k in cur.pain)V.pain[k]=cur.pain[k]*pk;for(const k in cur.nv)V.nv[k]=cur.nv[k]*pk;return V}
