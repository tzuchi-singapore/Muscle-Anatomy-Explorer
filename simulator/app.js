(()=>{var is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Af=0,qh=1,Rf=2;var tu=1,Cf=2,si=3,Ci=0,Vt=1,ai=2,Wn=0,Ls=1,Dr=2,Xh=3,jh=4,Pf=5,$i=100,kf=101,Lf=102,If=103,Df=104,Uf=200,Ff=201,Nf=202,Of=203,_l=204,Sl=205,Bf=206,zf=207,Hf=208,Vf=209,Gf=210,Wf=211,qf=212,Xf=213,jf=214,wl=0,Ml=1,Tl=2,Fs=3,El=4,Al=5,Rl=6,Cl=7,nu=0,$f=1,Yf=2,Ri=0,Kf=1,Jf=2,Zf=3,Gc=4,Qf=5,ep=6,tp=7;var iu=300,Ns=301,Os=302,Pl=303,kl=304,ho=306,Ca=1e3,Ki=1001,Ll=1002,Gt=1003,np=1004;var tr=1005;var xn=1006,zo=1007;var ri=1008;var hi=1009,su=1010,au=1011,Pa=1012,Wc=1013,Ji=1014,In=1015,Oa=1016,qc=1017,Xc=1018,Bs=1020,ru=35902,ou=1021,lu=1022,un=1023,cu=1024,hu=1025,Is=1026,zs=1027,uo=1028,jc=1029,du=1030,$c=1031;var Yc=1033,Cr=33776,Pr=33777,kr=33778,Lr=33779,Il=35840,Dl=35841,Ul=35842,Fl=35843,Nl=36196,Ol=37492,Bl=37496,zl=37808,Hl=37809,Vl=37810,Gl=37811,Wl=37812,ql=37813,Xl=37814,jl=37815,$l=37816,Yl=37817,Kl=37818,Jl=37819,Zl=37820,Ql=37821,Ir=36492,ec=36494,tc=36495,uu=36283,nc=36284,ic=36285,sc=36286;var Ur=2300,ac=2301,Ho=2302,$h=2400,Yh=2401,Kh=2402;var ip=3200,sp=3201;var fu=0,ap=1,Ei="",tn="srgb",js="srgb-linear",fo="linear",ot="srgb";var fs=7680;var Jh=519,rp=512,op=513,lp=514,pu=515,cp=516,hp=517,dp=518,up=519,rc=35044;var Zh="300 es",oi=2e3,Fr=2001,di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,Ma=Math.PI/180,ka=180/Math.PI;function li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function Kc(i,e){return(i%e+e)%e}function fp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ta(i,e,t){return(1-t)*i+t*e}function mp(i,e,t,n){return Ta(i,e,1-Math.exp(-t*n))}function gp(i,e=1){return e-Math.abs(Kc(i,e*2)-e)}function bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yp(i,e){return i+Math.random()*(e-i)}function _p(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(Qh=i);let e=Qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wp(i){return i*Ma}function Mp(i){return i*ka}function Tp(i){return(i&i-1)===0&&i!==0}function Ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rp(i,e,t,n,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),u=r((e+n)/2),d=a((e-n)/2),f=r((e-n)/2),p=a((n-e)/2),b=r((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*b,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*b,o*c);break;case"ZYZ":i.set(l*b,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function at(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mu={DEG2RAD:Ma,RAD2DEG:ka,generateUUID:li,clamp:Pt,euclideanModulo:Kc,mapLinear:fp,inverseLerp:pp,lerp:Ta,damp:mp,pingpong:gp,smoothstep:bp,smootherstep:vp,randInt:xp,randFloat:yp,randFloatSpread:_p,seededRandom:Sp,degToRad:wp,radToDeg:Mp,isPowerOfTwo:Tp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Rp,normalize:at,denormalize:Ln},se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class i{constructor(e,t,n,s,a,r,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],b=n[8],v=s[0],g=s[3],m=s[6],M=s[1],x=s[4],y=s[7],C=s[2],A=s[5],P=s[8];return a[0]=r*v+o*M+l*C,a[3]=r*g+o*x+l*A,a[6]=r*m+o*y+l*P,a[1]=c*v+u*M+d*C,a[4]=c*g+u*x+d*A,a[7]=c*m+u*y+d*P,a[2]=f*v+p*M+b*C,a[5]=f*g+p*x+b*A,a[8]=f*m+p*y+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-n*a*u+n*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*r-o*c,f=o*l-u*a,p=c*a-r*l,b=t*d+n*f+s*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/b;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*r)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*a-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vo.makeScale(e,t)),this}rotate(e){return this.premultiply(Vo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vo=new Ne;function gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cp(){let i=Nr("canvas");return i.style.display="block",i}var ed={};function Sa(i){i in ed||(ed[i]=!0,console.warn(i))}function Pp(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function kp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ke={enabled:!0,workingColorSpace:js,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?fo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var td=[.64,.33,.3,.6,.15,.06],nd=[.2126,.7152,.0722],id=[.3127,.329],sd=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[js]:{primaries:td,whitePoint:id,transfer:fo,toXYZ:sd,fromXYZ:ad,luminanceCoefficients:nd,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:td,whitePoint:id,transfer:ot,toXYZ:sd,fromXYZ:ad,luminanceCoefficients:nd,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});var ps,oc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=Nr("canvas")),ps.width=e.width,ps.height=e.height;let n=ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ci(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,Or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Go(s[r].image)):a.push(Go(s[r]))}else a=Go(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dp=0,nn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,a=xn,r=ri,o=un,l=hi,c=i.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=li(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ca:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ca:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=iu;nn.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],b=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(b-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(b+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(p+1)/2,C=(m+1)/2,A=(u+f)/4,P=(d+v)/4,L=(b+g)/4;return x>y&&x>C?x<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(x),s=A/n,a=P/n):y>C?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=A/s,a=L/s):C<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(C),n=P/a,s=L/a),this.set(n,s,a,t),this}let M=Math.sqrt((g-b)*(g-b)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-b)/M,this.y=(d-v)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let a=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Or(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=a[r+0],p=a[r+1],b=a[r+2],v=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=b,e[t+3]=v;return}if(d!==v||l!==f||c!==p||u!==b){let g=1-o,m=l*f+c*p+u*b+d*v,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let C=Math.sqrt(x),A=Math.atan2(C,m*M);g=Math.sin(g*A)/C,o=Math.sin(o*A)/C}let y=o*M;if(l=l*g+f*y,c=c*g+p*y,u=u*g+b*y,d=d*g+v*y,g===1-o){let C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=a[r],f=a[r+1],p=a[r+2],b=a[r+3];return e[t]=o*b+u*d+l*p-c*f,e[t+1]=l*b+u*f+c*d-o*p,e[t+2]=c*b+u*p+o*f-l*d,e[t+3]=u*b-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(a/2),f=l(n/2),p=l(s/2),b=l(a/2);switch(r){case"XYZ":this._x=f*u*d+c*p*b,this._y=c*p*d-f*u*b,this._z=c*u*b+f*p*d,this._w=c*u*d-f*p*b;break;case"YXZ":this._x=f*u*d+c*p*b,this._y=c*p*d-f*u*b,this._z=c*u*b-f*p*d,this._w=c*u*d+f*p*b;break;case"ZXY":this._x=f*u*d-c*p*b,this._y=c*p*d+f*u*b,this._z=c*u*b+f*p*d,this._w=c*u*d-f*p*b;break;case"ZYX":this._x=f*u*d-c*p*b,this._y=c*p*d+f*u*b,this._z=c*u*b-f*p*d,this._w=c*u*d+f*p*b;break;case"YZX":this._x=f*u*d+c*p*b,this._y=c*p*d+f*u*b,this._z=c*u*b-f*p*d,this._w=c*u*d-f*p*b;break;case"XZY":this._x=f*u*d-c*p*b,this._y=c*p*d-f*u*b,this._z=c*u*b+f*p*d,this._w=c*u*d+f*p*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-n*c,this._z=a*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,a=this._z,r=this._w,o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*r+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),u=2*(o*t-a*s),d=2*(a*n-r*t);return this.x=t+l*c+r*d-o*u,this.y=n+l*u+o*c-a*d,this.z=s+l*d+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wo=new R,rd=new fn,Zi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Rn):Rn.fromBufferAttribute(a,r),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),ir.subVectors(this.max,fa),ms.subVectors(e.a,fa),gs.subVectors(e.b,fa),bs.subVectors(e.c,fa),yi.subVectors(gs,ms),_i.subVectors(bs,gs),Hi.subVectors(ms,bs);let t=[0,-yi.z,yi.y,0,-_i.z,_i.y,0,-Hi.z,Hi.y,yi.z,0,-yi.x,_i.z,0,-_i.x,Hi.z,0,-Hi.x,-yi.y,yi.x,0,-_i.y,_i.x,0,-Hi.y,Hi.x,0];return!qo(t,ms,gs,bs,ir)||(t=[1,0,0,0,1,0,0,0,1],!qo(t,ms,gs,bs,ir))?!1:(sr.crossVectors(yi,_i),t=[sr.x,sr.y,sr.z],qo(t,ms,gs,bs,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qn=[new R,new R,new R,new R,new R,new R,new R,new R],Rn=new R,nr=new Zi,ms=new R,gs=new R,bs=new R,yi=new R,_i=new R,Hi=new R,fa=new R,ir=new R,sr=new R,Vi=new R;function qo(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Vi.fromArray(i,a);let o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Up=new Zi,pa=new R,Xo=new R,Pi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Xo)),this.expandByPoint(pa.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new R,jo=new R,ar=new R,Si=new R,$o=new R,rr=new R,Yo=new R,Hs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jo.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(jo);let a=e.distanceTo(t)*.5,r=-this.direction.dot(ar),o=Si.dot(this.direction),l=-Si.dot(ar),c=Si.lengthSq(),u=Math.abs(1-r*r),d,f,p,b;if(u>0)if(d=r*l-o,f=r*o-l,b=a*u,d>=0)if(f>=-b)if(f<=b){let v=1/u;d*=v,f*=v,p=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-b?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c):f<=b?(d=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jo).addScaledVector(ar,f),p}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,a){$o.subVectors(t,e),rr.subVectors(n,e),Yo.crossVectors($o,rr);let r=this.direction.dot(Yo),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Si.subVectors(this.origin,e);let l=o*this.direction.dot(rr.crossVectors(Si,rr));if(l<0)return null;let c=o*this.direction.dot($o.cross(Si));if(c<0||l+c>r)return null;let u=-o*Si.dot(Yo);return u<0?null:this.at(u/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,a,r,o,l,c,u,d,f,p,b,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,u,d,f,p,b,v,g)}set(e,t,n,s,a,r,o,l,c,u,d,f,p,b,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=b,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),a=1/vs.setFromMatrixColumn(e,1).length(),r=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let f=r*u,p=r*d,b=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+b*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=b+p*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*u,p=l*d,b=c*u,v=c*d;t[0]=f+v*o,t[4]=b*o-p,t[8]=r*c,t[1]=r*d,t[5]=r*u,t[9]=-o,t[2]=p*o-b,t[6]=v+f*o,t[10]=r*l}else if(e.order==="ZXY"){let f=l*u,p=l*d,b=c*u,v=c*d;t[0]=f-v*o,t[4]=-r*d,t[8]=b+p*o,t[1]=p+b*o,t[5]=r*u,t[9]=v-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let f=r*u,p=r*d,b=o*u,v=o*d;t[0]=l*u,t[4]=b*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-b,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,p=r*c,b=o*l,v=o*c;t[0]=l*u,t[4]=v-f*d,t[8]=b*d+p,t[1]=d,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+b,t[10]=f-v*d}else if(e.order==="XZY"){let f=r*l,p=r*c,b=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=r*u,t[9]=p*d-b,t[2]=b*d-p,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fp,e,Np)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),wi.crossVectors(n,hn),wi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),wi.crossVectors(n,hn)),wi.normalize(),or.crossVectors(hn,wi),s[0]=wi.x,s[4]=or.x,s[8]=hn.x,s[1]=wi.y,s[5]=or.y,s[9]=hn.y,s[2]=wi.z,s[6]=or.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],b=n[2],v=n[6],g=n[10],m=n[14],M=n[3],x=n[7],y=n[11],C=n[15],A=s[0],P=s[4],L=s[8],T=s[12],S=s[1],k=s[5],G=s[9],B=s[13],W=s[2],Z=s[6],D=s[10],X=s[14],O=s[3],Q=s[7],J=s[11],oe=s[15];return a[0]=r*A+o*S+l*W+c*O,a[4]=r*P+o*k+l*Z+c*Q,a[8]=r*L+o*G+l*D+c*J,a[12]=r*T+o*B+l*X+c*oe,a[1]=u*A+d*S+f*W+p*O,a[5]=u*P+d*k+f*Z+p*Q,a[9]=u*L+d*G+f*D+p*J,a[13]=u*T+d*B+f*X+p*oe,a[2]=b*A+v*S+g*W+m*O,a[6]=b*P+v*k+g*Z+m*Q,a[10]=b*L+v*G+g*D+m*J,a[14]=b*T+v*B+g*X+m*oe,a[3]=M*A+x*S+y*W+C*O,a[7]=M*P+x*k+y*Z+C*Q,a[11]=M*L+x*G+y*D+C*J,a[15]=M*T+x*B+y*X+C*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],b=e[3],v=e[7],g=e[11],m=e[15];return b*(+a*l*d-s*c*d-a*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+a*r*f-s*r*p+s*c*u-a*l*u)+g*(+t*c*d-t*o*p-a*r*d+n*r*p+a*o*u-n*c*u)+m*(-s*o*u-t*l*d+t*o*f+s*r*d-n*r*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],b=e[12],v=e[13],g=e[14],m=e[15],M=d*g*c-v*f*c+v*l*p-o*g*p-d*l*m+o*f*m,x=b*f*c-u*g*c-b*l*p+r*g*p+u*l*m-r*f*m,y=u*v*c-b*d*c+b*o*p-r*v*p-u*o*m+r*d*m,C=b*d*l-u*v*l-b*o*f+r*v*f+u*o*g-r*d*g,A=t*M+n*x+s*y+a*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=M*P,e[1]=(v*f*a-d*g*a-v*s*p+n*g*p+d*s*m-n*f*m)*P,e[2]=(o*g*a-v*l*a+v*s*c-n*g*c-o*s*m+n*l*m)*P,e[3]=(d*l*a-o*f*a-d*s*c+n*f*c+o*s*p-n*l*p)*P,e[4]=x*P,e[5]=(u*g*a-b*f*a+b*s*p-t*g*p-u*s*m+t*f*m)*P,e[6]=(b*l*a-r*g*a-b*s*c+t*g*c+r*s*m-t*l*m)*P,e[7]=(r*f*a-u*l*a+u*s*c-t*f*c-r*s*p+t*l*p)*P,e[8]=y*P,e[9]=(b*d*a-u*v*a-b*n*p+t*v*p+u*n*m-t*d*m)*P,e[10]=(r*v*a-b*o*a+b*n*c-t*v*c-r*n*m+t*o*m)*P,e[11]=(u*o*a-r*d*a-u*n*c+t*d*c+r*n*p-t*o*p)*P,e[12]=C*P,e[13]=(u*v*s-b*d*s+b*n*f-t*v*f-u*n*g+t*d*g)*P,e[14]=(b*o*s-r*v*s-b*n*l+t*v*l+r*n*g-t*o*g)*P,e[15]=(r*d*s-u*o*s+u*n*l-t*d*l-r*n*f+t*o*f)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,d=o+o,f=a*c,p=a*u,b=a*d,v=r*u,g=r*d,m=o*d,M=l*c,x=l*u,y=l*d,C=n.x,A=n.y,P=n.z;return s[0]=(1-(v+m))*C,s[1]=(p+y)*C,s[2]=(b-x)*C,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+m))*A,s[6]=(g+M)*A,s[7]=0,s[8]=(b+x)*P,s[9]=(g-M)*P,s[10]=(1-(f+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,a=vs.set(s[0],s[1],s[2]).length(),r=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let c=1/a,u=1/r,d=1/o;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,t.setFromRotationMatrix(Cn),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=oi){let l=this.elements,c=2*a/(t-e),u=2*a/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(o===oi)p=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===Fr)p=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=oi){let l=this.elements,c=1/(t-e),u=1/(n-s),d=1/(r-a),f=(t+e)*c,p=(n+s)*u,b,v;if(o===oi)b=(r+a)*d,v=-2*d;else if(o===Fr)b=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new R,Cn=new ht,Fp=new R(0,0,0),Np=new R(1,1,1),wi=new R,or=new R,hn=new R,od=new ht,ld=new fn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Op=0,cd=new R,xs=new fn,ti=new ht,lr=new R,ma=new R,Bp=new R,zp=new fn,hd=new R(1,0,0),dd=new R(0,1,0),ud=new R(0,0,1),fd={type:"added"},Hp={type:"removed"},ys={type:"childadded",child:null},Ko={type:"childremoved",child:null},Wt=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new yn,n=new fn,s=new R(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ne}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(ud,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lr.copy(e):lr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ma,lr,this.up):ti.lookAt(lr,ma,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ti),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hp),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),d=r(e.shapes),f=r(e.skeletons),p=r(e.animations),b=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=s,n;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new R(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new R,ni=new R,Jo=new R,ii=new R,_s=new R,Ss=new R,pd=new R,Zo=new R,Qo=new R,el=new R,tl=new tt,nl=new tt,il=new tt,Ai=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Pn.subVectors(s,t),ni.subVectors(n,t),Jo.subVectors(e,t);let r=Pn.dot(Pn),o=Pn.dot(ni),l=Pn.dot(Jo),c=ni.dot(ni),u=ni.dot(Jo),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,b=(r*u-o*l)*f;return a.set(1-p-b,b,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ii.x),l.addScaledVector(r,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,n),il.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(tl,a.x),r.addScaledVector(nl,a.y),r.addScaledVector(il,a.z),r}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),ni.subVectors(e,t),Pn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Pn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;_s.subVectors(s,n),Ss.subVectors(a,n),Zo.subVectors(e,n);let l=_s.dot(Zo),c=Ss.dot(Zo);if(l<=0&&c<=0)return t.copy(n);Qo.subVectors(e,s);let u=_s.dot(Qo),d=Ss.dot(Qo);if(u>=0&&d<=u)return t.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(n).addScaledVector(_s,r);el.subVectors(e,a);let p=_s.dot(el),b=Ss.dot(el);if(b>=0&&p<=b)return t.copy(a);let v=p*c-l*b;if(v<=0&&c>=0&&b<=0)return o=c/(c-b),t.copy(n).addScaledVector(Ss,o);let g=u*b-p*d;if(g<=0&&d-u>=0&&p-b>=0)return pd.subVectors(a,s),o=(d-u)/(d-u+(p-b)),t.copy(s).addScaledVector(pd,o);let m=1/(g+v+f);return r=v*m,o=f*m,t.copy(n).addScaledVector(_s,r).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},cr={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Kc(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=sl(r,a,e+1/3),this.g=sl(r,a,e),this.b=sl(r,a,e-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(e,t=tn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return Ke.fromWorkingColorSpace(zt.copy(this),e),Math.round(Pt(zt.r*255,0,255))*65536+Math.round(Pt(zt.g*255,0,255))*256+Math.round(Pt(zt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,a=zt.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=u<=.5?d/(r+o):d/(2-r-o),r){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=tn){Ke.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(cr);let n=Ta(Mi.h,cr.h,t),s=Ta(Mi.s,cr.s,t),a=Ta(Mi.l,cr.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new qe;qe.NAMES=bu;var Vp=0,ui=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=li(),this.name="",this.blending=Ls,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=Sl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_l&&(n.blendSrc=this.blendSrc),this.blendDst!==Sl&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ki=class extends ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new R,hr=new se,Jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),a=at(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var Hr=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vr=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gp=0,vn=new ht,al=new Wt,ws=new R,dn=new Zi,ga=new Zi,Ft=new R,qt=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?Vr:Hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ne().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new At(n,3))}else{for(let n=0,s=t.count;n<s;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];dn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(dn.min,ga.min),dn.expandByPoint(Ft),Ft.addVectors(dn.max,ga.max),dn.expandByPoint(Ft)):(dn.expandByPoint(ga.min),dn.expandByPoint(ga.max))}dn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Ft.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ft.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(e,c),Ft.add(ws)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new R,l[L]=new R;let c=new R,u=new R,d=new R,f=new se,p=new se,b=new se,v=new R,g=new R;function m(L,T,S){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),f.fromBufferAttribute(a,L),p.fromBufferAttribute(a,T),b.fromBufferAttribute(a,S),u.sub(c),d.sub(c),p.sub(f),b.sub(f);let k=1/(p.x*b.y-b.x*p.y);isFinite(k)&&(v.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(k),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(k),o[L].add(v),o[T].add(v),o[S].add(v),l[L].add(g),l[T].add(g),l[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,T=M.length;L<T;++L){let S=M[L],k=S.start,G=S.count;for(let B=k,W=k+G;B<W;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new R,y=new R,C=new R,A=new R;function P(L){C.fromBufferAttribute(s,L),A.copy(C);let T=o[L];x.copy(T),x.sub(C.multiplyScalar(C.dot(T))).normalize(),y.crossVectors(A,T);let k=y.dot(l[L])<0?-1:1;r.setXYZW(L,x.x,x.y,x.z,k)}for(let L=0,T=M.length;L<T;++L){let S=M[L],k=S.start,G=S.count;for(let B=k,W=k+G;B<W;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new R,a=new R,r=new R,o=new R,l=new R,c=new R,u=new R,d=new R;if(e)for(let f=0,p=e.count;f<p;f+=3){let b=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),u.subVectors(r,a),d.subVectors(s,a),u.cross(d),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,a),d.subVectors(s,a),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,b=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let m=0;m<u;m++)f[b++]=c[p++]}return new Jt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],d=a[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},md=new ht,Gi=new Hs,dr=new Pi,gd=new R,ur=new R,fr=new R,pr=new R,rl=new R,mr=new R,bd=new R,gr=new R,nt=class extends Wt{constructor(e=new qt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){mr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],d=a[l];u!==0&&(rl.fromBufferAttribute(d,e),r?mr.addScaledVector(rl,u):mr.addScaledVector(rl.sub(t),u))}t.add(mr)}return t}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(a),Gi.copy(e.ray).recast(e.near),!(dr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(dr,gd)===null||Gi.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(a).invert(),Gi.copy(e.ray).applyMatrix4(md),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let b=0,v=f.length;b<v;b++){let g=f[b],m=r[g.materialIndex],M=Math.max(g.start,p.start),x=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=M,C=x;y<C;y+=3){let A=o.getX(y),P=o.getX(y+1),L=o.getX(y+2);s=br(this,m,e,n,c,u,d,A,P,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=b,m=v;g<m;g+=3){let M=o.getX(g),x=o.getX(g+1),y=o.getX(g+2);s=br(this,r,e,n,c,u,d,M,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let b=0,v=f.length;b<v;b++){let g=f[b],m=r[g.materialIndex],M=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=M,C=x;y<C;y+=3){let A=y,P=y+1,L=y+2;s=br(this,m,e,n,c,u,d,A,P,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=b,m=v;g<m;g+=3){let M=g,x=g+1,y=g+2;s=br(this,r,e,n,c,u,d,M,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Wp(i,e,t,n,s,a,r,o){let l;if(e.side===Vt?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Ci,o),l===null)return null;gr.copy(o),gr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(gr);return c<t.near||c>t.far?null:{distance:c,point:gr.clone(),object:i}}function br(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,ur),i.getVertexPosition(l,fr),i.getVertexPosition(c,pr);let u=Wp(i,e,t,n,ur,fr,pr,bd);if(u){let d=new R;Ai.getBarycoord(bd,ur,fr,pr,d),s&&(u.uv=Ai.getInterpolatedAttribute(s,o,l,c,d,new se)),a&&(u.uv1=Ai.getInterpolatedAttribute(a,o,l,c,d,new se)),r&&(u.normal=Ai.getInterpolatedAttribute(r,o,l,c,d,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};Ai.getNormal(ur,fr,pr,f.normal),u.face=f,u.barycoord=d}return u}var fi=class i extends qt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=0,p=0;b("z","y","x",-1,-1,n,t,e,r,a,0),b("z","y","x",1,-1,n,t,-e,r,a,1),b("x","z","y",1,1,e,n,t,s,r,2),b("x","z","y",1,-1,e,n,-t,s,r,3),b("x","y","z",1,-1,e,t,n,s,a,4),b("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function b(v,g,m,M,x,y,C,A,P,L,T){let S=y/P,k=C/L,G=y/2,B=C/2,W=A/2,Z=P+1,D=L+1,X=0,O=0,Q=new R;for(let J=0;J<D;J++){let oe=J*k-B;for(let me=0;me<Z;me++){let Ve=me*S-G;Q[v]=Ve*M,Q[g]=oe*x,Q[m]=W,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[m]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(me/P),d.push(1-J/L),X+=1}}for(let J=0;J<L;J++)for(let oe=0;oe<P;oe++){let me=f+oe+Z*J,Ve=f+oe+Z*(J+1),j=f+(oe+1)+Z*(J+1),te=f+(oe+1)+Z*J;l.push(me,Ve,te),l.push(Ve,j,te),O+=6}o.addGroup(p,O,T),p+=O,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function qp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Xp={clone:Vs,merge:Kt},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new R,vd=new se,xd=new se,Ht=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,vd,xd),t.subVectors(xd,vd)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,Ts=1,cc=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Ms,Ts,e,t);s.layers=this.layers,this.add(s);let a=new Ht(Ms,Ts,e,t);a.layers=this.layers,this.add(a);let r=new Ht(Ms,Ts,e,t);r.layers=this.layers,this.add(r);let o=new Ht(Ms,Ts,e,t);o.layers=this.layers,this.add(o);let l=new Ht(Ms,Ts,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Ms,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Wr=class extends nn{constructor(e,t,n,s,a,r,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ns,super(e,t,n,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new fi(5,5,5),a=new sn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Wn});a.uniforms.tEquirect.value=t;let r=new nt(s,a),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=xn),new cc(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}},ol=new R,Yp=new R,Kp=new Ne,kn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ol.subVectors(n,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kp.getNormalMatrix(e),s=this.coplanarPoint(ol).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Pi,vr=new R,Ia=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,a=new kn,r=new kn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi){let n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],p=s[8],b=s[9],v=s[10],g=s[11],m=s[12],M=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-a,f-c,g-p,y-m).normalize(),n[1].setComponents(l+a,f+c,g+p,y+m).normalize(),n[2].setComponents(l+r,f+u,g+b,y+M).normalize(),n[3].setComponents(l-r,f-u,g-b,y-M).normalize(),n[4].setComponents(l-o,f-d,g-v,y-x).normalize(),t===oi)n[5].setComponents(l+o,f+d,g+v,y+x).normalize();else if(t===Fr)n[5].setComponents(o,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vr.x=s.normal.x>0?e.max.x:e.min.x,vr.y=s.normal.y>0?e.max.y:e.min.y,vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xu(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Jp(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,b)=>p.start-b.start);let f=0;for(let p=1;p<d.length;p++){let b=d[f],v=d[p];v.start<=b.start+b.count+1?b.count=Math.max(b.count,v.start+v.count-b.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){let v=d[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Gs=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,p=[],b=[],v=[],g=[];for(let m=0;m<u;m++){let M=m*f-r;for(let x=0;x<c;x++){let y=x*d-a;b.push(y,-M,0),v.push(0,0,1),g.push(x/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let x=M+c*m,y=M+c*(m+1),C=M+1+c*(m+1),A=M+1+c*m;p.push(x,y,A),p.push(y,C,A)}this.setIndex(p),this.setAttribute("position",new At(b,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,um=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_m=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Wm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Km=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,og=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ab=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,db=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_b=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Eb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ab=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:Zp,alphahash_pars_fragment:Qp,alphamap_fragment:em,alphamap_pars_fragment:tm,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:sm,aomap_pars_fragment:am,batching_pars_vertex:rm,batching_vertex:om,begin_vertex:lm,beginnormal_vertex:cm,bsdfs:hm,iridescence_fragment:dm,bumpmap_pars_fragment:um,clipping_planes_fragment:fm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:bm,color_pars_fragment:vm,color_pars_vertex:xm,color_vertex:ym,common:_m,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Mm,displacementmap_vertex:Tm,emissivemap_fragment:Em,emissivemap_pars_fragment:Am,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Pm,envmap_common_pars_fragment:km,envmap_pars_fragment:Lm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Wm,envmap_vertex:Dm,fog_vertex:Um,fog_pars_vertex:Fm,fog_fragment:Nm,fog_pars_fragment:Om,gradientmap_pars_fragment:Bm,lightmap_pars_fragment:zm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Gm,lights_toon_fragment:qm,lights_toon_pars_fragment:Xm,lights_phong_fragment:jm,lights_phong_pars_fragment:$m,lights_physical_fragment:Ym,lights_physical_pars_fragment:Km,lights_fragment_begin:Jm,lights_fragment_maps:Zm,lights_fragment_end:Qm,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:ag,map_particle_fragment:rg,map_particle_pars_fragment:og,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:hg,morphcolor_vertex:dg,morphnormal_vertex:ug,morphtarget_pars_vertex:fg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:bg,normal_pars_vertex:vg,normal_vertex:xg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Mg,opaque_fragment:Tg,packing:Eg,premultiplied_alpha_fragment:Ag,project_vertex:Rg,dithering_fragment:Cg,dithering_pars_fragment:Pg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Dg,shadowmap_vertex:Ug,shadowmask_pars_fragment:Fg,skinbase_vertex:Ng,skinning_pars_vertex:Og,skinning_vertex:Bg,skinnormal_vertex:zg,specularmap_fragment:Hg,specularmap_pars_fragment:Vg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Wg,transmission_fragment:qg,transmission_pars_fragment:Xg,uv_pars_fragment:jg,uv_pars_vertex:$g,uv_vertex:Yg,worldpos_vertex:Kg,background_vert:Jg,background_frag:Zg,backgroundCube_vert:Qg,backgroundCube_frag:eb,cube_vert:tb,cube_frag:nb,depth_vert:ib,depth_frag:sb,distanceRGBA_vert:ab,distanceRGBA_frag:rb,equirect_vert:ob,equirect_frag:lb,linedashed_vert:cb,linedashed_frag:hb,meshbasic_vert:db,meshbasic_frag:ub,meshlambert_vert:fb,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:bb,meshnormal_frag:vb,meshphong_vert:xb,meshphong_frag:yb,meshphysical_vert:_b,meshphysical_frag:Sb,meshtoon_vert:wb,meshtoon_frag:Mb,points_vert:Tb,points_frag:Eb,shadow_vert:Ab,shadow_frag:Rb,sprite_vert:Cb,sprite_frag:Pb},re={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Vn={basic:{uniforms:Kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new qe(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Kt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Kt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new qe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Kt([re.points,re.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Kt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Kt([re.common,re.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Kt([re.sprite,re.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Kt([re.common,re.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Kt([re.lights,re.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Vn.physical={uniforms:Kt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var xr={r:0,b:0,g:0},qi=new yn,kb=new ht;function Lb(i,e,t,n,s,a,r){let o=new qe(0),l=a===!0?0:1,c,u,d=null,f=0,p=null;function b(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1,y=b(M);y===null?m(o,l):y&&y.isColor&&(m(y,1),x=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,x){let y=b(x);y&&(y.isCubeTexture||y.mapping===ho)?(u===void 0&&(u=new nt(new fi(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Vs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qi.copy(x.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kb.makeRotationFromEuler(qi)),u.material.toneMapped=Ke.getTransfer(y.colorSpace)!==ot,(d!==y||f!==y.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=y,f=y.version,p=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new nt(new Gs(2,2),new sn({name:"BackgroundMaterial",uniforms:Vs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,x){M.getRGB(xr,vu(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,x,r)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:v,addToRenderList:g}}function Ib(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),a=s,r=!1;function o(S,k,G,B,W){let Z=!1,D=d(B,G,k);a!==D&&(a=D,c(a.object)),Z=p(S,B,G,W),Z&&b(S,B,G,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,y(S,k,G,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function d(S,k,G){let B=G.wireframe===!0,W=n[S.id];W===void 0&&(W={},n[S.id]=W);let Z=W[k.id];Z===void 0&&(Z={},W[k.id]=Z);let D=Z[B];return D===void 0&&(D=f(l()),Z[B]=D),D}function f(S){let k=[],G=[],B=[];for(let W=0;W<t;W++)k[W]=0,G[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:G,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,k,G,B){let W=a.attributes,Z=k.attributes,D=0,X=G.getAttributes();for(let O in X)if(X[O].location>=0){let J=W[O],oe=Z[O];if(oe===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),J===void 0||J.attribute!==oe||oe&&J.data!==oe.data)return!0;D++}return a.attributesNum!==D||a.index!==B}function b(S,k,G,B){let W={},Z=k.attributes,D=0,X=G.getAttributes();for(let O in X)if(X[O].location>=0){let J=Z[O];J===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));let oe={};oe.attribute=J,J&&J.data&&(oe.data=J.data),W[O]=oe,D++}a.attributes=W,a.attributesNum=D,a.index=B}function v(){let S=a.newAttributes;for(let k=0,G=S.length;k<G;k++)S[k]=0}function g(S){m(S,0)}function m(S,k){let G=a.newAttributes,B=a.enabledAttributes,W=a.attributeDivisors;G[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),W[S]!==k&&(i.vertexAttribDivisor(S,k),W[S]=k)}function M(){let S=a.newAttributes,k=a.enabledAttributes;for(let G=0,B=k.length;G<B;G++)k[G]!==S[G]&&(i.disableVertexAttribArray(G),k[G]=0)}function x(S,k,G,B,W,Z,D){D===!0?i.vertexAttribIPointer(S,k,G,W,Z):i.vertexAttribPointer(S,k,G,B,W,Z)}function y(S,k,G,B){v();let W=B.attributes,Z=G.getAttributes(),D=k.defaultAttributeValues;for(let X in Z){let O=Z[X];if(O.location>=0){let Q=W[X];if(Q===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){let J=Q.normalized,oe=Q.itemSize,me=e.get(Q);if(me===void 0)continue;let Ve=me.buffer,j=me.type,te=me.bytesPerElement,fe=j===i.INT||j===i.UNSIGNED_INT||Q.gpuType===Wc;if(Q.isInterleavedBufferAttribute){let ae=Q.data,we=ae.stride,Re=Q.offset;if(ae.isInstancedInterleavedBuffer){for(let Ie=0;Ie<O.locationSize;Ie++)m(O.location+Ie,ae.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ie=0;Ie<O.locationSize;Ie++)g(O.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Ie=0;Ie<O.locationSize;Ie++)x(O.location+Ie,oe/O.locationSize,j,J,we*te,(Re+oe/O.locationSize*Ie)*te,fe)}else{if(Q.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)m(O.location+ae,Q.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ae=0;ae<O.locationSize;ae++)g(O.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let ae=0;ae<O.locationSize;ae++)x(O.location+ae,oe/O.locationSize,j,J,oe*te,oe/O.locationSize*ae*te,fe)}}else if(D!==void 0){let J=D[X];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(O.location,J);break;case 3:i.vertexAttrib3fv(O.location,J);break;case 4:i.vertexAttrib4fv(O.location,J);break;default:i.vertexAttrib1fv(O.location,J)}}}}M()}function C(){L();for(let S in n){let k=n[S];for(let G in k){let B=k[G];for(let W in B)u(B[W].object),delete B[W];delete k[G]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let k=n[S.id];for(let G in k){let B=k[G];for(let W in B)u(B[W].object),delete B[W];delete k[G]}delete n[S.id]}function P(S){for(let k in n){let G=n[k];if(G[S.id]===void 0)continue;let B=G[S.id];for(let W in B)u(B[W].object),delete B[W];delete G[S.id]}}function L(){T(),r=!0,a!==s&&(a=s,c(a.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Db(i,e,t){let n;function s(c){n=c}function a(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function r(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let b=0;b<d;b++)p+=u[b];t.update(p,n,1)}function l(c,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let b=0;b<c.length;b++)r(c[b],u[b],f[b]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let b=0;for(let v=0;v<d;v++)b+=u[v]*f[v];t.update(b,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ub(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==un&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let L=P===Oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==hi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==In&&!L)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=b>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:b,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function Fb(i){let e=this,t=null,n=0,s=!1,a=!1,r=new kn,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let b=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||b===null||b.length===0||a&&!g)a?u(null):c();else{let M=a?0:n,x=M*4,y=m.clippingState||null;l.value=y,y=u(b,f,x,p);for(let C=0;C!==x;++C)y[C]=t[C];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,b){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,b!==!0||g===null){let m=p+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=p;x!==v;++x,y+=4)r.copy(d[x]).applyMatrix4(M,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Nb(i){let e=new WeakMap;function t(r,o){return o===Pl?r.mapping=Ns:o===kl&&(r.mapping=Os),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===Pl||o===kl)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new hc(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}var qr=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ks=4,yd=[.125,.215,.35,.446,.526,.582],Yi=20,ll=new qr,_d=new qe,cl=null,hl=0,dl=0,ul=!1,ji=(1+Math.sqrt(5))/2,Es=1/ji,Sd=[new R(-ji,Es,0),new R(ji,Es,0),new R(-Es,0,ji),new R(Es,0,ji),new R(0,ji,-Es),new R(0,ji,Es),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Ws=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cl,hl,dl),this._renderer.xr.enabled=ul,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Oa,format:un,colorSpace:js,depthBuffer:!1},s=wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ob(a)),this._blurMaterial=Bb(a,e,t)}return s}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,ll)}_sceneToCubeUV(e,t,n,s){let o=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(_d),u.toneMapping=Ri,u.autoClear=!1;let p=new ki({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),b=new nt(new fi,p),v=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,v=!0):(p.color.copy(_d),v=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let x=this._cubeSize;yr(s,M*x,m>2?x:0,x,x),u.setRenderTarget(s),v&&u.render(b,o),u.render(e,o)}b.geometry.dispose(),b.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ns||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new nt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;yr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,ll)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Sd[(s-a-1)%Sd.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new nt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,b=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),v=a/b,g=isFinite(a)?1+Math.floor(u*v):Yi;g>Yi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);let m=[],M=0;for(let P=0;P<Yi;++P){let L=P/v,T=Math.exp(-L*L/2);m.push(T),P===0?M+=T:P<g&&(M+=2*T)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=b,f.mipInt.value=x-n;let y=this._sizeLods[s],C=3*y*(s>x-ks?s-x+ks:0),A=4*(this._cubeSize-y);yr(t,C,A,3*y,2*y),l.setRenderTarget(t),l.render(d,ll)}};function Ob(i){let e=[],t=[],n=[],s=i,a=i-ks+1+yd.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);t.push(o);let l=1/o;r>i-ks?l=yd[r-i+ks-1]:r===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,b=6,v=3,g=2,m=1,M=new Float32Array(v*b*p),x=new Float32Array(g*b*p),y=new Float32Array(m*b*p);for(let A=0;A<p;A++){let P=A%3*2/3-1,L=A>2?0:-1,T=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];M.set(T,v*b*A),x.set(f,g*b*A);let S=[A,A,A,A,A,A];y.set(S,m*b*A)}let C=new qt;C.setAttribute("position",new Jt(M,v)),C.setAttribute("uv",new Jt(x,g)),C.setAttribute("faceIndex",new Jt(y,m)),e.push(C),s>ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wd(i,e,t){let n=new Dn(i,e,t);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bb(i,e,t){let n=new Float32Array(Yi),s=new R(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Md(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Td(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Jc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Pl||l===kl,u=l===Ns||l===Os;if(c||u){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ws(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Ws(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Hb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vb(i,e,t,n){let s={},a=new WeakMap;function r(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let b in f.attributes)e.remove(f.attributes[b]);for(let b in f.morphAttributes){let v=f.morphAttributes[b];for(let g=0,m=v.length;g<m;g++)e.remove(v[g])}f.removeEventListener("dispose",r),delete s[f.id];let p=a.get(f);p&&(e.remove(p),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let b in f)e.update(f[b],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let b in p){let v=p[b];for(let g=0,m=v.length;g<m;g++)e.update(v[g],i.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,b=d.attributes.position,v=0;if(p!==null){let M=p.array;v=p.version;for(let x=0,y=M.length;x<y;x+=3){let C=M[x+0],A=M[x+1],P=M[x+2];f.push(C,A,A,P,P,C)}}else if(b!==void 0){let M=b.array;v=b.version;for(let x=0,y=M.length/3-1;x<y;x+=3){let C=x+0,A=x+1,P=x+2;f.push(C,A,A,P,P,C)}}else return;let g=new(gu(f)?Vr:Hr)(f,1);g.version=v;let m=a.get(d);m&&e.remove(m),a.set(d,g)}function u(d){let f=a.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Gb(i,e,t){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,p){i.drawElements(n,p,a,f*r),t.update(p,n,1)}function c(f,p,b){b!==0&&(i.drawElementsInstanced(n,p,a,f*r,b),t.update(p,n,b))}function u(f,p,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,f,0,b);let g=0;for(let m=0;m<b;m++)g+=p[m];t.update(g,n,1)}function d(f,p,b,v){if(b===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/r,p[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,a,f,0,v,0,b);let m=0;for(let M=0;M<b;M++)m+=p[M]*v[M];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Wb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qb(i,e,t){let n=new WeakMap,s=new tt;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let T=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],x=0;p===!0&&(x=1),b===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*C*4*d),P=new Br(A,y,C,d);P.type=In,P.needsUpdate=!0;let L=x*4;for(let S=0;S<d;S++){let k=g[S],G=m[S],B=M[S],W=y*C*4*S;for(let Z=0;Z<k.count;Z++){let D=Z*L;p===!0&&(s.fromBufferAttribute(k,Z),A[W+D+0]=s.x,A[W+D+1]=s.y,A[W+D+2]=s.z,A[W+D+3]=0),b===!0&&(s.fromBufferAttribute(G,Z),A[W+D+4]=s.x,A[W+D+5]=s.y,A[W+D+6]=s.z,A[W+D+7]=0),v===!0&&(s.fromBufferAttribute(B,Z),A[W+D+8]=s.x,A[W+D+9]=s.y,A[W+D+10]=s.z,A[W+D+11]=B.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new se(y,C)},n.set(o,f),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let b=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",b),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function Xb(i,e,t,n){let s=new WeakMap;function a(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}var Xr=class extends nn{constructor(e,t,n,s,a,r,o,l,c,u=Is){if(u!==Is&&u!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Is&&(n=Ji),n===void 0&&u===zs&&(n=Bs),super(null,s,a,r,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Gt,this.minFilter=l!==void 0?l:Gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yu=new nn,Ed=new Xr(1,1),_u=new Br,Su=new La,wu=new Wr,Ad=[],Rd=[],Cd=new Float32Array(16),Pd=new Float32Array(9),kd=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=Ad[s];if(a===void 0&&(a=new Float32Array(s),Ad[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Jb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(kt(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),Lt(t,n)}}function Zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(kt(t,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),Lt(t,n)}}function Qb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(kt(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),Lt(t,n)}}function e0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function s0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Ed.compareFunction=pu,a=Ed):a=yu,t.setTexture2D(e||a,s)}function c0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Su,s)}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wu,s)}function d0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_u,s)}function u0(i){switch(i){case 5126:return jb;case 35664:return $b;case 35665:return Yb;case 35666:return Kb;case 35674:return Jb;case 35675:return Zb;case 35676:return Qb;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return a0;case 36295:return r0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return d0}}function f0(i,e){i.uniform1fv(this.addr,e)}function p0(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function m0(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function g0(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function b0(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function v0(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x0(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y0(i,e){i.uniform1iv(this.addr,e)}function _0(i,e){i.uniform2iv(this.addr,e)}function S0(i,e){i.uniform3iv(this.addr,e)}function w0(i,e){i.uniform4iv(this.addr,e)}function M0(i,e){i.uniform1uiv(this.addr,e)}function T0(i,e){i.uniform2uiv(this.addr,e)}function E0(i,e){i.uniform3uiv(this.addr,e)}function A0(i,e){i.uniform4uiv(this.addr,e)}function R0(i,e,t){let n=this.cache,s=e.length,a=po(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||yu,a[r])}function C0(i,e,t){let n=this.cache,s=e.length,a=po(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Su,a[r])}function P0(i,e,t){let n=this.cache,s=e.length,a=po(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||wu,a[r])}function k0(i,e,t){let n=this.cache,s=e.length,a=po(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||_u,a[r])}function L0(i){switch(i){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return b0;case 35675:return v0;case 35676:return x0;case 5124:case 35670:return y0;case 35667:case 35671:return _0;case 35668:case 35672:return S0;case 35669:case 35673:return w0;case 5125:return M0;case 36294:return T0;case 36295:return E0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return k0}}var dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u0(t.type)}},uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L0(t.type)}},fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function I0(i,e,t){let n=i.name,s=n.length;for(fl.lastIndex=0;;){let a=fl.exec(n),r=fl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Ld(t,c===void 0?new dc(o,i,e):new uc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new fc(o),Ld(t,d)),t=d}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);I0(a,r,this)}}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var D0=37297,U0=0;function F0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Dd=new Ne;function N0(i){Ke._getMatrix(Dd,Ke.workingColorSpace,i);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case fo:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ud(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+F0(i.getShaderSource(e),r)}else return s}function O0(i,e){let t=N0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function B0(i,e){let t;switch(e){case Kf:t="Linear";break;case Jf:t="Reinhard";break;case Zf:t="Cineon";break;case Gc:t="ACESFilmic";break;case ep:t="AgX";break;case tp:t="Neutral";break;case Qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _r=new R;function z0(){Ke.getLuminanceCoefficients(_r);let i=_r.x.toFixed(4),e=_r.y.toFixed(4),t=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function V0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function wa(i){return i!==""}function Fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(W0,X0)}var q0=new Map;function X0(i,e){let t=ze[e];if(t===void 0){let n=q0.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pc(t)}var j0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(j0,$0)}function $0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Bd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Y0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function K0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Os:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(e="ENVMAP_MODE_REFRACTION"),e}function Z0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nu:e="ENVMAP_BLENDING_MULTIPLY";break;case $f:e="ENVMAP_BLENDING_MIX";break;case Yf:e="ENVMAP_BLENDING_ADD";break}return e}function Q0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ev(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Y0(t),c=K0(t),u=J0(t),d=Z0(t),f=Q0(t),p=H0(t),b=V0(a),v=s.createProgram(),g,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(wa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(wa).join(`
`),m.length>0&&(m+=`
`)):(g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),m=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?ze.tonemapping_pars_fragment:"",t.toneMapping!==Ri?B0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,O0("linearToOutputTexel",t.outputColorSpace),z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),r=pc(r),r=Fd(r,t),r=Nd(r,t),o=pc(o),o=Fd(o,t),o=Nd(o,t),r=Od(r),o=Od(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=M+g+r,y=M+m+o,C=Id(s,s.VERTEX_SHADER,x),A=Id(s,s.FRAGMENT_SHADER,y);s.attachShader(v,C),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(k){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(C).trim(),W=s.getShaderInfoLog(A).trim(),Z=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,A);else{let X=Ud(s,C,"vertex"),O=Ud(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+G+`
`+X+`
`+O)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||W==="")&&(D=!1);D&&(k.diagnostics={runnable:Z,programLog:G,vertexShader:{log:B,prefix:g},fragmentShader:{log:W,prefix:m}})}s.deleteShader(C),s.deleteShader(A),L=new Us(s,v),T=G0(s,v)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,D0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}var tv=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gc(e),t.set(e,n)),n}},gc=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function nv(i,e,t,n,s,a,r){let o=new zr,l=new mc,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,S,k,G,B){let W=G.fog,Z=B.geometry,D=T.isMeshStandardMaterial?G.environment:null,X=(T.isMeshStandardMaterial?t:e).get(T.envMap||D),O=X&&X.mapping===ho?X.image.height:null,Q=b[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,oe=J!==void 0?J.length:0,me=0;Z.morphAttributes.position!==void 0&&(me=1),Z.morphAttributes.normal!==void 0&&(me=2),Z.morphAttributes.color!==void 0&&(me=3);let Ve,j,te,fe;if(Q){let st=Vn[Q];Ve=st.vertexShader,j=st.fragmentShader}else Ve=T.vertexShader,j=T.fragmentShader,l.update(T),te=l.getVertexShaderID(T),fe=l.getFragmentShaderID(T);let ae=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Re=B.isInstancedMesh===!0,Ie=B.isBatchedMesh===!0,it=!!T.map,We=!!T.matcap,pt=!!X,N=!!T.aoMap,Qt=!!T.lightMap,Ge=!!T.bumpMap,He=!!T.normalMap,Me=!!T.displacementMap,ct=!!T.emissiveMap,Ee=!!T.metalnessMap,E=!!T.roughnessMap,_=T.anisotropy>0,z=T.clearcoat>0,Y=T.dispersion>0,ee=T.iridescence>0,$=T.sheen>0,_e=T.transmission>0,ce=_&&!!T.anisotropyMap,pe=z&&!!T.clearcoatMap,Ye=z&&!!T.clearcoatNormalMap,ne=z&&!!T.clearcoatRoughnessMap,ge=ee&&!!T.iridescenceMap,Ce=ee&&!!T.iridescenceThicknessMap,ke=$&&!!T.sheenColorMap,be=$&&!!T.sheenRoughnessMap,je=!!T.specularMap,Be=!!T.specularColorMap,dt=!!T.specularIntensityMap,I=_e&&!!T.transmissionMap,le=_e&&!!T.thicknessMap,q=!!T.gradientMap,K=!!T.alphaMap,ue=T.alphaTest>0,he=!!T.alphaHash,Ue=!!T.extensions,wt=Ri;T.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(wt=i.toneMapping);let Ot={shaderID:Q,shaderType:T.type,shaderName:T.name,vertexShader:Ve,fragmentShader:j,defines:T.defines,customVertexShaderID:te,customFragmentShaderID:fe,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&B._colorsTexture!==null,instancing:Re,instancingColor:Re&&B.instanceColor!==null,instancingMorph:Re&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:js,alphaToCoverage:!!T.alphaToCoverage,map:it,matcap:We,envMap:pt,envMapMode:pt&&X.mapping,envMapCubeUVHeight:O,aoMap:N,lightMap:Qt,bumpMap:Ge,normalMap:He,displacementMap:f&&Me,emissiveMap:ct,normalMapObjectSpace:He&&T.normalMapType===ap,normalMapTangentSpace:He&&T.normalMapType===fu,metalnessMap:Ee,roughnessMap:E,anisotropy:_,anisotropyMap:ce,clearcoat:z,clearcoatMap:pe,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ne,dispersion:Y,iridescence:ee,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:$,sheenColorMap:ke,sheenRoughnessMap:be,specularMap:je,specularColorMap:Be,specularIntensityMap:dt,transmission:_e,transmissionMap:I,thicknessMap:le,gradientMap:q,opaque:T.transparent===!1&&T.blending===Ls&&T.alphaToCoverage===!1,alphaMap:K,alphaTest:ue,alphaHash:he,combine:T.combine,mapUv:it&&v(T.map.channel),aoMapUv:N&&v(T.aoMap.channel),lightMapUv:Qt&&v(T.lightMap.channel),bumpMapUv:Ge&&v(T.bumpMap.channel),normalMapUv:He&&v(T.normalMap.channel),displacementMapUv:Me&&v(T.displacementMap.channel),emissiveMapUv:ct&&v(T.emissiveMap.channel),metalnessMapUv:Ee&&v(T.metalnessMap.channel),roughnessMapUv:E&&v(T.roughnessMap.channel),anisotropyMapUv:ce&&v(T.anisotropyMap.channel),clearcoatMapUv:pe&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:be&&v(T.sheenRoughnessMap.channel),specularMapUv:je&&v(T.specularMap.channel),specularColorMapUv:Be&&v(T.specularColorMap.channel),specularIntensityMapUv:dt&&v(T.specularIntensityMap.channel),transmissionMapUv:I&&v(T.transmissionMap.channel),thicknessMapUv:le&&v(T.thicknessMap.channel),alphaMapUv:K&&v(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(He||_),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(it||K),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:it&&T.map.isVideoTexture===!0&&Ke.getTransfer(T.map.colorSpace)===ot,decodeVideoTextureEmissive:ct&&T.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(T.emissiveMap.colorSpace)===ot,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ai,flipSided:T.side===Vt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ue&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&T.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function m(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let k in T.defines)S.push(k),S.push(T.defines[k]);return T.isRawShaderMaterial===!1&&(M(S,T),x(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function M(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function x(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let S=b[T.type],k;if(S){let G=Vn[S];k=Xp.clone(G.uniforms)}else k=T.uniforms;return k}function C(T,S){let k;for(let G=0,B=u.length;G<B;G++){let W=u[G];if(W.cacheKey===S){k=W,++k.usedTimes;break}}return k===void 0&&(k=new ev(i,S,T,a),u.push(k)),k}function A(T){if(--T.usedTimes===0){let S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function P(T){l.remove(T)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:L}}function iv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hd(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d,f,p,b,v,g){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:b,renderOrder:d.renderOrder,z:v,group:g},i[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=b,m.renderOrder=d.renderOrder,m.z=v,m.group=g),e++,m}function o(d,f,p,b,v,g){let m=r(d,f,p,b,v,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(d,f,p,b,v,g){let m=r(d,f,p,b,v,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,f){t.length>1&&t.sort(d||sv),n.length>1&&n.sort(f||zd),s.length>1&&s.sort(f||zd)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:u,sort:c}}function av(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new Hd,i.set(n,[r])):s>=a.length?(r=new Hd,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new qe};break;case"SpotLight":t={position:new R,direction:new R,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lv=0;function cv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hv(i){let e=new rv,t=ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,a=new ht,r=new ht;function o(c){let u=0,d=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,b=0,v=0,g=0,m=0,M=0,x=0,y=0,C=0,A=0,P=0;c.sort(cv);for(let T=0,S=c.length;T<S;T++){let k=c[T],G=k.color,B=k.intensity,W=k.distance,Z=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=G.r*B,d+=G.g*B,f+=G.b*B;else if(k.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(k.sh.coefficients[D],B);P++}else if(k.isDirectionalLight){let D=e.get(k);if(D.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let X=k.shadow,O=t.get(k);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=k.shadow.matrix,M++}n.directional[p]=D,p++}else if(k.isSpotLight){let D=e.get(k);D.position.setFromMatrixPosition(k.matrixWorld),D.color.copy(G).multiplyScalar(B),D.distance=W,D.coneCos=Math.cos(k.angle),D.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),D.decay=k.decay,n.spot[v]=D;let X=k.shadow;if(k.map&&(n.spotLightMap[C]=k.map,C++,X.updateMatrices(k),k.castShadow&&A++),n.spotLightMatrix[v]=X.matrix,k.castShadow){let O=t.get(k);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=Z,y++}v++}else if(k.isRectAreaLight){let D=e.get(k);D.color.copy(G).multiplyScalar(B),D.halfWidth.set(k.width*.5,0,0),D.halfHeight.set(0,k.height*.5,0),n.rectArea[g]=D,g++}else if(k.isPointLight){let D=e.get(k);if(D.color.copy(k.color).multiplyScalar(k.intensity),D.distance=k.distance,D.decay=k.decay,k.castShadow){let X=k.shadow,O=t.get(k);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[b]=O,n.pointShadowMap[b]=Z,n.pointShadowMatrix[b]=k.shadow.matrix,x++}n.point[b]=D,b++}else if(k.isHemisphereLight){let D=e.get(k);D.skyColor.copy(k.color).multiplyScalar(B),D.groundColor.copy(k.groundColor).multiplyScalar(B),n.hemi[m]=D,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==b||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==M||L.numPointShadows!==x||L.numSpotShadows!==y||L.numSpotMaps!==C||L.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=b,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,L.directionalLength=p,L.pointLength=b,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=M,L.numPointShadows=x,L.numSpotShadows=y,L.numSpotMaps=C,L.numLightProbes=P,n.version=lv++)}function l(c,u){let d=0,f=0,p=0,b=0,v=0,g=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let x=c[m];if(x.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let y=n.rectArea[b];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),r.identity(),a.copy(x.matrixWorld),a.premultiply(g),r.extractRotation(a),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),b++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Vd(i){let e=new hv(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function a(u){t.push(u)}function r(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function dv(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Vd(i),e.set(s,[o])):a>=r.length?(o=new Vd(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var bc=class extends ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function pv(i,e,t){let n=new Ia,s=new se,a=new se,r=new tt,o=new bc({depthPacking:sp}),l=new vc,c={},u=t.maxTextureSize,d={[Ci]:Vt,[Vt]:Ci,[ai]:ai},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let b=new qt;b.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(b,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let m=this.type;this.render=function(A,P,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Wn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=m!==si&&this.type===si,W=m===si&&this.type!==si;for(let Z=0,D=A.length;Z<D;Z++){let X=A[Z],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();if(s.multiply(Q),a.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/Q.x),s.x=a.x*Q.x,O.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/Q.y),s.y=a.y*Q.y,O.mapSize.y=a.y)),O.map===null||B===!0||W===!0){let oe=this.type!==si?{minFilter:Gt,magFilter:Gt}:{};O.map!==null&&O.map.dispose(),O.map=new Dn(s.x,s.y,oe),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let J=O.getViewportCount();for(let oe=0;oe<J;oe++){let me=O.getViewport(oe);r.set(a.x*me.x,a.y*me.y,a.x*me.z,a.y*me.w),G.viewport(r),O.updateMatrices(X,oe),n=O.getFrustum(),y(P,L,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===si&&M(O,L),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,S,k)};function M(A,P){let L=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Dn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,L,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,L,p,v,null)}function x(A,P,L,T){let S=null,k=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)S=k;else if(S=L.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let G=S.uuid,B=P.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let Z=W[B];Z===void 0&&(Z=S.clone(),W[B]=Z,P.addEventListener("dispose",C)),S=Z}if(S.visible=P.visible,S.wireframe=P.wireframe,T===si?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:d[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=i.properties.get(S);G.light=L}return S}function y(A,P,L,T,S){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===si)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let B=e.update(A),W=A.material;if(Array.isArray(W)){let Z=B.groups;for(let D=0,X=Z.length;D<X;D++){let O=Z[D],Q=W[O.materialIndex];if(Q&&Q.visible){let J=x(A,Q,T,S);A.onBeforeShadow(i,A,P,L,B,J,O),i.renderBufferDirect(L,null,B,J,A,O),A.onAfterShadow(i,A,P,L,B,J,O)}}}else if(W.visible){let Z=x(A,W,T,S);A.onBeforeShadow(i,A,P,L,B,Z,null),i.renderBufferDirect(L,null,B,Z,A,null),A.onAfterShadow(i,A,P,L,B,Z,null)}}let G=A.children;for(let B=0,W=G.length;B<W;B++)y(G[B],P,L,T,S)}function C(A){A.target.removeEventListener("dispose",C);for(let L in c){let T=c[L],S=A.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var mv={[wl]:Ml,[Tl]:Rl,[El]:Cl,[Fs]:Al,[Ml]:wl,[Rl]:Tl,[Cl]:El,[Al]:Fs};function gv(i,e){function t(){let I=!1,le=new tt,q=null,K=new tt(0,0,0,0);return{setMask:function(ue){q!==ue&&!I&&(i.colorMask(ue,ue,ue,ue),q=ue)},setLocked:function(ue){I=ue},setClear:function(ue,he,Ue,wt,Ot){Ot===!0&&(ue*=wt,he*=wt,Ue*=wt),le.set(ue,he,Ue,wt),K.equals(le)===!1&&(i.clearColor(ue,he,Ue,wt),K.copy(le))},reset:function(){I=!1,q=null,K.set(-1,0,0,0)}}}function n(){let I=!1,le=!1,q=null,K=null,ue=null;return{setReversed:function(he){if(le!==he){let Ue=e.get("EXT_clip_control");le?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let wt=ue;ue=null,this.setClear(wt)}le=he},getReversed:function(){return le},setTest:function(he){he?ae(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(he){q!==he&&!I&&(i.depthMask(he),q=he)},setFunc:function(he){if(le&&(he=mv[he]),K!==he){switch(he){case wl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case Rl:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=he}},setLocked:function(he){I=he},setClear:function(he){ue!==he&&(le&&(he=1-he),i.clearDepth(he),ue=he)},reset:function(){I=!1,q=null,K=null,ue=null,le=!1}}}function s(){let I=!1,le=null,q=null,K=null,ue=null,he=null,Ue=null,wt=null,Ot=null;return{setTest:function(st){I||(st?ae(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(st){le!==st&&!I&&(i.stencilMask(st),le=st)},setFunc:function(st,En,Jn){(q!==st||K!==En||ue!==Jn)&&(i.stencilFunc(st,En,Jn),q=st,K=En,ue=Jn)},setOp:function(st,En,Jn){(he!==st||Ue!==En||wt!==Jn)&&(i.stencilOp(st,En,Jn),he=st,Ue=En,wt=Jn)},setLocked:function(st){I=st},setClear:function(st){Ot!==st&&(i.clearStencil(st),Ot=st)},reset:function(){I=!1,le=null,q=null,K=null,ue=null,he=null,Ue=null,wt=null,Ot=null}}}let a=new t,r=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,p=[],b=null,v=!1,g=null,m=null,M=null,x=null,y=null,C=null,A=null,P=new qe(0,0,0),L=0,T=!1,S=null,k=null,G=null,B=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=X>=2);let Q=null,J={},oe=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),Ve=new tt().fromArray(oe),j=new tt().fromArray(me);function te(I,le,q,K){let ue=new Uint8Array(4),he=i.createTexture();i.bindTexture(I,he),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<q;Ue++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(le+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return he}let fe={};fe[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),r.setFunc(Fs),Ge(!1),He(qh),ae(i.CULL_FACE),N(Wn);function ae(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function we(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Re(I,le){return d[I]!==le?(i.bindFramebuffer(I,le),d[I]=le,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(I,le){let q=p,K=!1;if(I){q=f.get(le),q===void 0&&(q=[],f.set(le,q));let ue=I.textures;if(q.length!==ue.length||q[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ue=ue.length;he<Ue;he++)q[he]=i.COLOR_ATTACHMENT0+he;q.length=ue.length,K=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,K=!0);K&&i.drawBuffers(q)}function it(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let We={[$i]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};We[If]=i.MIN,We[Df]=i.MAX;let pt={[Uf]:i.ZERO,[Ff]:i.ONE,[Nf]:i.SRC_COLOR,[_l]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[Bf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[Sl]:i.ONE_MINUS_SRC_ALPHA,[Vf]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function N(I,le,q,K,ue,he,Ue,wt,Ot,st){if(I===Wn){v===!0&&(we(i.BLEND),v=!1);return}if(v===!1&&(ae(i.BLEND),v=!0),I!==Pf){if(I!==g||st!==T){if((m!==$i||y!==$i)&&(i.blendEquation(i.FUNC_ADD),m=$i,y=$i),st)switch(I){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,x=null,C=null,A=null,P.set(0,0,0),L=0,g=I,T=st}return}ue=ue||le,he=he||q,Ue=Ue||K,(le!==m||ue!==y)&&(i.blendEquationSeparate(We[le],We[ue]),m=le,y=ue),(q!==M||K!==x||he!==C||Ue!==A)&&(i.blendFuncSeparate(pt[q],pt[K],pt[he],pt[Ue]),M=q,x=K,C=he,A=Ue),(wt.equals(P)===!1||Ot!==L)&&(i.blendColor(wt.r,wt.g,wt.b,Ot),P.copy(wt),L=Ot),g=I,T=!1}function Qt(I,le){I.side===ai?we(i.CULL_FACE):ae(i.CULL_FACE);let q=I.side===Vt;le&&(q=!q),Ge(q),I.blending===Ls&&I.transparent===!1?N(Wn):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let K=I.stencilWrite;o.setTest(K),K&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ct(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(I){S!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),S=I)}function He(I){I!==Af?(ae(i.CULL_FACE),I!==k&&(I===qh?i.cullFace(i.BACK):I===Rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),k=I}function Me(I){I!==G&&(D&&i.lineWidth(I),G=I)}function ct(I,le,q){I?(ae(i.POLYGON_OFFSET_FILL),(B!==le||W!==q)&&(i.polygonOffset(le,q),B=le,W=q)):we(i.POLYGON_OFFSET_FILL)}function Ee(I){I?ae(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function E(I){I===void 0&&(I=i.TEXTURE0+Z-1),Q!==I&&(i.activeTexture(I),Q=I)}function _(I,le,q){q===void 0&&(Q===null?q=i.TEXTURE0+Z-1:q=Q);let K=J[q];K===void 0&&(K={type:void 0,texture:void 0},J[q]=K),(K.type!==I||K.texture!==le)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(I,le||fe[I]),K.type=I,K.texture=le)}function z(){let I=J[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ye(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ke(I){Ve.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Ve.copy(I))}function be(I){j.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),j.copy(I))}function je(I,le){let q=c.get(le);q===void 0&&(q=new WeakMap,c.set(le,q));let K=q.get(I);K===void 0&&(K=i.getUniformBlockIndex(le,I.name),q.set(I,K))}function Be(I,le){let K=c.get(le).get(I);l.get(le)!==K&&(i.uniformBlockBinding(le,K,I.__bindingPointIndex),l.set(le,K))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,J={},d={},f=new WeakMap,p=[],b=null,v=!1,g=null,m=null,M=null,x=null,y=null,C=null,A=null,P=new qe(0,0,0),L=0,T=!1,S=null,k=null,G=null,B=null,W=null,Ve.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ae,disable:we,bindFramebuffer:Re,drawBuffers:Ie,useProgram:it,setBlending:N,setMaterial:Qt,setFlipSided:Ge,setCullFace:He,setLineWidth:Me,setPolygonOffset:ct,setScissorTest:Ee,activeTexture:E,bindTexture:_,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:ee,texImage2D:ge,texImage3D:Ce,updateUBOMapping:je,uniformBlockBinding:Be,texStorage2D:Ye,texStorage3D:ne,texSubImage2D:$,texSubImage3D:_e,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:ke,viewport:be,reset:dt}}function Gd(i,e,t,n){let s=bv(n);switch(t){case ou:return i*e;case cu:return i*e;case hu:return i*e*2;case uo:return i*e/s.components*s.byteLength;case jc:return i*e/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case $c:return i*e*2/s.components*s.byteLength;case lu:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Yc:return i*e*4/s.components*s.byteLength;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Il:case Ul:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ir:case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uu:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ic:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bv(i){switch(i){case hi:case su:return{byteLength:1,components:1};case Pa:case au:case Oa:return{byteLength:2,components:1};case qc:case Xc:return{byteLength:2,components:4};case Ji:case Wc:case In:return{byteLength:4,components:1};case ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function vv(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(E,_){return p?new OffscreenCanvas(E,_):Nr("canvas")}function v(E,_,z){let Y=1,ee=Ee(E);if((ee.width>z||ee.height>z)&&(Y=z/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let $=Math.floor(Y*ee.width),_e=Math.floor(Y*ee.height);d===void 0&&(d=b($,_e));let ce=_?b($,_e):d;return ce.width=$,ce.height=_e,ce.getContext("2d").drawImage(E,0,0,$,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+_e+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function g(E){return E.generateMipmaps}function m(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(E,_,z,Y,ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=_;if(_===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),_===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),_===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),_===i.RGBA){let _e=ee?fo:Ke.getTransfer(Y);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=_e===ot?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(E,_){let z;return E?_===null||_===Ji||_===Bs?z=i.DEPTH24_STENCIL8:_===In?z=i.DEPTH32F_STENCIL8:_===Pa&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ji||_===Bs?z=i.DEPTH_COMPONENT24:_===In?z=i.DEPTH_COMPONENT32F:_===Pa&&(z=i.DEPTH_COMPONENT16),z}function C(E,_){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Gt&&E.minFilter!==xn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function A(E){let _=E.target;_.removeEventListener("dispose",A),L(_),_.isVideoTexture&&u.delete(_)}function P(E){let _=E.target;_.removeEventListener("dispose",P),S(_)}function L(E){let _=n.get(E);if(_.__webglInit===void 0)return;let z=E.source,Y=f.get(z);if(Y){let ee=Y[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&T(E),Object.keys(Y).length===0&&f.delete(z)}n.remove(E)}function T(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let z=E.source,Y=f.get(z);delete Y[_.__cacheKey],r.memory.textures--}function S(E){let _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let ee=0;ee<_.__webglFramebuffer[Y].length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[Y][ee]);else i.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[Y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=E.textures;for(let Y=0,ee=z.length;Y<ee;Y++){let $=n.get(z[Y]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(z[Y])}n.remove(E)}let k=0;function G(){k=0}function B(){let E=k;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),k+=1,E}function W(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Z(E,_){let z=n.get(E);if(E.isVideoTexture&&Me(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,E,_);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function D(E,_){let z=n.get(E);if(E.version>0&&z.__version!==E.version){j(z,E,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function X(E,_){let z=n.get(E);if(E.version>0&&z.__version!==E.version){j(z,E,_);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function O(E,_){let z=n.get(E);if(E.version>0&&z.__version!==E.version){te(z,E,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let Q={[Ca]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},J={[Gt]:i.NEAREST,[np]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},oe={[rp]:i.NEVER,[up]:i.ALWAYS,[op]:i.LESS,[pu]:i.LEQUAL,[lp]:i.EQUAL,[dp]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function me(E,_){if(_.type===In&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===xn||_.magFilter===zo||_.magFilter===tr||_.magFilter===ri||_.minFilter===xn||_.minFilter===zo||_.minFilter===tr||_.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Q[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Q[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Q[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,J[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,J[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,oe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Gt||_.minFilter!==tr&&_.minFilter!==ri||_.type===In&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ve(E,_){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",A));let Y=_.source,ee=f.get(Y);ee===void 0&&(ee={},f.set(Y,ee));let $=W(_);if($!==E.__cacheKey){ee[$]===void 0&&(ee[$]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,z=!0),ee[$].usedTimes++;let _e=ee[E.__cacheKey];_e!==void 0&&(ee[E.__cacheKey].usedTimes--,_e.usedTimes===0&&T(_)),E.__cacheKey=$,E.__webglTexture=ee[$].texture}return z}function j(E,_,z){let Y=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=i.TEXTURE_3D);let ee=Ve(E,_),$=_.source;t.bindTexture(Y,E.__webglTexture,i.TEXTURE0+z);let _e=n.get($);if($.version!==_e.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);let ce=Ke.getPrimaries(Ke.workingColorSpace),pe=_.colorSpace===Ei?null:Ke.getPrimaries(_.colorSpace),Ye=_.colorSpace===Ei||ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ne=v(_.image,!1,s.maxTextureSize);ne=ct(_,ne);let ge=a.convert(_.format,_.colorSpace),Ce=a.convert(_.type),ke=x(_.internalFormat,ge,Ce,_.colorSpace,_.isVideoTexture);me(Y,_);let be,je=_.mipmaps,Be=_.isVideoTexture!==!0,dt=_e.__version===void 0||ee===!0,I=$.dataReady,le=C(_,ne);if(_.isDepthTexture)ke=y(_.format===zs,_.type),dt&&(Be?t.texStorage2D(i.TEXTURE_2D,1,ke,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,ke,ne.width,ne.height,0,ge,Ce,null));else if(_.isDataTexture)if(je.length>0){Be&&dt&&t.texStorage2D(i.TEXTURE_2D,le,ke,je[0].width,je[0].height);for(let q=0,K=je.length;q<K;q++)be=je[q],Be?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,ge,Ce,be.data):t.texImage2D(i.TEXTURE_2D,q,ke,be.width,be.height,0,ge,Ce,be.data);_.generateMipmaps=!1}else Be?(dt&&t.texStorage2D(i.TEXTURE_2D,le,ke,ne.width,ne.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,ge,Ce,ne.data)):t.texImage2D(i.TEXTURE_2D,0,ke,ne.width,ne.height,0,ge,Ce,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Be&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,ke,je[0].width,je[0].height,ne.depth);for(let q=0,K=je.length;q<K;q++)if(be=je[q],_.format!==un)if(ge!==null)if(Be){if(I)if(_.layerUpdates.size>0){let ue=Gd(be.width,be.height,_.format,_.type);for(let he of _.layerUpdates){let Ue=be.data.subarray(he*ue/be.data.BYTES_PER_ELEMENT,(he+1)*ue/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,he,be.width,be.height,1,ge,Ue)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,be.width,be.height,ne.depth,ge,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,ke,be.width,be.height,ne.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,be.width,be.height,ne.depth,ge,Ce,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,ke,be.width,be.height,ne.depth,0,ge,Ce,be.data)}else{Be&&dt&&t.texStorage2D(i.TEXTURE_2D,le,ke,je[0].width,je[0].height);for(let q=0,K=je.length;q<K;q++)be=je[q],_.format!==un?ge!==null?Be?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,ge,be.data):t.compressedTexImage2D(i.TEXTURE_2D,q,ke,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,ge,Ce,be.data):t.texImage2D(i.TEXTURE_2D,q,ke,be.width,be.height,0,ge,Ce,be.data)}else if(_.isDataArrayTexture)if(Be){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,ke,ne.width,ne.height,ne.depth),I)if(_.layerUpdates.size>0){let q=Gd(ne.width,ne.height,_.format,_.type);for(let K of _.layerUpdates){let ue=ne.data.subarray(K*q/ne.data.BYTES_PER_ELEMENT,(K+1)*q/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ne.width,ne.height,1,ge,Ce,ue)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ce,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,ne.width,ne.height,ne.depth,0,ge,Ce,ne.data);else if(_.isData3DTexture)Be?(dt&&t.texStorage3D(i.TEXTURE_3D,le,ke,ne.width,ne.height,ne.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ce,ne.data)):t.texImage3D(i.TEXTURE_3D,0,ke,ne.width,ne.height,ne.depth,0,ge,Ce,ne.data);else if(_.isFramebufferTexture){if(dt)if(Be)t.texStorage2D(i.TEXTURE_2D,le,ke,ne.width,ne.height);else{let q=ne.width,K=ne.height;for(let ue=0;ue<le;ue++)t.texImage2D(i.TEXTURE_2D,ue,ke,q,K,0,ge,Ce,null),q>>=1,K>>=1}}else if(je.length>0){if(Be&&dt){let q=Ee(je[0]);t.texStorage2D(i.TEXTURE_2D,le,ke,q.width,q.height)}for(let q=0,K=je.length;q<K;q++)be=je[q],Be?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,ge,Ce,be):t.texImage2D(i.TEXTURE_2D,q,ke,ge,Ce,be);_.generateMipmaps=!1}else if(Be){if(dt){let q=Ee(ne);t.texStorage2D(i.TEXTURE_2D,le,ke,q.width,q.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ce,ne)}else t.texImage2D(i.TEXTURE_2D,0,ke,ge,Ce,ne);g(_)&&m(Y),_e.__version=$.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function te(E,_,z){if(_.image.length!==6)return;let Y=Ve(E,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let $=n.get(ee);if(ee.version!==$.__version||Y===!0){t.activeTexture(i.TEXTURE0+z);let _e=Ke.getPrimaries(Ke.workingColorSpace),ce=_.colorSpace===Ei?null:Ke.getPrimaries(_.colorSpace),pe=_.colorSpace===Ei||_e===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Ye=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,ge=[];for(let K=0;K<6;K++)!Ye&&!ne?ge[K]=v(_.image[K],!0,s.maxCubemapSize):ge[K]=ne?_.image[K].image:_.image[K],ge[K]=ct(_,ge[K]);let Ce=ge[0],ke=a.convert(_.format,_.colorSpace),be=a.convert(_.type),je=x(_.internalFormat,ke,be,_.colorSpace),Be=_.isVideoTexture!==!0,dt=$.__version===void 0||Y===!0,I=ee.dataReady,le=C(_,Ce);me(i.TEXTURE_CUBE_MAP,_);let q;if(Ye){Be&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,je,Ce.width,Ce.height);for(let K=0;K<6;K++){q=ge[K].mipmaps;for(let ue=0;ue<q.length;ue++){let he=q[ue];_.format!==un?ke!==null?Be?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,he.width,he.height,ke,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,je,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,he.width,he.height,ke,be,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,je,he.width,he.height,0,ke,be,he.data)}}}else{if(q=_.mipmaps,Be&&dt){q.length>0&&le++;let K=Ee(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,je,K.width,K.height)}for(let K=0;K<6;K++)if(ne){Be?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge[K].width,ge[K].height,ke,be,ge[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,je,ge[K].width,ge[K].height,0,ke,be,ge[K].data);for(let ue=0;ue<q.length;ue++){let Ue=q[ue].image[K].image;Be?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,Ue.width,Ue.height,ke,be,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,je,Ue.width,Ue.height,0,ke,be,Ue.data)}}else{Be?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ke,be,ge[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,je,ke,be,ge[K]);for(let ue=0;ue<q.length;ue++){let he=q[ue];Be?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,ke,be,he.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,je,ke,be,he.image[K])}}}g(_)&&m(i.TEXTURE_CUBE_MAP),$.__version=ee.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function fe(E,_,z,Y,ee,$){let _e=a.convert(z.format,z.colorSpace),ce=a.convert(z.type),pe=x(z.internalFormat,_e,ce,z.colorSpace),Ye=n.get(_),ne=n.get(z);if(ne.__renderTarget=_,!Ye.__hasExternalTextures){let ge=Math.max(1,_.width>>$),Ce=Math.max(1,_.height>>$);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,pe,ge,Ce,_.depth,0,_e,ce,null):t.texImage2D(ee,$,pe,ge,Ce,0,_e,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),He(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ee,ne.__webglTexture,0,Ge(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ee,ne.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(E,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let Y=_.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,$=y(_.stencilBuffer,ee),_e=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=Ge(_);He(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,$,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,$,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,$,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,E)}else{let Y=_.textures;for(let ee=0;ee<Y.length;ee++){let $=Y[ee],_e=a.convert($.format,$.colorSpace),ce=a.convert($.type),pe=x($.internalFormat,_e,ce,$.colorSpace),Ye=Ge(_);z&&He(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,pe,_.width,_.height):He(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye,pe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,pe,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let ee=Y.__webglTexture,$=Ge(_);if(_.depthTexture.format===Is)He(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(_.depthTexture.format===zs)He(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Re(E){let _=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=Y}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");we(_.__webglFramebuffer,E)}else if(z){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=i.createRenderbuffer(),ae(_.__webglDepthbuffer[Y],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ae(_.__webglDepthbuffer,E,!1);else{let Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(E,_,z){let Y=n.get(E);_!==void 0&&fe(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Re(E)}function it(E){let _=E.texture,z=n.get(E),Y=n.get(_);E.addEventListener("dispose",P);let ee=E.textures,$=E.isWebGLCubeRenderTarget===!0,_e=ee.length>1;if(_e||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=_.version,r.memory.textures++),$){z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[ce]=[];for(let pe=0;pe<_.mipmaps.length;pe++)z.__webglFramebuffer[ce][pe]=i.createFramebuffer()}else z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let ce=0;ce<_.mipmaps.length;ce++)z.__webglFramebuffer[ce]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ce=0,pe=ee.length;ce<pe;ce++){let Ye=n.get(ee[ce]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),r.memory.textures++)}if(E.samples>0&&He(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ce=0;ce<ee.length;ce++){let pe=ee[ce];z.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);let Ye=a.convert(pe.format,pe.colorSpace),ne=a.convert(pe.type),ge=x(pe.internalFormat,Ye,ne,pe.colorSpace,E.isXRRenderTarget===!0),Ce=Ge(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ge,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,z.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),me(i.TEXTURE_CUBE_MAP,_);for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0)for(let pe=0;pe<_.mipmaps.length;pe++)fe(z.__webglFramebuffer[ce][pe],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else fe(z.__webglFramebuffer[ce],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(_)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ce=0,pe=ee.length;ce<pe;ce++){let Ye=ee[ce],ne=n.get(Ye);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),me(i.TEXTURE_2D,Ye),fe(z.__webglFramebuffer,E,Ye,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),g(Ye)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),me(ce,_),_.mipmaps&&_.mipmaps.length>0)for(let pe=0;pe<_.mipmaps.length;pe++)fe(z.__webglFramebuffer[pe],E,_,i.COLOR_ATTACHMENT0,ce,pe);else fe(z.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,ce,0);g(_)&&m(ce),t.unbindTexture()}E.depthBuffer&&Re(E)}function We(E){let _=E.textures;for(let z=0,Y=_.length;z<Y;z++){let ee=_[z];if(g(ee)){let $=M(E),_e=n.get(ee).__webglTexture;t.bindTexture($,_e),m($),t.unbindTexture()}}}let pt=[],N=[];function Qt(E){if(E.samples>0){if(He(E)===!1){let _=E.textures,z=E.width,Y=E.height,ee=i.COLOR_BUFFER_BIT,$=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(E),ce=_.length>1;if(ce)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let Ye=n.get(_[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,ee,i.NEAREST),l===!0&&(pt.length=0,N.length=0,pt.push(i.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(pt.push($),N.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let Ye=n.get(_[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ge(E){return Math.min(s.maxSamples,E.samples)}function He(E){let _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Me(E){let _=r.render.frame;u.get(E)!==_&&(u.set(E,_),E.update())}function ct(E,_){let z=E.colorSpace,Y=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==js&&z!==Ei&&(Ke.getTransfer(z)===ot?(Y!==un||ee!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function Ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=Z,this.setTexture2DArray=D,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=Ie,this.setupRenderTarget=it,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=He}function xv(i,e){function t(n,s=Ei){let a,r=Ke.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.BYTE;if(n===au)return i.SHORT;if(n===Pa)return i.UNSIGNED_SHORT;if(n===Wc)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Oa)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===lu)return i.RGB;if(n===un)return i.RGBA;if(n===cu)return i.LUMINANCE;if(n===hu)return i.LUMINANCE_ALPHA;if(n===Is)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===uo)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===du)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Yc)return i.RGBA_INTEGER;if(n===Cr||n===Pr||n===kr||n===Lr)if(r===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Cr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Cr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Dl||n===Ul||n===Fl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Il)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ol||n===Bl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Nl||n===Ol)return r===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Bl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===jl||n===$l||n===Yl||n===Kl||n===Jl||n===Zl||n===Ql)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===zl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ir||n===ec||n===tc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Ir)return r===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===nc||n===ic||n===sc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ir)return a.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Gn=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yv={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,b=.005;c.inputState.pinching&&f>p+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new nn,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:_v,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends di{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,b=null,v=new yc,g=t.getContextAttributes(),m=null,M=null,x=[],y=[],C=new se,A=null,P=new Ht;P.viewport=new tt;let L=new Ht;L.viewport=new tt;let T=[P,L],S=new xc,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=x[j];return te===void 0&&(te=new Ea,x[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=x[j];return te===void 0&&(te=new Ea,x[j]=te),te.getGripSpace()},this.getHand=function(j){let te=x[j];return te===void 0&&(te=new Ea,x[j]=te),te.getHandSpace()};function B(j){let te=y.indexOf(j.inputSource);if(te===-1)return;let fe=x[te];fe!==void 0&&(fe.update(j.inputSource,j.frame,c||r),fe.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<x.length;j++){let te=y[j];te!==null&&(y[j]=null,x[j].disconnect(te))}k=null,G=null,v.reset(),e.setRenderTarget(m),p=null,f=null,d=null,s=null,M=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Dn(p.framebufferWidth,p.framebufferHeight,{format:un,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let te=null,fe=null,ae=null;g.depth&&(ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=g.stencil?zs:Is,fe=g.stencil?Bs:Ji);let we={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:a};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Dn(f.textureWidth,f.textureHeight,{format:un,type:hi,depthTexture:new Xr(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(j){for(let te=0;te<j.removed.length;te++){let fe=j.removed[te],ae=y.indexOf(fe);ae>=0&&(y[ae]=null,x[ae].disconnect(fe))}for(let te=0;te<j.added.length;te++){let fe=j.added[te],ae=y.indexOf(fe);if(ae===-1){for(let Re=0;Re<x.length;Re++)if(Re>=y.length){y.push(fe),ae=Re;break}else if(y[Re]===null){y[Re]=fe,ae=Re;break}if(ae===-1)break}let we=x[ae];we&&we.connect(fe)}}let D=new R,X=new R;function O(j,te,fe){D.setFromMatrixPosition(te.matrixWorld),X.setFromMatrixPosition(fe.matrixWorld);let ae=D.distanceTo(X),we=te.projectionMatrix.elements,Re=fe.projectionMatrix.elements,Ie=we[14]/(we[10]-1),it=we[14]/(we[10]+1),We=(we[9]+1)/we[5],pt=(we[9]-1)/we[5],N=(we[8]-1)/we[0],Qt=(Re[8]+1)/Re[0],Ge=Ie*N,He=Ie*Qt,Me=ae/(-N+Qt),ct=Me*-N;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ct),j.translateZ(Me),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),we[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ee=Ie+Me,E=it+Me,_=Ge-ct,z=He+(ae-ct),Y=We*it/E*Ee,ee=pt*it/E*Ee;j.projectionMatrix.makePerspective(_,z,Y,ee,Ee,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Q(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let te=j.near,fe=j.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),S.near=L.near=P.near=te,S.far=L.far=P.far=fe,(k!==S.near||G!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),k=S.near,G=S.far),P.layers.mask=j.layers.mask|2,L.layers.mask=j.layers.mask|4,S.layers.mask=P.layers.mask|L.layers.mask;let ae=j.parent,we=S.cameras;Q(S,ae);for(let Re=0;Re<we.length;Re++)Q(we[Re],ae);we.length===2?O(S,P,L):S.projectionMatrix.copy(P.projectionMatrix),J(j,S,ae)};function J(j,te,fe){fe===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ka*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let oe=null;function me(j,te){if(u=te.getViewerPose(c||r),b=te,u!==null){let fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ae=!1;fe.length!==S.cameras.length&&(S.cameras.length=0,ae=!0);for(let Re=0;Re<fe.length;Re++){let Ie=fe[Re],it=null;if(p!==null)it=p.getViewport(Ie);else{let pt=d.getViewSubImage(f,Ie);it=pt.viewport,Re===0&&(e.setRenderTargetTextures(M,pt.colorTexture,f.ignoreDepthValues?void 0:pt.depthStencilTexture),e.setRenderTarget(M))}let We=T[Re];We===void 0&&(We=new Ht,We.layers.enable(Re),We.viewport=new tt,T[Re]=We),We.matrix.fromArray(Ie.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ie.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(it.x,it.y,it.width,it.height),Re===0&&(S.matrix.copy(We.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ae===!0&&S.cameras.push(We)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let Re=d.getDepthInformation(fe[0]);Re&&Re.isValid&&Re.texture&&v.init(e,Re,s.renderState)}}for(let fe=0;fe<x.length;fe++){let ae=y[fe],we=x[fe];ae!==null&&we!==void 0&&we.update(ae,te,c||r)}oe&&oe(j,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),b=null}let Ve=new xu;Ve.setAnimationLoop(me),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},Xi=new yn,wv=new ht;function Mv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,vu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),d(g,m)):m.isMeshPhongMaterial?(a(g,m),u(g,m)):m.isMeshStandardMaterial?(a(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,y)):m.isMeshMatcapMaterial?(a(g,m),b(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Vt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Vt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),x=M.envMap,y=M.envMapRotation;x&&(g.envMap.value=x,Xi.copy(y),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),g.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(Xi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,e,t,n){let s={},a={},r=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){let y=x.program;n.uniformBlockBinding(M,y)}function c(M,x){let y=s[M.id];y===void 0&&(b(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",g));let C=x.program;n.updateUBOMapping(M,C);let A=e.render.frame;a[M.id]!==A&&(f(M),a[M.id]=A)}function u(M){let x=d();M.__bindingPointIndex=x;let y=i.createBuffer(),C=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function d(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let x=s[M.id],y=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,P=y.length;A<P;A++){let L=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,S=L.length;T<S;T++){let k=L[T];if(p(k,A,T,C)===!0){let G=k.__offset,B=Array.isArray(k.value)?k.value:[k.value],W=0;for(let Z=0;Z<B.length;Z++){let D=B[Z],X=v(D);typeof D=="number"||typeof D=="boolean"?(k.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,G+W,k.__data)):D.isMatrix3?(k.__data[0]=D.elements[0],k.__data[1]=D.elements[1],k.__data[2]=D.elements[2],k.__data[3]=0,k.__data[4]=D.elements[3],k.__data[5]=D.elements[4],k.__data[6]=D.elements[5],k.__data[7]=0,k.__data[8]=D.elements[6],k.__data[9]=D.elements[7],k.__data[10]=D.elements[8],k.__data[11]=0):(D.toArray(k.__data,W),W+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,x,y,C){let A=M.value,P=x+"_"+y;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:C[P]=A.clone(),!0;{let L=C[P];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return C[P]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function b(M){let x=M.uniforms,y=0,C=16;for(let P=0,L=x.length;P<L;P++){let T=Array.isArray(x[P])?x[P]:[x[P]];for(let S=0,k=T.length;S<k;S++){let G=T[S],B=Array.isArray(G.value)?G.value:[G.value];for(let W=0,Z=B.length;W<Z;W++){let D=B[W],X=v(D),O=y%C,Q=O%X.boundary,J=O+Q;y+=Q,J!==0&&C-J<X.storage&&(y+=C-J),G.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=X.storage}}}let A=y%C;return A>0&&(y+=C-A),M.__size=y,M.__cache={},this}function v(M){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){let x=M.target;x.removeEventListener("dispose",g);let y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:l,update:c,dispose:m}}var jr=class{constructor(e={}){let{canvas:t=Cp(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let b=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Ri,this.toneMappingExposure=1;let y=this,C=!1,A=0,P=0,L=null,T=-1,S=null,k=new tt,G=new tt,B=null,W=new qe(0),Z=0,D=t.width,X=t.height,O=1,Q=null,J=null,oe=new tt(0,0,D,X),me=new tt(0,0,D,X),Ve=!1,j=new Ia,te=!1,fe=!1,ae=new ht,we=new ht,Re=new R,Ie=new tt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function pt(){return L===null?O:1}let N=n;function Qt(w,U){return t.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",he,!1),N===null){let U="webgl2";if(N=Qt(U,w),N===null)throw Qt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ge,He,Me,ct,Ee,E,_,z,Y,ee,$,_e,ce,pe,Ye,ne,ge,Ce,ke,be,je,Be,dt,I;function le(){Ge=new Hb(N),Ge.init(),Be=new xv(N,Ge),He=new Ub(N,Ge,e,Be),Me=new gv(N,Ge),He.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),ct=new Wb(N),Ee=new iv,E=new vv(N,Ge,Me,Ee,He,Be,ct),_=new Nb(y),z=new zb(y),Y=new Jp(N),dt=new Ib(N,Y),ee=new Vb(N,Y,ct,dt),$=new Xb(N,ee,Y,ct),ke=new qb(N,He,E),ne=new Fb(Ee),_e=new nv(y,_,z,Ge,He,dt,ne),ce=new Mv(y,Ee),pe=new av,Ye=new dv(Ge),Ce=new Lb(y,_,z,Me,$,p,l),ge=new pv(y,$,He),I=new Tv(N,ct,He,Me),be=new Db(N,Ge,ct),je=new Gb(N,Ge,ct),ct.programs=_e.programs,y.capabilities=He,y.extensions=Ge,y.properties=Ee,y.renderLists=pe,y.shadowMap=ge,y.state=Me,y.info=ct}le();let q=new _c(y,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(D,X,!1))},this.getSize=function(w){return w.set(D,X)},this.setSize=function(w,U,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,X=U,t.width=Math.floor(w*O),t.height=Math.floor(U*O),H===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(D*O,X*O).floor()},this.setDrawingBufferSize=function(w,U,H){D=w,X=U,O=H,t.width=Math.floor(w*H),t.height=Math.floor(U*H),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(k)},this.getViewport=function(w){return w.copy(oe)},this.setViewport=function(w,U,H,V){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,U,H,V),Me.viewport(k.copy(oe).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(me)},this.setScissor=function(w,U,H,V){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,U,H,V),Me.scissor(G.copy(me).multiplyScalar(O).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(w){Me.setScissorTest(Ve=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){J=w},this.getClearColor=function(w){return w.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(w=!0,U=!0,H=!0){let V=0;if(w){let F=!1;if(L!==null){let ie=L.texture.format;F=ie===Yc||ie===$c||ie===jc}if(F){let ie=L.texture.type,de=ie===hi||ie===Ji||ie===Pa||ie===Bs||ie===qc||ie===Xc,ve=Ce.getClearColor(),xe=Ce.getClearAlpha(),Le=ve.r,Fe=ve.g,ye=ve.b;de?(b[0]=Le,b[1]=Fe,b[2]=ye,b[3]=xe,N.clearBufferuiv(N.COLOR,0,b)):(v[0]=Le,v[1]=Fe,v[2]=ye,v[3]=xe,N.clearBufferiv(N.COLOR,0,v))}else V|=N.COLOR_BUFFER_BIT}U&&(V|=N.DEPTH_BUFFER_BIT),H&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),Ye.dispose(),Ee.dispose(),_.dispose(),z.dispose(),$.dispose(),dt.dispose(),I.dispose(),_e.dispose(),q.dispose(),q.removeEventListener("sessionstart",Nh),q.removeEventListener("sessionend",Oh),zi.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=ct.autoReset,U=ge.enabled,H=ge.autoUpdate,V=ge.needsUpdate,F=ge.type;le(),ct.autoReset=w,ge.enabled=U,ge.autoUpdate=H,ge.needsUpdate=V,ge.type=F}function he(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ue(w){let U=w.target;U.removeEventListener("dispose",Ue),wt(U)}function wt(w){Ot(w),Ee.remove(w)}function Ot(w){let U=Ee.get(w).programs;U!==void 0&&(U.forEach(function(H){_e.releaseProgram(H)}),w.isShaderMaterial&&_e.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,H,V,F,ie){U===null&&(U=it);let de=F.isMesh&&F.matrixWorld.determinant()<0,ve=Mf(w,U,H,V,F);Me.setMaterial(V,de);let xe=H.index,Le=1;if(V.wireframe===!0){if(xe=ee.getWireframeAttribute(H),xe===void 0)return;Le=2}let Fe=H.drawRange,ye=H.attributes.position,Ze=Fe.start*Le,ut=(Fe.start+Fe.count)*Le;ie!==null&&(Ze=Math.max(Ze,ie.start*Le),ut=Math.min(ut,(ie.start+ie.count)*Le)),xe!==null?(Ze=Math.max(Ze,0),ut=Math.min(ut,xe.count)):ye!=null&&(Ze=Math.max(Ze,0),ut=Math.min(ut,ye.count));let mt=ut-Ze;if(mt<0||mt===1/0)return;dt.setup(F,V,ve,H,xe);let en,Qe=be;if(xe!==null&&(en=Y.get(xe),Qe=je,Qe.setIndex(en)),F.isMesh)V.wireframe===!0?(Me.setLineWidth(V.wireframeLinewidth*pt()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(F.isLine){let Se=V.linewidth;Se===void 0&&(Se=1),Me.setLineWidth(Se*pt()),F.isLineSegments?Qe.setMode(N.LINES):F.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else F.isPoints?Qe.setMode(N.POINTS):F.isSprite&&Qe.setMode(N.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Se=F._multiDrawStarts,Zn=F._multiDrawCounts,et=F._multiDrawCount,An=xe?Y.get(xe).bytesPerElement:1,us=Ee.get(V).currentProgram.getUniforms();for(let cn=0;cn<et;cn++)us.setValue(N,"_gl_DrawID",cn),Qe.render(Se[cn]/An,Zn[cn])}else if(F.isInstancedMesh)Qe.renderInstances(Ze,mt,F.count);else if(H.isInstancedBufferGeometry){let Se=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Zn=Math.min(H.instanceCount,Se);Qe.renderInstances(Ze,mt,Zn)}else Qe.render(Ze,mt)};function st(w,U,H){w.transparent===!0&&w.side===ai&&w.forceSinglePass===!1?(w.side=Vt,w.needsUpdate=!0,er(w,U,H),w.side=Ci,w.needsUpdate=!0,er(w,U,H),w.side=ai):er(w,U,H)}this.compile=function(w,U,H=null){H===null&&(H=w),m=Ye.get(H),m.init(U),x.push(m),H.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),w!==H&&w.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ie=F.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let ve=ie[de];st(ve,H,F),V.add(ve)}else st(ie,H,F),V.add(ie)}),x.pop(),m=null,V},this.compileAsync=function(w,U,H=null){let V=this.compile(w,U,H);return new Promise(F=>{function ie(){if(V.forEach(function(de){Ee.get(de).currentProgram.isReady()&&V.delete(de)}),V.size===0){F(w);return}setTimeout(ie,10)}Ge.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let En=null;function Jn(w){En&&En(w)}function Nh(){zi.stop()}function Oh(){zi.start()}let zi=new xu;zi.setAnimationLoop(Jn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(w){En=w,q.setAnimationLoop(w),w===null?zi.stop():zi.start()},q.addEventListener("sessionstart",Nh),q.addEventListener("sessionend",Oh),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,L),m=Ye.get(w,x.length),m.init(U),x.push(m),we.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(we),fe=this.localClippingEnabled,te=ne.init(this.clippingPlanes,fe),g=pe.get(w,M.length),g.init(),M.push(g),q.enabled===!0&&q.isPresenting===!0){let ie=y.xr.getDepthSensingMesh();ie!==null&&Bo(ie,U,-1/0,y.sortObjects)}Bo(w,U,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,J),We=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,We&&Ce.addToRenderList(g,w),this.info.render.frame++,te===!0&&ne.beginShadows();let H=m.state.shadowsArray;ge.render(H,w,U),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,F=g.transmissive;if(m.setupLights(),U.isArrayCamera){let ie=U.cameras;if(F.length>0)for(let de=0,ve=ie.length;de<ve;de++){let xe=ie[de];zh(V,F,w,xe)}We&&Ce.render(w);for(let de=0,ve=ie.length;de<ve;de++){let xe=ie[de];Bh(g,w,xe,xe.viewport)}}else F.length>0&&zh(V,F,w,U),We&&Ce.render(w),Bh(g,w,U);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(y,w,U),dt.resetDefaultState(),T=-1,S=null,x.pop(),x.length>0?(m=x[x.length-1],te===!0&&ne.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Bo(w,U,H,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){V&&Ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(we);let de=$.update(w),ve=w.material;ve.visible&&g.push(w,de,ve,H,Ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){let de=$.update(w),ve=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ie.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ie.copy(de.boundingSphere.center)),Ie.applyMatrix4(w.matrixWorld).applyMatrix4(we)),Array.isArray(ve)){let xe=de.groups;for(let Le=0,Fe=xe.length;Le<Fe;Le++){let ye=xe[Le],Ze=ve[ye.materialIndex];Ze&&Ze.visible&&g.push(w,de,Ze,H,Ie.z,ye)}}else ve.visible&&g.push(w,de,ve,H,Ie.z,null)}}let ie=w.children;for(let de=0,ve=ie.length;de<ve;de++)Bo(ie[de],U,H,V)}function Bh(w,U,H,V){let F=w.opaque,ie=w.transmissive,de=w.transparent;m.setupLightsView(H),te===!0&&ne.setGlobalState(y.clippingPlanes,H),V&&Me.viewport(k.copy(V)),F.length>0&&Qa(F,U,H),ie.length>0&&Qa(ie,U,H),de.length>0&&Qa(de,U,H),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function zh(w,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Dn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Oa:hi,minFilter:ri,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ie=m.state.transmissionRenderTarget[V.id],de=V.viewport||k;ie.setSize(de.z,de.w);let ve=y.getRenderTarget();y.setRenderTarget(ie),y.getClearColor(W),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),We&&Ce.render(H);let xe=y.toneMapping;y.toneMapping=Ri;let Le=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),te===!0&&ne.setGlobalState(y.clippingPlanes,V),Qa(w,H,V),E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ye=0,Ze=U.length;ye<Ze;ye++){let ut=U[ye],mt=ut.object,en=ut.geometry,Qe=ut.material,Se=ut.group;if(Qe.side===ai&&mt.layers.test(V.layers)){let Zn=Qe.side;Qe.side=Vt,Qe.needsUpdate=!0,Hh(mt,H,V,en,Qe,Se),Qe.side=Zn,Qe.needsUpdate=!0,Fe=!0}}Fe===!0&&(E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie))}y.setRenderTarget(ve),y.setClearColor(W,Z),Le!==void 0&&(V.viewport=Le),y.toneMapping=xe}function Qa(w,U,H){let V=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ie=w.length;F<ie;F++){let de=w[F],ve=de.object,xe=de.geometry,Le=V===null?de.material:V,Fe=de.group;ve.layers.test(H.layers)&&Hh(ve,U,H,xe,Le,Fe)}}function Hh(w,U,H,V,F,ie){w.onBeforeRender(y,U,H,V,F,ie),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(y,U,H,V,w,ie),F.transparent===!0&&F.side===ai&&F.forceSinglePass===!1?(F.side=Vt,F.needsUpdate=!0,y.renderBufferDirect(H,U,V,F,w,ie),F.side=Ci,F.needsUpdate=!0,y.renderBufferDirect(H,U,V,F,w,ie),F.side=ai):y.renderBufferDirect(H,U,V,F,w,ie),w.onAfterRender(y,U,H,V,F,ie)}function er(w,U,H){U.isScene!==!0&&(U=it);let V=Ee.get(w),F=m.state.lights,ie=m.state.shadowsArray,de=F.state.version,ve=_e.getParameters(w,F.state,ie,U,H),xe=_e.getProgramCacheKey(ve),Le=V.programs;V.environment=w.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(w.isMeshStandardMaterial?z:_).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",Ue),Le=new Map,V.programs=Le);let Fe=Le.get(xe);if(Fe!==void 0){if(V.currentProgram===Fe&&V.lightsStateVersion===de)return Gh(w,ve),Fe}else ve.uniforms=_e.getUniforms(w),w.onBeforeCompile(ve,y),Fe=_e.acquireProgram(ve,xe),Le.set(xe,Fe),V.uniforms=ve.uniforms;let ye=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ye.clippingPlanes=ne.uniform),Gh(w,ve),V.needsLights=Ef(w),V.lightsStateVersion=de,V.needsLights&&(ye.ambientLightColor.value=F.state.ambient,ye.lightProbe.value=F.state.probe,ye.directionalLights.value=F.state.directional,ye.directionalLightShadows.value=F.state.directionalShadow,ye.spotLights.value=F.state.spot,ye.spotLightShadows.value=F.state.spotShadow,ye.rectAreaLights.value=F.state.rectArea,ye.ltc_1.value=F.state.rectAreaLTC1,ye.ltc_2.value=F.state.rectAreaLTC2,ye.pointLights.value=F.state.point,ye.pointLightShadows.value=F.state.pointShadow,ye.hemisphereLights.value=F.state.hemi,ye.directionalShadowMap.value=F.state.directionalShadowMap,ye.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ye.spotShadowMap.value=F.state.spotShadowMap,ye.spotLightMatrix.value=F.state.spotLightMatrix,ye.spotLightMap.value=F.state.spotLightMap,ye.pointShadowMap.value=F.state.pointShadowMap,ye.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Fe,V.uniformsList=null,Fe}function Vh(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Us.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Gh(w,U){let H=Ee.get(w);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Mf(w,U,H,V,F){U.isScene!==!0&&(U=it),E.resetTextureUnits();let ie=U.fog,de=V.isMeshStandardMaterial?U.environment:null,ve=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:js,xe=(V.isMeshStandardMaterial?z:_).get(V.envMap||de),Le=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Fe=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ye=!!H.morphAttributes.position,Ze=!!H.morphAttributes.normal,ut=!!H.morphAttributes.color,mt=Ri;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(mt=y.toneMapping);let en=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qe=en!==void 0?en.length:0,Se=Ee.get(V),Zn=m.state.lights;if(te===!0&&(fe===!0||w!==S)){let bn=w===S&&V.id===T;ne.setState(V,w,bn)}let et=!1;V.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Zn.state.version||Se.outputColorSpace!==ve||F.isBatchedMesh&&Se.batching===!1||!F.isBatchedMesh&&Se.batching===!0||F.isBatchedMesh&&Se.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Se.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Se.instancing===!1||!F.isInstancedMesh&&Se.instancing===!0||F.isSkinnedMesh&&Se.skinning===!1||!F.isSkinnedMesh&&Se.skinning===!0||F.isInstancedMesh&&Se.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Se.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Se.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Se.instancingMorph===!1&&F.morphTexture!==null||Se.envMap!==xe||V.fog===!0&&Se.fog!==ie||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==ne.numPlanes||Se.numIntersection!==ne.numIntersection)||Se.vertexAlphas!==Le||Se.vertexTangents!==Fe||Se.morphTargets!==ye||Se.morphNormals!==Ze||Se.morphColors!==ut||Se.toneMapping!==mt||Se.morphTargetsCount!==Qe)&&(et=!0):(et=!0,Se.__version=V.version);let An=Se.currentProgram;et===!0&&(An=er(V,U,F));let us=!1,cn=!1,da=!1,gt=An.getUniforms(),Hn=Se.uniforms;if(Me.useProgram(An.program)&&(us=!0,cn=!0,da=!0),V.id!==T&&(T=V.id,cn=!0),us||S!==w){Me.buffers.depth.getReversed()?(ae.copy(w.projectionMatrix),kp(ae),Lp(ae),gt.setValue(N,"projectionMatrix",ae)):gt.setValue(N,"projectionMatrix",w.projectionMatrix),gt.setValue(N,"viewMatrix",w.matrixWorldInverse);let vi=gt.map.cameraPosition;vi!==void 0&&vi.setValue(N,Re.setFromMatrixPosition(w.matrixWorld)),He.logarithmicDepthBuffer&&gt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,cn=!0,da=!0)}if(F.isSkinnedMesh){gt.setOptional(N,F,"bindMatrix"),gt.setOptional(N,F,"bindMatrixInverse");let bn=F.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),gt.setValue(N,"boneTexture",bn.boneTexture,E))}F.isBatchedMesh&&(gt.setOptional(N,F,"batchingTexture"),gt.setValue(N,"batchingTexture",F._matricesTexture,E),gt.setOptional(N,F,"batchingIdTexture"),gt.setValue(N,"batchingIdTexture",F._indirectTexture,E),gt.setOptional(N,F,"batchingColorTexture"),F._colorsTexture!==null&&gt.setValue(N,"batchingColorTexture",F._colorsTexture,E));let ua=H.morphAttributes;if((ua.position!==void 0||ua.normal!==void 0||ua.color!==void 0)&&ke.update(F,H,An),(cn||Se.receiveShadow!==F.receiveShadow)&&(Se.receiveShadow=F.receiveShadow,gt.setValue(N,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Hn.envMap.value=xe,Hn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(Hn.envMapIntensity.value=U.environmentIntensity),cn&&(gt.setValue(N,"toneMappingExposure",y.toneMappingExposure),Se.needsLights&&Tf(Hn,da),ie&&V.fog===!0&&ce.refreshFogUniforms(Hn,ie),ce.refreshMaterialUniforms(Hn,V,O,X,m.state.transmissionRenderTarget[w.id]),Us.upload(N,Vh(Se),Hn,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Us.upload(N,Vh(Se),Hn,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(N,"center",F.center),gt.setValue(N,"modelViewMatrix",F.modelViewMatrix),gt.setValue(N,"normalMatrix",F.normalMatrix),gt.setValue(N,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let bn=V.uniformsGroups;for(let vi=0,xi=bn.length;vi<xi;vi++){let Wh=bn[vi];I.update(Wh,An),I.bind(Wh,An)}}return An}function Tf(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Ef(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,U,H){Ee.get(w.texture).__webglTexture=U,Ee.get(w.depthTexture).__webglTexture=H;let V=Ee.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let H=Ee.get(w);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,H=0){L=w,A=U,P=H;let V=!0,F=null,ie=!1,de=!1;if(w){let xe=Ee.get(w);if(xe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(xe.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(xe.__hasExternalTextures)E.rebindTextures(w,Ee.get(w.texture).__webglTexture,Ee.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ye=w.depthTexture;if(xe.__boundDepthTexture!==ye){if(ye!==null&&Ee.has(ye)&&(w.width!==ye.image.width||w.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);let Fe=Ee.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?F=Fe[U][H]:F=Fe[U],ie=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?F=Ee.get(w).__webglMultisampledFramebuffer:Array.isArray(Fe)?F=Fe[H]:F=Fe,k.copy(w.viewport),G.copy(w.scissor),B=w.scissorTest}else k.copy(oe).multiplyScalar(O).floor(),G.copy(me).multiplyScalar(O).floor(),B=Ve;if(Me.bindFramebuffer(N.FRAMEBUFFER,F)&&V&&Me.drawBuffers(w,F),Me.viewport(k),Me.scissor(G),Me.setScissorTest(B),ie){let xe=Ee.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,H)}else if(de){let xe=Ee.get(w.texture),Le=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.__webglTexture,H||0,Le)}T=-1},this.readRenderTargetPixels=function(w,U,H,V,F,ie,de){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){Me.bindFramebuffer(N.FRAMEBUFFER,ve);try{let xe=w.texture,Le=xe.format,Fe=xe.type;if(!He.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&H>=0&&H<=w.height-F&&N.readPixels(U,H,V,F,Be.convert(Le),Be.convert(Fe),ie)}finally{let xe=L!==null?Ee.get(L).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(w,U,H,V,F,ie,de){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){let xe=w.texture,Le=xe.format,Fe=xe.type;if(!He.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-V&&H>=0&&H<=w.height-F){Me.bindFramebuffer(N.FRAMEBUFFER,ve);let ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),N.readPixels(U,H,V,F,Be.convert(Le),Be.convert(Fe),0);let Ze=L!==null?Ee.get(L).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,Ze);let ut=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Pp(N,ut,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie),N.deleteBuffer(ye),N.deleteSync(ut),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,H=0){w.isTexture!==!0&&(Sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),F=Math.floor(w.image.width*V),ie=Math.floor(w.image.height*V),de=U!==null?U.x:0,ve=U!==null?U.y:0;E.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,de,ve,F,ie),Me.unbindTexture()},this.copyTextureToTexture=function(w,U,H=null,V=null,F=0){w.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],U=arguments[2],F=arguments[3]||0,H=null);let ie,de,ve,xe,Le,Fe,ye,Ze,ut,mt=w.isCompressedTexture?w.mipmaps[F]:w.image;H!==null?(ie=H.max.x-H.min.x,de=H.max.y-H.min.y,ve=H.isBox3?H.max.z-H.min.z:1,xe=H.min.x,Le=H.min.y,Fe=H.isBox3?H.min.z:0):(ie=mt.width,de=mt.height,ve=mt.depth||1,xe=0,Le=0,Fe=0),V!==null?(ye=V.x,Ze=V.y,ut=V.z):(ye=0,Ze=0,ut=0);let en=Be.convert(U.format),Qe=Be.convert(U.type),Se;U.isData3DTexture?(E.setTexture3D(U,0),Se=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Se=N.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Se=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let Zn=N.getParameter(N.UNPACK_ROW_LENGTH),et=N.getParameter(N.UNPACK_IMAGE_HEIGHT),An=N.getParameter(N.UNPACK_SKIP_PIXELS),us=N.getParameter(N.UNPACK_SKIP_ROWS),cn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Le),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fe);let da=w.isDataArrayTexture||w.isData3DTexture,gt=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Hn=Ee.get(w),ua=Ee.get(U),bn=Ee.get(Hn.__renderTarget),vi=Ee.get(ua.__renderTarget);Me.bindFramebuffer(N.READ_FRAMEBUFFER,bn.__webglFramebuffer),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let xi=0;xi<ve;xi++)da&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(w).__webglTexture,F,Fe+xi),w.isDepthTexture?(gt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,F,ut+xi),N.blitFramebuffer(xe,Le,ie,de,ye,Ze,ie,de,N.DEPTH_BUFFER_BIT,N.NEAREST)):gt?N.copyTexSubImage3D(Se,F,ye,Ze,ut+xi,xe,Le,ie,de):N.copyTexSubImage2D(Se,F,ye,Ze,ut+xi,xe,Le,ie,de);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else gt?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Se,F,ye,Ze,ut,ie,de,ve,en,Qe,mt.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Se,F,ye,Ze,ut,ie,de,ve,en,mt.data):N.texSubImage3D(Se,F,ye,Ze,ut,ie,de,ve,en,Qe,mt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,F,ye,Ze,ie,de,en,Qe,mt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,F,ye,Ze,mt.width,mt.height,en,mt.data):N.texSubImage2D(N.TEXTURE_2D,F,ye,Ze,ie,de,en,Qe,mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Zn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),N.pixelStorei(N.UNPACK_SKIP_PIXELS,An),N.pixelStorei(N.UNPACK_SKIP_ROWS,us),N.pixelStorei(N.UNPACK_SKIP_IMAGES,cn),F===0&&U.generateMipmaps&&N.generateMipmap(Se),Me.unbindTexture()},this.copyTextureToTexture3D=function(w,U,H=null,V=null,F=0){return w.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],U=arguments[3],F=arguments[4]||0),Sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,H,V,F)},this.initRenderTarget=function(w){Ee.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Me.unbindTexture()},this.resetState=function(){A=0,P=0,L=null,Me.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var qs=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Li=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new R,pn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),a=at(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Da=class extends ui{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,ba=new R,Rs=new R,Cs=new R,Ps=new se,va=new se,Mu=new ht,Sr=new R,xa=new R,wr=new R,Wd=new se,pl=new se,qd=new se,$r=class extends Wt{constructor(e=new Da){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Li(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new pn(n,3,0,!1)),As.setAttribute("uv",new pn(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Mu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let n=this.material.rotation,s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));let r=this.center;Mr(Sr.set(-.5,-.5,0),Cs,r,Rs,s,a),Mr(xa.set(.5,-.5,0),Cs,r,Rs,s,a),Mr(wr.set(.5,.5,0),Cs,r,Rs,s,a),Wd.set(0,0),pl.set(1,0),qd.set(1,1);let o=e.ray.intersectTriangle(Sr,xa,wr,!1,ba);if(o===null&&(Mr(xa.set(-.5,.5,0),Cs,r,Rs,s,a),pl.set(0,1),o=e.ray.intersectTriangle(Sr,wr,xa,!1,ba),o===null))return;let l=e.ray.origin.distanceTo(ba);l<e.near||l>e.far||t.push({distance:l,point:ba.clone(),uv:Ai.getInterpolation(ba,Sr,xa,wr,Wd,pl,qd,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Mr(i,e,t,n,s,a){Ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(va.x=a*Ps.x-s*Ps.y,va.y=s*Ps.x+a*Ps.y):va.copy(Ps),i.copy(e),i.x+=va.x,i.y+=va.y,i.applyMatrix4(Mu)}var Yr=class extends nn{constructor(e=null,t=1,n=1,s,a,r,o,l,c=Gt,u=Gt,d,f){super(null,r,o,l,c,u,s,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ua=class extends ui{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kr=new R,Jr=new R,Xd=new ht,ya=new Hs,Tr=new Pi,ml=new R,jd=new R,Sc=class extends Wt{constructor(e=new qt,t=new Ua){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Kr.fromBufferAttribute(t,s-1),Jr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kr.distanceTo(Jr);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=a,e.ray.intersectsSphere(Tr)===!1)return;Xd.copy(s).invert(),ya.copy(e.ray).applyMatrix4(Xd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,r.start),b=Math.min(u.count,r.start+r.count);for(let v=p,g=b-1;v<g;v+=c){let m=u.getX(v),M=u.getX(v+1),x=Er(this,e,ya,l,m,M);x&&t.push(x)}if(this.isLineLoop){let v=u.getX(b-1),g=u.getX(p),m=Er(this,e,ya,l,v,g);m&&t.push(m)}}else{let p=Math.max(0,r.start),b=Math.min(f.count,r.start+r.count);for(let v=p,g=b-1;v<g;v+=c){let m=Er(this,e,ya,l,v,v+1);m&&t.push(m)}if(this.isLineLoop){let v=Er(this,e,ya,l,b-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Er(i,e,t,n,s,a){let r=i.geometry.attributes.position;if(Kr.fromBufferAttribute(r,s),Jr.fromBufferAttribute(r,a),t.distanceSqToSegment(Kr,Jr,ml,jd)>n)return;ml.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ml);if(!(l<e.near||l>e.far))return{distance:l,point:jd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var $d=new R,Yd=new R,Zr=class extends Sc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)$d.fromBufferAttribute(t,s),Yd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$d.distanceTo(Yd);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qi=class extends nn{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,a=n.length,r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);let u=n[s],f=n[s+1]-u,p=(r-u)/f;return(s+p)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new se:new R);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],a=[],r=[],o=new R,l=new ht;for(let p=0;p<=e;p++){let b=p/e;s[p]=this.getTangentAt(b,new R)}a[0]=new R,r[0]=new R;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let b=Math.acos(Pt(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,b))}r[p].crossVectors(s[p],a[p])}if(t===!0){let p=Math.acos(Pt(a[0].dot(a[e]),-1,1));p/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let b=1;b<=e;b++)a[b].applyMatrix4(l.makeRotationAxis(s[b],p*b)),r[b].crossVectors(s[b],a[b])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fa=class extends _n{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wc=class extends Fa{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,d){let f=(r-a)/c-(o-a)/(c+u)+(o-r)/u,p=(o-r)/u-(l-r)/(u+d)+(l-o)/d;f*=u,p*=u,s(r,o,f,p)},calc:function(a){let r=a*a,o=r*a;return i+e*a+t*r+n*o}}}var Ar=new R,gl=new Zc,bl=new Zc,vl=new Zc,Mc=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(Ar.subVectors(s[0],s[1]).add(s[0]),c=Ar);let d=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(Ar.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,b=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),b<1e-4&&(b=v),g<1e-4&&(g=v),gl.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,b,v,g),bl.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,b,v,g),vl.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,b,v,g)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),bl.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),vl.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(gl.calc(l),bl.calc(l),vl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kd(i,e,t,n,s){let a=(n-e)*.5,r=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*i+t}function Ev(i,e){let t=1-i;return t*t*e}function Av(i,e){return 2*(1-i)*i*e}function Rv(i,e){return i*i*e}function Aa(i,e,t,n){return Ev(i,e)+Av(i,t)+Rv(i,n)}function Cv(i,e){let t=1-i;return t*t*t*e}function Pv(i,e){let t=1-i;return 3*t*t*i*e}function kv(i,e){return 3*(1-i)*i*i*e}function Lv(i,e){return i*i*i*e}function Ra(i,e,t,n,s){return Cv(i,e)+Pv(i,t)+kv(i,n)+Lv(i,s)}var Qr=class extends _n{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ra(e,s.x,a.x,r.x,o.x),Ra(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends _n{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ra(e,s.x,a.x,r.x,o.x),Ra(e,s.y,a.y,r.y,o.y),Ra(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends _n{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends _n{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends _n{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Aa(e,s.x,a.x,r.x),Aa(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends _n{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Aa(e,s.x,a.x,r.x),Aa(e,s.y,a.y,r.y),Aa(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(Kd(o,l.x,c.x,u.x,d.x),Kd(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Jd=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:Mc,CubicBezierCurve:Qr,CubicBezierCurve3:Tc,EllipseCurve:Fa,LineCurve:eo,LineCurve3:Ec,QuadraticBezierCurve:to,QuadraticBezierCurve3:Ac,SplineCurve:no}),Rc=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=n){let r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jd[s.type]().fromJSON(s))}return this}},Cc=class extends Rc{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eo(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let a=new to(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){let o=new Qr(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new no(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,a,r,o,l),this}absellipse(e,t,n,s,a,r,o,l){let c=new Fa(e,t,n,s,a,r,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pc=class i extends qt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Pt(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],u=1/t,d=new R,f=new se,p=new R,b=new R,v=new R,g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-g,p.z=m*0,b.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(b)}for(let M=0;M<=t;M++){let x=n+M*u*s,y=Math.sin(x),C=Math.cos(x);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*y,d.y=e[A].y,d.z=e[A].x*C,r.push(d.x,d.y,d.z),f.x=M/t,f.y=A/(e.length-1),o.push(f.x,f.y);let P=l[3*A+0]*y,L=l[3*A+1],T=l[3*A+0]*C;c.push(P,L,T)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){let y=x+M*e.length,C=y,A=y+e.length,P=y+e.length+1,L=y+1;a.push(C,A,L),a.push(P,L,A)}this.setIndex(a),this.setAttribute("position",new At(r,3)),this.setAttribute("uv",new At(o,2)),this.setAttribute("normal",new At(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},io=class i extends Pc{constructor(e=1,t=1,n=4,s=8){let a=new Cc;a.absarc(0,-t/2,e,Math.PI*1.5,0),a.absarc(0,t/2,e,0,Math.PI*.5),super(a.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}};var qn=class i extends qt{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],d=[],f=[],p=[],b=0,v=[],g=n/2,m=0;M(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(p,2));function M(){let y=new R,C=new R,A=0,P=(t-e)/n;for(let L=0;L<=a;L++){let T=[],S=L/a,k=S*(t-e)+e;for(let G=0;G<=s;G++){let B=G/s,W=B*l+o,Z=Math.sin(W),D=Math.cos(W);C.x=k*Z,C.y=-S*n+g,C.z=k*D,d.push(C.x,C.y,C.z),y.set(Z,P,D).normalize(),f.push(y.x,y.y,y.z),p.push(B,1-S),T.push(b++)}v.push(T)}for(let L=0;L<s;L++)for(let T=0;T<a;T++){let S=v[T][L],k=v[T+1][L],G=v[T+1][L+1],B=v[T][L+1];(e>0||T!==0)&&(u.push(S,k,B),A+=3),(t>0||T!==a-1)&&(u.push(k,G,B),A+=3)}c.addGroup(m,A,0),m+=A}function x(y){let C=b,A=new se,P=new R,L=0,T=y===!0?e:t,S=y===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,g*S,0),f.push(0,S,0),p.push(.5,.5),b++;let k=b;for(let G=0;G<=s;G++){let W=G/s*l+o,Z=Math.cos(W),D=Math.sin(W);P.x=T*D,P.y=g*S,P.z=T*Z,d.push(P.x,P.y,P.z),f.push(0,S,0),A.x=Z*.5+.5,A.y=D*.5*S+.5,p.push(A.x,A.y),b++}for(let G=0;G<s;G++){let B=C+G,W=k+G;y===!0?u.push(W,W+1,B):u.push(W+1,W,B),L+=3}c.addGroup(m,L,y===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var so=class i extends qt{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);let r=[],o=[],l=[],c=[],u=new R,d=new R,f=new R;for(let p=0;p<=n;p++)for(let b=0;b<=s;b++){let v=b/s*a,g=p/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(b/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let b=1;b<=s;b++){let v=(s+1)*p+b-1,g=(s+1)*(p-1)+b-1,m=(s+1)*(p-1)+b,M=(s+1)*p+b;r.push(v,g,M),r.push(g,m,M)}this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ii=class extends ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Rr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Iv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kc=class extends Xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:a=e,o=2*t-n;break;case Kh:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:r=e,l=2*n-t;break;case Kh:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,b=(n-t)/(s-t),v=b*b,g=v*b,m=-f*g+2*f*v-f*b,M=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*b+1,x=(-1-p)*g+(1.5+p)*v+.5*b,y=p*g-p*v;for(let C=0;C!==o;++C)a[C]=m*r[u+C]+M*r[c+C]+x*r[l+C]+y*r[d+C];return a}},Lc=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*u;return a}},Ic=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case ac:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Iv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let b=0;b!==n;++b){let v=t[d+b];if(v!==t[f+b]||v!==t[p+b]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*n,f=r*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=ac;var es=class extends Un{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ur;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Un{};Dc.prototype.ValueTypeName="color";var Uc=class extends Un{};Uc.prototype.ValueTypeName="number";var Fc=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)fn.slerpFlat(a,0,r,c-o,r,c,l);return a}},ao=class extends Un{InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Un{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ur;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Un{};Nc.prototype.ValueTypeName="vector";var Oc=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],b=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return b}return null}}},Dv=new Oc,Bc=class{constructor(e){this.manager=e!==void 0?e:Dv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var xl=new ht,Zd=new R,Qd=new R,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),Qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qd),t.updateMatrixWorld(),xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var eu=new ht,_a=new R,yl=new R,zc=class extends oo{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),_a.setFromMatrixPosition(e.matrixWorld),n.position.copy(_a),yl.copy(n.position),yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yl),n.updateMatrixWorld(),s.makeTranslation(-_a.x,-_a.y,-_a.z),eu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu)}},lo=class extends ro{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hc=class extends oo{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Hc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qc="\\[\\]\\.:\\/",Uv=new RegExp("["+Qc+"]","g"),eh="[^"+Qc+"]",Fv="[^"+Qc.replace("\\.","")+"]",Nv=/((?:WC+[\/:])*)/.source.replace("WC",eh),Ov=/(WCOD+)?/.source.replace("WCOD",Fv),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),Hv=new RegExp("^"+Nv+Ov+Bv+zv+"$"),Vv=["material","materials","bones","map"],Vc=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uv,"")}static parseTrackName(e){let t=Hv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Vv.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Vc;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gx=new Float32Array(1);var Na=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var co=class extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Eu={type:"change"},nh={type:"start"},Ru={type:"end"},mo=new Hs,Au=new kn,Gv=Math.cos(70*mu.DEG2RAD),It=new R,an=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},th=1e-6,go=class extends co{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ss.ROTATE,TWO:ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new fn,this._lastTargetPosition=new R,this._quat=new fn().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Na,this._sphericalDelta=new Na,this._scale=1,this._panOffset=new R,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new R,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qv.bind(this),this._onPointerDown=Wv.bind(this),this._onPointerUp=Xv.bind(this),this._onContextMenu=Qv.bind(this),this._onMouseWheel=Yv.bind(this),this._onKeyDown=Kv.bind(this),this._onTouchStart=Jv.bind(this),this._onTouchMove=Zv.bind(this),this._onMouseDown=jv.bind(this),this._onMouseMove=$v.bind(this),this._interceptControlDown=ex.bind(this),this._interceptControlUp=tx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Eu),this.update(),this.state=lt.NONE}update(e=null){let t=this.object.position;It.copy(t).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),t.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=It.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(mo.origin.copy(this.object.position),mo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mo.direction))<Gv?this.object.lookAt(this.target):(Au.setFromNormalAndCoplanarPoint(this.object.up,this.target),mo.intersectPlane(Au,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>th||this._lastTargetPosition.distanceToSquared(this.target)>th?(this.dispatchEvent(Eu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?an/60*this.autoRotateSpeed*e:an/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){It.setFromMatrixColumn(t,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,t){this.screenSpacePanning===!0?It.setFromMatrixColumn(t,1):(It.setFromMatrixColumn(t,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;It.copy(s).sub(this.target);let a=It.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,a=t-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(an*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-an*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(an*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-an*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Wv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function qv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Xv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ru),this.state=lt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function jv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=lt.DOLLY;break;case is.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=lt.ROTATE}break;case is.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(nh)}function $v(i){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Yv(i){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(i.preventDefault(),this.dispatchEvent(nh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ru))}function Kv(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Jv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ss.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=lt.TOUCH_ROTATE;break;case ss.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=lt.TOUCH_DOLLY_PAN;break;case ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(nh)}function Zv(i){switch(this._trackPointer(i),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=lt.NONE}}function Qv(i){this.enabled!==!1&&i.preventDefault()}function ex(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var bo=class extends qs{constructor(){super();let e=new fi;e.deleteAttribute("uv");let t=new Ii({side:Vt}),n=new Ii,s=new lo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new nt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new nt(e,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let o=new nt(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new nt(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new nt(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new nt(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new nt(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let f=new nt(e,Ys(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new nt(e,Ys(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let b=new nt(e,Ys(17));b.position.set(14.904,12.198,-1.832),b.scale.set(.15,4.265,6.331),this.add(b);let v=new nt(e,Ys(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new nt(e,Ys(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new nt(e,Ys(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ys(i){let e=new ki;return e.color.setScalar(i),e}var Ks={ucs:["Sepehri et al. 2024, meta-analysis","Exercise for forward head, rounded shoulders and upper-back rounding","https://pmc.ncbi.nlm.nih.gov/articles/PMC10832142"],core:["Core exercise in scoliosis, meta-analysis 2020","Small short-term benefit; low-quality evidence","https://pmc.ncbi.nlm.nih.gov/articles/PMC8076838"],cochr:["Cochrane review, exercise for scoliosis","In teenagers: benefit unclear","https://www.cochrane.org/CD007837"],kfoot:["C\xF6mert & Gruber 2025, systematic review","Exercise for knee and foot posture","https://mdpi.com/2075-4663/13/2/52"],bowt:["Exercise trial in bow legs, 2022","47 middle-aged women","https://pmc.ncbi.nlm.nih.gov/articles/PMC9819428"],frz:["HealthHub Singapore, frozen shoulder","Stages, symptoms and exercise advice","https://www.healthhub.sg/health-conditions/frozen-shoulder"],frz2:["NUHS+, frozen shoulder","Recovery can take up to three years","https://nuhsplus.edu.sg/article/what-to-do-when-your-body-gives-you-the-cold-shoulder"],naruse:["Naruse et al. 2023, J Appl Physiol","Muscle-by-muscle ageing review (about age 25 to 75)","https://pmc.ncbi.nlm.nih.gov/articles/PMC10069966/"],good:["Goodpaster et al. 2006, Health ABC study","Strength falls about 3 times faster than muscle size","https://pubmed.ncbi.nlm.nih.gov/17077199/"],jans:["Janssen et al. 2000, J Appl Physiol","MRI of 468 men and women: sex differences in muscle","https://pubmed.ncbi.nlm.nih.gov/10904038/"],abe:["Abe et al. 2011, J Sports Sci Med","1,507 Japanese adults: thigh and abdominal muscles shrink most","https://jssm.org/10-1-145.p_d_f"],fia90:["Fiatarone et al. 1990, JAMA","Strength training at age 90","https://pubmed.ncbi.nlm.nih.gov/2342214/"],fia94:["Fiatarone et al. 1994, NEJM","100 nursing-home residents, mean age 87","https://pubmed.ncbi.nlm.nih.gov/8190152/"],marz:["Marzuca-Nassr et al. 2024, Int J Sport Nutr Exerc Metab","Muscle growth above age 85","https://doi.org/10.1123/ijsnem.2023-0087"],lift:["Watson et al. 2018, LIFTMOR trial, J Bone Miner Res","Supervised heavy training and bone density","https://pubmed.ncbi.nlm.nih.gov/28975661/"],lift2:["Watson et al. 2019, LIFTMOR posture results","Upper-back curve improved, no added spine fracture risk seen","https://pubmed.ncbi.nlm.nih.gov/30612163/"],sheaf:["Katzman et al. 2017, SHEAF trial, Osteoporos Int","Spine strengthening reduced stooping (age 60 to 88)","https://pmc.ncbi.nlm.nih.gov/articles/PMC5873977"],hides:["Hides et al. 1996, Spine","Multifidus does not recover by itself after back pain","https://pubmed.ncbi.nlm.nih.gov/8979323/"],dls1:["Paraspinal muscle and degenerative scoliosis, 2020","Uneven multifidus linked with a larger spine curve","https://pmc.ncbi.nlm.nih.gov/articles/PMC7271738"],dls2:["Adult degenerative scoliosis, J Clin Med 2025","Discs and nerve openings worse on the hollow side","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12525163/"],most:["Multicenter Osteoarthritis Study 2023","Side-hip weakness and knee pain","https://pubmed.ncbi.nlm.nih.gov/37221156/"],hipmri:["Hip abductor strength and knee MRI, 2 years","Stronger side hips, better knee outcomes","https://pmc.ncbi.nlm.nih.gov/articles/PMC6536333"],hipstr:["Hip strengthening trial in knee arthritis, 2010","Pain and function improved; knee load did not","https://pubmed.ncbi.nlm.nih.gov/20378679/"],fhp:["Fern\xE1ndez-de-las-Pe\xF1as et al. 2006, Cephalalgia","Forward head posture and chronic tension headache","https://pubmed.ncbi.nlm.nih.gov/16472338/"],trp:["Fern\xE1ndez-de-las-Pe\xF1as et al. 2007, Headache","Trigger points in trapezius and headache","https://pubmed.ncbi.nlm.nih.gov/17501847/"],stiff:["Opara & Kozinc 2023, systematic review","Which neck muscles are stiffer in chronic neck pain","https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2023.1172514"],nvis:["Neck pain and visual complaints, Man Ther 2014","Visual symptoms are more common with neck pain","https://pubmed.ncbi.nlm.nih.gov/24521926/"],tthex:["Strength exercise for tension headache, 2023 trial","12-week programme","https://pubmed.ncbi.nlm.nih.gov/37789886/"],nma:["Exercise for sarcopenia, network meta-analysis 2023","Resistance exercise, alone or combined, ranked best","https://pubmed.ncbi.nlm.nih.gov/37057640/"],nma2:["Exercise in sarcopenia, meta-analysis 2022","Aerobic exercise alone did not raise strength","https://pmc.ncbi.nlm.nih.gov/articles/PMC9266336"],vest:["Snow et al. 2000, 5-year weighted-vest study","Hip bone held steady in exercisers","https://pubmed.ncbi.nlm.nih.gov/10995045/"],swim:["Swimming and cycling and bone density, review","No positive effect on bone density","https://scielo.br/j/rbr/a/793hwydLhwdGN9H9pTMCHxt/?lang=en"],yish:["Yishun Study, Singapore (JAMDA 2021)","Sarcopenia in Singapore adults","https://pubmed.ncbi.nlm.nih.gov/32693999/"],shld:["SHIELD study, Singapore 2019","Low muscle mass at age 65 and above","https://pmc.ncbi.nlm.nih.gov/articles/PMC6785067"],hpb:["Health Promotion Board, Singapore Physical Activity Guidelines","Strength and balance at least 3 days a week for older adults","https://hpb.gov.sg/newsroom/singapore-s-physical-activity-guidelines-revised-to-tackle-sedentarism-and-promote-variation-in-physical-activity"],hhub:["HealthHub Singapore, Healthy Ageing exercises","Free guided exercises for seniors","https://www.healthhub.sg/programmes/AAP/easy-exercises"],fast:["HealthHub Singapore, Stroke F.A.S.T.","Face, Arm, Speech, Time to call 995","https://www.healthhub.sg/programmes/stroke"],sgback:["SingHealth, low back pain","Warning signs and care","https://www.singhealth.com.sg/symptoms-treatments/low-back-pain-spinal-care"],sgsci:["HealthXchange (SingHealth), sciatica","Buttock and leg pain from an irritated nerve","https://www.healthxchange.sg:443/syndication/Pages/sciatica-back-pain.aspx"]},Cu={uptrap:["Lifts and steadies the shoulders and neck.","It usually gets tight and overworked rather than small."],lotrap:["Pulls the shoulder blades back and down.","Shoulders round forward and the neck works harder."],rhomb:["Holds the shoulder blades close to the spine.","Shoulder blades drift apart and the upper back rounds."],levscap:["Lifts the shoulder blade and turns the neck.","Tightens when the head sits forward."],scm:["Turns and bends the head.","Tightens when deep neck muscles are weak."],scal:["Bends the neck and lifts the top ribs to breathe.","Tightness can crowd the nerves to the arm."],dnf:["Keeps the chin tucked and the head balanced.","The head slides forward."],subocc:["Fine control of the head on the neck.","Tightens to keep the eyes level when the head is forward."],neckext:["Holds the head up.","Tires easily, so the head drops by evening."],hyoid:["Moves the tongue bone and voice box for swallowing.","Swallowing and speech become less strong."],deltant:["Raises the arm forward.","Reaching a shelf becomes hard."],deltmid:["Raises the arm sideways.","Putting on a shirt becomes hard."],deltpost:["Pulls the arm back.","Shoulders roll forward."],cuff:["Centres the ball in the shoulder socket.","The shoulder pinches when the arm is raised."],pecmaj:["Pushes and hugs.","Often tight as well as weak, pulling shoulders forward."],pecmin:["Tilts the shoulder blade forward.","Tightness rounds the shoulders."],serratus:["Holds the shoulder blade flat on the ribs.","The shoulder blade sticks out like a wing."],lats:["Pulls the arm down and back.","Pulling up from a chair or bath is harder."],biceps:["Bends the elbow and lifts loads.","Carrying groceries is harder."],triceps:["Straightens the elbow and pushes.","Pushing up from a chair is harder."],faflex:["Grips and curls the fingers.","Jars, keys and handrails become difficult."],faext:["Lifts the wrist and opens the hand.","Grip weakens because the wrist cannot stay steady."],hand:["Fine finger and thumb control.","Buttons and chopsticks become difficult."],erthor:["Keeps the upper back straight.","The upper back rounds into a stoop."],erlum:["Keeps the lower back upright.","The back tires when standing or washing dishes."],multif:["Steadies each spinal joint.","Spinal joints lose fine control and back pain returns more often."],ql:["Links ribs to pelvis and keeps the waist level.","One-sided tightness hikes the hip."],serpost:["Helps rib movement.","Little everyday effect."],interc:["Moves the ribs to breathe.","Breaths become shallower."],diaph:["Main muscle of breathing.","Less reserve when climbing stairs."],rectab:["Curls the trunk and helps you sit up.","Getting out of bed is harder."],obliq:["Turns and bends the trunk.","Turning and catching a stumble is slower."],tra:["Acts like a natural corset.","Less support for the lower back."],pelvic:["Holds up the bladder and bowel.","Leaks when coughing or rushing to the toilet."],iliopsoas:["Lifts the knee and steadies the lower back.","Steps get shorter. Long sitting also makes it tight."],glmax:["Stands you up and climbs stairs.","Rising from a chair needs the hands."],glmed:["Keeps the pelvis level on one leg.","The hips sway and balance worsens."],tfl:["Steadies the outer hip and knee.","Tightens when the side hip is weak."],piri:["Turns the hip out.","Tightness can irritate the sciatic nerve."],quadrf:["Kicks and lifts the thigh.","One of the fastest muscles to shrink."],vasti:["Straightens the knee and controls sitting down.","Knees give way and stairs feel unsafe."],sart:["Crosses the legs and steadies the inner knee.","Less inner-knee control."],hams:["Bends the knee and brakes each step.","Shorter steps and less push-off."],adduct:["Pulls the legs together.","Side-steps are less stable."],gastroc:["Pushes off when walking.","Walking slows."],soleus:["Holds you upright all day.","The most age-resistant leg muscle measured."],tibant:["Lifts the toes.","Toes catch on kerbs and mats: a trip risk."],tibpost:["Holds up the foot arch.","The arch flattens."],fibul:["Stops the ankle rolling.","Ankle sprains happen more easily."],foot:["Grips the ground.","Balance suffers."],jaw:["Chews.","Tougher food is avoided, including protein."],face:["Facial expression.","Not modelled."]};var rt={multif:{name:"Deep lower-back weakness",side:1,alias:["erlum","ql"],steps:[["The deep stabiliser switches off","The multifidus beside the spine shrinks and fills with fat on one side. In people with first-time one-sided back pain, it did not recover by itself.","m",["hides"],"Weeks 0\u20134",{multifS:[.55,0]},{},{lowbackS:.3},{}],["Bigger muscles clench to protect","The longer back muscle and waist muscle on that side tighten and bulge to guard the joint. This is the hard rope you can feel beside the spine.","m",["hides"],"Weeks 2\u201312",{erlumS:[.95,.9],qlS:[.9,.85]},{lat:5},{lowbackS:.6},{}],["The spine leans and curves","Uneven pull lets the trunk lean to that side. In older adults, uneven deep-muscle loss goes together with larger degenerative curves. Which one comes first is still debated.","m",["dls1","dls2"],"Months 3\u201324",{multifS:[.42,0],erlumS:[.85,1],qlS:[.82,1],erthorO:[.85,.6]},{lat:15,shift:2.2,shO:5},{lowbackS:.75},{}],["The nerve opening narrows","On the hollow side the disc and nerve opening become tighter. An irritated root can send pain, tingling or numbness down the leg.","m",["dls2","sgsci"],"Years 1\u20135",{piriS:[.9,.6]},{lat:19,shift:3},{lowbackS:.8,foramenS:.9,buttS:.5,calfS:.35},{sciaticS:1}],["Buttock and leg muscles weaken","Pain and poor nerve signals mean the leg is used less, so the buttock, thigh and calf on that side shrink.","m",["naruse","sgsci"],"Years 1\u20135",{glmaxS:[.62,0],glmedS:[.6,0],hamsS:[.72,.4],gastrocS:[.72,.3],vastiS:[.75,0]},{lat:20,shift:3.6,pobl:4},{buttS:.6,calfS:.5},{sciaticS:1}],["Weight shifts and the knee complains","More body weight passes through one leg. With weak hip and thigh muscles, the knee can become sore, swollen and stiff.","l",["most","hipmri"],"Years 2\u201310",{tflS:[.9,.7],vastiS:[.66,0],glmedO:[.85,.2]},{lat:22,shift:4.2,pobl:6,valgS:6,kneeS:10},{kneeS:.85,hipS:.4},{sciaticS:.9}]],fix:{release:["erlum","ql","piri"],train:["multif","glmed","glmax","tra","vasti"],keep:.35,ex:["Hip hinge practice","Bird-dog","Side plank from the knees","Sit to stand","Suitcase carry, both sides"]}},glmed:{name:"Side-hip weakness",side:1,alias:["tfl"],steps:[["The side hip shrinks","The gluteus medius holds the pelvis level each time you stand on one leg. Sitting a lot lets it fade.","m",["hipmri"],"Months 0\u20136",{glmedS:[.55,0]},{},{},{}],["The pelvis drops","With each step the other side of the pelvis dips, and the trunk leans over to help.","m",["most"],"Months 3\u201312",{glmedS:[.48,0]},{pobl:8,lat:5,shift:1.8},{hipS:.35},{}],["The outer thigh strap tightens","The tensor fasciae latae takes over and pulls on the iliotibial band. The waist on the other side tightens too.","l",[],"Months 6\u201318",{tflS:[1,1],qlO:[.95,.85]},{pobl:9,lat:7,valgS:5},{hipS:.6},{}],["The knee turns inwards","Poor hip control changes how load passes through the knee. Weak side hips were linked with worsening knee pain in some women.","m",["most","hipstr"],"Years 1\u20135",{vastiS:[.75,0],piriS:[.95,.6]},{valgS:10,kneeS:6},{kneeinS:.8,hipS:.6},{}],["Balance fails","One-leg standing time drops and side-steps are slow, so a stumble becomes a fall.","m",["hpb"],"Years 1\u201310",{footS:[.75,0],glmaxS:[.75,0]},{pobl:10,valgS:12,archS:.5},{kneeinS:.85,lowbackO:.4},{}]],fix:{release:["tfl","ql"],train:["glmed","glmax","vasti","foot"],keep:.12,ex:["Side leg raise","Clamshell","Side-step with band","Single-leg stand at a counter","Step-ups"]}},glmax:{name:"Buttock weakness",side:1,alias:["piri"],steps:[["The main buttock muscle fades","Long hours of sitting give the gluteus maximus almost no work.","l",[],"Months 0\u20136",{glmaxS:[.55,0]},{},{},{}],["Lower back and hamstring take over","To stand up, the lower back and back-of-thigh muscles pull harder. They feel tight and look braced.","l",[],"Months 2\u201312",{erlumS:[.98,.85],hamsS:[.95,.8]},{ptilt:7,lord:6},{lowbackS:.5},{}],["Deep buttock muscles clamp","The piriformis works overtime. In some people it irritates the sciatic nerve beside it.","l",["sgsci"],"Months 3\u201318",{piriS:[1,1]},{ptilt:8,lord:7},{buttS:.8,lowbackS:.55},{sciaticS:.7}],["Rising from a chair needs hands","Without hip power, the knees do more of the lifting and get sore.","m",["naruse"],"Years 1\u20135",{vastiS:[.75,.3]},{kneeS:12,ptilt:6},{kneeS:.65,buttS:.6},{sciaticS:.6}]],fix:{release:["piri","hams","erlum"],train:["glmax","glmed","tra","vasti"],keep:.1,ex:["Glute bridge","Sit to stand","Hip hinge with weight","Standing hip extension","Step-ups"]}},vasti:{name:"Thigh weakness",side:1,alias:["quadrf","sart"],steps:[["The front thigh shrinks first","The quadriceps lose about a quarter of their size between 25 and 75, and the rectus femoris about a third. Strength falls faster still.","s",["naruse","good"],"Years",{vastiS:[.6,0],quadrfS:[.52,0]},{},{},{}],["The knee stays slightly bent","A weak thigh cannot lock the knee, so you stand and walk a little crouched.","m",["naruse"],"Months 6\u201324",{},{kneeS:14},{kneeS:.4},{}],["Hamstring and calf tighten","They hold the bent position all day and slowly stiffen.","l",[],"Months 6\u201324",{hamsS:[.92,.9],gastrocS:[.92,.7]},{kneeS:18},{kneeS:.6},{}],["The knee joint gets sore","Less muscle to absorb each step means more stress on the joint. Swelling then switches the thigh off further.","m",["hipmri"],"Years 1\u20135",{vastiS:[.48,0]},{kneeS:22,valgS:5},{kneeS:.95},{}],["The other leg and back overwork","You lean on the good leg. That hip and the lower back begin to ache.","l",[],"Years 1\u20135",{glmedO:[.9,.7],erlumO:[.9,.8],vastiO:[.85,.4]},{kneeS:24,shift:-3,lat:-6},{kneeS:.95,hipO:.5,lowbackO:.5},{}]],fix:{release:["hams","gastroc"],train:["vasti","quadrf","glmax","hams"],keep:.12,ex:["Seated knee extension","Sit to stand","Leg press","Step-ups","Slow stair descent"]}},hams:{name:"Hamstring tightness and weakness",side:1,alias:[],steps:[["Short and weak from sitting","The back of the thigh loses size and also stays shortened in a chair.","m",["naruse"],"Months 0\u201312",{hamsS:[.72,.7]},{},{},{}],["The pelvis tucks under","A tight hamstring pulls the sitting bones down, and the lower back flattens.","l",[],"Months 3\u201312",{hamsS:[.7,1]},{ptilt:-9,lord:-14},{lowbackS:.4},{}],["The lower back rounds and strains","Bending now comes from the back instead of the hips.","l",[],"Months 6\u201324",{erlumS:[.85,.8],multifS:[.75,0]},{lord:-18,kyph:8},{lowbackS:.75},{}],["Steps get shorter","Less swing and less braking make walking slower and less steady.","l",[],"Years 1\u20133",{glmaxS:[.78,0],gastrocS:[.85,.5]},{kneeS:12,kyph:10},{lowbackS:.75,kneeS:.4},{}]],fix:{release:["hams","erlum"],train:["hams","glmax","multif","tra"],keep:.08,ex:["Hamstring stretch, seated","Hip hinge","Glute bridge","Heel slides","Romanian deadlift, light"]}},gastroc:{name:"Calf weakness and tightness",side:1,alias:["soleus"],steps:[["The calf thins","The gastrocnemius shrinks much faster than the soleus beneath it. The loss measured in women was about twice that in men.","m",["naruse"],"Years",{gastrocS:[.62,.3],soleusS:[.85,0]},{},{},{}],["What remains tightens","The shorter calf limits how far the ankle bends.","l",[],"Months 6\u201318",{gastrocS:[.6,.95],soleusS:[.85,.6]},{},{calfS:.5},{}],["The heel and arch take the strain","With a stiff ankle, the foot rolls inwards and the sole tissue is pulled.","l",[],"Months 6\u201324",{footS:[.8,.7],tibpostS:[.8,.4]},{archS:.8},{heelS:.8},{}],["Weak push-off slows walking","Steps shorten and the hip flexors pull the leg through instead.","m",["naruse"],"Years 1\u20135",{iliopsoasS:[.95,.8],glmaxS:[.8,0]},{archS:.9,kneeS:8,ptilt:5},{heelS:.7,hipgroinS:.4},{}]],fix:{release:["gastroc","soleus","foot"],train:["gastroc","soleus","tibpost","foot"],keep:.12,ex:["Calf stretch at the wall","Heel raises, two feet","Heel raises, one foot","Short-foot exercise","Brisk walking"]}},tibant:{name:"Shin weakness and trips",side:1,alias:["fibul"],steps:[["The toe lifter weakens","The shin muscle lifts the toes clear of the ground at every step.","m",["naruse"],"Years",{tibantS:[.55,0]},{},{},{}],["Toes hang low","Clearance drops to almost nothing. Mats, kerbs and slippers become hazards.","m",[],"Months 6\u201324",{gastrocS:[.95,.8]},{dropS:14},{shinS:.4},{}],["Hip hitching to clear the foot","The hip flexor and waist lift the whole leg instead, and become tight.","l",[],"Months 6\u201324",{iliopsoasS:[1,.85],qlS:[1,.8]},{dropS:16,pobl:6,lat:3},{hipgroinS:.5,lowbackS:.4},{}],["A trip becomes a fall","Weak ankles also react slowly. A sudden or one-sided foot drop needs a doctor, because a nerve may be involved.","m",["hpb"],"Any time",{fibulS:[.65,0],glmedS:[.75,0]},{dropS:18,pobl:7},{ankleS:.7,hipS:.4},{sciaticS:.35}]],fix:{release:["gastroc","iliopsoas","ql"],train:["tibant","fibul","glmed"],keep:.08,ex:["Toe raises, seated","Toe raises, standing","Heel walking by a rail","Ankle band work","Obstacle stepping"]}},tibpost:{name:"Fallen arch",side:1,alias:["foot"],steps:[["Arch support fades","The tibialis posterior and small foot muscles hold up the arch.","l",[],"Years",{tibpostS:[.6,.2],footS:[.6,0]},{archS:.4},{archS:.3},{}],["The arch flattens","The heel tips outwards and the foot looks longer.","m",[],"Months 6\u201324",{fibulS:[.95,.8]},{archS:1},{archS:.8},{}],["The shin and knee follow inwards","The leg bones rotate in, and the inner knee is loaded.","l",[],"Years 1\u20133",{tflS:[.95,.7]},{archS:1,valgS:9},{archS:.7,kneeinS:.65},{}],["The hip and back adapt","The leg acts a little shorter, so the pelvis tips and one side of the lower back tightens.","l",[],"Years 2\u20135",{glmedS:[.75,0],qlS:[.95,.8]},{archS:1,valgS:11,pobl:-5,lat:5},{kneeinS:.65,lowbackS:.5},{}]],fix:{release:["fibul","tfl","ql"],train:["tibpost","foot","glmed","soleus"],keep:.3,ex:["Short-foot exercise","Towel scrunches","Heel raises with ball squeeze","Side leg raise","Supportive footwear"]}},iliopsoas:{name:"Tight hip flexors",side:1,alias:[],steps:[["Sitting shortens the front of the hip","The iliopsoas shrinks with age and, in a chair, also stays short.","m",["naruse"],"Months 0\u201312",{iliopsoasS:[.75,.9],quadrfS:[.85,.6]},{},{hipgroinS:.3},{}],["The pelvis tips forward","The tight muscle pulls the lower spine forward and deepens its curve.","l",[],"Months 3\u201312",{iliopsoasS:[.72,1]},{ptilt:11,lord:14},{hipgroinS:.5},{}],["The buttock and tummy switch off","They are stretched long and work less.","l",[],"Months 3\u201318",{glmaxS:[.68,0],rectabS:[.72,0],rectabO:[.75,0],traS:[.72,0]},{ptilt:13,lord:17},{},{}],["The lower back is squeezed","Back muscles bunch up and the small spinal joints ache, mostly when standing.","l",["sgback"],"Months 6\u201324",{erlumS:[.95,1],erlumO:[.95,.7]},{ptilt:14,lord:19},{lowbackS:.8},{}],["Steps shorten and you stoop","If the hip cannot open, the trunk bends forward to help you step.","l",[],"Years 1\u20135",{hamsS:[.85,.6]},{ptilt:16,kneeS:10,kyph:10,fhead:6},{lowbackS:.8,hipgroinS:.6},{}]],fix:{release:["iliopsoas","quadrf","erlum"],train:["glmax","tra","rectab","iliopsoas"],keep:.08,ex:["Hip flexor stretch","Glute bridge","Dead bug","Standing march","Stand up every 30 minutes"]}},tra:{name:"Weak tummy and core",side:0,alias:["rectab","obliq","diaph"],steps:[["The corset loosens","Abdominal muscles are among the clearest to shrink with age in a study of 1,507 Japanese adults.","m",["abe"],"Years",{traB:[.55,0],obliqB:[.62,0],rectabB:[.55,0]},{},{},{}],["The belly drops, the back arches","Less front support lets the pelvis tip and the lower back curve in.","l",[],"Months 6\u201324",{},{ptilt:9,lord:13},{},{}],["Back muscles brace","The lower-back muscles hold the load alone and feel hard.","l",["sgback"],"Months 6\u201324",{erlumB:[.95,.95],qlB:[.95,.7]},{ptilt:10,lord:15},{lowbackL:.65,lowbackR:.65},{}],["Breathing and balance suffer","The core also supports breathing and catching a stumble.","l",[],"Years 1\u20135",{diaphB:[.8,0],multifB:[.7,0],pelvicB:[.72,0]},{ptilt:10,lord:15,kyph:9,fhead:6},{lowbackL:.7,lowbackR:.7},{}]],fix:{release:["erlum","ql"],train:["tra","obliq","rectab","multif","diaph"],keep:.06,ex:["Belly breathing","Dead bug","Modified plank","Suitcase carry","Pallof press"]}},pelvic:{name:"Pelvic floor weakness",side:0,alias:[],steps:[["The sling sags","The pelvic floor weakens after childbirth, menopause and prostate surgery, and with constant straining.","m",[],"Years",{pelvicB:[.5,0]},{},{},{}],["Leaks appear","Coughing, laughing or standing up can cause a leak.","m",[],"Months to years",{},{},{bladder:.7},{}],["You move less","Fear of leaking keeps people at home, so hips and core weaken too.","l",[],"Years 1\u20135",{glmaxB:[.75,0],traB:[.7,0],vastiB:[.78,0]},{ptilt:5,kyph:6},{bladder:.7},{}],["Rushing adds fall risk","Hurrying to the toilet at night with weaker legs is a common way to fall.","l",["hpb"],"Any time",{glmedB:[.75,0]},{kyph:8,kneeS:8,kneeO:8},{bladder:.75,hipL:.3},{}]],fix:{release:[],train:["pelvic","tra","glmax","glmed"],keep:.1,ex:["Pelvic floor squeezes, slow","Pelvic floor squeezes, quick","Glute bridge","Sit to stand with breath out","See a pelvic physiotherapist"]}},erthor:{name:"Upper-back weakness and stoop",side:0,alias:["lotrap","rhomb","neckext","lats","serpost","interc"],steps:[["The straighteners tire","The muscles along the upper spine and between the shoulder blades lose size and stamina.","m",["naruse"],"Years",{erthorB:[.6,0],lotrapB:[.6,0],rhombB:[.62,0]},{kyph:8},{upperback:.3},{}],["The chest tightens and pulls","Chest muscles shorten and draw the shoulders forward.","l",[],"Months 6\u201324",{pecminB:[.95,1],pecmajB:[.9,.7]},{kyph:16,roundS:10,roundO:10},{upperback:.5},{}],["The head slides forward","To keep looking ahead, the chin pokes out. Muscles at the base of the skull and top of the shoulder clench.","m",["fhp","stiff"],"Months 6\u201324",{suboccB:[1,1],uptrapB:[1,.95],levscapB:[1,.9],dnfB:[.6,0]},{kyph:22,fhead:20,roundS:13,roundO:13},{neck:.7},{}],["Bone adds to the curve","If the spine bones are thin, they can compress and make the stoop partly permanent. More common in women after menopause.","m",["sheaf","lift2"],"Years 5\u201320",{erthorB:[.48,.3]},{kyph:32,fhead:26,roundS:15,roundO:15},{upperback:.75,neck:.7},{}],["Lungs, shoulders and balance pay","The ribs open less, arms cannot reach overhead, and body weight moves in front of the feet.","m",["sheaf"],"Years 5\u201320",{intercB:[.8,.5],diaphB:[.8,0],cuffB:[.75,.4],glmaxB:[.75,0],hamsB:[.85,.6]},{kyph:36,fhead:28,roundS:16,roundO:16,kneeS:12,kneeO:12},{upperback:.75,neck:.7,shoulderL:.5,shoulderR:.5},{}]],fix:{release:["pecmin","pecmaj","subocc","uptrap","levscap"],train:["erthor","lotrap","rhomb","dnf","glmax"],keep:.4,ex:["Chest opener on a towel roll","Wall angels","Seated row","Prone back lift","Chin tuck"]}},uptrap:{name:"Tight neck and shoulder",side:1,alias:["levscap","scm","scal","subocc"],steps:[["The upper trapezius clenches","Stress, screens, carrying bags on one side and weak lower shoulder muscles keep it switched on. It hardens and bulges.","m",["stiff"],"Days to weeks",{uptrapS:[1.02,1],lotrapS:[.7,0]},{shS:7},{neck:.4},{}],["Blood flow inside the muscle drops","A muscle held tight squeezes its own small vessels, so it becomes sore and tender. This is local to the muscle, not the brain.","l",["trp"],"Weeks",{levscapS:[1,1],suboccS:[1,.9]},{shS:9,tiltn:5},{neck:.7,upperback:.4},{}],["Tension headache","Tender points in the trapezius and neck are more common in people with tension-type headache. Pain spreads to the back of the head and temple.","m",["trp","fhp"],"Weeks to months",{scmS:[1,.9],jawS:[1,.7]},{shS:10,tiltn:6,fhead:10},{neck:.7,headbackS:.85,templeS:.85},{occipS:1}],["Eyes feel strained or blurry","People with neck pain report more visual complaints. The cause is not clear, so new blurred vision needs an eye check.","l",["nvis"],"Weeks to months",{},{shS:10,tiltn:6,fhead:12},{eyes:.7,templeS:.75,headbackS:.7,neck:.7},{occipS:1}],["Tight front-neck muscles crowd arm nerves","In some people this gives tingling in the arm or hand.","l",[],"Months",{scalS:[1,1],pecminS:[1,.9]},{shS:11,tiltn:7,fhead:13,roundS:10},{neck:.7,shoulderS:.6,fingersS:.5},{brachialS:1,medianS:.7}],["Does it cause a stroke?","No good evidence shows that a tight trapezius causes stroke. The shared risks are inactivity, high blood pressure, smoking and diabetes. Sudden face droop, arm weakness or slurred speech is an emergency: call 995.","x",["fast"],"Know the difference",{},{shS:11,tiltn:7,fhead:13,roundS:10},{neck:.5},{arteryS:.8}]],fix:{release:["uptrap","levscap","subocc","scal","pecmin","scm"],train:["lotrap","dnf","serratus","rhomb"],keep:.05,ex:["Slow breathing, shoulders heavy","Neck side stretch","Chin tuck","Wall slide","Seated row"]}},dnf:{name:"Forward head",side:0,alias:["hyoid","jaw"],steps:[["Chin-tuck muscles fade","The deep muscles at the front of the neck stop holding the head back.","m",["fhp"],"Months",{dnfB:[.5,0]},{fhead:9},{},{}],["The head moves forward","The further forward the head sits, the harder the back of the neck must work.","m",[],"Months",{neckextB:[1,.8],suboccB:[1,1]},{fhead:22,kyph:8},{neck:.6},{}],["Strap muscles stand out","The front strap muscles and upper trapezius overwork and become visible cords.","m",["stiff"],"Months 3\u201312",{scmB:[1,1],uptrapB:[1,.9],scalB:[1,.7]},{fhead:25,kyph:12,roundS:8,roundO:8},{neck:.75,headbackL:.5,headbackR:.5},{occipL:.8,occipR:.8}],["Jaw, swallowing and arms join in","Jaw muscles tighten, swallowing is less efficient, and arm nerves may be irritated.","l",[],"Years 1\u20135",{jawB:[1,.8],hyoidB:[.8,.4],lotrapB:[.7,0]},{fhead:27,kyph:15,roundS:10,roundO:10},{neck:.75,templeL:.5,templeR:.5,shoulderL:.4,shoulderR:.4},{brachialL:.7,brachialR:.7}]],fix:{release:["subocc","scm","uptrap","scal","jaw"],train:["dnf","lotrap","erthor","neckext"],keep:.08,ex:["Chin tuck, lying","Chin tuck, sitting","Towel-resisted neck hold","Wall angels","Screen at eye level"]}},cuff:{name:"Shoulder weakness",side:1,alias:["deltant","deltmid","deltpost"],steps:[["The small stabilisers thin","The rotator cuff keeps the ball centred in the socket.","m",[],"Years",{cuffS:[.55,0],deltmidS:[.7,0]},{},{},{}],["The ball rides up","Raising the arm now pinches the tendon under the shoulder tip.","l",[],"Months",{deltmidS:[.75,.6]},{shS:4,roundS:7},{shoulderS:.8},{}],["The neck helps out","The upper trapezius hikes the shoulder to lift the arm, and tightens.","l",["stiff"],"Months 1\u20136",{uptrapS:[1,.95],levscapS:[1,.8]},{shS:10,roundS:9,tiltn:4},{shoulderS:.8,neck:.5},{}],["Pain leads to disuse","The arm is kept still. The deltoid and arm shrink and the shoulder may freeze.","m",[],"Months 3\u201318",{deltmidS:[.55,.3],deltantS:[.58,0],deltpostS:[.58,0],bicepsS:[.7,.5],tricepsS:[.68,0]},{shS:11,roundS:11,elbS:18},{shoulderS:.95,neck:.5},{}],["Forearm and hand overwork","A shoulder that cannot hold steady makes the forearm grip harder.","l",[],"Months 6\u201324",{faextS:[.95,.8],faflexS:[.95,.7]},{shS:11,roundS:11,elbS:20},{shoulderS:.9,elbowoutS:.6},{}]],fix:{release:["uptrap","levscap","pecmin"],train:["cuff","lotrap","serratus","deltmid","deltpost"],keep:.1,ex:["Pendulum swings","Band external rotation","Wall slide","Seated row","Light lateral raise"]}},pecmaj:{name:"Tight chest",side:1,alias:["pecmin","serratus"],steps:[["The chest shortens","Desk work, driving and cooking all happen with the arms in front.","l",[],"Months",{pecmajS:[.9,.9],pecminS:[1,1]},{roundS:9},{},{}],["The shoulder rolls in","The shoulder blade tips forward, and the serratus and lower trapezius lose their hold.","l",[],"Months 3\u201312",{serratusS:[.65,0],lotrapS:[.65,0],rhombS:[.68,0]},{roundS:16,shS:3},{upperback:.4},{}],["The shoulder pinches","There is less room to raise the arm.","l",[],"Months 6\u201324",{cuffS:[.75,.4]},{roundS:18,shS:4,kyph:8},{shoulderS:.7,upperback:.5},{}],["Nerves and vessels to the arm are crowded","Tingling can appear when the arm is up or carrying a load.","l",[],"Months 6\u201324",{scalS:[1,.7]},{roundS:19,kyph:10,fhead:8},{shoulderS:.7,fingersS:.6},{brachialS:1,medianS:.8,ulnarS:.8}]],fix:{release:["pecmaj","pecmin","scal"],train:["serratus","lotrap","rhomb","cuff"],keep:.06,ex:["Doorway chest stretch","Push-up plus at the wall","Seated row","Band pull-apart","Wall slide"]}},faflex:{name:"Tight forearm and grip",side:1,alias:["hand"],steps:[["The grip muscles harden","Wringing cloths, phones, tools and gripping handles keep the forearm flexors tight. They swell into a firm band.","l",[],"Days to weeks",{faflexS:[1,1]},{wristS:8,curlS:12},{elbowinS:.4},{}],["The wrist loses its straight line","The wrist sits bent and its tendons rub in a narrow tunnel.","l",[],"Weeks to months",{faextS:[.8,.4]},{wristS:20,curlS:22},{wristS:.75,elbowinS:.5},{}],["The median nerve is squeezed","Swelling in the carpal tunnel gives tingling in the thumb, index and middle fingers, often at night.","m",[],"Months",{},{wristS:22,curlS:26},{wristS:.85,fingersS:.8},{medianS:1}],["Fingers stiffen and thumb muscles shrink","Fingers may catch or curl, and buttons, chopsticks and jars become hard.","m",[],"Months 6\u201324",{handS:[.5,.4],faflexS:[.85,1]},{wristS:23,curlS:36},{fingersS:.9,wristS:.8},{medianS:1}],["The elbow and shoulder compensate","The elbow stays bent and the shoulder hikes and rolls in to do the hand\u2019s work.","l",[],"Months 6\u201324",{bicepsS:[.95,.85],deltantS:[.9,.6],uptrapS:[1,.95],cuffS:[.8,.3]},{wristS:22,curlS:36,elbS:26,shS:9,roundS:10},{shoulderS:.65,elbowinS:.6,fingersS:.8},{medianS:1}],["The neck joins the chain","The shoulder pulls on the neck. Neck nerve problems can also cause hand symptoms, so a check of both is wise.","l",["stiff"],"Months 6\u201336",{levscapS:[1,.9],scalS:[1,.7]},{wristS:22,curlS:36,elbS:26,shS:11,roundS:11,tiltn:6},{neck:.7,shoulderS:.6,fingersS:.75},{medianS:1,brachialS:.7}]],fix:{release:["faflex","biceps","uptrap","scal"],train:["faext","hand","cuff","lotrap"],keep:.12,ex:["Forearm stretch","Tendon glides","Wrist extension curls","Rubber-band finger opening","Farmer carry, light"]}},faext:{name:"Outer elbow overload",side:1,alias:[],steps:[["Wrist lifters overload","Mopping, wringing and mouse work strain the muscles on the back of the forearm.","l",[],"Weeks",{faextS:[.85,1]},{wristS:-8},{elbowoutS:.5},{}],["The outer elbow becomes sore","The shared tendon is irritated: tennis elbow.","m",[],"Weeks to months",{},{wristS:-6,elbS:14},{elbowoutS:.95},{}],["Grip strength drops","Grip needs a steady wrist, so holding a kettle hurts.","m",[],"Months",{faflexS:[.75,.5],handS:[.75,0]},{elbS:18,curlS:10},{elbowoutS:.9,wristS:.4},{}],["The shoulder and neck brace","The upper arm and shoulder tighten to protect the elbow.","l",[],"Months",{bicepsS:[.9,.8],uptrapS:[1,.85]},{elbS:24,shS:8,roundS:7},{elbowoutS:.85,shoulderS:.45,neck:.45},{}]],fix:{release:["faext","biceps","uptrap"],train:["faext","faflex","cuff","lotrap"],keep:.05,ex:["Isometric wrist hold","Slow wrist lowering","Towel twist","Band external rotation","Light carries"]}},triceps:{name:"Weak pushing arms",side:1,alias:[],steps:[["The back of the arm thins","The triceps lose about a fifth of their size between 25 and 75.","m",["naruse"],"Years",{tricepsS:[.55,0]},{},{},{}],["Pushing up from a chair fails","The arms can no longer help the legs, so you rock and pull instead.","l",[],"Months to years",{pecmajS:[.72,0],deltantS:[.7,0]},{elbS:12},{},{}],["The front of the arm shortens","The elbow rests bent and the biceps tightens.","l",[],"Months to years",{bicepsS:[.85,.8]},{elbS:26,roundS:7},{elbowinS:.4},{}],["No safety net in a fall","Arms that cannot brace mean a trip more easily injures the wrist, hip or head.","l",[],"Any time",{cuffS:[.72,0]},{elbS:26,roundS:9},{wristS:.6,shoulderS:.5},{}]],fix:{release:["biceps"],train:["triceps","pecmaj","deltant","cuff"],keep:.05,ex:["Chair push-up","Wall push-up","Band press-down","Overhead press, light","Floor transfer practice"]}},biceps:{name:"Weak lifting arms",side:1,alias:[],steps:[["The front of the arm thins","Elbow flexors lose about a fifth of their size between 25 and 75.","m",["naruse"],"Years",{bicepsS:[.55,0]},{},{},{}],["The forearm grips harder","Lifting bags now overloads the forearm.","l",[],"Months",{faflexS:[.95,.85],faextS:[.92,.7]},{wristS:8},{elbowoutS:.5},{}],["The trunk swings to help","You lean back or sideways to lift, and the lower back braces.","l",[],"Months",{erlumO:[.95,.8],qlO:[.95,.8]},{lat:-7,wristS:8},{lowbackO:.55,elbowoutS:.5},{}],["You stop carrying things","Avoiding loads speeds up muscle and bone loss in the arms.","m",["nma"],"Years",{deltmidS:[.7,0],faflexS:[.7,.3],handS:[.72,0]},{lat:-7,roundS:7},{lowbackO:.5},{}]],fix:{release:["faflex","ql"],train:["biceps","lats","faflex","tra"],keep:.04,ex:["Biceps curl","Seated row","Farmer carry","Towel wring","Lift with the legs"]}},adduct:{name:"Inner-thigh weakness",side:1,alias:[],steps:[["The inner thigh thins","Adductors shrink with age, and faster in women than in men.","m",["naruse"],"Years",{adductS:[.58,0]},{},{},{}],["The stance widens","Feet drift apart to feel stable.","l",[],"Months to years",{tflS:[.95,.8]},{widen:5},{hipS:.3},{}],["Groin and pelvic floor lose support","Side-stepping is weaker and the groin strains easily.","l",[],"Months to years",{pelvicB:[.75,0],glmedS:[.78,0]},{widen:7,pobl:4},{hipgroinS:.6},{}],["Falls to the side","Side falls are the ones that most threaten the hip.","m",["hpb"],"Any time",{vastiS:[.78,0]},{widen:7,pobl:6},{hipS:.7,hipgroinS:.5},{}]],fix:{release:["tfl"],train:["adduct","glmed","pelvic","vasti"],keep:.05,ex:["Ball squeeze","Side-lying inner leg lift","Side-steps","Sumo sit to stand","Tandem standing"]}}},ih={s:["Strong evidence","Repeated human studies or trials"],m:["Moderate evidence","Human studies show a link; cause is not fully proven"],l:["Plausible","Clinical reasoning; limited research"],x:["Myth check","Common belief that evidence does not support"]},vo=[["Settle and move","Weeks 0\u20132","Ease the tense muscles with heat, breathing and gentle movement. The bulge softens first."],["Wake up","Weeks 2\u20134","Light, slow contractions switch the sleeping muscle back on. Strength rises before size."],["Strengthen","Weeks 4\u201312","Heavier effort two to three times a week. Muscle size starts to return."],["Re-balance","Weeks 8\u201320","Train both sides, posture and balance together so the new strength holds you straight."],["Keep it","Week 20 onwards","Strength and balance work at least 3 days a week, for life."]];var $e=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Je=(i,e,t)=>i+(e-i)*t,Xe=(i,e,t)=>(t=$e((t-i)/(e-i)),t*t*(3-2*t)),yo={quadrf:[.65,.68,1],vasti:[.51,.54,1],hams:[.37,.32,1],adduct:[.16,.26,1],gastroc:[.36,.6,1],soleus:[.12,.24,1],tibant:[.09,.25,1],erlum:[.47,.55,1],erthor:[.47,.55,1],multif:[.5,.6,1],iliopsoas:[.58,.58,1],triceps:[.39,.39,1],biceps:[.38,.38,1],glmax:[.42,.48],glmed:[.42,.5],tfl:[.25,.25],piri:[.3,.3],sart:[.35,.38],ql:[.4,.46],rectab:[.5,.58],obliq:[.45,.5],tra:[.4,.5],uptrap:[.18,.22],lotrap:[.4,.48],rhomb:[.4,.48],levscap:[.15,.18],scm:[.18,.2],scal:[.2,.2],dnf:[.38,.42],subocc:[.15,.15],neckext:[.3,.38],hyoid:[.3,.3],deltant:[.33,.36],deltmid:[.35,.38],deltpost:[.35,.4],cuff:[.42,.45],pecmaj:[.36,.36],pecmin:[.2,.2],serratus:[.35,.4],lats:[.4,.42],faflex:[.33,.33],faext:[.33,.33],hand:[.45,.5],serpost:[.25,.25],interc:[.25,.28],diaph:[.22,.22],pelvic:[.3,.55],tibpost:[.28,.32],fibul:[.28,.32],foot:[.42,.45],jaw:[.25,.3],face:[.15,.15]},On=Object.keys(yo),Pu={leg:["quadrf","vasti","hams","gastroc","soleus","tibant","tibpost","fibul","foot","adduct","sart"],hip:["glmax","glmed","tfl","piri","iliopsoas"],core:["erlum","multif","ql","rectab","obliq","tra","pelvic","diaph"],back:["erthor","lotrap","rhomb","neckext","serpost","lats"],sh:["deltant","deltmid","deltpost","cuff","serratus","pecmaj"],arm:["biceps","triceps","faflex","faext","hand"],neck:["uptrap","levscap","scm","scal","dnf","subocc","pecmin","hyoid","jaw","interc","face"]},Fn=(i,e={})=>{let t={};for(let n in Pu)for(let s of Pu[n])t[s]=i[n]??.05;return Object.assign(t,e)},pi={sit:{n:"Mostly sitting",ic:"sofa",u:Fn({leg:.02,hip:.02,core:.02,back:.02,sh:.03,arm:.04,neck:.05}),bone:[.02,.02,.02],bal:0,cardio:0,flex:0,tight:{iliopsoas:.55,hams:.4,pecmin:.5,uptrap:.45,subocc:.4},clip:"sit",d:"Little load on any muscle. Loss runs ahead of the typical rate everywhere.",good:"Rest",miss:"Everything"},walk:{n:"Walking only",ic:"walk",u:Fn({leg:.4,hip:.32,core:.22,back:.12,sh:.07,arm:.06,neck:.06},{gastroc:.55,soleus:.6,tibant:.5,vasti:.27,quadrf:.25,adduct:.25}),bone:[.18,.35,.02],bal:.4,cardio:.7,flex:.1,tight:{gastroc:.2},clip:"walk",d:"Calves, shins and hips slow their loss and the heart benefits. The chest, arms and upper back are hardly trained, so they keep shrinking.",good:"Calves, hips, heart",miss:"Arms, chest, upper back"},strength:{n:"Full-body strength",ic:"dumbbell",u:Fn({leg:.82,hip:.82,core:.72,back:.8,sh:.8,arm:.8,neck:.35},{lotrap:.8,dnf:.45,foot:.5,tibant:.45}),bone:[.75,.75,.55],bal:.4,cardio:.25,flex:.25,tight:{},clip:"thruster",d:"The strongest signal for muscle and bone at any age. Add walking for the heart and balance work for falls.",good:"All muscles, bone",miss:"Heart, balance (partly)"},upper:{n:"Upper body only",ic:"arm",u:Fn({leg:.05,hip:.06,core:.3,back:.75,sh:.8,arm:.8,neck:.3},{lotrap:.75}),bone:[.3,.05,.5],bal:.05,cardio:.15,flex:.1,tight:{iliopsoas:.3},clip:"press",d:"Shoulders, arms and upper back hold up well. Thighs and hips, the muscles that prevent falls, still shrink.",good:"Arms, chest, upper back",miss:"Thighs, hips, balance"},lower:{n:"Lower body only",ic:"leg",u:Fn({leg:.8,hip:.82,core:.45,back:.18,sh:.07,arm:.08,neck:.06}),bone:[.55,.75,.03],bal:.4,cardio:.3,flex:.1,tight:{pecmin:.25},clip:"squat",d:"Protects walking, stairs and hip bone. The upper back and arms fade, so stooping can still develop.",good:"Thighs, hips, hip bone",miss:"Arms, upper back, wrists"},dance:{n:"Dancing",ic:"dance",u:Fn({leg:.48,hip:.45,core:.36,back:.25,sh:.22,arm:.12,neck:.12}),bone:[.25,.42,.05],bal:.8,cardio:.7,flex:.4,tight:{},clip:"dance",d:"Excellent for balance, side hips, heart and memory of steps. The load is light, so heavy muscles are only partly kept.",good:"Balance, hips, heart",miss:"Arms, heavy strength"},swim:{n:"Swimming",ic:"swim",u:Fn({leg:.3,hip:.33,core:.42,back:.6,sh:.6,arm:.42,neck:.35},{lats:.68,triceps:.55,cuff:.55}),bone:[.06,.03,.06],bal:.12,cardio:.85,flex:.5,tight:{},clip:"swim",d:"Very good for back, shoulders, heart and sore joints. Water carries your weight, so bone gets little signal.",good:"Back, shoulders, heart",miss:"Bone, standing balance"},chores:{n:"House chores",ic:"broom",u:Fn({leg:.2,hip:.2,core:.2,back:.2,sh:.32,arm:.4,neck:.3},{faflex:.5,faext:.46,uptrap:.4}),asym:{faflex:.12,faext:.12,biceps:.12,deltant:.12,uptrap:.1},bone:[.12,.12,.15],bal:.2,cardio:.3,flex:.05,tight:{erlum:.6,ql:.45,uptrap:.65,levscap:.5,faflex:.7,faext:.55,pecmin:.3},side:.25,strain:.7,clip:"mop",d:"Forearms and shoulders do most of the work and the lower back strains in a bent position. It is activity, but one-sided and not enough to keep the legs strong.",good:"Forearms, daily movement",miss:"Thighs, back posture"},taichi:{n:"Tai chi",ic:"taichi",u:Fn({leg:.4,hip:.38,core:.33,back:.22,sh:.18,arm:.1,neck:.2}),bone:[.15,.25,.02],bal:.85,cardio:.35,flex:.6,tight:{},clip:"taichi",d:"Slow weight shifts train balance and ankles very well. The load is too light to rebuild big muscles alone.",good:"Balance, ankles, calm",miss:"Arms, heavy strength"},cycle:{n:"Cycling",ic:"bike",u:Fn({leg:.42,hip:.35,core:.16,back:.1,sh:.08,arm:.1,neck:.1},{vasti:.55,quadrf:.5,glmax:.42}),bone:[.03,.06,.02],bal:.15,cardio:.85,flex:.02,tight:{iliopsoas:.4,pecmin:.3,uptrap:.3},clip:"cycle",d:"Kind to sore knees, good for thighs and heart. Bone and upper body get little, and the hips stay bent.",good:"Thighs, heart",miss:"Bone, upper body"},yoga:{n:"Yoga and stretching",ic:"yoga",u:Fn({leg:.28,hip:.3,core:.36,back:.3,sh:.25,arm:.18,neck:.2}),bone:[.12,.12,.08],bal:.6,cardio:.1,flex:.95,tight:{},clip:"warrior",d:"Eases tight muscles and improves balance. On its own it slows muscle loss only a little.",good:"Flexibility, balance",miss:"Muscle size, heart"}},nx=i=>i<30?0:i<50?.6:i<65?1.1:i<80?1.8:2.2,Nn=["L","R"];function ah(i){let e=i.length?i.map(u=>pi[u]):[pi.sit],t={L:{},R:{}},n={L:{},R:{}},s=[0,0,0],a=0,r=0,o=0,l=0;for(let u of Nn)for(let d of On){let f=1,p=0;for(let b of e){let v=b.u[d]||0;u==="R"&&b.asym?.[d]&&(v+=b.asym[d]),f*=1-v*.96;let g=b.tight[d]||0;b.side&&(g*=u==="R"?1:1-b.side*1.6),p=Math.max(p,g)}t[u][d]=1-f,n[u][d]=p}let c=u=>1-e.reduce((d,f)=>d*(1-u(f)),1);return s=[0,1,2].map(u=>c(d=>d.bone[u])),a=c(u=>u.bal),r=c(u=>u.cardio),o=c(u=>u.flex),l=Math.max(...e.map(u=>u.strain||0)),{u:t,t:n,bone:s,bal:a,cardio:r,flex:o,strain:l}}function _o(i){let e={L:{},R:{}},t={L:{},R:{}},n={L:{},R:{}},s={L:{},R:{}};for(let a of Nn)for(let r of On)e[a][r]=1,t[a][r]=0,n[a][r]=1,s[a][r]=0;return{sex:i,age:25,m:e,D:t,n,t:s,b:[1,1,1],cum:0,bal:1,heart:1,weeks:0}}function So(i){return JSON.parse(JSON.stringify(i))}function rh(i,e,t){let n=nx(i.age),s=i.sex==="f"?1:0,a=Je(1,.5,Xe(60,95,i.age));for(let d of Nn)for(let f of On){let p=yo[f][s]/100,b=e.u[d][f],v=b<.25?1.35-1.4*b:1-.733*(b-.25),g=p*n*v;i.D[d][f]+=g*.86*t;let M=1+.13*$e((b-.35)/.65)*a-i.D[d][f]*(1+.24*$e((v-.45)/.6,0,1.4)),x=i.m[d][f];i.m[d][f]=Math.max(.18,x+(M-x)*(1-Math.exp(-(M>x?1.8:.6)*t)));let y=1-.42*Xe(40,100,i.age)*(1-.72*b)-(b<.1?.05:0);i.n[d][f]+=(y-i.n[d][f])*(1-Math.exp(-(y>i.n[d][f]?5:1)*t));let C=$e(e.t[d][f]*Je(.45,1,Xe(30,65,i.age))*(1-.6*e.flex));i.t[d][f]+=(C-i.t[d][f])*(1-Math.exp(-3*t))}let r=i.age,o=s===1,l=[0,1,2].map(d=>(r<40?0:o?r>=50&&r<58?[2,1.5,1.6][d]:r<50?.3:[.6,.8,.8][d]:r<50?.15:r<70?.4:.7)/100);for(let d=0;d<3;d++){let f=l[d]*(1-.62*e.bone[d])*t;i.b[d]=Math.max(.4,i.b[d]-f+.004*Math.max(0,e.bone[d]-.5)*t*(r>45?1:0))}let c=$e(1-.75*Xe(45,100,r)*(1-.6*e.bal)-(1-ku(i,["glmed","vasti","tibant","foot"]))*.4);i.bal+=(c-i.bal)*(1-Math.exp(-2.5*t));let u=$e(1-.62*Xe(30,100,r)*(1-.55*e.cardio));return i.heart+=(u-i.heart)*(1-Math.exp(-2*t)),i.age+=t,i}var ku=(i,e,t="m")=>e.reduce((n,s)=>n+(i[t].L[s]+i[t].R[s])/2,0)/e.length,sh=["quadrf","vasti","hams","glmax","gastroc","soleus","adduct","erlum","lats","pecmaj","deltmid","triceps","biceps","rectab"],Ba=i=>({mus:ku(i,sh),str:sh.reduce((e,t)=>e+(i.m.L[t]*i.n.L[t]+i.m.R[t]*i.n.R[t])/2,0)/sh.length}),ix=()=>({kyph:0,fhead:0,lord:0,lat:0,shift:0,pobl:0,ptilt:0,tiltn:0,widen:0,shL:0,shR:0,roundL:0,roundR:0,kneeL:0,kneeR:0,valgL:0,valgR:0,archL:0,archR:0,dropL:0,dropR:0,wristL:0,wristR:0,curlL:0,curlR:0,elbL:0,elbR:0});function Di(){let i={L:{},R:{}},e={L:{},R:{}};for(let t of Nn)for(let n of On)i[t][n]=1,e[t][n]=0;return{m:i,t:e,p:ix(),pain:{},nv:{},b:[1,1,1],tr:{L:{},R:{}}}}function za(i,e){let t=Di(),n=(d,f)=>1-i.m[f][d]*i.n[f][d],s=d=>(n(d,"L")+n(d,"R"))/2,a=t.p;for(let d of Nn)for(let f of On)t.m[d][f]=i.m[d][f],t.t[d][f]=i.t[d][f];t.b=i.b.slice(),a.kyph=$e(62*Math.max(0,s("erthor")-.16)+30*Math.max(0,1-i.b[0]-.08)+6*i.t.L.pecmin,0,44),a.fhead=$e(a.kyph*.55+34*Math.max(0,s("dnf")-.14),0,30);let r=(i.t.L.iliopsoas+i.t.R.iliopsoas)/2;a.lord=$e(12*r-34*Math.max(0,s("erlum")-.2),-16,14),a.ptilt=9*r-14*Math.max(0,s("erlum")-.25)+4*Math.max(0,s("tra")-.2);for(let d of Nn)a["knee"+d]=$e(46*Math.max(0,n("vasti",d)-.24)+a.kyph*.12,0,26),a["valg"+d]=$e(26*Math.max(0,n("glmed",d)-.22),0,10),a["arch"+d]=$e(2.2*Math.max(0,n("tibpost",d)-.15)),a["round"+d]=$e(40*Math.max(0,s("lotrap")-.14)+8*i.t[d].pecmin,0,17),a["sh"+d]=7*i.t[d].uptrap,a["drop"+d]=$e(22*Math.max(0,n("tibant",d)-.22),0,8),a["elb"+d]=$e(24*Math.max(0,n("triceps",d)-.2),0,14),a["curl"+d]=$e(26*i.t[d].faflex+20*Math.max(0,n("hand",d)-.25),0,26),a["wrist"+d]=8*i.t[d].faflex;let o=(i.t.R.ql-i.t.L.ql)*9+(n("multif","R")-n("multif","L"))*20;a.lat=-o,a.shift=-o*.12;let l=(d,f,p)=>t.t[d][f]=$e(Math.max(t.t[d][f],p));for(let d of Nn)if(l(d,"subocc",a.fhead/26),l(d,"uptrap",a.fhead/34+Math.max(0,s("lotrap")-.2)*1.2),l(d,"levscap",a.fhead/34),l(d,"pecmin",a.kyph/38),l(d,"hams",a["knee"+d]/24),l(d,"gastroc",a["knee"+d]/34),l(d,"tfl",Math.max(0,n("glmed",d)-.25)*2.2),l(d,"erlum",Math.max(0,n("multif",d)-.28)*1.9),l(d,"iliopsoas",Math.max(0,n("glmax",d)-.28)*1.6),l(d,"scm",a.fhead/34),e)for(let f of On)t.t[d][f]*=1-.35*e.flex;let c=t.pain,u=(d,f)=>{f>.12&&(c[d]=$e(f))};u("neck",a.fhead/34),u("upperback",a.kyph/52);for(let d of Nn)u("knee"+d,a["knee"+d]/24),u("lowback"+d,t.t[d].erlum*.8),u("shoulder"+d,Math.max(0,n("cuff",d)-.25)*1.9),u("hip"+d,Math.max(0,n("glmed",d)-.32)*2),t.t[d].faflex>.45&&u("wrist"+d,t.t[d].faflex*.7),t.t[d].faext>.4&&u("elbowout"+d,t.t[d].faext*.7);return t}var xo=(i,e)=>i.endsWith("S")?i.slice(0,-1)+e:i.endsWith("O")?i.slice(0,-1)+(e==="L"?"R":"L"):i;function wo(i,e,t,n=0,s={rel:1,tr:1}){let a=rt[i],r=Di();if(!a)return r;let o=a.steps.length,l={m:{},p:{},pain:{},nv:{}};for(let b=0;b<o;b++){let v=Xe(0,1,$e(t-b));if(v<=0)break;let g=a.steps[b];for(let x in g[5]){let y=x.slice(0,-1),A=x.slice(-1)==="B"?Nn:[xo(x,e).slice(-1)];for(let P of A){let L=y+P,T=l.m[L]||[1,0];l.m[L]=[Je(T[0],g[5][x][0],v),Je(T[1],g[5][x][1],v)]}}for(let x in g[6]){let y=xo(x,e),C=g[6][x];(x==="lat"||x==="shift"||x==="tiltn"||x==="pobl")&&e==="R"&&(C=-C),l.p[y]=Je(l.p[y]||0,C,v)}let m={};for(let x in g[7])m[xo(x,e)]=g[7][x];for(let x of new Set([...Object.keys(l.pain),...Object.keys(m)]))l.pain[x]=Je(l.pain[x]||0,m[x]||0,v);let M={};for(let x in g[8])M[xo(x,e)]=g[8][x];for(let x of new Set([...Object.keys(l.nv),...Object.keys(M)]))l.nv[x]=Je(l.nv[x]||0,M[x]||0,v)}let c=s.rel,u=s.tr,d=1-Xe(0,.34,n)*Je(.35,.95,c*.45+u*.55),f=1-Xe(.2,1,n)*Math.min(1-a.fix.keep,Je(.15,1,u*.75+c*.25)),p=1-Xe(.02,.6,n)*Je(.25,.92,(c+u)/2);for(let b in l.m){let v=b.slice(0,-1),g=b.slice(-1),m=s.set?s.set.has(v+g):!0,M=a.fix.train.includes(v),x=Xe(.12,.95,n)*(m?.92:M?.12:.5*u);r.m[g][v]=Je(l.m[b][0],1,x),r.t[g][v]=l.m[b][1]*d}for(let b in l.p)r.p[b]=l.p[b]*f;for(let b in l.pain)r.pain[b]=l.pain[b]*p;for(let b in l.nv)r.nv[b]=l.nv[b]*p;return r}var Rt=(i,e,t,n,s,a,r,o,l,c,u,d,f,p)=>({n:i,z:e,p:t,w:n.split(" ").filter(Boolean),t:s.split(" ").filter(Boolean),s:a.split(" ").filter(Boolean),k:r,sd:o,a:l,az:c,b:u,bz:d,r:f||[],c:p}),rn={rounded:Rt("Rounded shoulders","\u5706\u80A9",{roundS:18,shS:2,kyph:8},"lotrapS rhombS deltpostS cuffS","pecminS pecmajS","shoulderS upperbackS",[.08,.4],"B","The shoulders roll forward because the chest is tight and the upper back is weak.","\u80F8\u90E8\u592A\u7D27\u3001\u4E0A\u80CC\u592A\u5F31,\u80A9\u8180\u5C31\u4F1A\u5411\u524D\u5377\u3002","Often improves well with regular exercise.","\u575A\u6301\u8FD0\u52A8,\u901A\u5E38\u4F1A\u660E\u663E\u6539\u5584\u3002",["ucs"]),fwd:Rt("Forward head","\u5934\u524D\u503E(\u4E4C\u9F9F\u9888)",{fhead:28,kyph:8},"dnfB lotrapB neckextB","suboccB uptrapB scmB","neckB headbackB",[.08,.45],"C","The head sits in front of the body, often from looking down at a phone or screen.","\u5934\u4F38\u5230\u8EAB\u4F53\u524D\u9762,\u5E38\u56E0\u4F4E\u5934\u770B\u624B\u673A\u6216\u5C4F\u5E55\u3002","Often improves well with regular exercise.","\u575A\u6301\u8FD0\u52A8,\u901A\u5E38\u4F1A\u660E\u663E\u6539\u5584\u3002",["ucs","fhp"]),hunch:Rt("Hunched upper back","\u9A7C\u80CC",{kyph:40,fhead:20,roundL:12,roundR:12,kneeL:6,kneeR:6},"erthorB lotrapB rhombB glmaxB","pecminB hamsB suboccB","upperbackB neckB",[.12,.6],"C","The upper back rounds forward. Weak back muscles and thin spine bones both add to it.","\u4E0A\u80CC\u5411\u524D\u5F2F\u3002\u80CC\u808C\u65E0\u529B\u548C\u810A\u690E\u9AA8\u8D28\u53D8\u8584\u90FD\u4F1A\u52A0\u91CD\u3002","Partly. Strength helps you stand taller, but squashed bones do not regain height.","\u90E8\u5206\u53EF\u4EE5\u3002\u7EC3\u529B\u91CF\u80FD\u7AD9\u5F97\u66F4\u76F4,\u4F46\u88AB\u538B\u6241\u7684\u9AA8\u5934\u4E0D\u4F1A\u6062\u590D\u9AD8\u5EA6\u3002",["sheaf","ucs"]),arch:Rt("Arched lower back","\u8170\u90E8\u8FC7\u5EA6\u524D\u51F8",{ptilt:16,lord:21},"rectabB traB glmaxB","iliopsoasB erlumB","lowbackB",[.08,.4],"C","The pelvis tips forward and the lower back curves in too much.","\u9AA8\u76C6\u524D\u503E,\u8170\u90E8\u5411\u5185\u5F2F\u5F97\u592A\u591A\u3002","Often improves with tummy and buttock training.","\u7EC3\u8179\u90E8\u548C\u81C0\u90E8,\u901A\u5E38\u4F1A\u6539\u5584\u3002",[]),flat:Rt("Flat lower back","\u5E73\u80CC",{ptilt:-12,lord:-19,kneeL:9,kneeR:9,kyph:8},"erlumB multifB iliopsoasB","hamsB rectabB","lowbackB",[.12,.65],"C","The natural curve of the lower back is lost, so standing up straight is tiring.","\u8170\u90E8\u5931\u53BB\u81EA\u7136\u5F27\u5EA6,\u7AD9\u76F4\u4F1A\u5F88\u7D2F\u3002","Partly. Worn discs can keep some of the change.","\u90E8\u5206\u53EF\u4EE5\u3002\u690E\u95F4\u76D8\u78E8\u635F\u7684\u90E8\u5206\u8F83\u96BE\u6062\u590D\u3002",[]),scoli:Rt("Scoliosis (sideways curve)","\u810A\u67F1\u4FA7\u5F2F",{lat:24,rot:10,shift:2.6,shO:6,pobl:3},"multifS erthorO obliqO glmedS","qlS erlumS","lowbackS upperbackO",[.12,.75],"S","The spine curves to one side and the ribs may twist.","\u810A\u690E\u5F2F\u5411\u4E00\u4FA7,\u808B\u9AA8\u4E5F\u53EF\u80FD\u626D\u8F6C\u3002","A lean caused by muscles can straighten. A true bone curve usually stays, though exercise may ease pain and may reduce the curve a little. Evidence is low quality.","\u808C\u8089\u9020\u6210\u7684\u503E\u659C\u53EF\u4EE5\u62C9\u76F4\u3002\u771F\u6B63\u7684\u9AA8\u6027\u5F2F\u66F2\u901A\u5E38\u4F1A\u4FDD\u7559,\u8FD0\u52A8\u6216\u53EF\u51CF\u8F7B\u75BC\u75DB\u3001\u7A0D\u5FAE\u51CF\u5C11\u5F2F\u5EA6,\u4F46\u8BC1\u636E\u8D28\u91CF\u8F83\u4F4E\u3002",["core","cochr"]),hips:Rt("Uneven hips","\u9AA8\u76C6\u9AD8\u4F4E\u4E0D\u5E73",{pobl:12,lat:8,shift:2.4},"glmedS glmaxS obliqO","qlO adductS","hipS lowbackO",[.08,.7],"S","One side of the pelvis drops when you stand or walk.","\u7AD9\u7ACB\u6216\u8D70\u8DEF\u65F6,\u9AA8\u76C6\u4E00\u8FB9\u5F80\u4E0B\u6389\u3002","Improves if muscles are the cause. If one leg is shorter, a shoe insert may be needed.","\u82E5\u662F\u808C\u8089\u9020\u6210\u4F1A\u6539\u5584;\u82E5\u662F\u957F\u77ED\u811A,\u53EF\u80FD\u9700\u8981\u978B\u57AB\u3002",["hipstr"]),shup:Rt("One shoulder higher","\u9AD8\u4F4E\u80A9",{shS:14,tiltn:5},"lotrapS serratusS","uptrapS levscapS","neckS",[.08,.6],"S","One shoulder is hiked up, often from carrying bags on the same side.","\u4E00\u8FB9\u80A9\u8180\u8038\u9AD8,\u5E38\u56E0\u603B\u7528\u540C\u4E00\u8FB9\u80CC\u5305\u3002","Often improves when both sides are trained.","\u4E24\u8FB9\u90FD\u7EC3,\u901A\u5E38\u4F1A\u6539\u5584\u3002",[]),tilt:Rt("Head tilted to one side","\u6B6A\u8116\u5B50",{tiltn:18,shS:5},"neckextO scalO","scmS uptrapS levscapS","neckS headbackS",[.1,.6],"S","One side of the neck is tight and pulls the head over.","\u8116\u5B50\u4E00\u8FB9\u592A\u7D27,\u628A\u5934\u62C9\u6B6A\u3002","Often settles. A sudden or painful tilt needs a doctor.","\u901A\u5E38\u4F1A\u597D\u8F6C\u3002\u7A81\u7136\u6B6A\u659C\u6216\u5F88\u75DB,\u8BF7\u770B\u533B\u751F\u3002",[]),knock:Rt("Knock knees","X\u578B\u817F",{valgS:14,archS:.6},"glmedS glmaxS vastiS footS","tflS adductS","kneeinS",[.2,.85],"B","The knees touch while the feet stay apart.","\u819D\u76D6\u9760\u5728\u4E00\u8D77,\u53CC\u811A\u5374\u5206\u5F00\u3002","Strong hips control the knee better. Exercise does not reshape adult bone.","\u81C0\u90E8\u6709\u529B\u80FD\u66F4\u597D\u5730\u63A7\u5236\u819D\u76D6,\u4F46\u8FD0\u52A8\u4E0D\u80FD\u6539\u53D8\u6210\u4EBA\u7684\u9AA8\u5934\u5F62\u72B6\u3002",["kfoot"]),bow:Rt("Bow legs","O\u578B\u817F",{valgS:-15,archS:-.4},"adductS vastiS glmedS","tflS piriS","kneeinS",[.3,.88],"B","The knees stay apart when the feet are together. Knee arthritis can cause it.","\u53CC\u811A\u5E76\u62E2\u65F6\u819D\u76D6\u5408\u4E0D\u62E2,\u819D\u5173\u8282\u708E\u4E5F\u4F1A\u9020\u6210\u3002","A little. One trial in middle-aged women found better alignment and less pain. Bone shape stays.","\u5C11\u8BB8\u3002\u4E00\u9879\u4E2D\u5E74\u5973\u6027\u8BD5\u9A8C\u53D1\u73B0\u6392\u5217\u548C\u75BC\u75DB\u6709\u6539\u5584,\u4F46\u9AA8\u5934\u5F62\u72B6\u4E0D\u53D8\u3002",["bowt"]),bent:Rt("Knees that will not straighten","\u819D\u76D6\u4F38\u4E0D\u76F4",{kneeS:25},"vastiS quadrfS glmaxS","hamsS gastrocS","kneeS",[.1,.65],"B","Weak thighs and tight hamstrings leave the knees bent.","\u5927\u817F\u65E0\u529B\u3001\u817F\u540E\u808C\u592A\u7D27,\u819D\u76D6\u4E00\u76F4\u5F2F\u7740\u3002","Often improves early on. Advanced arthritis limits it.","\u65E9\u671F\u901A\u5E38\u4F1A\u6539\u5584,\u4E25\u91CD\u5173\u8282\u708E\u5219\u6709\u9650\u3002",[]),flatf:Rt("Flat feet","\u6241\u5E73\u8DB3",{archS:1.1,valgS:6},"tibpostS footS glmedS","gastrocS fibulS","archS",[.25,.75],"B","The arch drops and the foot rolls inwards.","\u8DB3\u5F13\u584C\u4E0B,\u811A\u5411\u5185\u5012\u3002","Partly. Short-foot exercise can improve foot position in flexible flat feet.","\u90E8\u5206\u53EF\u4EE5\u3002\u67D4\u8F6F\u6027\u6241\u5E73\u8DB3\u505A\u201C\u77ED\u8DB3\u8FD0\u52A8\u201D\u53EF\u6539\u5584\u8DB3\u90E8\u4F4D\u7F6E\u3002",["kfoot"]),higha:Rt("High arches","\u9AD8\u5F13\u8DB3",{archS:-1.15},"fibulS footS","tibpostS gastrocS","ankleS",[.45,.9],"B","The arch is stiff and high, so the ankle rolls out.","\u8DB3\u5F13\u53C8\u9AD8\u53C8\u786C,\u811A\u8E1D\u5BB9\u6613\u5916\u7FFB\u3002","Mostly stays. Exercise protects the ankle. A new change needs a doctor.","\u5927\u591A\u4F1A\u4FDD\u7559,\u8FD0\u52A8\u53EF\u4FDD\u62A4\u811A\u8E1D\u3002\u82E5\u662F\u6700\u8FD1\u624D\u51FA\u73B0,\u8BF7\u770B\u533B\u751F\u3002",[]),tout:Rt("Feet turned out","\u5916\u516B\u5B57",{toeS:26},"glmedS footS adductS","piriS hamsS","hipS",[.1,.8],"B","The feet point outwards, often from tight deep buttock muscles.","\u811A\u5C16\u671D\u5916,\u5E38\u56E0\u81C0\u90E8\u6DF1\u5C42\u808C\u8089\u592A\u7D27\u3002","Improves if tight muscles are the cause.","\u82E5\u662F\u808C\u8089\u592A\u7D27\u9020\u6210,\u4F1A\u6539\u5584\u3002",[]),tin:Rt("Feet turned in","\u5185\u516B\u5B57",{toeS:-22,valgS:4},"piriS glmaxS glmedS","tflS adductS","kneeinS",[.15,.85],"B","The feet point inwards and may trip each other.","\u811A\u5C16\u671D\u5185,\u5BB9\u6613\u4E92\u76F8\u7ECA\u5012\u3002","Improves if weak hips are the cause.","\u82E5\u662F\u81C0\u90E8\u65E0\u529B\u9020\u6210,\u4F1A\u6539\u5584\u3002",[]),froz:Rt("Frozen shoulder","\u4E94\u5341\u80A9(\u51B0\u51BB\u80A9)",{frozS:1,shS:6,roundS:7},"cuffS serratusS lotrapS","pecminS uptrapS latsS","shoulderS",[.08,.3],"S","The joint lining is stiff and sore, so the arm cannot lift. More common with diabetes.","\u5173\u8282\u56CA\u53C8\u50F5\u53C8\u75DB,\u624B\u4E3E\u4E0D\u8D77\u6765\u3002\u7CD6\u5C3F\u75C5\u60A3\u8005\u8F83\u5E38\u89C1\u3002","Usually recovers, but slowly: months, sometimes years. Move gently within comfort.","\u901A\u5E38\u4F1A\u6062\u590D,\u4F46\u8F83\u6162:\u51E0\u4E2A\u6708,\u6709\u65F6\u51E0\u5E74\u3002\u5728\u8212\u9002\u8303\u56F4\u5185\u6162\u6162\u6D3B\u52A8\u3002",["frz","frz2"],"raise"),wing:Rt("Winged shoulder blade","\u7FFC\u72B6\u80A9\u80DB",{roundS:15,shS:5},"serratusS lotrapS rhombS","pecminS uptrapS","shoulderS",[.1,.5],"S","The shoulder blade sticks out because the muscle that holds it flat is weak.","\u7A33\u5B9A\u80A9\u80DB\u9AA8\u7684\u808C\u8089\u65E0\u529B,\u80A9\u80DB\u9AA8\u7A81\u51FA\u6765\u3002","Often improves. If it follows an injury, a nerve may be involved.","\u901A\u5E38\u4F1A\u6539\u5584\u3002\u82E5\u56E0\u53D7\u4F24\u5F15\u8D77,\u53EF\u80FD\u4F24\u5230\u795E\u7ECF\u3002",[]),drop:Rt("Foot drop","\u5782\u8DB3(\u811A\u5C16\u62AC\u4E0D\u8D77)",{dropS:22,pobl:6},"tibantS fibulS glmedS","gastrocS","shinS",[.25,.85],"S","The toes hang down and catch the ground when walking.","\u8D70\u8DEF\u65F6\u811A\u5C16\u4E0B\u5782,\u5BB9\u6613\u52FE\u5230\u5730\u9762\u3002","See a doctor first. A nerve problem or stroke can cause it.","\u8BF7\u5148\u770B\u533B\u751F,\u53EF\u80FD\u662F\u795E\u7ECF\u95EE\u9898\u6216\u4E2D\u98CE\u3002",["fast"],"walk"),claw:Rt("Stiff, curled hand","\u624B\u6307\u50F5\u786C\u5F2F\u66F2",{wristS:21,curlS:42,elbS:14},"faextS handS","faflexS bicepsS","wristS fingersS",[.15,.6],"S","Tight forearm muscles bend the wrist and curl the fingers.","\u524D\u81C2\u808C\u8089\u592A\u7D27,\u624B\u8155\u548C\u624B\u6307\u5F2F\u8D77\u6765\u3002","Often improves with stretching and opening exercises.","\u591A\u505A\u4F38\u5C55\u548C\u5F20\u624B\u8FD0\u52A8,\u901A\u5E38\u4F1A\u6539\u5584\u3002",[])},sx={lotrap:["Wall slides","\u9760\u5899\u6ED1\u624B"],rhomb:["Band row","\u5F39\u529B\u5E26\u5212\u8239"],deltpost:["Band pull-apart","\u5F39\u529B\u5E26\u6A2A\u62C9"],cuff:["Band turn-out","\u5F39\u529B\u5E26\u5916\u65CB"],pecmin:["Doorway stretch","\u95E8\u6846\u4F38\u5C55"],pecmaj:["Doorway stretch","\u95E8\u6846\u4F38\u5C55"],dnf:["Chin tuck","\u6536\u4E0B\u5DF4"],neckext:["Gentle head press back","\u5934\u8F7B\u8F7B\u540E\u538B"],subocc:["Chin tuck and nod","\u6536\u4E0B\u5DF4\u70B9\u5934"],uptrap:["Neck side stretch","\u9888\u4FA7\u4F38\u5C55"],scm:["Turn and stretch the neck","\u8F6C\u5934\u4F38\u5C55"],erthor:["Prone back lift","\u4FEF\u5367\u62AC\u80F8"],glmax:["Glute bridge","\u81C0\u6865"],hams:["Seated leg stretch","\u5750\u59FF\u817F\u540E\u4F38\u5C55"],rectab:["Modified curl-up","\u8F7B\u5EA6\u5377\u8179"],tra:["Tummy brace with breathing","\u547C\u5438\u6536\u8179"],iliopsoas:["Hip flexor stretch or march","\u9ACB\u524D\u4F38\u5C55\u6216\u62AC\u817F\u8E0F\u6B65"],erlum:["Hip hinge, or child\u2019s pose to loosen","\u9ACB\u94F0\u94FE,\u653E\u677E\u53EF\u505A\u5A74\u513F\u5F0F"],multif:["Bird-dog","\u56DB\u70B9\u652F\u6491\u4F38\u624B\u62AC\u817F"],oblique:["",""],obliq:["Side plank from the knees","\u8DEA\u59FF\u4FA7\u6491"],ql:["Side bend stretch","\u4FA7\u5F2F\u4F38\u5C55"],glmed:["Side leg raise","\u4FA7\u62AC\u817F"],adduct:["Ball squeeze, or inner-thigh stretch","\u5939\u7403\u6216\u5927\u817F\u5185\u4FA7\u4F38\u5C55"],serratus:["Wall push-up plus","\u6276\u5899\u63A8\u6491"],levscap:["Look-to-pocket stretch","\u4F4E\u5934\u770B\u53E3\u888B\u4F38\u5C55"],scal:["Gentle side neck press","\u8F7B\u538B\u9888\u4FA7"],vasti:["Sit to stand","\u5750\u7AD9\u7EC3\u4E60"],quadrf:["Seated knee extension","\u5750\u59FF\u4F38\u819D"],foot:["Short-foot exercise","\u77ED\u8DB3\u8FD0\u52A8"],tfl:["Outer hip stretch","\u9ACB\u5916\u4FA7\u4F38\u5C55"],piri:["Seated figure-4 stretch","\u5750\u59FF\u7FD8\u817F\u4F38\u5C55"],gastroc:["Calf stretch at the wall","\u9760\u5899\u5C0F\u817F\u4F38\u5C55"],tibpost:["Heel raise with ball squeeze","\u5939\u7403\u63D0\u8E35"],fibul:["Band ankle turn-out","\u5F39\u529B\u5E26\u811A\u8E1D\u5916\u7FFB"],lats:["Overhead side reach","\u4E3E\u624B\u4FA7\u4F38\u5C55"],tibant:["Toe raises","\u52FE\u811A\u5C16"],faext:["Wrist lifts","\u624B\u8155\u4E0A\u62AC"],hand:["Rubber-band finger opening","\u6A61\u76AE\u7B4B\u5F20\u624B\u6307"],faflex:["Forearm stretch","\u524D\u81C2\u4F38\u5C55"],biceps:["Arm-behind stretch","\u624B\u81C2\u540E\u4F38\u4F38\u5C55"],scalene:["",""]},ax={tibpost:["Ankle circles and calf stretch","\u8F6C\u811A\u8E1D\u3001\u4F38\u5C55\u5C0F\u817F"],fibul:["Ankle circles, foot turned in","\u8F6C\u811A\u8E1D\u3001\u811A\u5411\u5185\u4F38\u5C55"],rectab:["Gentle tummy stretch, lying face down","\u4FEF\u5367\u8F7B\u4F38\u8179\u90E8"],adduct:["Inner-thigh stretch","\u5927\u817F\u5185\u4FA7\u4F38\u5C55"],erlum:["Knees-to-chest stretch","\u62B1\u819D\u4F38\u5C55"],iliopsoas:["Hip flexor stretch","\u9ACB\u524D\u4F38\u5C55"]},rx={piri:["Clamshell","\u868C\u5F0F\u5F00\u5408"],adduct:["Ball squeeze","\u5939\u7403"],iliopsoas:["Seated march","\u5750\u59FF\u62AC\u817F\u8E0F\u6B65"],erlum:["Hip hinge","\u9ACB\u94F0\u94FE"]},Lu=(i,e)=>(e?ax:rx)[i]||sx[i],Iu=(i,e)=>i.sd==="C"?["L"]:e==="B"?["L","R"]:[e],oh=(i,e)=>{let t=i.slice(-1),n=i.slice(0,-1);return t==="B"?[n+"L",n+"R"]:[n+(t==="S"?e:e==="L"?"R":"L")]};function Js(i,e){let t=rn[i],n=[];for(let s of Iu(t,e)){for(let a of t.w)for(let r of oh(a,s))n.some(o=>o.k===r)||n.push({k:r,w:1,t:0});for(let a of t.t)for(let r of oh(a,s))n.some(o=>o.k===r)||n.push({k:r,w:.6,t:1})}return n}function Zs(i,e,t,n,s){let a=rn[i],r=Di(),o=Js(i,e);r.inv=new Set(o.map(f=>f.k));let l=f=>{let p=f.reduce((b,v)=>b+v.w,0)||1;return f.reduce((b,v)=>b+(s.has(v.k)?v.w:0),0)/p},c=l(o);r.cov=c;let u=a.k[t==="b"?1:0],d=f=>1-(1-u)*Xe(.08,1,n)*f;for(let{k:f,t:p}of o){let b=f.slice(-1),v=f.slice(0,-1),g=s.has(f);p?r.t[b][v]=1-(g?.97*Xe(0,.4,n):.35*c*Xe(.2,1,n)):r.m[b][v]=.52+(g?.46*Xe(.08,.95,n):0)}for(let f of Iu(a,e)){let p=a.sd==="B"&&e==="B"?l(o.filter(v=>v.k.endsWith(f))):c,b=d(p);for(let v in a.p){let g=a.p[v],m=v,M=e==="B"&&a.sd==="B";/[SO]$/.test(v)?m=v.slice(0,-1)+(v.endsWith("S")?f:f==="L"?"R":"L"):/^(lat|shift|tiltn|pobl|rot)$/.test(v)?f==="R"&&(g=-g):M&&(g/=2),r.p[m]=(r.p[m]||0)+g*b}for(let v of a.s)for(let g of oh(v,f))r.pain[g]=.8*(1-.95*Xe(.02,.75,n)*l(o))}return r}var Ha={uptrap:["Top of shoulder","\u4E0A\u659C\u65B9\u808C","\u80A9\u9888\u4E0A\u65B9"],lotrap:["Middle back","\u4E2D\u4E0B\u659C\u65B9\u808C","\u80CC\u90E8\u4E2D\u95F4"],rhomb:["Between shoulder blades","\u83F1\u5F62\u808C","\u80A9\u80DB\u9AA8\u4E4B\u95F4"],levscap:["Side of neck","\u80A9\u80DB\u63D0\u808C","\u8116\u5B50\u4FA7\u8FB9"],scm:["Front of neck","\u80F8\u9501\u4E73\u7A81\u808C","\u8116\u5B50\u524D\u9762"],scal:["Deep side of neck","\u659C\u89D2\u808C","\u8116\u5B50\u4FA7\u6DF1\u5C42"],dnf:["Chin-tuck muscles","\u9888\u6DF1\u5C48\u808C","\u6536\u4E0B\u5DF4\u7684\u808C\u8089"],subocc:["Base of skull","\u6795\u4E0B\u808C\u7FA4","\u540E\u8111\u52FA\u4E0B\u65B9"],neckext:["Back of neck","\u9888\u4F38\u808C\u7FA4","\u8116\u5B50\u540E\u9762"],hyoid:["Throat","\u820C\u9AA8\u808C\u4E0E\u54BD\u5589\u808C","\u5589\u5499"],deltant:["Front of shoulder","\u4E09\u89D2\u808C\u524D\u675F","\u80A9\u8180\u524D\u9762"],deltmid:["Side of shoulder","\u4E09\u89D2\u808C\u4E2D\u675F","\u80A9\u8180\u4FA7\u9762"],deltpost:["Back of shoulder","\u4E09\u89D2\u808C\u540E\u675F","\u80A9\u8180\u540E\u9762"],cuff:["Deep shoulder","\u80A9\u8896\u808C\u7FA4","\u80A9\u8180\u6DF1\u5C42"],pecmaj:["Chest","\u80F8\u5927\u808C","\u80F8\u90E8"],pecmin:["Deep chest","\u80F8\u5C0F\u808C","\u80F8\u90E8\u6DF1\u5C42"],serratus:["Side of ribs","\u524D\u952F\u808C","\u808B\u9AA8\u4FA7\u9762"],lats:["Wide back","\u80CC\u9614\u808C\u4E0E\u5927\u5706\u808C","\u80CC\u90E8\u4E24\u4FA7"],biceps:["Front of upper arm","\u80B1\u4E8C\u5934\u808C\u4E0E\u80B1\u808C","\u4E0A\u81C2\u524D\u9762"],triceps:["Back of upper arm","\u80B1\u4E09\u5934\u808C","\u4E0A\u81C2\u540E\u9762"],faflex:["Inner forearm (grip)","\u524D\u81C2\u5C48\u808C","\u524D\u81C2\u5185\u4FA7(\u63E1\u529B)"],faext:["Outer forearm","\u524D\u81C2\u4F38\u808C","\u524D\u81C2\u5916\u4FA7"],hand:["Hand","\u624B\u5185\u5728\u808C","\u624B\u638C"],erthor:["Upper back","\u80F8\u6BB5\u7AD6\u810A\u808C","\u4E0A\u80CC"],erlum:["Lower back","\u8170\u6BB5\u7AD6\u810A\u808C","\u4E0B\u80CC(\u8170)"],multif:["Deep lower back","\u591A\u88C2\u808C\u4E0E\u56DE\u65CB\u808C","\u8170\u90E8\u6DF1\u5C42"],ql:["Side of waist","\u8170\u65B9\u808C","\u8170\u4FA7\u6DF1\u5C42"],serpost:["Back ribs","\u540E\u952F\u808C","\u80CC\u90E8\u808B\u9AA8"],interc:["Rib muscles","\u808B\u95F4\u808C","\u808B\u9AA8\u808C\u8089"],diaph:["Breathing muscle","\u8188\u808C","\u547C\u5438\u808C(\u6A2A\u8188\u819C)"],rectab:["Front of tummy","\u8179\u76F4\u808C","\u809A\u5B50\u524D\u9762"],obliq:["Side of tummy","\u8179\u659C\u808C","\u809A\u5B50\u4FA7\u9762"],tra:["Deep tummy","\u8179\u6A2A\u808C","\u809A\u5B50\u6DF1\u5C42"],pelvic:["Pelvic floor","\u76C6\u5E95\u808C","\u9AA8\u76C6\u5E95"],iliopsoas:["Front of hip","\u9AC2\u8170\u808C","\u9ACB\u90E8\u524D\u9762"],glmax:["Buttock","\u81C0\u5927\u808C","\u81C0\u90E8"],glmed:["Side of hip","\u81C0\u4E2D\u808C\u4E0E\u81C0\u5C0F\u808C","\u81C0\u90E8\u4FA7\u9762"],tfl:["Outer thigh strap","\u9614\u7B4B\u819C\u5F20\u808C\u4E0E\u9AC2\u80EB\u675F","\u5927\u817F\u5916\u4FA7"],piri:["Deep buttock","\u68A8\u72B6\u808C\u4E0E\u6DF1\u5C42\u65CB\u8F6C\u808C","\u81C0\u90E8\u6DF1\u5C42"],quadrf:["Front of thigh, middle","\u80A1\u76F4\u808C","\u5927\u817F\u524D\u9762\u4E2D\u95F4"],vasti:["Front of thigh","\u80A1\u808C\u7FA4","\u5927\u817F\u524D\u9762"],sart:["Inner thigh strap","\u7F1D\u5320\u808C\u4E0E\u80A1\u8584\u808C","\u5927\u817F\u5185\u4FA7\u957F\u6761"],hams:["Back of thigh","\u8158\u7EF3\u808C","\u5927\u817F\u540E\u9762"],adduct:["Inner thigh","\u5185\u6536\u808C","\u5927\u817F\u5185\u4FA7"],gastroc:["Calf","\u8153\u80A0\u808C","\u5C0F\u817F\u809A"],soleus:["Deep calf","\u6BD4\u76EE\u9C7C\u808C","\u5C0F\u817F\u6DF1\u5C42"],tibant:["Shin","\u80EB\u9AA8\u524D\u808C\u4E0E\u4F38\u8DBE\u808C","\u5C0F\u817F\u524D\u9762"],tibpost:["Arch support","\u80EB\u9AA8\u540E\u808C\u4E0E\u5C48\u8DBE\u808C","\u8DB3\u5F13\u652F\u6491\u808C"],fibul:["Outer shin","\u8153\u9AA8\u808C","\u5C0F\u817F\u5916\u4FA7"],foot:["Foot","\u8DB3\u5185\u5728\u808C","\u811A\u5E95"],jaw:["Jaw","\u5480\u56BC\u808C","\u4E0B\u5DF4"],face:["Face","\u9762\u90E8\u808C\u8089","\u8138\u90E8"]},Du={uptrap:["\u62AC\u8D77\u5E76\u7A33\u5B9A\u80A9\u9888\u3002","\u901A\u5E38\u662F\u7EF7\u7D27\u3001\u8FC7\u52B3,\u800C\u4E0D\u662F\u53D8\u5C0F\u3002"],lotrap:["\u628A\u80A9\u80DB\u9AA8\u5F80\u540E\u5F80\u4E0B\u62C9\u3002","\u80A9\u8180\u5411\u524D\u5377,\u8116\u5B50\u66F4\u8D39\u529B\u3002"],rhomb:["\u8BA9\u80A9\u80DB\u9AA8\u9760\u8FD1\u810A\u690E\u3002","\u80A9\u80DB\u9AA8\u5206\u5F00,\u4E0A\u80CC\u53D8\u5706\u3002"],levscap:["\u63D0\u8D77\u80A9\u80DB\u9AA8\u3001\u8F6C\u52A8\u8116\u5B50\u3002","\u5934\u5F80\u524D\u4F38\u65F6\u4F1A\u7EF7\u7D27\u3002"],scm:["\u8F6C\u5934\u548C\u5F2F\u8116\u5B50\u3002","\u9888\u6DF1\u5C42\u65E0\u529B\u65F6\u4F1A\u7EF7\u7D27\u3002"],scal:["\u4FA7\u5F2F\u8116\u5B50,\u5E2E\u52A9\u547C\u5438\u3002","\u592A\u7D27\u4F1A\u538B\u8FEB\u901A\u5F80\u624B\u81C2\u7684\u795E\u7ECF\u3002"],dnf:["\u6536\u4E0B\u5DF4,\u8BA9\u5934\u4FDD\u6301\u5E73\u8861\u3002","\u5934\u4F1A\u5F80\u524D\u6ED1\u3002"],subocc:["\u5FAE\u8C03\u5934\u90E8\u4F4D\u7F6E\u3002","\u5934\u524D\u503E\u65F6\u4F1A\u7EF7\u7D27,\u8BA9\u773C\u775B\u4FDD\u6301\u5E73\u89C6\u3002"],neckext:["\u6491\u8D77\u5934\u90E8\u3002","\u5BB9\u6613\u7D2F,\u5230\u508D\u665A\u5934\u5C31\u5F80\u4E0B\u5782\u3002"],hyoid:["\u541E\u54BD\u65F6\u79FB\u52A8\u820C\u9AA8\u548C\u5589\u5934\u3002","\u541E\u54BD\u548C\u8BF4\u8BDD\u53D8\u5F97\u8F83\u5F31\u3002"],deltant:["\u628A\u624B\u5F80\u524D\u4E3E\u3002","\u5F88\u96BE\u4F38\u624B\u62FF\u67B6\u4E0A\u7684\u4E1C\u897F\u3002"],deltmid:["\u628A\u624B\u5F80\u65C1\u8FB9\u4E3E\u3002","\u7A7F\u8863\u670D\u53D8\u56F0\u96BE\u3002"],deltpost:["\u628A\u624B\u5F80\u540E\u62C9\u3002","\u80A9\u8180\u5411\u524D\u5377\u3002"],cuff:["\u8BA9\u80A9\u5173\u8282\u7A33\u5B9A\u5728\u4E2D\u95F4\u3002","\u4E3E\u624B\u65F6\u80A9\u8180\u4F1A\u5939\u75DB\u3002"],pecmaj:["\u63A8\u4E1C\u897F\u548C\u62E5\u62B1\u3002","\u5E38\u5E38\u53C8\u5F31\u53C8\u7D27,\u628A\u80A9\u8180\u62C9\u5411\u524D\u3002"],pecmin:["\u628A\u80A9\u80DB\u9AA8\u5F80\u524D\u503E\u3002","\u592A\u7D27\u4F1A\u9020\u6210\u5706\u80A9\u3002"],serratus:["\u8BA9\u80A9\u80DB\u9AA8\u8D34\u4F4F\u808B\u9AA8\u3002","\u80A9\u80DB\u9AA8\u4F1A\u50CF\u7FC5\u8180\u4E00\u6837\u7A81\u51FA\u3002"],lats:["\u628A\u624B\u5F80\u4E0B\u5F80\u540E\u62C9\u3002","\u4ECE\u6905\u5B50\u6216\u6D74\u7F38\u62C9\u8D77\u8EAB\u4F53\u8F83\u96BE\u3002"],biceps:["\u5F2F\u624B\u8098\u3001\u63D0\u4E1C\u897F\u3002","\u63D0\u83DC\u7BEE\u53D8\u56F0\u96BE\u3002"],triceps:["\u4F38\u76F4\u624B\u8098\u3001\u63A8\u4E1C\u897F\u3002","\u7528\u624B\u6491\u7740\u6905\u5B50\u7AD9\u8D77\u6765\u8F83\u96BE\u3002"],faflex:["\u63E1\u4E1C\u897F\u3001\u5F2F\u624B\u6307\u3002","\u5F00\u74F6\u76D6\u3001\u62FF\u94A5\u5319\u3001\u6276\u680F\u6746\u53D8\u56F0\u96BE\u3002"],faext:["\u62AC\u624B\u8155\u3001\u5F20\u5F00\u624B\u3002","\u624B\u8155\u4E0D\u7A33,\u63E1\u529B\u5C31\u53D8\u5F31\u3002"],hand:["\u624B\u6307\u7CBE\u7EC6\u52A8\u4F5C\u3002","\u6263\u7EBD\u6263\u3001\u7528\u7B77\u5B50\u53D8\u56F0\u96BE\u3002"],erthor:["\u8BA9\u4E0A\u80CC\u633A\u76F4\u3002","\u4E0A\u80CC\u53D8\u5706\u3001\u9A7C\u80CC\u3002"],erlum:["\u8BA9\u8170\u90E8\u633A\u76F4\u3002","\u7AD9\u7740\u6216\u6D17\u7897\u65F6\u8170\u5BB9\u6613\u7D2F\u3002"],multif:["\u7A33\u5B9A\u6BCF\u4E00\u8282\u810A\u690E\u3002","\u810A\u690E\u4E0D\u591F\u7A33,\u8170\u75DB\u5BB9\u6613\u590D\u53D1\u3002"],ql:["\u8FDE\u63A5\u808B\u9AA8\u548C\u9AA8\u76C6,\u4FDD\u6301\u8170\u90E8\u6C34\u5E73\u3002","\u4E00\u8FB9\u592A\u7D27\u4F1A\u628A\u9ACB\u90E8\u62C9\u9AD8\u3002"],serpost:["\u5E2E\u52A9\u808B\u9AA8\u6D3B\u52A8\u3002","\u65E5\u5E38\u5F71\u54CD\u5F88\u5C0F\u3002"],interc:["\u5E26\u52A8\u808B\u9AA8\u547C\u5438\u3002","\u547C\u5438\u53D8\u6D45\u3002"],diaph:["\u6700\u4E3B\u8981\u7684\u547C\u5438\u808C\u3002","\u722C\u697C\u68AF\u65F6\u66F4\u5BB9\u6613\u5598\u3002"],rectab:["\u5F2F\u66F2\u8EAB\u4F53\u3001\u5E2E\u52A9\u5750\u8D77\u6765\u3002","\u8D77\u5E8A\u53D8\u56F0\u96BE\u3002"],obliq:["\u8F6C\u8EAB\u548C\u4FA7\u5F2F\u3002","\u8F6C\u8EAB\u3001\u7AD9\u7A33\u7684\u53CD\u5E94\u53D8\u6162\u3002"],tra:["\u50CF\u5929\u7136\u7684\u62A4\u8170\u3002","\u8170\u90E8\u5C11\u4E86\u652F\u6491\u3002"],pelvic:["\u6258\u4F4F\u8180\u80F1\u548C\u80A0\u9053\u3002","\u54B3\u55FD\u6216\u8D76\u53BB\u5395\u6240\u65F6\u4F1A\u6F0F\u5C3F\u3002"],iliopsoas:["\u62AC\u819D\u76D6\u3001\u7A33\u5B9A\u8170\u90E8\u3002","\u6B65\u5B50\u53D8\u5C0F\u3002\u4E45\u5750\u4E5F\u4F1A\u8BA9\u5B83\u53D8\u7D27\u3002"],glmax:["\u5E2E\u4F60\u7AD9\u8D77\u6765\u548C\u722C\u697C\u68AF\u3002","\u4ECE\u6905\u5B50\u7AD9\u8D77\u6765\u8981\u7528\u624B\u6491\u3002"],glmed:["\u5355\u811A\u7AD9\u65F6\u4FDD\u6301\u9AA8\u76C6\u6C34\u5E73\u3002","\u8D70\u8DEF\u6447\u6446,\u5E73\u8861\u53D8\u5DEE\u3002"],tfl:["\u7A33\u5B9A\u9ACB\u548C\u819D\u5916\u4FA7\u3002","\u81C0\u4FA7\u65E0\u529B\u65F6\u4F1A\u7EF7\u7D27\u3002"],piri:["\u8BA9\u9ACB\u90E8\u5916\u8F6C\u3002","\u592A\u7D27\u53EF\u80FD\u523A\u6FC0\u5750\u9AA8\u795E\u7ECF\u3002"],quadrf:["\u8E22\u817F\u548C\u62AC\u817F\u3002","\u662F\u6700\u5FEB\u53D8\u5C0F\u7684\u808C\u8089\u4E4B\u4E00\u3002"],vasti:["\u4F38\u76F4\u819D\u76D6\u3001\u63A7\u5236\u5750\u4E0B\u3002","\u819D\u76D6\u53D1\u8F6F,\u8D70\u697C\u68AF\u4E0D\u5B89\u5168\u3002"],sart:["\u8DF7\u817F\u3001\u7A33\u5B9A\u819D\u5185\u4FA7\u3002","\u819D\u5185\u4FA7\u63A7\u5236\u53D8\u5DEE\u3002"],hams:["\u5F2F\u819D\u76D6\u3001\u8D70\u8DEF\u65F6\u5239\u8F66\u3002","\u6B65\u5B50\u53D8\u5C0F,\u63A8\u529B\u53D8\u5F31\u3002"],adduct:["\u628A\u53CC\u817F\u5939\u62E2\u3002","\u4FA7\u6B65\u4E0D\u7A33\u3002"],gastroc:["\u8D70\u8DEF\u65F6\u8E6C\u5730\u3002","\u8D70\u8DEF\u53D8\u6162\u3002"],soleus:["\u6574\u5929\u6491\u4F4F\u4F60\u7AD9\u7ACB\u3002","\u662F\u6D4B\u91CF\u4E2D\u6700\u8010\u8001\u7684\u817F\u90E8\u808C\u8089\u3002"],tibant:["\u62AC\u8D77\u811A\u5C16\u3002","\u811A\u5C16\u5BB9\u6613\u52FE\u5230\u8DEF\u6CBF\u548C\u5730\u57AB\u800C\u8DCC\u5012\u3002"],tibpost:["\u6258\u8D77\u8DB3\u5F13\u3002","\u8DB3\u5F13\u584C\u4E0B\u3002"],fibul:["\u9632\u6B62\u811A\u8E1D\u626D\u4F24\u3002","\u66F4\u5BB9\u6613\u626D\u5230\u811A\u3002"],foot:["\u6293\u4F4F\u5730\u9762\u3002","\u5E73\u8861\u53D8\u5DEE\u3002"],jaw:["\u5480\u56BC\u3002","\u5C11\u5403\u8F83\u786C\u7684\u98DF\u7269,\u86CB\u767D\u8D28\u4E5F\u5403\u5C11\u4E86\u3002"],face:["\u505A\u8868\u60C5\u3002","\u6CA1\u6709\u6A21\u62DF\u3002"]},Uu={uptrap:"\u80A9\u8180\u8038\u8D77,\u5934\u6B6A\u5411\u90A3\u8FB9,\u808C\u8089\u50CF\u786C\u7EF3\u4E00\u6837\u9F13\u8D77\u6765\u3002",lotrap:"\u80A9\u80DB\u9AA8\u62C9\u4E0D\u4F4F,\u80A9\u8180\u5411\u524D\u5377,\u7531\u4E0A\u659C\u65B9\u808C\u4EE3\u52B3\u3002",rhomb:"\u80A9\u80DB\u9AA8\u79BB\u5F00\u810A\u690E,\u80A9\u8180\u5411\u524D\u6EDA\u3002",levscap:"\u90A3\u8FB9\u8116\u5B50\u50CF\u9501\u4F4F,\u8F6C\u5934\u5F88\u50F5\u3002",scm:"\u8116\u5B50\u524D\u9762\u6709\u4E00\u6761\u7B4B\u51F8\u51FA\u6765,\u5934\u6B6A\u5411\u4E00\u8FB9\u3002",scal:"\u8116\u5B50\u4FA7\u9762\u7EF7\u7D27,\u6709\u4E9B\u4EBA\u4F1A\u523A\u6FC0\u5230\u624B\u81C2\u795E\u7ECF\u3002",dnf:"\u4E0B\u5DF4\u5F80\u524D\u4F38,\u540E\u8111\u52FA\u4E0B\u65B9\u7684\u808C\u8089\u7EF7\u7D27\u6765\u4FDD\u6301\u5E73\u89C6\u3002",subocc:"\u5934\u5F80\u524D\u5E76\u7A0D\u5FAE\u540E\u4EF0,\u662F\u7D27\u5F20\u578B\u5934\u75DB\u5E38\u89C1\u7684\u9178\u75DB\u70B9\u3002",neckext:"\u5934\u611F\u89C9\u5F88\u91CD,\u6162\u6162\u5F80\u524D\u6389,\u508D\u665A\u6700\u660E\u663E\u3002",hyoid:"\u59FF\u52BF\u51E0\u4E4E\u4E0D\u53D8,\u53D7\u5F71\u54CD\u7684\u662F\u541E\u54BD\u548C\u58F0\u97F3\u3002",deltant:"\u5F80\u524D\u4E3E\u624B\u65E0\u529B,\u8116\u5B50\u4F1A\u6765\u5E2E\u5FD9\u3002",deltmid:"\u4FA7\u4E3E\u624B\u65F6\u6574\u4E2A\u80A9\u8180\u4F1A\u8038\u8D77\u6765\u3002",deltpost:"\u80F8\u90E8\u62C9\u529B\u5360\u4E0A\u98CE,\u80A9\u8180\u5411\u524D\u6EDA\u3002",cuff:"\u80A9\u5173\u8282\u4E0D\u5728\u6B63\u4E2D,\u4E3E\u624B\u53EF\u80FD\u5939\u75DB\u3002",pecmaj:"\u59FF\u52BF\u51E0\u4E4E\u4E0D\u53D8,\u4F46\u4ECE\u6905\u5B50\u6216\u5730\u4E0A\u6491\u8D77\u6765\u5F88\u96BE\u3002",pecmin:"\u628A\u80A9\u80DB\u9AA8\u5F80\u524D\u62C9,\u9020\u6210\u5706\u80A9\u3002",serratus:"\u80A9\u80DB\u9AA8\u50CF\u7FC5\u8180\u4E00\u6837\u79BB\u5F00\u808B\u9AA8\u3002",lats:"\u59FF\u52BF\u53D8\u5316\u5C0F,\u62C9\u8D77\u8EAB\u4F53\u7684\u529B\u91CF\u53D8\u5F31\u3002",biceps:"\u59FF\u52BF\u51E0\u4E4E\u4E0D\u53D8,\u63D0\u540C\u6837\u7684\u888B\u5B50\u65F6\u524D\u81C2\u8981\u66F4\u7528\u529B\u3002",triceps:"\u624B\u8098\u4E00\u76F4\u5F2F\u7740,\u6491\u6905\u5B50\u7AD9\u8D77\u6765\u4E5F\u505A\u4E0D\u5230\u3002",faflex:"\u524D\u81C2\u53D8\u786C,\u624B\u8155\u5F2F\u3001\u624B\u6307\u5377,\u6B63\u4E2D\u795E\u7ECF\u53EF\u80FD\u53D1\u9EBB\u3002",faext:"\u624B\u8155\u5782\u4E0B,\u63E1\u529B\u53D8\u5F31,\u624B\u8098\u5916\u4FA7\u53D7\u538B\u3002",hand:"\u624B\u6307\u53D8\u6210\u722A\u5F62,\u6263\u7EBD\u6263\u7B49\u7EC6\u6D3B\u5F88\u96BE\u3002",erthor:"\u4E0A\u80CC\u53D8\u5706,\u5934\u4E5F\u8DDF\u7740\u5F80\u524D\u3002",erlum:"\u8EAB\u4F53\u5F80\u90A3\u8FB9\u584C,\u8170\u90E8\u53D8\u5E73\u3002",multif:"\u810A\u690E\u4E0D\u7A33,\u5927\u5757\u80CC\u808C\u7EF7\u7D27,\u8EAB\u4F53\u503E\u659C,\u795E\u7ECF\u6839\u53EF\u80FD\u53D7\u523A\u6FC0\u3002",ql:"\u8170\u90E8\u6491\u4E0D\u4F4F\u9AA8\u76C6,\u90A3\u8FB9\u5F80\u4E0B\u6389\u3002",serpost:"\u59FF\u52BF\u6CA1\u6709\u660E\u663E\u53D8\u5316,\u53EA\u662F\u8F85\u52A9\u547C\u5438\u3002",interc:"\u808B\u9AA8\u5F20\u4E0D\u5F00,\u547C\u5438\u53D8\u6D45\u3002",diaph:"\u6BCF\u6B21\u547C\u5438\u90FD\u8981\u8116\u5B50\u5E2E\u5FD9,\u8116\u5B50\u5C31\u7EF7\u7D27\u3002",rectab:"\u9AA8\u76C6\u524D\u503E,\u809A\u5B50\u4E0B\u5782,\u8170\u90E8\u8FC7\u5F2F\u3002",obliq:"\u8170\u4FA7\u5931\u53BB\u652F\u6491,\u8F6C\u8EAB\u65E0\u529B\u3002",tra:"\u5929\u7136\u62A4\u8170\u677E\u4E86,\u80CC\u808C\u53EA\u597D\u7EF7\u7D27\u6765\u4EE3\u66FF\u3002",pelvic:"\u59FF\u52BF\u51E0\u4E4E\u4E0D\u53D8,\u5E38\u89C1\u8868\u73B0\u662F\u6F0F\u5C3F\u3002",iliopsoas:"\u53C8\u5C0F\u53C8\u77ED,\u628A\u9AA8\u76C6\u5F80\u524D\u62C9,\u8170\u90E8\u8FC7\u5F2F\u3002",glmax:"\u9ACB\u90E8\u4F38\u4E0D\u76F4,\u817F\u540E\u808C\u548C\u8170\u4EE3\u52B3\u3002",glmed:"\u53E6\u4E00\u8FB9\u9AA8\u76C6\u5F80\u4E0B\u6389,\u8EAB\u4F53\u6B6A\u8FC7\u53BB,\u819D\u76D6\u5411\u5185\u3002",tfl:"\u5927\u817F\u5916\u4FA7\u7EF7\u7D27,\u628A\u819D\u76D6\u5F80\u5185\u62C9\u3002",piri:"\u81C0\u90E8\u6DF1\u5C42\u5939\u7D27,\u6709\u4E9B\u4EBA\u4F1A\u523A\u6FC0\u5750\u9AA8\u795E\u7ECF\u3002",quadrf:"\u62AC\u817F\u53D8\u6162,\u819D\u76D6\u4F38\u4E0D\u76F4\u3002",vasti:"\u819D\u76D6\u4E00\u76F4\u5F2F\u7740,\u8EAB\u4F53\u9760\u5411\u53E6\u4E00\u6761\u817F\u3002",sart:"\u819D\u5185\u4FA7\u5C11\u4E86\u7A33\u5B9A,\u5411\u5185\u504F\u3002",hams:"\u9AA8\u76C6\u524D\u503E,\u8170\u90E8\u786C\u6491\u3002",adduct:"\u53CC\u811A\u8D8A\u7AD9\u8D8A\u5F00\u6765\u4FDD\u6301\u5E73\u8861,\u4FA7\u6B65\u4E0D\u7A33\u3002",gastroc:"\u8E6C\u5730\u65E0\u529B,\u6B65\u5B50\u53D8\u5C0F\u3002",soleus:"\u5C0F\u817F\u5F80\u524D\u503E,\u7AD9\u7ACB\u65F6\u819D\u76D6\u5F2F\u7740\u3002",tibant:"\u811A\u5C16\u4E0B\u5782\u3002\u6309\u201C\u8D70\u8DEF\u201D\u53EF\u770B\u5230\u5782\u8DB3\u548C\u62AC\u9ACB\u3002",tibpost:"\u8DB3\u5F13\u584C\u4E0B,\u817F\u5411\u5185\u8F6C\u3002",fibul:"\u811A\u8E1D\u5BB9\u6613\u5F80\u5916\u7FFB\u3002",foot:"\u8DB3\u5F13\u5C11\u4E86\u5C0F\u808C\u8089\u652F\u6491,\u5E73\u8861\u53D8\u5DEE\u3002",jaw:"\u59FF\u52BF\u4E0D\u53D8,\u592A\u9633\u7A74\u9178\u3001\u4E0B\u5DF4\u7D27\u3002"};var Mo={multif:["\u8170\u90E8\u6DF1\u5C42\u65E0\u529B",[["\u6DF1\u5C42\u7A33\u5B9A\u808C\u201C\u5173\u673A\u201D","\u810A\u690E\u65C1\u7684\u591A\u88C2\u808C\u4E00\u4FA7\u53D8\u5C0F\u3001\u5145\u6EE1\u8102\u80AA\u3002\u9996\u6B21\u5355\u4FA7\u8170\u75DB\u7684\u4EBA,\u8FD9\u5757\u808C\u8089\u5E76\u6CA1\u6709\u81EA\u5DF1\u6062\u590D\u3002"],["\u5927\u808C\u8089\u7EF7\u7D27\u6765\u4FDD\u62A4","\u540C\u4FA7\u7684\u957F\u80CC\u808C\u548C\u8170\u4FA7\u808C\u7EF7\u7D27\u3001\u9F13\u8D77\u6765\u4FDD\u62A4\u5173\u8282,\u5C31\u662F\u810A\u690E\u65C1\u6478\u5230\u7684\u90A3\u6761\u786C\u7EF3\u3002"],["\u810A\u690E\u503E\u659C\u5F2F\u66F2","\u62C9\u529B\u4E0D\u5E73\u5747,\u8EAB\u4F53\u5C31\u6B6A\u5411\u90A3\u8FB9\u3002\u8001\u5E74\u4EBA\u6DF1\u5C42\u808C\u8089\u6D41\u5931\u4E0D\u5747,\u5E38\u4E0E\u8F83\u5927\u7684\u9000\u5316\u6027\u4FA7\u5F2F\u540C\u65F6\u51FA\u73B0,\u8C01\u5148\u8C01\u540E\u4ECD\u6709\u4E89\u8BAE\u3002"],["\u795E\u7ECF\u51FA\u53E3\u53D8\u7A84","\u51F9\u9677\u90A3\u4E00\u4FA7\u7684\u690E\u95F4\u76D8\u548C\u795E\u7ECF\u5B54\u53D8\u7D27\u3002\u795E\u7ECF\u6839\u53D7\u523A\u6FC0\u65F6,\u75BC\u75DB\u3001\u53D1\u9EBB\u4F1A\u4F20\u5230\u817F\u3002"],["\u81C0\u90E8\u548C\u817F\u90E8\u808C\u8089\u53D8\u5F31","\u75BC\u75DB\u52A0\u4E0A\u795E\u7ECF\u4FE1\u53F7\u5DEE,\u90A3\u6761\u817F\u7528\u5F97\u5C11,\u81C0\u90E8\u3001\u5927\u817F\u548C\u5C0F\u817F\u90FD\u53D8\u5C0F\u3002"],["\u91CD\u5FC3\u504F\u79FB,\u819D\u76D6\u6297\u8BAE","\u66F4\u591A\u4F53\u91CD\u538B\u5728\u4E00\u6761\u817F\u4E0A\u3002\u81C0\u548C\u5927\u817F\u65E0\u529B,\u819D\u76D6\u5C31\u53EF\u80FD\u9178\u75DB\u3001\u80BF\u80C0\u3001\u50F5\u786C\u3002"]]],glmed:["\u81C0\u4FA7\u65E0\u529B",[["\u81C0\u4FA7\u808C\u8089\u53D8\u5C0F","\u5355\u811A\u7AD9\u7ACB\u65F6,\u81C0\u4E2D\u808C\u8D1F\u8D23\u4FDD\u6301\u9AA8\u76C6\u6C34\u5E73\u3002\u4E45\u5750\u4F1A\u8BA9\u5B83\u6162\u6162\u53D8\u5F31\u3002"],["\u9AA8\u76C6\u5F80\u4E0B\u6389","\u6BCF\u8D70\u4E00\u6B65,\u53E6\u4E00\u8FB9\u9AA8\u76C6\u5C31\u4E0B\u6C89,\u8EAB\u4F53\u4E5F\u6B6A\u8FC7\u6765\u5E2E\u5FD9\u3002"],["\u5927\u817F\u5916\u4FA7\u7EF7\u7D27","\u9614\u7B4B\u819C\u5F20\u808C\u4EE3\u52B3,\u62C9\u7D27\u9AC2\u80EB\u675F;\u53E6\u4E00\u4FA7\u7684\u8170\u4E5F\u8DDF\u7740\u7EF7\u7D27\u3002"],["\u819D\u76D6\u5411\u5185\u504F","\u81C0\u90E8\u63A7\u5236\u4E0D\u597D,\u819D\u76D6\u53D7\u529B\u6539\u53D8\u3002\u7814\u7A76\u53D1\u73B0,\u81C0\u4FA7\u65E0\u529B\u4E0E\u90E8\u5206\u5973\u6027\u819D\u75DB\u52A0\u91CD\u6709\u5173\u3002"],["\u5E73\u8861\u5931\u5B88","\u5355\u811A\u7AD9\u7684\u65F6\u95F4\u53D8\u77ED,\u4FA7\u6B65\u53D8\u6162,\u4E00\u4E2A\u8E09\u8DC4\u5C31\u4F1A\u8DCC\u5012\u3002"]]],glmax:["\u81C0\u90E8\u65E0\u529B",[["\u4E3B\u8981\u81C0\u808C\u9000\u5316","\u957F\u65F6\u95F4\u5750\u7740,\u81C0\u5927\u808C\u51E0\u4E4E\u6CA1\u6709\u5DE5\u4F5C\u3002"],["\u8170\u548C\u817F\u540E\u808C\u4EE3\u52B3","\u7AD9\u8D77\u6765\u65F6,\u8170\u90E8\u548C\u5927\u817F\u540E\u4FA7\u66F4\u7528\u529B,\u6478\u8D77\u6765\u53C8\u7D27\u53C8\u786C\u3002"],["\u81C0\u90E8\u6DF1\u5C42\u5939\u7D27","\u68A8\u72B6\u808C\u8FC7\u52B3,\u6709\u4E9B\u4EBA\u4F1A\u523A\u6FC0\u65C1\u8FB9\u7684\u5750\u9AA8\u795E\u7ECF\u3002"],["\u7AD9\u8D77\u6765\u8981\u7528\u624B\u6491","\u81C0\u90E8\u6CA1\u529B,\u819D\u76D6\u591A\u51FA\u529B,\u5C31\u4F1A\u9178\u75DB\u3002"]]],vasti:["\u5927\u817F\u65E0\u529B",[["\u5927\u817F\u524D\u4FA7\u6700\u5148\u53D8\u5C0F","25\u523075\u5C81\u4E4B\u95F4,\u80A1\u56DB\u5934\u808C\u7EA6\u5C11\u56DB\u5206\u4E4B\u4E00,\u80A1\u76F4\u808C\u7EA6\u5C11\u4E09\u5206\u4E4B\u4E00,\u529B\u91CF\u4E0B\u964D\u5F97\u66F4\u5FEB\u3002"],["\u819D\u76D6\u603B\u662F\u5FAE\u5F2F","\u5927\u817F\u65E0\u529B,\u819D\u76D6\u9501\u4E0D\u76F4,\u7AD9\u548C\u8D70\u90FD\u6709\u70B9\u8E72\u7740\u3002"],["\u817F\u540E\u808C\u548C\u5C0F\u817F\u7EF7\u7D27","\u6574\u5929\u7EF4\u6301\u5F2F\u66F2\u7684\u59FF\u52BF,\u6162\u6162\u53D8\u50F5\u3002"],["\u819D\u5173\u8282\u9178\u75DB","\u5C11\u4E86\u808C\u8089\u5438\u6536\u51B2\u51FB,\u5173\u8282\u538B\u529B\u66F4\u5927;\u80BF\u80C0\u53C8\u8BA9\u5927\u817F\u66F4\u4F7F\u4E0D\u4E0A\u529B\u3002"],["\u53E6\u4E00\u6761\u817F\u548C\u8170\u8FC7\u52B3","\u8EAB\u4F53\u9760\u5411\u597D\u7684\u90A3\u6761\u817F,\u90A3\u8FB9\u7684\u9ACB\u548C\u8170\u5F00\u59CB\u9178\u3002"]]],hams:["\u817F\u540E\u808C\u53C8\u7D27\u53C8\u5F31",[["\u4E45\u5750\u8BA9\u5B83\u53C8\u77ED\u53C8\u5F31","\u5927\u817F\u540E\u4FA7\u53D8\u5C0F,\u5750\u7740\u65F6\u53C8\u4E00\u76F4\u7F29\u77ED\u3002"],["\u9AA8\u76C6\u5F80\u4E0B\u5377","\u592A\u7D27\u7684\u817F\u540E\u808C\u628A\u5750\u9AA8\u5F80\u4E0B\u62C9,\u8170\u90E8\u53D8\u5E73\u3002"],["\u8170\u90E8\u5F2F\u5706\u3001\u53D7\u4F24","\u5F2F\u8170\u65F6\u7528\u8170\u800C\u4E0D\u662F\u7528\u9ACB\u3002"],["\u6B65\u5B50\u53D8\u77ED","\u6446\u817F\u548C\u5239\u8F66\u7684\u529B\u91CF\u53D8\u5C0F,\u8D70\u8DEF\u53C8\u6162\u53C8\u4E0D\u7A33\u3002"]]],gastroc:["\u5C0F\u817F\u53C8\u5F31\u53C8\u7D27",[["\u5C0F\u817F\u53D8\u7EC6","\u8153\u80A0\u808C\u6BD4\u4E0B\u9762\u7684\u6BD4\u76EE\u9C7C\u808C\u7F29\u5C0F\u5F97\u5FEB\u5F88\u591A;\u7814\u7A76\u4E2D\u5973\u6027\u7684\u6D41\u5931\u7EA6\u4E3A\u7537\u6027\u7684\u4E24\u500D\u3002"],["\u5269\u4E0B\u7684\u808C\u8089\u53D8\u7D27","\u5C0F\u817F\u53D8\u77ED,\u811A\u8E1D\u5F2F\u4E0D\u4E0B\u53BB\u3002"],["\u811A\u8DDF\u548C\u8DB3\u5F13\u53D7\u529B","\u811A\u8E1D\u592A\u786C,\u811A\u5C31\u5411\u5185\u5012,\u811A\u5E95\u7EC4\u7EC7\u88AB\u62C9\u626F\u3002"],["\u8E6C\u5730\u65E0\u529B,\u8D70\u8DEF\u53D8\u6162","\u6B65\u5B50\u53D8\u5C0F,\u53EA\u597D\u9760\u9ACB\u524D\u7684\u808C\u8089\u628A\u817F\u62C9\u8FC7\u53BB\u3002"]]],tibant:["\u5C0F\u817F\u524D\u4FA7\u65E0\u529B\u3001\u6613\u7ECA\u5012",[["\u62AC\u811A\u5C16\u7684\u808C\u8089\u53D8\u5F31","\u6BCF\u8D70\u4E00\u6B65,\u90FD\u662F\u5B83\u628A\u811A\u5C16\u62AC\u79BB\u5730\u9762\u3002"],["\u811A\u5C16\u4E0B\u5782","\u811A\u79BB\u5730\u7684\u9AD8\u5EA6\u51E0\u4E4E\u6CA1\u6709\u4E86,\u5730\u57AB\u3001\u8DEF\u6CBF\u3001\u62D6\u978B\u90FD\u6210\u4E86\u5371\u9669\u3002"],["\u62AC\u9AD8\u9ACB\u90E8\u6765\u8FC7\u5173","\u6539\u7531\u9ACB\u524D\u548C\u8170\u4FA7\u628A\u6574\u6761\u817F\u63D0\u8D77\u6765,\u5B83\u4EEC\u5C31\u7EF7\u7D27\u4E86\u3002"],["\u7ECA\u4E00\u4E0B\u5C31\u8DCC\u5012","\u811A\u8E1D\u65E0\u529B,\u53CD\u5E94\u4E5F\u6162\u3002\u7A81\u7136\u6216\u5355\u4FA7\u5782\u8DB3\u8981\u770B\u533B\u751F,\u53EF\u80FD\u662F\u795E\u7ECF\u95EE\u9898\u3002"]]],tibpost:["\u8DB3\u5F13\u584C\u9677",[["\u8DB3\u5F13\u652F\u6491\u53D8\u5F31","\u80EB\u9AA8\u540E\u808C\u548C\u8DB3\u90E8\u5C0F\u808C\u8089\u8D1F\u8D23\u6258\u8D77\u8DB3\u5F13\u3002"],["\u8DB3\u5F13\u53D8\u5E73","\u811A\u8DDF\u5411\u5916\u5012,\u811A\u770B\u8D77\u6765\u53D8\u957F\u3002"],["\u5C0F\u817F\u548C\u819D\u76D6\u8DDF\u7740\u5411\u5185","\u817F\u9AA8\u5411\u5185\u8F6C,\u819D\u5185\u4FA7\u53D7\u529B\u589E\u52A0\u3002"],["\u9ACB\u548C\u8170\u6765\u9002\u5E94","\u90A3\u6761\u817F\u50CF\u662F\u77ED\u4E86\u4E00\u70B9,\u9AA8\u76C6\u503E\u659C,\u4E00\u8FB9\u8170\u7EF7\u7D27\u3002"]]],iliopsoas:["\u9ACB\u524D\u592A\u7D27",[["\u4E45\u5750\u8BA9\u9ACB\u524D\u7F29\u77ED","\u9AC2\u8170\u808C\u968F\u5E74\u9F84\u53D8\u5C0F,\u5750\u7740\u65F6\u53C8\u4E00\u76F4\u7F29\u77ED\u3002"],["\u9AA8\u76C6\u524D\u503E","\u592A\u7D27\u7684\u808C\u8089\u628A\u8170\u690E\u5F80\u524D\u62C9,\u5F27\u5EA6\u52A0\u6DF1\u3002"],["\u81C0\u90E8\u548C\u8179\u90E8\u201C\u5173\u673A\u201D","\u5B83\u4EEC\u88AB\u62C9\u957F,\u51FA\u529B\u53D8\u5C11\u3002"],["\u8170\u90E8\u53D7\u6324\u538B","\u80CC\u808C\u6324\u6210\u4E00\u56E2,\u810A\u690E\u5C0F\u5173\u8282\u9178\u75DB,\u7AD9\u7740\u65F6\u6700\u660E\u663E\u3002"],["\u6B65\u5B50\u53D8\u77ED\u3001\u5F2F\u8170","\u9ACB\u6253\u4E0D\u5F00,\u8EAB\u4F53\u53EA\u597D\u524D\u503E\u6765\u8FC8\u6B65\u3002"]]],tra:["\u8179\u90E8\u6838\u5FC3\u65E0\u529B",[["\u5929\u7136\u62A4\u8170\u677E\u4E86","\u4E00\u98791507\u540D\u65E5\u672C\u6210\u4EBA\u7684\u7814\u7A76\u53D1\u73B0,\u8179\u90E8\u808C\u8089\u662F\u968F\u5E74\u9F84\u7F29\u5C0F\u6700\u660E\u663E\u7684\u808C\u8089\u4E4B\u4E00\u3002"],["\u809A\u5B50\u4E0B\u5782\u3001\u8170\u90E8\u8FC7\u5F2F","\u524D\u9762\u652F\u6491\u5C11\u4E86,\u9AA8\u76C6\u524D\u503E,\u8170\u5F80\u91CC\u5F2F\u3002"],["\u80CC\u808C\u786C\u6491","\u8170\u80CC\u808C\u72EC\u81EA\u627F\u62C5\u91CD\u91CF,\u6478\u8D77\u6765\u5F88\u786C\u3002"],["\u547C\u5438\u548C\u5E73\u8861\u53D7\u5F71\u54CD","\u6838\u5FC3\u4E5F\u5E2E\u52A9\u547C\u5438\u548C\u7AD9\u7A33\u3002"]]],pelvic:["\u76C6\u5E95\u808C\u65E0\u529B",[["\u540A\u5E8A\u677E\u4E86","\u751F\u4EA7\u3001\u66F4\u5E74\u671F\u3001\u524D\u5217\u817A\u624B\u672F\u548C\u957F\u671F\u7528\u529B\u90FD\u4F1A\u8BA9\u76C6\u5E95\u53D8\u5F31\u3002"],["\u5F00\u59CB\u6F0F\u5C3F","\u54B3\u55FD\u3001\u5927\u7B11\u6216\u7AD9\u8D77\u6765\u65F6\u53EF\u80FD\u6F0F\u5C3F\u3002"],["\u6D3B\u52A8\u53D8\u5C11","\u6015\u6F0F\u5C3F\u5C31\u4E0D\u51FA\u95E8,\u9ACB\u90E8\u548C\u6838\u5FC3\u4E5F\u53D8\u5F31\u3002"],["\u8D76\u5395\u6240\u5BB9\u6613\u8DCC\u5012","\u591C\u91CC\u817F\u65E0\u529B\u53C8\u8D76\u7740\u4E0A\u5395\u6240,\u662F\u5E38\u89C1\u7684\u8DCC\u5012\u539F\u56E0\u3002"]]],erthor:["\u4E0A\u80CC\u65E0\u529B\u4E0E\u9A7C\u80CC",[["\u633A\u80CC\u7684\u808C\u8089\u7D2F\u4E86","\u4E0A\u6BB5\u810A\u690E\u65C1\u548C\u80A9\u80DB\u9AA8\u4E4B\u95F4\u7684\u808C\u8089\u53D8\u5C0F\u3001\u8010\u529B\u53D8\u5DEE\u3002"],["\u80F8\u90E8\u53D8\u7D27\u5F80\u524D\u62C9","\u80F8\u808C\u7F29\u77ED,\u628A\u80A9\u8180\u5F80\u524D\u62C9\u3002"],["\u5934\u5F80\u524D\u6ED1","\u4E3A\u4E86\u770B\u524D\u65B9,\u4E0B\u5DF4\u5F80\u524D\u4F38,\u540E\u8111\u52FA\u548C\u80A9\u4E0A\u7684\u808C\u8089\u7EF7\u7D27\u3002"],["\u9AA8\u5934\u8BA9\u5F27\u5EA6\u66F4\u5F2F","\u810A\u690E\u9AA8\u8D28\u53D8\u8584\u4F1A\u88AB\u538B\u6241,\u9A7C\u80CC\u5C31\u6709\u4E00\u90E8\u5206\u56FA\u5B9A\u4E0B\u6765\u3002\u66F4\u5E74\u671F\u540E\u7684\u5973\u6027\u8F83\u5E38\u89C1\u3002"],["\u80BA\u3001\u80A9\u8180\u548C\u5E73\u8861\u90FD\u53D7\u5F71\u54CD","\u808B\u9AA8\u5F20\u4E0D\u5F00,\u624B\u4E3E\u4E0D\u9AD8,\u91CD\u5FC3\u8DD1\u5230\u811A\u7684\u524D\u9762\u3002"]]],uptrap:["\u80A9\u9888\u7D27\u7EF7",[["\u4E0A\u659C\u65B9\u808C\u5939\u7D27","\u538B\u529B\u3001\u770B\u5C4F\u5E55\u3001\u603B\u7528\u540C\u4E00\u8FB9\u80CC\u5305,\u518D\u52A0\u4E0A\u4E0B\u80CC\u65E0\u529B,\u8BA9\u5B83\u4E00\u76F4\u5F00\u7740,\u53D8\u786C\u9F13\u8D77\u3002"],["\u808C\u8089\u91CC\u7684\u8840\u6D41\u53D8\u5C11","\u808C\u8089\u4E00\u76F4\u7EF7\u7D27\u4F1A\u538B\u4F4F\u81EA\u5DF1\u7684\u5C0F\u8840\u7BA1,\u53D8\u5F97\u53C8\u9178\u53C8\u75DB\u3002\u8FD9\u53EA\u5F71\u54CD\u8FD9\u5757\u808C\u8089,\u4E0D\u5F71\u54CD\u5927\u8111\u3002"],["\u7D27\u5F20\u578B\u5934\u75DB","\u7D27\u5F20\u578B\u5934\u75DB\u7684\u4EBA,\u659C\u65B9\u808C\u548C\u9888\u90E8\u8F83\u5E38\u6709\u538B\u75DB\u70B9\u3002\u75BC\u75DB\u4F1A\u4F20\u5230\u540E\u8111\u52FA\u548C\u592A\u9633\u7A74\u3002"],["\u773C\u775B\u75B2\u52B3\u6216\u6A21\u7CCA","\u9888\u75DB\u7684\u4EBA\u8F83\u5E38\u6709\u89C6\u89C9\u4E0D\u9002,\u539F\u56E0\u4E0D\u660E\u3002\u65B0\u51FA\u73B0\u7684\u89C6\u529B\u6A21\u7CCA\u8981\u68C0\u67E5\u773C\u775B\u3002"],["\u9888\u524D\u808C\u8089\u538B\u8FEB\u624B\u81C2\u795E\u7ECF","\u6709\u4E9B\u4EBA\u7684\u624B\u81C2\u6216\u624B\u4F1A\u53D1\u9EBB\u3002"],["\u4F1A\u9020\u6210\u4E2D\u98CE\u5417?","\u6CA1\u6709\u53EF\u9760\u8BC1\u636E\u663E\u793A\u659C\u65B9\u808C\u592A\u7D27\u4F1A\u9020\u6210\u4E2D\u98CE\u3002\u5171\u540C\u98CE\u9669\u662F\u5C11\u8FD0\u52A8\u3001\u9AD8\u8840\u538B\u3001\u62BD\u70DF\u548C\u7CD6\u5C3F\u75C5\u3002\u7A81\u7136\u8138\u6B6A\u3001\u624B\u81C2\u65E0\u529B\u3001\u8BF4\u8BDD\u4E0D\u6E05\u662F\u6025\u75C7:\u8BF7\u6253995\u3002"]]],dnf:["\u5934\u524D\u503E",[["\u6536\u4E0B\u5DF4\u7684\u808C\u8089\u53D8\u5F31","\u8116\u5B50\u524D\u9762\u6DF1\u5C42\u7684\u808C\u8089\u4E0D\u518D\u628A\u5934\u5F80\u540E\u62C9\u3002"],["\u5934\u5F80\u524D\u79FB","\u5934\u8D8A\u5F80\u524D,\u8116\u5B50\u540E\u9762\u5C31\u8D8A\u5403\u529B\u3002"],["\u8116\u5B50\u524D\u7684\u7B4B\u51F8\u51FA\u6765","\u524D\u9762\u7684\u5E26\u72B6\u808C\u548C\u4E0A\u659C\u65B9\u808C\u8FC7\u52B3,\u53D8\u6210\u770B\u5F97\u89C1\u7684\u786C\u7B4B\u3002"],["\u4E0B\u5DF4\u3001\u541E\u54BD\u548C\u624B\u81C2\u4E5F\u53D7\u5F71\u54CD","\u54AC\u5408\u808C\u53D8\u7D27,\u541E\u54BD\u6548\u7387\u53D8\u5DEE,\u624B\u81C2\u795E\u7ECF\u53EF\u80FD\u53D7\u523A\u6FC0\u3002"]]],cuff:["\u80A9\u8180\u65E0\u529B",[["\u5C0F\u7A33\u5B9A\u808C\u53D8\u8584","\u80A9\u8896\u808C\u7FA4\u8BA9\u80A9\u5173\u8282\u7684\u7403\u4FDD\u6301\u5728\u6B63\u4E2D\u3002"],["\u7403\u5F80\u4E0A\u8DD1","\u4E3E\u624B\u65F6\u4F1A\u5939\u5230\u80A9\u5CF0\u4E0B\u7684\u808C\u8171\u3002"],["\u8116\u5B50\u6765\u5E2E\u5FD9","\u4E0A\u659C\u65B9\u808C\u8038\u80A9\u6765\u4E3E\u624B,\u5C31\u7EF7\u7D27\u4E86\u3002"],["\u8D8A\u75DB\u8D8A\u4E0D\u52A8","\u624B\u81C2\u4E0D\u6562\u52A8,\u4E09\u89D2\u808C\u548C\u624B\u81C2\u53D8\u5C0F,\u80A9\u8180\u53EF\u80FD\u50F5\u4F4F\u3002"],["\u524D\u81C2\u548C\u624B\u8FC7\u52B3","\u80A9\u8180\u4E0D\u7A33,\u524D\u81C2\u5C31\u8981\u63E1\u5F97\u66F4\u7528\u529B\u3002"]]],pecmaj:["\u80F8\u90E8\u592A\u7D27",[["\u80F8\u90E8\u7F29\u77ED","\u7528\u7535\u8111\u3001\u5F00\u8F66\u3001\u716E\u996D,\u624B\u90FD\u5728\u8EAB\u4F53\u524D\u9762\u3002"],["\u80A9\u8180\u5411\u5185\u6EDA","\u80A9\u80DB\u9AA8\u524D\u503E,\u524D\u952F\u808C\u548C\u4E0B\u659C\u65B9\u808C\u5931\u53BB\u63A7\u5236\u3002"],["\u80A9\u8180\u5939\u75DB","\u4E3E\u624B\u7684\u7A7A\u95F4\u53D8\u5C0F\u3002"],["\u624B\u81C2\u795E\u7ECF\u8840\u7BA1\u53D7\u6324","\u624B\u4E3E\u9AD8\u6216\u63D0\u91CD\u7269\u65F6\u53EF\u80FD\u53D1\u9EBB\u3002"]]],faflex:["\u524D\u81C2\u548C\u63E1\u529B\u592A\u7D27",[["\u63E1\u529B\u808C\u8089\u53D8\u786C","\u62E7\u5E03\u3001\u6ED1\u624B\u673A\u3001\u7528\u5DE5\u5177\u3001\u6293\u63E1\u628A,\u90FD\u8BA9\u524D\u81C2\u5C48\u808C\u7EF7\u7D27,\u9F13\u6210\u786C\u786C\u7684\u4E00\u6761\u3002"],["\u624B\u8155\u4E0D\u518D\u662F\u76F4\u7EBF","\u624B\u8155\u5F2F\u7740,\u808C\u8171\u5728\u72ED\u7A84\u7684\u901A\u9053\u91CC\u6469\u64E6\u3002"],["\u6B63\u4E2D\u795E\u7ECF\u53D7\u538B","\u8155\u7BA1\u80BF\u80C0,\u62C7\u6307\u3001\u98DF\u6307\u3001\u4E2D\u6307\u53D1\u9EBB,\u665A\u4E0A\u66F4\u660E\u663E\u3002"],["\u624B\u6307\u50F5\u786C\u3001\u62C7\u6307\u808C\u53D8\u5C0F","\u624B\u6307\u4F1A\u5361\u4F4F\u6216\u5377\u8D77\u6765,\u6263\u7EBD\u6263\u3001\u7528\u7B77\u5B50\u3001\u5F00\u74F6\u76D6\u90FD\u53D8\u96BE\u3002"],["\u624B\u8098\u548C\u80A9\u8180\u6765\u4EE3\u52B3","\u624B\u8098\u4E00\u76F4\u5F2F\u7740,\u80A9\u8180\u8038\u8D77\u5185\u6536,\u66FF\u624B\u505A\u4E8B\u3002"],["\u8116\u5B50\u4E5F\u52A0\u5165","\u80A9\u8180\u62C9\u626F\u8116\u5B50\u3002\u9888\u90E8\u795E\u7ECF\u95EE\u9898\u4E5F\u4F1A\u5F15\u8D77\u624B\u90E8\u75C7\u72B6,\u6700\u597D\u4E24\u8FB9\u90FD\u68C0\u67E5\u3002"]]],faext:["\u624B\u8098\u5916\u4FA7\u8FC7\u52B3",[["\u62AC\u624B\u8155\u7684\u808C\u8089\u8FC7\u52B3","\u62D6\u5730\u3001\u62E7\u5E03\u3001\u7528\u9F20\u6807,\u90FD\u8BA9\u524D\u81C2\u80CC\u4FA7\u5403\u529B\u3002"],["\u624B\u8098\u5916\u4FA7\u9178\u75DB","\u5171\u540C\u7684\u808C\u8171\u53D1\u708E,\u5C31\u662F\u7F51\u7403\u8098\u3002"],["\u63E1\u529B\u4E0B\u964D","\u624B\u8155\u4E0D\u7A33\u5C31\u63E1\u4E0D\u7D27,\u62FF\u6C34\u58F6\u4E5F\u75DB\u3002"],["\u80A9\u8180\u548C\u8116\u5B50\u7EF7\u7D27","\u4E0A\u81C2\u548C\u80A9\u8180\u7EF7\u7D27\u6765\u4FDD\u62A4\u624B\u8098\u3002"]]],triceps:["\u63A8\u529B\u4E0D\u8DB3\u7684\u624B\u81C2",[["\u4E0A\u81C2\u540E\u4FA7\u53D8\u7EC6","25\u523075\u5C81\u4E4B\u95F4,\u80B1\u4E09\u5934\u808C\u7EA6\u5C11\u4E94\u5206\u4E4B\u4E00\u3002"],["\u6491\u6905\u5B50\u7AD9\u4E0D\u8D77\u6765","\u624B\u81C2\u5E2E\u4E0D\u4E86\u817F,\u53EA\u597D\u6447\u6643\u7740\u7AD9\u8D77\u6765\u3002"],["\u4E0A\u81C2\u524D\u4FA7\u7F29\u77ED","\u624B\u8098\u4E00\u76F4\u5F2F\u7740,\u80B1\u4E8C\u5934\u808C\u53D8\u7D27\u3002"],["\u8DCC\u5012\u65F6\u6CA1\u6709\u4FDD\u62A4","\u624B\u6491\u4E0D\u4F4F,\u8DCC\u5012\u66F4\u5BB9\u6613\u4F24\u5230\u624B\u8155\u3001\u9ACB\u90E8\u6216\u5934\u3002"]]],biceps:["\u63D0\u529B\u4E0D\u8DB3\u7684\u624B\u81C2",[["\u4E0A\u81C2\u524D\u4FA7\u53D8\u7EC6","25\u523075\u5C81\u4E4B\u95F4,\u5C48\u8098\u808C\u7EA6\u5C11\u4E94\u5206\u4E4B\u4E00\u3002"],["\u524D\u81C2\u63E1\u5F97\u66F4\u7528\u529B","\u63D0\u888B\u5B50\u65F6\u524D\u81C2\u8FC7\u52B3\u3002"],["\u7528\u8EAB\u4F53\u7529\u6765\u5E2E\u5FD9","\u5F80\u540E\u6216\u5F80\u65C1\u8FB9\u503E\u6765\u63D0\u4E1C\u897F,\u8170\u5C31\u786C\u6491\u3002"],["\u5E72\u8106\u4E0D\u63D0\u4E1C\u897F","\u4E0D\u8D1F\u91CD,\u624B\u81C2\u7684\u808C\u8089\u548C\u9AA8\u8D28\u6D41\u5931\u5F97\u66F4\u5FEB\u3002"]]],adduct:["\u5927\u817F\u5185\u4FA7\u65E0\u529B",[["\u5927\u817F\u5185\u4FA7\u53D8\u7EC6","\u5185\u6536\u808C\u968F\u5E74\u9F84\u53D8\u5C0F,\u5973\u6027\u6BD4\u7537\u6027\u5FEB\u3002"],["\u7AD9\u5F97\u8D8A\u6765\u8D8A\u5F00","\u53CC\u811A\u5206\u5F00\u6765\u6C42\u7A33\u3002"],["\u8179\u80A1\u6C9F\u548C\u76C6\u5E95\u5931\u53BB\u652F\u6491","\u4FA7\u6B65\u53D8\u5F31,\u8179\u80A1\u6C9F\u5BB9\u6613\u62C9\u4F24\u3002"],["\u5F80\u4FA7\u8FB9\u8DCC\u5012","\u4FA7\u8DCC\u6700\u5BB9\u6613\u4F24\u5230\u9ACB\u90E8\u3002"]]]},Fu={"Hip hinge practice":"\u9ACB\u94F0\u94FE\u7EC3\u4E60","Bird-dog":"\u56DB\u70B9\u652F\u6491\u4F38\u624B\u62AC\u817F","Side plank from the knees":"\u8DEA\u59FF\u4FA7\u6491","Sit to stand":"\u5750\u7AD9\u7EC3\u4E60","Suitcase carry, both sides":"\u5355\u624B\u63D0\u91CD\u8D70(\u4E24\u8FB9)","Side leg raise":"\u4FA7\u62AC\u817F",Clamshell:"\u868C\u5F0F\u5F00\u5408","Side-step with band":"\u5F39\u529B\u5E26\u4FA7\u6B65","Single-leg stand at a counter":"\u6276\u684C\u5355\u811A\u7AD9","Step-ups":"\u4E0A\u53F0\u9636","Glute bridge":"\u81C0\u6865","Hip hinge with weight":"\u8D1F\u91CD\u9ACB\u94F0\u94FE","Standing hip extension":"\u7AD9\u59FF\u540E\u62AC\u817F","Seated knee extension":"\u5750\u59FF\u4F38\u819D","Leg press":"\u817F\u90E8\u63A8\u4E3E","Slow stair descent":"\u6162\u4E0B\u697C\u68AF","Hamstring stretch, seated":"\u5750\u59FF\u817F\u540E\u4F38\u5C55","Hip hinge":"\u9ACB\u94F0\u94FE","Heel slides":"\u811A\u8DDF\u6ED1\u52A8","Romanian deadlift, light":"\u8F7B\u91CD\u91CF\u7F57\u9A6C\u5C3C\u4E9A\u786C\u62C9","Calf stretch at the wall":"\u9760\u5899\u5C0F\u817F\u4F38\u5C55","Heel raises, two feet":"\u53CC\u811A\u63D0\u8E35","Heel raises, one foot":"\u5355\u811A\u63D0\u8E35","Short-foot exercise":"\u77ED\u8DB3\u8FD0\u52A8","Brisk walking":"\u5FEB\u8D70","Toe raises, seated":"\u5750\u59FF\u52FE\u811A\u5C16","Toe raises, standing":"\u7AD9\u59FF\u52FE\u811A\u5C16","Heel walking by a rail":"\u6276\u680F\u811A\u8DDF\u8D70","Ankle band work":"\u5F39\u529B\u5E26\u811A\u8E1D\u7EC3\u4E60","Obstacle stepping":"\u8DE8\u8D8A\u969C\u788D","Towel scrunches":"\u811A\u8DBE\u6293\u6BDB\u5DFE","Heel raises with ball squeeze":"\u5939\u7403\u63D0\u8E35","Supportive footwear":"\u7A7F\u6709\u652F\u6491\u7684\u978B","Hip flexor stretch":"\u9ACB\u524D\u4F38\u5C55","Dead bug":"\u4EF0\u5367\u6B7B\u866B\u5F0F","Standing march":"\u539F\u5730\u8E0F\u6B65","Stand up every 30 minutes":"\u6BCF30\u5206\u949F\u7AD9\u8D77\u6765","Belly breathing":"\u8179\u5F0F\u547C\u5438","Modified plank":"\u7B80\u6613\u5E73\u677F\u652F\u6491","Suitcase carry":"\u5355\u624B\u63D0\u91CD\u8D70","Pallof press":"\u6297\u65CB\u8F6C\u63A8","Pelvic floor squeezes, slow":"\u6162\u901F\u6536\u7F29\u76C6\u5E95\u808C","Pelvic floor squeezes, quick":"\u5FEB\u901F\u6536\u7F29\u76C6\u5E95\u808C","Sit to stand with breath out":"\u547C\u6C14\u5750\u7AD9","See a pelvic physiotherapist":"\u54A8\u8BE2\u76C6\u5E95\u7269\u7406\u6CBB\u7597\u5E08","Chest opener on a towel roll":"\u8EBA\u6BDB\u5DFE\u5377\u5F00\u80F8","Wall angels":"\u9760\u5899\u5929\u4F7F","Seated row":"\u5750\u59FF\u5212\u8239","Prone back lift":"\u4FEF\u5367\u62AC\u80F8","Chin tuck":"\u6536\u4E0B\u5DF4","Slow breathing, shoulders heavy":"\u6162\u547C\u5438,\u80A9\u8180\u653E\u677E","Neck side stretch":"\u9888\u4FA7\u4F38\u5C55","Wall slide":"\u9760\u5899\u6ED1\u624B","Chin tuck, lying":"\u8EBA\u59FF\u6536\u4E0B\u5DF4","Chin tuck, sitting":"\u5750\u59FF\u6536\u4E0B\u5DF4","Towel-resisted neck hold":"\u6BDB\u5DFE\u6297\u963B\u9888\u90E8\u7EC3\u4E60","Screen at eye level":"\u5C4F\u5E55\u4E0E\u773C\u775B\u540C\u9AD8","Pendulum swings":"\u949F\u6446\u8FD0\u52A8","Band external rotation":"\u5F39\u529B\u5E26\u5916\u65CB","Light lateral raise":"\u8F7B\u91CD\u91CF\u4FA7\u5E73\u4E3E","Doorway chest stretch":"\u95E8\u6846\u80F8\u90E8\u4F38\u5C55","Push-up plus at the wall":"\u6276\u5899\u63A8\u6491","Band pull-apart":"\u5F39\u529B\u5E26\u6A2A\u62C9","Forearm stretch":"\u524D\u81C2\u4F38\u5C55","Tendon glides":"\u808C\u8171\u6ED1\u52A8\u64CD","Wrist extension curls":"\u624B\u8155\u4E0A\u62AC\u7EC3\u4E60","Rubber-band finger opening":"\u6A61\u76AE\u7B4B\u5F20\u624B\u6307","Farmer carry, light":"\u8F7B\u91CD\u91CF\u53CC\u624B\u63D0\u91CD\u8D70","Isometric wrist hold":"\u624B\u8155\u9759\u6001\u652F\u6491","Slow wrist lowering":"\u624B\u8155\u6162\u653E","Towel twist":"\u62E7\u6BDB\u5DFE","Light carries":"\u8F7B\u63D0\u91CD\u8D70","Chair push-up":"\u6905\u5B50\u6491\u4F53","Wall push-up":"\u6276\u5899\u4FEF\u5367\u6491","Band press-down":"\u5F39\u529B\u5E26\u4E0B\u538B","Overhead press, light":"\u8F7B\u91CD\u91CF\u8FC7\u5934\u63A8\u4E3E","Floor transfer practice":"\u5730\u9762\u8D77\u8EAB\u7EC3\u4E60","Biceps curl":"\u624B\u81C2\u5F2F\u4E3E","Farmer carry":"\u53CC\u624B\u63D0\u91CD\u8D70","Towel wring":"\u62E7\u6BDB\u5DFE","Lift with the legs":"\u7528\u817F\u529B\u63D0\u7269","Ball squeeze":"\u5939\u7403","Side-lying inner leg lift":"\u4FA7\u8EBA\u5185\u4FA7\u62AC\u817F","Side-steps":"\u4FA7\u6B65\u8D70","Sumo sit to stand":"\u5BBD\u7AD9\u5750\u7AD9","Tandem standing":"\u811A\u8DDF\u5BF9\u811A\u5C16\u7AD9"};var on={...Fu},ox=i=>{for(let e of i.trim().split(`
`)){let t=e.indexOf("=");on[e.slice(0,t).trim()]=e.slice(t+1).trim()}};ox(`
Living Anatomy=\u6D3B\u4F53\u89E3\u5256
Male=\u7537
Female=\u5973
Front=\u6B63\u9762
Side=\u4FA7\u9762
Back=\u80CC\u9762
Names=\u540D\u79F0
Key=\u56FE\u4F8B
Healthy muscle=\u5065\u5EB7\u808C\u8089
Shrinking \u2193 pale, fatty=\u840E\u7F29 \u2193 \u53D8\u767D\u3001\u542B\u8102\u80AA
Tense and bulging \u2191=\u7EF7\u7D27\u9F13\u8D77 \u2191
Being trained=\u6B63\u5728\u8BAD\u7EC3
Outline: posture before training=\u8F6E\u5ED3:\u8BAD\u7EC3\u524D\u7684\u59FF\u52BF
Explore=\u63A2\u7D22
Ageing=\u8870\u8001
Lab=\u5B9E\u9A8C\u5BA4
Chain=\u8FDE\u9501
Rebuild=\u91CD\u5EFA
Evidence=\u8BC1\u636E
Body=\u8EAB\u4F53
Muscle=\u808C\u8089
Facts=\u5C0F\u77E5\u8BC6
Tap any muscle or bone=\u70B9\u4EFB\u4F55\u808C\u8089\u6216\u9AA8\u5934
Weaken or train any muscle=\u8BA9\u4EFB\u4F55\u808C\u8089\u53D8\u5F31\u6216\u6062\u590D
Sources and limits=\u8D44\u6599\u6765\u6E90\u4E0E\u9650\u5236
Left side=\u5DE6\u8FB9
Right side=\u53F3\u8FB9
Both sides=\u4E24\u8FB9
Left=\u5DE6
Right=\u53F3
Both=\u4E24\u8FB9
Slow=\u6162
Normal=\u6B63\u5E38
Fast=\u5FEB
Speed=\u901F\u5EA6
Start=\u5F00\u59CB
Healthy and balanced=\u5065\u5EB7\u3001\u5E73\u8861
Explore the body=\u8BA4\u8BC6\u8EAB\u4F53
Tap a muscle or bone on the body. Drag to turn, pinch to zoom.=\u70B9\u8EAB\u4F53\u4E0A\u7684\u808C\u8089\u6216\u9AA8\u5934\u3002\u62D6\u52A8\u65CB\u8F6C,\u53CC\u6307\u7F29\u653E\u3002
Peel through the layers=\u4E00\u5C42\u5C42\u5265\u5F00
Surface=\u8868\u5C42
Deep muscles=\u6DF1\u5C42\u808C\u8089
Skeleton=\u9AA8\u9ABC
Skin outline=\u76AE\u80A4\u8F6E\u5ED3
Bones=\u9AA8\u9ABC
Nerves=\u795E\u7ECF
Main arteries=\u4E3B\u8981\u52A8\u8109
Find a muscle=\u5BFB\u627E\u808C\u8089
When it fades:=\u9000\u5316\u65F6:
No direct ageing measurement found for this muscle. The simulator estimates it from neighbouring muscles.=\u6CA1\u6709\u627E\u5230\u8FD9\u5757\u808C\u8089\u7684\u76F4\u63A5\u8870\u8001\u6570\u636E,\u6A21\u62DF\u5668\u6309\u90BB\u8FD1\u808C\u8089\u4F30\u7B97\u3002
Weaken or train it=\u8BA9\u5B83\u53D8\u5F31\u6216\u6062\u590D
See the chain story=\u770B\u8FDE\u9501\u5F71\u54CD
Age=\u5E74\u9F84
Restart=\u91CD\u65B0\u5F00\u59CB
Show movement=\u663E\u793A\u52A8\u4F5C
What do they do each week?=\u6BCF\u5468\u505A\u4EC0\u4E48\u6D3B\u52A8?
Pick one or combine up to three. You can change it at any age.=\u9009\u4E00\u79CD,\u6216\u6700\u591A\u7EC4\u5408\u4E09\u79CD\u3002\u4EFB\u4F55\u5E74\u9F84\u90FD\u53EF\u4EE5\u66F4\u6362\u3002
Compared with age 25=\u4E0E25\u5C81\u76F8\u6BD4
Strength over a lifetime=\u4E00\u751F\u7684\u529B\u91CF\u53D8\u5316
Compare side by side=\u5E76\u6392\u6BD4\u8F83
Off=\u5173\u95ED
With sitting=\u4E0E\u4E45\u5750\u6BD4\u8F83
Male and female=\u7537\u5973\u6BD4\u8F83
Start training this body=\u5F00\u59CB\u8BAD\u7EC3\u8FD9\u4E2A\u8EAB\u4F53
Curves follow typical group averages. Real people vary a lot.=\u66F2\u7EBF\u6309\u4E00\u822C\u4EBA\u7FA4\u5E73\u5747\u503C\u7ED8\u5236,\u6BCF\u4E2A\u4EBA\u5DEE\u522B\u5F88\u5927\u3002
How the model works=\u6A21\u578B\u5982\u4F55\u8FD0\u4F5C
Muscle size=\u808C\u8089\u5927\u5C0F
Strength=\u529B\u91CF
Hip bone=\u9ACB\u9AA8\u5BC6\u5EA6
Spine bone=\u810A\u690E\u9AA8\u5BC6\u5EA6
Balance=\u5E73\u8861
Heart fitness=\u5FC3\u80BA\u529F\u80FD
Shrinking most=\u840E\u7F29\u6700\u591A
Tense and bulging=\u7EF7\u7D27\u9F13\u8D77
Posture changes=\u59FF\u52BF\u53D8\u5316
No clear muscle loss yet.=\u8FD8\u6CA1\u6709\u660E\u663E\u7684\u808C\u8089\u6D41\u5931\u3002
both sides=\u4E24\u8FB9
more on left=\u5DE6\u8FB9\u8F83\u591A
more on right=\u53F3\u8FB9\u8F83\u591A
Upper back rounding=\u4E0A\u80CC\u53D8\u5706
Head forward=\u5934\u524D\u503E
Knees stay bent=\u819D\u76D6\u4F38\u4E0D\u76F4
Knees drift inwards=\u819D\u76D6\u5411\u5185\u504F
Trunk leans left=\u8EAB\u4F53\u504F\u5DE6
Trunk leans right=\u8EAB\u4F53\u504F\u53F3
Foot arch flattens=\u8DB3\u5F13\u53D8\u5E73
Mild=\u8F7B\u5FAE
Moderate=\u4E2D\u7B49
Marked=\u660E\u663E
Slight=\u8F7B\u5FAE
Mild to moderate=\u8F7B\u5230\u4E2D\u7B49
Solid:=\u5B9E\u7EBF:
Dashed:=\u865A\u7EBF:
your choice.=\u4F60\u7684\u9009\u62E9\u3002
mostly sitting.=\u4E45\u5750\u3002
Your choice=\u4F60\u7684\u9009\u62E9
Mostly sitting=\u4E45\u5750
Walking only=\u53EA\u8D70\u8DEF
Full-body strength=\u5168\u8EAB\u529B\u91CF\u8BAD\u7EC3
Upper body only=\u53EA\u7EC3\u4E0A\u534A\u8EAB
Lower body only=\u53EA\u7EC3\u4E0B\u534A\u8EAB
Dancing=\u8DF3\u821E
Swimming=\u6E38\u6CF3
House chores=\u505A\u5BB6\u52A1
Tai chi=\u592A\u6781
Cycling=\u9A91\u811A\u8F66
Yoga and stretching=\u745C\u4F3D\u548C\u4F38\u5C55
Little load on any muscle. Loss runs ahead of the typical rate everywhere.=\u808C\u8089\u51E0\u4E4E\u6CA1\u6709\u8D1F\u8377,\u5168\u8EAB\u6D41\u5931\u90FD\u6BD4\u4E00\u822C\u4EBA\u5FEB\u3002
Calves, shins and hips slow their loss and the heart benefits. The chest, arms and upper back are hardly trained, so they keep shrinking.=\u5C0F\u817F\u548C\u81C0\u90E8\u6D41\u5931\u53D8\u6162,\u5FC3\u810F\u4E5F\u53D7\u76CA\u3002\u4F46\u80F8\u3001\u624B\u81C2\u548C\u4E0A\u80CC\u51E0\u4E4E\u6CA1\u7EC3\u5230,\u4F1A\u7EE7\u7EED\u53D8\u5C0F\u3002
The strongest signal for muscle and bone at any age. Add walking for the heart and balance work for falls.=\u4EFB\u4F55\u5E74\u9F84\u5BF9\u808C\u8089\u548C\u9AA8\u9ABC\u90FD\u6700\u6709\u6548\u3002\u518D\u52A0\u8D70\u8DEF\u7EC3\u5FC3\u80BA\u3001\u5E73\u8861\u8BAD\u7EC3\u9632\u8DCC\u5012\u3002
Shoulders, arms and upper back hold up well. Thighs and hips, the muscles that prevent falls, still shrink.=\u80A9\u8180\u3001\u624B\u81C2\u548C\u4E0A\u80CC\u4FDD\u6301\u5F97\u597D,\u4F46\u9632\u8DCC\u5012\u7684\u5927\u817F\u548C\u81C0\u90E8\u4ECD\u4F1A\u53D8\u5C0F\u3002
Protects walking, stairs and hip bone. The upper back and arms fade, so stooping can still develop.=\u4FDD\u62A4\u8D70\u8DEF\u3001\u722C\u697C\u68AF\u548C\u9ACB\u9AA8\u3002\u4F46\u4E0A\u80CC\u548C\u624B\u81C2\u4F1A\u9000\u5316,\u4ECD\u53EF\u80FD\u9A7C\u80CC\u3002
Excellent for balance, side hips, heart and memory of steps. The load is light, so heavy muscles are only partly kept.=\u5BF9\u5E73\u8861\u3001\u81C0\u4FA7\u3001\u5FC3\u810F\u548C\u8BB0\u821E\u6B65\u90FD\u5F88\u597D\u3002\u4F46\u8D1F\u8377\u8F83\u8F7B,\u5927\u808C\u8089\u53EA\u80FD\u4FDD\u4F4F\u4E00\u90E8\u5206\u3002
Very good for back, shoulders, heart and sore joints. Water carries your weight, so bone gets little signal.=\u5BF9\u80CC\u3001\u80A9\u3001\u5FC3\u810F\u548C\u9178\u75DB\u5173\u8282\u5F88\u597D\u3002\u4F46\u6C34\u627F\u6258\u4F53\u91CD,\u9AA8\u9ABC\u5F97\u5230\u7684\u523A\u6FC0\u5F88\u5C11\u3002
Forearms and shoulders do most of the work and the lower back strains in a bent position. It is activity, but one-sided and not enough to keep the legs strong.=\u524D\u81C2\u548C\u80A9\u8180\u51FA\u529B\u6700\u591A,\u5F2F\u8170\u65F6\u8170\u90E8\u53D7\u7D2F\u3002\u8FD9\u7B97\u6D3B\u52A8,\u4F46\u504F\u4E00\u8FB9,\u4E5F\u4E0D\u8DB3\u4EE5\u4FDD\u6301\u817F\u529B\u3002
Slow weight shifts train balance and ankles very well. The load is too light to rebuild big muscles alone.=\u7F13\u6162\u79FB\u52A8\u91CD\u5FC3,\u5F88\u80FD\u8BAD\u7EC3\u5E73\u8861\u548C\u811A\u8E1D\u3002\u4F46\u8D1F\u8377\u592A\u8F7B,\u5355\u9760\u5B83\u4E0D\u80FD\u91CD\u5EFA\u5927\u808C\u8089\u3002
Kind to sore knees, good for thighs and heart. Bone and upper body get little, and the hips stay bent.=\u5BF9\u819D\u76D6\u53CB\u5584,\u7EC3\u5927\u817F\u548C\u5FC3\u810F\u3002\u4F46\u9AA8\u9ABC\u548C\u4E0A\u534A\u8EAB\u7EC3\u5F97\u5C11,\u9ACB\u90E8\u4E00\u76F4\u5F2F\u7740\u3002
Eases tight muscles and improves balance. On its own it slows muscle loss only a little.=\u653E\u677E\u7D27\u7EF7\u7684\u808C\u8089\u3001\u6539\u5584\u5E73\u8861\u3002\u4F46\u5355\u9760\u5B83\u53EA\u80FD\u7A0D\u5FAE\u51CF\u6162\u808C\u8089\u6D41\u5931\u3002
Tense areas here: forearm, neck-shoulder and one side of the lower back.=\u8FD9\u91CC\u5BB9\u6613\u7EF7\u7D27:\u524D\u81C2\u3001\u80A9\u9888\u548C\u4E00\u4FA7\u8170\u90E8\u3002
All steps=\u6240\u6709\u6B65\u9AA4
Choose another weak link=\u9009\u62E9\u53E6\u4E00\u4E2A\u8584\u5F31\u73AF\u8282
Or tap a muscle on the body.=\u6216\u76F4\u63A5\u70B9\u8EAB\u4F53\u4E0A\u7684\u808C\u8089\u3002
Press play to see how one weak muscle spreads through the body, step by step.=\u6309\u64AD\u653E,\u770B\u4E00\u5757\u65E0\u529B\u7684\u808C\u8089\u5982\u4F55\u4E00\u6B65\u6B65\u5F71\u54CD\u5168\u8EAB\u3002
Strong evidence=\u8BC1\u636E\u5145\u5206
Moderate evidence=\u8BC1\u636E\u4E2D\u7B49
Plausible=\u5408\u7406\u63A8\u65AD
Myth check=\u7834\u89E3\u8FF7\u601D
Stroke signs: F.A.S.T.=\u4E2D\u98CE\u5F81\u5146 F.A.S.T.
Face drooping, Arm weakness, Speech difficulty, Time to call 995.=\u8138\u6B6A\u3001\u624B\u81C2\u65E0\u529B\u3001\u8BF4\u8BDD\u56F0\u96BE,\u9A6C\u4E0A\u6253995\u3002
See a doctor urgently=\u8BF7\u5C3D\u5FEB\u5C31\u533B
for back pain with loss of bladder or bowel control, numbness around the groin, growing leg weakness, fever or unexplained weight loss.=:\u8170\u75DB\u5E76\u6709\u5927\u5C0F\u4FBF\u5931\u7981\u3001\u80EF\u90E8\u9EBB\u6728\u3001\u817F\u8D8A\u6765\u8D8A\u65E0\u529B\u3001\u53D1\u70E7\u6216\u4E0D\u660E\u539F\u56E0\u4F53\u91CD\u4E0B\u964D\u3002
This is one possible path, not a certainty. Many people have uneven muscles and no pain, and pain often settles.=\u8FD9\u53EA\u662F\u4E00\u79CD\u53EF\u80FD\u7684\u8FC7\u7A0B,\u5E76\u975E\u5FC5\u7136\u3002\u5F88\u591A\u4EBA\u808C\u8089\u4E0D\u5E73\u5747\u5374\u4E0D\u75DB,\u75BC\u75DB\u4E5F\u5E38\u4F1A\u81EA\u5DF1\u597D\u8F6C\u3002
Rebuild this body=\u91CD\u5EFA\u8FD9\u4E2A\u8EAB\u4F53
Posture problem=\u59FF\u52BF\u95EE\u9898
Chain problem=\u8FDE\u9501\u95EE\u9898
Aged body=\u8870\u8001\u8EAB\u4F53
Exercise=\u52A8\u4F5C
Start outline=\u8D77\u59CB\u8F6E\u5ED3
Loosen the tense muscles=\u653E\u677E\u7EF7\u7D27\u7684\u808C\u8089
Strengthen the weak muscles=\u52A0\u5F3A\u65E0\u529B\u7684\u808C\u8089
Choose left, right or both. You can also tap a muscle on the body.=\u53EF\u9009\u5DE6\u3001\u53F3\u6216\u4E24\u8FB9,\u4E5F\u53EF\u4EE5\u76F4\u63A5\u70B9\u8EAB\u4F53\u4E0A\u7684\u808C\u8089\u3002
Posture: start \u2192 now=\u59FF\u52BF:\u5F00\u59CB \u2192 \u73B0\u5728
Posture=\u59FF\u52BF
Step by step=\u4E00\u6B65\u4E00\u6B65
Exercises a therapist may choose=\u6CBB\u7597\u5E08\u53EF\u80FD\u4F1A\u9009\u7684\u8FD0\u52A8
Upright posture=\u633A\u76F4\u7A0B\u5EA6
Tension=\u7D27\u7EF7\u7A0B\u5EA6
Strain signals=\u53D7\u7D2F\u4FE1\u53F7
Some of this curve may stay, because worn discs and bone do not fully reverse. Comfort, strength and balance can still improve a lot.=\u90E8\u5206\u5F2F\u66F2\u53EF\u80FD\u4F1A\u4FDD\u7559,\u56E0\u4E3A\u78E8\u635F\u7684\u690E\u95F4\u76D8\u548C\u9AA8\u5934\u4E0D\u80FD\u5B8C\u5168\u6062\u590D\u3002\u4F46\u8212\u9002\u5EA6\u3001\u529B\u91CF\u548C\u5E73\u8861\u4ECD\u53EF\u5927\u5927\u6539\u5584\u3002
Muscle responds at any age. Worn cartilage does not grow back, but stronger muscles often mean less pain and better movement.=\u808C\u8089\u5728\u4EFB\u4F55\u5E74\u9F84\u90FD\u80FD\u8FDB\u6B65\u3002\u78E8\u635F\u7684\u8F6F\u9AA8\u4E0D\u4F1A\u957F\u56DE\u6765,\u4F46\u808C\u8089\u6709\u529B\u901A\u5E38\u8F83\u4E0D\u75DB\u3001\u52A8\u5F97\u66F4\u597D\u3002
Get cleared by a doctor or physiotherapist first if you have pain, osteoporosis, heart disease or a recent fall. Stop if pain is sharp, or if you feel chest pain or giddy.=\u82E5\u6709\u75BC\u75DB\u3001\u9AA8\u8D28\u758F\u677E\u3001\u5FC3\u810F\u75C5\u6216\u6700\u8FD1\u8DCC\u5012,\u8BF7\u5148\u54A8\u8BE2\u533B\u751F\u6216\u7269\u7406\u6CBB\u7597\u5E08\u3002\u82E5\u5267\u75DB\u3001\u80F8\u75DB\u6216\u5934\u6655,\u8BF7\u505C\u6B62\u3002
Nothing is being strengthened. Loosening alone gives short relief, then the tension returns because the weak muscle is still weak.=\u6CA1\u6709\u52A0\u5F3A\u4EFB\u4F55\u808C\u8089\u3002\u53EA\u653E\u677E\u53EA\u80FD\u8212\u670D\u4E00\u9635\u5B50,\u5F31\u7684\u808C\u8089\u8FD8\u662F\u5F31,\u5F88\u5FEB\u53C8\u4F1A\u7EF7\u7D27\u3002
The tight muscles are not being loosened, so posture improves more slowly.=\u7EF7\u7D27\u7684\u808C\u8089\u6CA1\u6709\u653E\u677E,\u59FF\u52BF\u6539\u5584\u4F1A\u8F83\u6162\u3002
Settle and move=\u5B89\u629A\u4E0E\u6D3B\u52A8
Wake up=\u5524\u9192
Strengthen=\u52A0\u5F3A
Re-balance=\u91CD\u65B0\u5E73\u8861
Keep it=\u4FDD\u6301
Ease the tense muscles with heat, breathing and gentle movement. The bulge softens first.=\u7528\u70ED\u6577\u3001\u547C\u5438\u548C\u8F7B\u67D4\u6D3B\u52A8\u653E\u677E\u808C\u8089,\u9F13\u8D77\u7684\u90E8\u5206\u4F1A\u5148\u53D8\u8F6F\u3002
Light, slow contractions switch the sleeping muscle back on. Strength rises before size.=\u7528\u8F7B\u800C\u6162\u7684\u6536\u7F29\u5524\u9192\u6C89\u7761\u7684\u808C\u8089\u3002\u529B\u91CF\u4F1A\u6BD4\u5927\u5C0F\u5148\u8FDB\u6B65\u3002
Heavier effort two to three times a week. Muscle size starts to return.=\u6BCF\u5468\u4E24\u5230\u4E09\u6B21\u8F83\u7528\u529B\u7684\u8BAD\u7EC3,\u808C\u8089\u5F00\u59CB\u957F\u56DE\u6765\u3002
Train both sides, posture and balance together so the new strength holds you straight.=\u4E24\u8FB9\u3001\u59FF\u52BF\u548C\u5E73\u8861\u4E00\u8D77\u7EC3,\u8BA9\u65B0\u7684\u529B\u91CF\u6491\u76F4\u8EAB\u4F53\u3002
Strength and balance work at least 3 days a week, for life.=\u6BCF\u5468\u81F3\u5C113\u5929\u505A\u529B\u91CF\u548C\u5E73\u8861\u8BAD\u7EC3,\u4E00\u8F88\u5B50\u575A\u6301\u3002
Weak link in place=\u8584\u5F31\u73AF\u8282\u5DF2\u5F62\u6210
Now=\u73B0\u5728
Muscle fading=\u808C\u8089\u9000\u5316\u4E2D
Posture changing=\u59FF\u52BF\u6539\u53D8\u4E2D
Posture returning=\u59FF\u52BF\u6062\u590D\u4E2D
After 26 weeks=26\u5468\u540E
Back in line=\u6062\u590D\u633A\u76F4
Weaken it=\u8BA9\u5B83\u53D8\u5F31
Overwork it=\u8BA9\u5B83\u8FC7\u52B3
Train it back=\u8BAD\u7EC3\u6062\u590D
Train it stronger=\u7EC3\u5F97\u66F4\u5F3A
Stronger than normal=\u6BD4\u6B63\u5E38\u66F4\u5F3A
One side stronger=\u4E00\u8FB9\u8F83\u5F3A
Both sides stronger=\u4E24\u8FB9\u90FD\u66F4\u5F3A
Still uneven=\u4ECD\u7136\u4E0D\u5E73\u8861
Both sides are stronger, so the body stays level.=\u4E24\u8FB9\u90FD\u53D8\u5F3A,\u8EAB\u4F53\u4FDD\u6301\u5E73\u8861\u3002
This side is now stronger than the other, so the body is pulled slightly out of line. Train the other side too.=\u8FD9\u8FB9\u6BD4\u53E6\u4E00\u8FB9\u5F3A,\u8EAB\u4F53\u88AB\u8F7B\u5FAE\u62C9\u6B6A\u3002\u53E6\u4E00\u8FB9\u4E5F\u8981\u7EC3\u3002
Head tilts to the left=\u5934\u504F\u5411\u5DE6\u8FB9
Head tilts to the right=\u5934\u504F\u5411\u53F3\u8FB9
Trunk leans left=\u8EAB\u4F53\u504F\u5DE6
Trunk leans right=\u8EAB\u4F53\u504F\u53F3
Left hip sits higher=\u5DE6\u9ACB\u8F83\u9AD8
Right hip sits higher=\u53F3\u9ACB\u8F83\u9AD8
Left shoulder sits higher=\u5DE6\u80A9\u8F83\u9AD8
Right shoulder sits higher=\u53F3\u80A9\u8F83\u9AD8
Left shoulder rolls forward more=\u5DE6\u80A9\u8F83\u5411\u524D\u5377
Right shoulder rolls forward more=\u53F3\u80A9\u8F83\u5411\u524D\u5377
Left knee bends more=\u5DE6\u819D\u8F83\u5F2F
Right knee bends more=\u53F3\u819D\u8F83\u5F2F
Only the left side is being trained. The right side stays weak and tight, so the body is pulled out of line. Train both sides to straighten up.=\u53EA\u8BAD\u7EC3\u4E86\u5DE6\u8FB9\u3002\u53F3\u8FB9\u4ECD\u7136\u53C8\u5F31\u53C8\u7D27,\u8EAB\u4F53\u4F1A\u88AB\u62C9\u6B6A\u3002\u4E24\u8FB9\u90FD\u7EC3\u624D\u80FD\u7AD9\u76F4\u3002
Only the right side is being trained. The left side stays weak and tight, so the body is pulled out of line. Train both sides to straighten up.=\u53EA\u8BAD\u7EC3\u4E86\u53F3\u8FB9\u3002\u5DE6\u8FB9\u4ECD\u7136\u53C8\u5F31\u53C8\u7D27,\u8EAB\u4F53\u4F1A\u88AB\u62C9\u6B6A\u3002\u4E24\u8FB9\u90FD\u7EC3\u624D\u80FD\u7AD9\u76F4\u3002
Some muscles are trained on one side only, so the pull is uneven. Train both sides to straighten up.=\u6709\u4E9B\u808C\u8089\u53EA\u7EC3\u4E86\u4E00\u8FB9,\u62C9\u529B\u4E0D\u5E73\u5747\u3002\u4E24\u8FB9\u90FD\u7EC3\u624D\u80FD\u7AD9\u76F4\u3002
Overworked=\u8FC7\u52B3\u7A0B\u5EA6
Overworked:=\u8FC7\u52B3\u7A0B\u5EA6:
Muscle size:=\u808C\u8089\u5927\u5C0F:
Weak=\u5F31
Strong=\u5F3A
Tense=\u7D27
Relaxed=\u677E
Train all=\u5168\u90E8\u8BAD\u7EC3
Reset body=\u91CD\u7F6E\u8EAB\u4F53
Walk=\u8D70\u8DEF
Pick any muscle=\u9009\u62E9\u4EFB\u4F55\u808C\u8089
Choose a body area, or tap a muscle on the body. Tap it again to unselect.=\u9009\u62E9\u8EAB\u4F53\u90E8\u4F4D,\u6216\u76F4\u63A5\u70B9\u8EAB\u4F53\u4E0A\u7684\u808C\u8089\u3002\u518D\u70B9\u4E00\u6B21\u53EF\u53D6\u6D88\u9009\u62E9\u3002
Unselect=\u53D6\u6D88\u9009\u62E9
Undo=\u64A4\u9500
Or tap it on the body. You can weaken several at once.=\u6216\u76F4\u63A5\u70B9\u8EAB\u4F53\u3002\u53EF\u4EE5\u540C\u65F6\u8BA9\u51E0\u5757\u808C\u8089\u53D8\u5F31\u3002
Neck=\u9888\u90E8
Shoulder and chest=\u80A9\u4E0E\u80F8
Arm and hand=\u624B\u81C2\u4E0E\u624B
Back and core=\u80CC\u4E0E\u6838\u5FC3
Hip=\u9ACB\u90E8
Thigh=\u5927\u817F
Lower leg and foot=\u5C0F\u817F\u4E0E\u811A
Muscles you changed=\u4F60\u6539\u53D8\u7684\u808C\u8089
Tense because of it=\u56E0\u6B64\u7EF7\u7D27\u7684\u808C\u8089
Bulging=\u9F13\u8D77
Tight=\u7EF7\u7D27
Train=\u8BAD\u7EC3
Weaken=\u53D8\u5F31
Tends to shrink=\u5BB9\u6613\u840E\u7F29
Tends to overwork and bulge=\u5BB9\u6613\u8FC7\u52B3\u9F13\u8D77
Shrinks and also tightens=\u53C8\u840E\u7F29\u53C8\u7EF7\u7D27
Most effects here are clinical reasoning about one muscle at a time, drawn larger than life. In real people several muscles change together, and many have no pain. For the studied links, open the Chain tab. Education only, not a diagnosis.=\u8FD9\u91CC\u5927\u591A\u662F\u9488\u5BF9\u5355\u5757\u808C\u8089\u7684\u4E34\u5E8A\u63A8\u65AD,\u5E76\u628A\u53D8\u5316\u753B\u5F97\u8F83\u5938\u5F20\u3002\u73B0\u5B9E\u4E2D\u591A\u5757\u808C\u8089\u4F1A\u4E00\u8D77\u53D8\u5316,\u5F88\u591A\u4EBA\u4E5F\u4E0D\u4F1A\u75DB\u3002\u6709\u7814\u7A76\u652F\u6301\u7684\u5173\u8054\u8BF7\u770B\u201C\u8FDE\u9501\u201D\u3002\u4EC5\u4F9B\u6559\u80B2,\u5E76\u975E\u8BCA\u65AD\u3002
Standing straight. No posture change.=\u7AD9\u5F97\u633A\u76F4,\u59FF\u52BF\u6CA1\u6709\u53D8\u5316\u3002
Spine lean=\u810A\u690E\u503E\u659C
Upper-back rounding=\u4E0A\u80CC\u5F2F\u66F2
Pelvis tipped=\u9AA8\u76C6\u503E\u659C
Lower-back arch=\u8170\u90E8\u5F27\u5EA6
Pelvis uneven=\u9AA8\u76C6\u9AD8\u4F4E
Head tilt=\u5934\u90E8\u6B6A\u659C
Left shoulder raised=\u5DE6\u80A9\u8038\u9AD8
Right shoulder raised=\u53F3\u80A9\u8038\u9AD8
Left shoulder rounded=\u5DE6\u80A9\u524D\u5377
Right shoulder rounded=\u53F3\u80A9\u524D\u5377
Left knee bent=\u5DE6\u819D\u5F2F\u66F2
Right knee bent=\u53F3\u819D\u5F2F\u66F2
Left knee out of line=\u5DE6\u819D\u504F\u79FB
Right knee out of line=\u53F3\u819D\u504F\u79FB
Left elbow bent=\u5DE6\u8098\u5F2F\u66F2
Right elbow bent=\u53F3\u8098\u5F2F\u66F2
Left wrist bent=\u5DE6\u8155\u5F2F\u66F2
Right wrist bent=\u53F3\u8155\u5F2F\u66F2
Left fingers curled=\u5DE6\u624B\u6307\u5F2F\u66F2
Right fingers curled=\u53F3\u624B\u6307\u5F2F\u66F2
Left arch=\u5DE6\u8DB3\u5F13\u504F\u5DEE
Right arch=\u53F3\u8DB3\u5F13\u504F\u5DEE
Rib twist=\u808B\u9AA8\u626D\u8F6C
Left foot turned=\u5DE6\u811A\u504F\u8F6C
Right foot turned=\u53F3\u811A\u504F\u8F6C
Left arm stiffness=\u5DE6\u80A9\u50F5\u786C
Right arm stiffness=\u53F3\u80A9\u50F5\u786C
Left foot drops=\u5DE6\u811A\u4E0B\u5782
Right foot drops=\u53F3\u811A\u4E0B\u5782
Change problem=\u66F4\u6362\u95EE\u9898
Choose a posture problem=\u9009\u62E9\u59FF\u52BF\u95EE\u9898
Cause=\u539F\u56E0
Muscles=\u808C\u8089
Bone or joint=\u9AA8\u5934\u6216\u5173\u8282
Can it turn back?=\u80FD\u6062\u590D\u5417?
Choose muscles to work on=\u9009\u62E9\u8981\u8BAD\u7EC3\u7684\u808C\u8089
Tap Left or Right and watch the posture turn back. Each muscle adds its share.=\u70B9\u5DE6\u6216\u53F3,\u770B\u59FF\u52BF\u6162\u6162\u6062\u590D\u3002\u6BCF\u5757\u808C\u8089\u90FD\u6709\u4E00\u4EFD\u529F\u52B3\u3002
Choose all=\u5168\u9009
Clear=\u6E05\u9664
Loosen=\u653E\u677E
Choose at least one muscle to start training.=\u8BF7\u81F3\u5C11\u9009\u4E00\u5757\u808C\u8089\u5F00\u59CB\u8BAD\u7EC3\u3002
These links are clinical reasoning. Results vary, so ask a physiotherapist to check the cause first.=\u8FD9\u4E9B\u5173\u8054\u5C5E\u4E8E\u4E34\u5E8A\u63A8\u65AD,\u6548\u679C\u56E0\u4EBA\u800C\u5F02,\u8BF7\u5148\u7531\u7269\u7406\u6CBB\u7597\u5E08\u68C0\u67E5\u539F\u56E0\u3002
Training plan chosen=\u5DF2\u9009\u8BAD\u7EC3
Easy mode=\u957F\u8F88\u6A21\u5F0F
Normal mode=\u6807\u51C6\u6A21\u5F0F
For education only. This is a simplified model, not a medical device. It cannot diagnose you or predict your future. See a doctor or physiotherapist about pain, numbness or weakness, and before starting new exercise.=\u4EC5\u4F9B\u6559\u80B2\u3002\u8FD9\u662F\u7B80\u5316\u6A21\u578B,\u4E0D\u662F\u533B\u7597\u5668\u6750,\u4E0D\u80FD\u8BCA\u65AD\u6216\u9884\u6D4B\u4F60\u7684\u672A\u6765\u3002\u82E5\u6709\u75BC\u75DB\u3001\u9EBB\u6728\u6216\u65E0\u529B,\u6216\u60F3\u5F00\u59CB\u65B0\u8FD0\u52A8,\u8BF7\u5148\u54A8\u8BE2\u533B\u751F\u6216\u7269\u7406\u6CBB\u7597\u5E08\u3002
In an emergency in Singapore, call 995.=\u5728\u65B0\u52A0\u5761\u9047\u5230\u7D27\u6025\u60C5\u51B5,\u8BF7\u62E8\u6253995\u3002
I understand, start=\u6211\u660E\u767D,\u5F00\u59CB
How muscles age, how one weak link spreads, and how training rebuilds it.=\u770B\u808C\u8089\u5982\u4F55\u8870\u8001\u3001\u4E00\u4E2A\u8584\u5F31\u73AF\u8282\u5982\u4F55\u5F71\u54CD\u5168\u8EAB,\u4EE5\u53CA\u8BAD\u7EC3\u5982\u4F55\u91CD\u5EFA\u3002
Loading 870 muscles, bones and nerves=\u6B63\u5728\u52A0\u8F7D870\u5757\u808C\u8089\u3001\u9AA8\u9ABC\u548C\u795E\u7ECF
Lower back=\u8170\u90E8
Nerve root=\u795E\u7ECF\u6839
Buttock=\u81C0\u90E8
Front of hip=\u9ACB\u524D
Knee=\u819D\u76D6
Inner knee=\u819D\u5185\u4FA7
Shin=\u5C0F\u817F\u524D\u4FA7
Calf=\u5C0F\u817F
Heel=\u811A\u8DDF
Foot arch=\u8DB3\u5F13
Ankle=\u811A\u8E1D
Back of head=\u540E\u8111\u52FA
Temple=\u592A\u9633\u7A74
Eyes=\u773C\u775B
Shoulder=\u80A9\u8180
Outer elbow=\u624B\u8098\u5916\u4FA7
Inner elbow=\u624B\u8098\u5185\u4FA7
Wrist=\u624B\u8155
Fingers=\u624B\u6307
Upper back=\u4E0A\u80CC
Bladder=\u8180\u80F1
Jaw (mandible)=\u4E0B\u988C\u9AA8
Skull (frontal bone)=\u989D\u9AA8
Skull (parietal bone)=\u9876\u9AA8
Skull (occipital bone)=\u6795\u9AA8
Collarbone (clavicle)=\u9501\u9AA8
Shoulder blade (scapula)=\u80A9\u80DB\u9AA8
Upper arm (humerus)=\u80B1\u9AA8(\u4E0A\u81C2)
Radius=\u6861\u9AA8
Ulna=\u5C3A\u9AA8
Thigh bone (femur)=\u80A1\u9AA8(\u5927\u817F)
Kneecap (patella)=\u9ACC\u9AA8(\u819D\u76D6)
Shin bone (tibia)=\u80EB\u9AA8
Fibula=\u8153\u9AA8
Hip bone (pelvis)=\u9ACB\u9AA8(\u9AA8\u76C6)
Sacrum=\u9AB6\u9AA8
Breastbone (sternum)=\u80F8\u9AA8
Ribs=\u808B\u9AA8
Lower spine (L1\u2013L5)=\u8170\u690E(L1\u2013L5)
Upper spine (T1\u2013T12)=\u80F8\u690E(T1\u2013T12)
Neck spine (C1\u2013C7)=\u9888\u690E(C1\u2013C7)
Heel bone (calcaneus)=\u8DDF\u9AA8
Ankle bone (talus)=\u8DDD\u9AA8(\u811A\u8E1D)
Hand bones (metacarpals)=\u638C\u9AA8
Foot bones (metatarsals)=\u8DD6\u9AA8
Wrist bones (carpals)=\u8155\u9AA8
Sciatic nerve=\u5750\u9AA8\u795E\u7ECF
Tibial nerve=\u80EB\u795E\u7ECF
Common fibular nerve=\u8153\u603B\u795E\u7ECF
Femoral nerve=\u80A1\u795E\u7ECF
Median nerve=\u6B63\u4E2D\u795E\u7ECF
Ulnar nerve=\u5C3A\u795E\u7ECF
Radial nerve=\u6861\u795E\u7ECF
Spinal cord=\u810A\u9AD3
Cauda equina=\u9A6C\u5C3E\u795E\u7ECF
Axillary nerve=\u814B\u795E\u7ECF
Abdominal aorta=\u8179\u4E3B\u52A8\u8109
Aortic arch=\u4E3B\u52A8\u8109\u5F13
Femoral artery=\u80A1\u52A8\u8109
Popliteal artery=\u8158\u52A8\u8109
Brachial artery=\u80B1\u52A8\u8109
Vertebral artery=\u690E\u52A8\u8109
Internal carotid artery=\u9888\u5185\u52A8\u8109
Radial artery=\u6861\u52A8\u8109
Common carotid artery=\u9888\u603B\u52A8\u8109
Part of the spine. Spine bone thins with age, faster in women after menopause, which can wedge the bones and add to a stoop.=\u810A\u690E\u7684\u4E00\u90E8\u5206\u3002\u9AA8\u8D28\u968F\u5E74\u9F84\u53D8\u8584,\u66F4\u5E74\u671F\u540E\u7684\u5973\u6027\u66F4\u5FEB,\u9AA8\u5934\u53EF\u80FD\u88AB\u538B\u6241\u800C\u52A0\u91CD\u9A7C\u80CC\u3002
Carries body weight. Hip bone responds to standing, stepping and lifting, and gets little signal from swimming or cycling.=\u627F\u53D7\u4F53\u91CD\u3002\u7AD9\u7ACB\u3001\u8E0F\u6B65\u548C\u8D1F\u91CD\u80FD\u523A\u6FC0\u9ACB\u9AA8,\u6E38\u6CF3\u548C\u9A91\u8F66\u7684\u523A\u6FC0\u5F88\u5C11\u3002
Part of the forearm and wrist. A common fracture site when people put a hand out in a fall.=\u524D\u81C2\u548C\u624B\u8155\u7684\u4E00\u90E8\u5206,\u8DCC\u5012\u7528\u624B\u6491\u5730\u65F6\u5E38\u5728\u8FD9\u91CC\u9AA8\u6298\u3002
A cushion between spine bones. Discs dry out and flatten with age.=\u810A\u690E\u9AA8\u4E4B\u95F4\u7684\u8F6F\u57AB,\u968F\u5E74\u9F84\u53D8\u5E72\u3001\u53D8\u6241\u3002
Part of the rib cage. Stiffer ribs make breaths shallower.=\u80F8\u5ED3\u7684\u4E00\u90E8\u5206,\u53D8\u786C\u4F1A\u8BA9\u547C\u5438\u53D8\u6D45\u3002
Part of the knee and lower leg. Strong thigh and hip muscles share the load here.=\u819D\u76D6\u548C\u5C0F\u817F\u7684\u4E00\u90E8\u5206,\u6709\u529B\u7684\u5927\u817F\u548C\u81C0\u90E8\u80FD\u5206\u62C5\u8D1F\u8377\u3002
Bone is living tissue. It keeps renewing itself and gets stronger when muscles pull on it.=\u9AA8\u5934\u662F\u6D3B\u7684\u7EC4\u7EC7,\u4F1A\u4E0D\u65AD\u66F4\u65B0,\u808C\u8089\u62C9\u52A8\u65F6\u4F1A\u66F4\u5F3A\u58EE\u3002
Rest=\u4F11\u606F
Everything=\u5168\u90E8
Calves, hips, heart=\u5C0F\u817F\u3001\u9ACB\u3001\u5FC3\u810F
Arms, chest, upper back=\u624B\u81C2\u3001\u80F8\u3001\u4E0A\u80CC
All muscles, bone=\u6240\u6709\u808C\u8089\u548C\u9AA8\u9ABC
Heart, balance (partly)=\u5FC3\u80BA\u3001\u90E8\u5206\u5E73\u8861
Thighs, hips, balance=\u5927\u817F\u3001\u9ACB\u3001\u5E73\u8861
Thighs, hips, hip bone=\u5927\u817F\u3001\u9ACB\u3001\u9ACB\u9AA8
Arms, upper back, wrists=\u624B\u81C2\u3001\u4E0A\u80CC\u3001\u624B\u8155
Balance, hips, heart=\u5E73\u8861\u3001\u9ACB\u3001\u5FC3\u810F
Arms, heavy strength=\u624B\u81C2\u3001\u5927\u529B\u91CF
Back, shoulders, heart=\u80CC\u3001\u80A9\u3001\u5FC3\u810F
Bone, standing balance=\u9AA8\u9ABC\u3001\u7AD9\u7ACB\u5E73\u8861
Forearms, daily movement=\u524D\u81C2\u3001\u65E5\u5E38\u6D3B\u52A8
Thighs, back posture=\u5927\u817F\u3001\u80CC\u90E8\u59FF\u52BF
Balance, ankles, calm=\u5E73\u8861\u3001\u811A\u8E1D\u3001\u5FC3\u9759
Thighs, heart=\u5927\u817F\u3001\u5FC3\u810F
Bone, upper body=\u9AA8\u9ABC\u3001\u4E0A\u534A\u8EAB
Flexibility, balance=\u67D4\u8F6F\u5EA6\u3001\u5E73\u8861
Muscle size, heart=\u808C\u8089\u5927\u5C0F\u3001\u5FC3\u80BA
Years=\u6570\u5E74
Any time=\u4EFB\u4F55\u65F6\u5019
Months to years=\u6570\u6708\u5230\u6570\u5E74
Months to weeks=\u6570\u5468\u5230\u6570\u6708
Weeks to months=\u6570\u5468\u5230\u6570\u6708
Days to weeks=\u6570\u5929\u5230\u6570\u5468
Months=\u6570\u6708
Weeks=\u6570\u5468
Know the difference=\u5206\u6E05\u695A
Week 20 onwards=\u7B2C20\u5468\u8D77
strong=\u5F3A
moderate=\u4E2D\u7B49
low=\u4F4E
The 3D model could not load. Check your connection and reload.=3D\u6A21\u578B\u52A0\u8F7D\u5931\u8D25,\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u65B0\u6253\u5F00\u3002
`);on["Nerve (pulsing = irritated)"]="\u795E\u7ECF(\u95EA\u52A8=\u53D7\u523A\u6FC0)";on["Bone (pitted = thinner)"]="\u9AA8\u9ABC(\u6709\u5B54=\u53D8\u8584)";for(let i in rt)on[rt[i].name]=Mo[i][0],rt[i].steps.forEach((e,t)=>{on[e[0]]=Mo[i][1][t][0],on[e[1]]=Mo[i][1][t][1]});var Bu={},zu=(i,e)=>{for(let t of i){let n=Ha[t.id];on[t.label]=n[1],on[n[0]]=n[2],on[t.lay]=n[2],e[t.id]&&(on[e[t.id]]=n[1])}for(let t in on)Bu[t.toLowerCase()]=on[t]},hh="en",Hu=i=>hh=i,lx=i=>i.split(", ").map(vt).join("\u3001"),Vu=[[/^(\d+)\. (.*)$/,i=>i[1]+". "+vt(i[2])],[/^Weeks? (\d+)[–-](\d+)$/,i=>`\u7B2C${i[1]}\u2013${i[2]}\u5468`],[/^Months? (\d+)[–-](\d+)$/,i=>`\u7B2C${i[1]}\u2013${i[2]}\u4E2A\u6708`],[/^Years? (\d+)[–-](\d+)$/,i=>`\u7B2C${i[1]}\u2013${i[2]}\u5E74`],[/^Week (\d+) of training$/,i=>`\u8BAD\u7EC3\u7B2C${i[1]}\u5468`],[/^Training week (\d+)$/,i=>`\u8BAD\u7EC3\u7B2C${i[1]}\u5468`],[/^Training, week (\d+)$/,i=>`\u8BAD\u7EC3\u4E2D,\u7B2C${i[1]}\u5468`],[/^Step (\d+) of (\d+)$/,i=>`\u7B2C${i[1]}\u6B65,\u5171${i[2]}\u6B65`],[/^Week$/,()=>"\u7B2C"],[/^of 26$/,()=>"\u5468,\u517126\u5468"],[/^(\d+)% smaller$/,i=>`\u5C0F\u4E86${i[1]}%`],[/^(\d+)% of normal( size)?$/,i=>`\u6B63\u5E38\u7684${i[1]}%`],[/^Starts at: (.*)$/,i=>"\u8D77\u70B9:"+vt(i[1])],[/^Body at age (\d+)$/,i=>`${i[1]}\u5C81\u7684\u8EAB\u4F53`],[/^Age (\d+), (.*)$/,i=>`${i[1]}\u5C81,${i[2].split(" + ").map(vt).join("+")}`],[/^Trains: (.*)\. Misses: (.*)\.$/,i=>`\u7EC3\u5230:${vt(i[1])}\u3002\u7EC3\u4E0D\u5230:${vt(i[2])}\u3002`],[/^(.*), (left|right)$/,i=>vt(i[1])+(i[2]==="left"?"(\u5DE6)":"(\u53F3)")],[/^Not trained: (.*)\. Watch how much posture is left uncorrected\.$/,i=>`\u6CA1\u6709\u8BAD\u7EC3:${i[1].split(", ").map(e=>{let t=e.match(/^(left|right) (.*)$/);return t?(t[1]==="left"?"\u5DE6":"\u53F3")+vt(t[2]):vt(e)}).join("\u3001")}\u3002\u770B\u770B\u8FD8\u6709\u591A\u5C11\u59FF\u52BF\u6CA1\u6709\u6062\u590D\u3002`],[/^Measured loss: about (\d+)% per 10 years from age 25 to 75 \($/,i=>`\u7814\u7A76\u6D4B\u5F97:25\u523075\u5C81\u4E4B\u95F4,\u6BCF10\u5E74\u7EA6\u51CF\u5C11${i[1]}%(`],[/^Together: every major region gets a useful signal\. Bone signal is (\w+)\. Balance signal is (\w+)\.$/,i=>`\u7EC4\u5408\u6548\u679C:\u5404\u5927\u90E8\u4F4D\u90FD\u5F97\u5230\u6709\u6548\u523A\u6FC0\u3002\u9AA8\u9ABC\u523A\u6FC0${vt(i[1])},\u5E73\u8861\u523A\u6FC0${vt(i[2])}\u3002`],[/^Together: still light on (.*)\. Bone signal is (\w+)\. Balance signal is (\w+)\.$/,i=>`\u7EC4\u5408\u6548\u679C:\u4EE5\u4E0B\u90E8\u4F4D\u4ECD\u7EC3\u5F97\u4E0D\u591F:${lx(i[1])}\u3002\u9AA8\u9ABC\u523A\u6FC0${vt(i[2])},\u5E73\u8861\u523A\u6FC0${vt(i[3])}\u3002`],[/^Water and bicycles carry your weight, so bone gains little \($/,()=>"\u6C34\u548C\u811A\u8F66\u627F\u6258\u4F53\u91CD,\u9AA8\u9ABC\u5F97\u76CA\u5F88\u5C11("],[/^Pooled trials in sarcopenia found aerobic exercise alone did not raise strength \($/,()=>"\u808C\u5C11\u75C7\u7814\u7A76\u6C47\u603B\u53D1\u73B0,\u53EA\u505A\u6709\u6C27\u8FD0\u52A8\u5E76\u6CA1\u6709\u63D0\u9AD8\u529B\u91CF("],[/^At (\d+): strength (\d+)% with your choice, (\d+)% with mostly sitting\.$/,i=>`${i[1]}\u5C81\u65F6:\u4F60\u7684\u9009\u62E9\u4FDD\u6709${i[2]}%\u529B\u91CF,\u4E45\u5750\u53EA\u6709${i[3]}%\u3002`],[/^Each is shown against their own age-25 peak\..*\($/,()=>"\u4E24\u4EBA\u5404\u81EA\u4E0E\u81EA\u5DF125\u5C81\u7684\u9AD8\u5CF0\u76F8\u6BD4\u3002\u7537\u6027\u808C\u8089\u8F83\u591A,\u4E0A\u534A\u8EAB\u5DEE\u8DDD\u6700\u5927("],[/^\)\. Women lose bone faster around menopause\.$/,()=>")\u3002\u5973\u6027\u5728\u66F4\u5E74\u671F\u524D\u540E\u9AA8\u8D28\u6D41\u5931\u8F83\u5FEB\u3002"],[/^\)\.$/,()=>")\u3002"],[/^\) \.$/,()=>")\u3002"],[/^(.*)\. (Tends to shrink|Tends to overwork and bulge|Shrinks and also tightens)$/,i=>vt(i[1])+"\u3002"+vt(i[2])],[/^advises older adults to do strength and balance work at least 3 days a week\.$/,()=>"\u5EFA\u8BAE\u5E74\u957F\u8005\u6BCF\u5468\u81F3\u5C113\u5929\u505A\u529B\u91CF\u548C\u5E73\u8861\u8BAD\u7EC3\u3002"],[/^(Strengthen|Loosen): (.*)$/,i=>vt(i[1])+":"+i[2]],[/^(\d+)% of the correction chosen$/,i=>`\u5DF2\u9009\u62E9${i[1]}%\u7684\u77EB\u6B63\u52A8\u4F5C`],[/^(.*) (strain)$/,i=>vt(i[1])+"\u53D7\u7D2F"],[/^(.*) squeezed$/,i=>vt(i[1])+"\u53D7\u538B"]],cx=["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth","Eleventh","Twelfth"],Va=i=>"\u7B2C"+(cx.findIndex(e=>e.toLowerCase()===i.toLowerCase())+1),lh=i=>i[0]==="S"?"\u9AB6\u9AA8":{L:"\u8170\u690E",T:"\u80F8\u690E",C:"\u9888\u690E"}[i[0]]+i.slice(1),hx={first:"\u62C7",second:"\u98DF",third:"\u4E2D",fourth:"\u65E0\u540D",fifth:"\u5C0F"},Nu={Proximal:"\u8FD1\u8282",Middle:"\u4E2D\u8282",Distal:"\u8FDC\u8282"};Vu.push([/^Vertebra (\w\d+)$/,i=>lh(i[1])],[/^Intervertebral disc (\w\d+)-(\w\d+)$/,i=>`\u690E\u95F4\u76D8(${lh(i[1])}\u2013${lh(i[2])})`],[/^(\w+) rib$/,i=>Va(i[1])+"\u808B\u9AA8"],[/^Costal cartilage of (\w+) rib$/,i=>Va(i[1])+"\u808B\u8F6F\u9AA8"],[/^(\w+) metacarpal bone$/,i=>Va(i[1])+"\u638C\u9AA8"],[/^(\w+) metatarsal bone$/,i=>Va(i[1])+"\u8DD6\u9AA8"],[/^(\w+) phalanx of (\w+) finger of (hand|foot)$/,i=>i[3]==="hand"?hx[i[2]]+"\u6307"+Nu[i[1]]+"\u6307\u9AA8":Va(i[2])+"\u8DBE"+Nu[i[1]]+"\u8DBE\u9AA8"],[/(incisor|canine|molar|premolar)/,()=>"\u7259\u9F7F"]);Object.assign(on,{Femur:"\u80A1\u9AA8(\u5927\u817F\u9AA8)",Patella:"\u9ACC\u9AA8(\u819D\u76D6\u9AA8)",Mandible:"\u4E0B\u988C\u9AA8",Tibia:"\u80EB\u9AA8",Humerus:"\u80B1\u9AA8",Scapula:"\u80A9\u80DB\u9AA8",Clavicle:"\u9501\u9AA8","Hip bone":"\u9ACB\u9AA8",Coccyx:"\u5C3E\u9AA8",Calcaneus:"\u8DDF\u9AA8",Talus:"\u8DDD\u9AA8","Navicular bone":"\u8DB3\u821F\u9AA8","Cuboid bone":"\u9AB0\u9AA8","Medial cuneiform bone":"\u5185\u4FA7\u6954\u9AA8","Intermediate cuneiform bone":"\u4E2D\u95F4\u6954\u9AA8","Lateral cuneiform bone":"\u5916\u4FA7\u6954\u9AA8","Sesamoid bones of foot":"\u8DB3\u7C7D\u9AA8","Atlas C1":"\u5BF0\u690E(\u9888\u690E1)","Axis C2":"\u67A2\u690E(\u9888\u690E2)","Body of sternum":"\u80F8\u9AA8\u4F53","Manubrium of sternum":"\u80F8\u9AA8\u67C4","Xiphoid process":"\u5251\u7A81","Hyoid bone":"\u820C\u9AA8","Frontal bone":"\u989D\u9AA8","Parietal bone":"\u9876\u9AA8","Temporal bone":"\u989E\u9AA8","Occipital bone":"\u6795\u9AA8","Zygomatic bone":"\u98A7\u9AA8",Maxilla:"\u4E0A\u988C\u9AA8","Nasal bone":"\u9F3B\u9AA8","Sphenoid bone":"\u8776\u9AA8","Ethmoid bone":"\u7B5B\u9AA8","Palatine bone":"\u816D\u9AA8","Lacrimal bone":"\u6CEA\u9AA8","Scaphoid bone":"\u624B\u821F\u9AA8","Lunate bone":"\u6708\u9AA8","Triquetrum bone":"\u4E09\u89D2\u9AA8","Pisiform bone":"\u8C4C\u8C46\u9AA8","Trapezium bone":"\u5927\u591A\u89D2\u9AA8","Trapezoid bone":"\u5C0F\u591A\u89D2\u9AA8","Capitate bone":"\u5934\u72B6\u9AA8","Hamate bone":"\u94A9\u9AA8","Lateral meniscus":"\u5916\u4FA7\u534A\u6708\u677F","Medial meniscus":"\u5185\u4FA7\u534A\u6708\u677F","Anterior cruciate ligament":"\u524D\u4EA4\u53C9\u97E7\u5E26","Posterior cruciate ligament":"\u540E\u4EA4\u53C9\u97E7\u5E26","Thyroid cartilage":"\u7532\u72B6\u8F6F\u9AA8","Cricoid cartilage":"\u73AF\u72B6\u8F6F\u9AA8","Interpubic disc":"\u803B\u9AA8\u95F4\u76D8","Inferior nasal concha bone":"\u4E0B\u9F3B\u7532"});function vt(i){if(hh!=="zh"||!i)return i;let e=i.trim();if(!e||/[\u4e00-\u9fff]/.test(e)&&!/[A-Za-z]{3}/.test(e))return i;let t=on[e]||Bu[e.toLowerCase()];if(!t)for(let[n,s]of Vu){let a=e.match(n);if(a){t=s(a);break}}return t?i.replace(e,()=>t):i}var Ou=new WeakMap;function ch(i){if(i.parentElement?.closest("script,style,a[target],[data-raw]"))return;let e=Ou.get(i);(!e||i.data!==e[1])&&(e=[i.data,i.data]);let t=vt(e[0]);Ou.set(i,[e[0],t]),i.data!==t&&(i.data=t)}function Qs(i){if(i.nodeType===3)return ch(i);let e=document.createTreeWalker(i,4),t,n=[];for(;t=e.nextNode();)n.push(t);n.forEach(ch)}function Gu(){new MutationObserver(i=>{if(hh==="zh")for(let e of i)e.type==="characterData"?ch(e.target):e.addedNodes.forEach(t=>t.isConnected&&Qs(t))}).observe(document.body,{childList:!0,subtree:!0,characterData:!0})}var ea={uptrap:{tiltn:-4,shS:-4},lotrap:{shS:6,tiltn:2,roundS:5},rhomb:{roundS:6,rot:-2,shS:2},levscap:{tiltn:-4,shS:-3},scm:{tiltn:-5},scal:{tiltn:-4},dnf:{tiltn:-4},subocc:{tiltn:-3},neckext:{tiltn:-6},hyoid:{tiltn:-1},deltant:{shS:2,roundS:2},deltmid:{shS:4},deltpost:{roundS:5,rot:-2},cuff:{shS:4,roundS:4},pecmaj:{roundS:-4,rot:3},pecmin:{roundS:-3},serratus:{roundS:5,shS:2,rot:-2},lats:{shS:4,lat:-4},biceps:{shS:1.5},triceps:{elbS:8,shS:1.5},faflex:{shS:1},faext:{shS:1.5},hand:{shS:1},erthor:{lat:4,rot:3,shS:-3},erlum:{lat:7,pobl:-2},multif:{lat:8,rot:3},ql:{lat:-6,pobl:-7},serpost:{rot:1,lat:1},interc:{lat:3,shS:-2},diaph:{lat:1},rectab:{lat:-3},obliq:{lat:-6,rot:5},tra:{lat:2.5,pobl:-1.5},pelvic:{pobl:-2},iliopsoas:{lat:-4,pobl:2},glmax:{pobl:4,lat:2,shift:.8},glmed:{pobl:9,lat:5,shift:2},tfl:{pobl:3},piri:{toeS:-6,pobl:2},quadrf:{pobl:-3,kneeS:5},vasti:{pobl:-5,kneeS:9,shift:-2,lat:-3},sart:{pobl:-1.5,valgS:3},hams:{pobl:-2.5,lat:-1.5},adduct:{pobl:-4,shift:-1.2},gastroc:{pobl:-3.5,kneeS:4},soleus:{pobl:-4,kneeS:6},tibant:{pobl:3.5},tibpost:{pobl:-4,archS:.5},fibul:{pobl:-1.5,archS:-.4},foot:{pobl:-2.5,archS:.35},jaw:{tiltn:-1}},dh={uptrap:{tiltn:7,shS:9},lotrap:{shS:-4},rhomb:{shS:3,roundS:-3},levscap:{tiltn:7,shS:6},scm:{tiltn:8},scal:{tiltn:6},dnf:{tiltn:2},subocc:{tiltn:5},neckext:{tiltn:6},hyoid:{tiltn:1},deltant:{shS:2},deltmid:{shS:3},deltpost:{roundS:-3},cuff:{shS:3},pecmaj:{roundS:7,rot:-4},pecmin:{roundS:8,rot:-3,shS:-1},serratus:{roundS:3},lats:{lat:5,shS:-6},biceps:{elbS:9},triceps:{},faflex:{wristS:6,curlS:8,shS:1.5},faext:{wristS:-4,shS:1.5},hand:{curlS:6},erthor:{lat:5,shS:-3},erlum:{lat:7,pobl:3},multif:{lat:4},ql:{lat:8,pobl:8},serpost:{lat:1},interc:{lat:3},diaph:{},rectab:{lat:3},obliq:{lat:6,rot:-4},tra:{},pelvic:{pobl:1},iliopsoas:{lat:5,pobl:-4,kneeS:4},glmax:{toeS:5,pobl:-2},glmed:{pobl:-4},tfl:{pobl:-4,valgS:4},piri:{toeS:9,pobl:-2},quadrf:{pobl:-2},vasti:{},sart:{},hams:{pobl:-3,kneeS:7},adduct:{pobl:5,valgS:4},gastroc:{pobl:3,kneeS:4},soleus:{pobl:2},tibant:{},tibpost:{archS:-.4},fibul:{archS:.4},foot:{},jaw:{tiltn:2}},dx=new Set(["lat","tiltn","rot","shift","pobl"]),Ga={kyph:46,fhead:32,lord:22,lat:26,shift:6,pobl:13,ptilt:18,tiltn:18,widen:8,rot:14,sh:16,round:22,knee:28,valg:16,arch:1.2,drop:22,wrist:28,curl:44,elb:32,toe:28,froz:1};function Wu(i){let e={},t=(n,s)=>e[n]=(e[n]||0)+s;for(let n in ea){let s=$e((1-i.m.L[n])/.48,-.4,1.2),a=$e((1-i.m.R[n])/.48,-.4,1.2),r=s-a,o=i.t.L[n]-i.t.R[n];for(let[l,c]of[[ea[n],r],[dh[n],o]])if(!(Math.abs(c)<.015))for(let u in l)dx.has(u)?t(u,l[u]*c):t(u.slice(0,-1)+(c>0?"L":"R"),l[u]*Math.abs(c))}return e}var qu=i=>{let e=0;for(let t in i)e+=Math.abs(i[t])*(/arch|froz/.test(t)?12:1);return e};function as(i,e,t=1.3){let n=Wu(i),s=e?Wu(e):{},a=e?$e(qu(i.p)/(qu(e.p)||1)):0;i.tug={};for(let r of new Set([...Object.keys(n),...Object.keys(s)])){let o=((n[r]||0)-(s[r]||0)*a)*t;i.tug[r]=o;let l=Ga[r]??Ga[r.slice(0,-1)]??40;i.p[r]=$e((i.p[r]||0)+o,-l,l)}return i}var mn={uptrap:["t",{shS:9,tiltn:6},"levscapS suboccS","neckS headbackS","","The shoulder hikes up and the head tips to that side. The muscle stands out as a hard band."],lotrap:["w",{roundS:12,shS:5,kyph:5},"uptrapS pecminS","shoulderS","","The shoulder blade is no longer held down and back, so the shoulder rounds and the upper trapezius takes over."],rhomb:["w",{roundS:13,kyph:5},"pecminS levscapS","upperbackS","","The shoulder blade drifts away from the spine and the shoulder rolls forward."],levscap:["t",{shS:6,tiltn:8},"uptrapS","neckS","","The neck feels locked on that side and turning the head is stiff."],scm:["t",{tiltn:9,fhead:5},"scalS","neckS headbackS","","A cord stands out at the front of the neck and the head tilts."],scal:["t",{tiltn:6},"pecminS","neckS fingersS","brachialS","The side of the neck tightens. In some people this irritates the nerves to the arm."],dnf:["w",{fhead:20},"suboccS scmS","neckS","","The chin pokes forward and the muscles at the base of the skull clench to keep the eyes level."],subocc:["t",{fhead:12},"uptrapS","headbackS","","The head sits forward and tilts back a little. A common sore spot with tension headache."],neckext:["w",{fhead:16,kyph:6},"suboccS uptrapS","neckS","","The head feels heavy and drifts forward, most by evening."],hyoid:["w",{fhead:5},"jawS","","","Posture barely changes. Swallowing and voice are what suffer."],deltant:["w",{roundS:5,elbS:6},"uptrapS","shoulderS","","Raising the arm forward is weak, so the neck helps lift."],deltmid:["w",{shS:7},"uptrapS","shoulderS","","Raising the arm sideways makes the whole shoulder shrug."],deltpost:["w",{roundS:11},"pecmajS","shoulderS","","The chest wins the tug of war and the shoulder rolls forward."],cuff:["w",{shS:6,roundS:9},"uptrapS levscapS","shoulderS","","The ball is not centred in its socket, so lifting the arm can pinch."],pecmaj:["w",{elbS:5},"bicepsS deltantS","","","Posture barely changes. Pushing up from a chair or the floor becomes hard."],pecmin:["t",{roundS:15,kyph:5},"scalS","shoulderS","brachialS","It tips the shoulder blade forward and rounds the shoulder."],serratus:["w",{roundS:13,shS:3},"pecminS uptrapS","shoulderS","","The shoulder blade lifts off the ribs like a wing."],lats:["w",{shS:5},"uptrapS erlumS","","","Small posture change. Pulling yourself up is weaker."],biceps:["w",{elbS:-3},"faflexS","elbowinS","","Posture barely changes. The forearm grips harder to lift the same bag."],triceps:["w",{elbS:26},"bicepsS","","","The elbow rests bent and pushing up from a chair fails."],faflex:["b",{wristS:22,curlS:34},"bicepsS","wristS fingersS","medianS","The forearm hardens, the wrist bends and the fingers curl. The median nerve may tingle."],faext:["w",{wristS:20,curlS:12},"faflexS","elbowoutS","","The wrist drops, so grip loses power and the outer elbow is strained."],hand:["w",{curlS:34},"faflexS","fingersS","","The fingers claw and fine tasks such as buttons become difficult."],erthor:["w",{kyph:26,fhead:12,lat:4},"pecminS suboccS uptrapS","upperbackS neckS","","The upper back rounds and the head follows forward."],erlum:["w",{lat:12,kyph:7,lord:-9,shift:2},"qlS hamsS","lowbackS","","The trunk sags to that side and the lower back flattens."],multif:["w",{lat:17,shift:2.6},"erlumS qlS","lowbackS foramenS","sciaticS","The joints lose fine control, the larger back muscles clench, and the spine leans. The nerve root may be irritated."],ql:["w",{pobl:-7,lat:-6},"erlumS qlO","lowbackS","","The waist cannot hold the pelvis level, so it dips on that side."],serpost:["w",{},"","","","No clear posture change. It only assists breathing."],interc:["w",{kyph:6},"scalS","","","The ribs open less and breaths become shallow."],diaph:["w",{kyph:5},"scalB uptrapB","","","The neck muscles start helping with every breath and tighten."],rectab:["w",{ptilt:10,lord:14},"erlumS iliopsoasS","lowbackS","","The pelvis tips forward, the belly drops and the lower back arches."],obliq:["w",{lat:-6,ptilt:5,lord:6},"qlO erlumS","lowbackS","","The waist loses its side support and turning is weak."],tra:["w",{ptilt:8,lord:11},"erlumB","lowbackS","","The natural corset loosens, so the back muscles brace instead."],pelvic:["w",{ptilt:3},"adductB","bladder","","Posture barely changes. Leaks are the usual sign."],iliopsoas:["b",{ptilt:13,lord:17,kneeS:8,kyph:6},"erlumS quadrfS","lowbackS hipgroinS","","It shrinks yet stays short, tipping the pelvis forward and arching the back."],glmax:["w",{ptilt:9,lord:8,kneeS:9},"hamsS erlumS piriS","lowbackS buttS","","The hip cannot fully straighten, so the hamstring and lower back do the work."],glmed:["w",{pobl:11,lat:6,shift:2.6,valgS:9},"tflS qlO","hipS kneeinS","","The pelvis drops on the other side, the trunk leans over and the knee drifts in."],tfl:["t",{valgS:8,ptilt:3},"vastiS","hipS kneeinS","","The outer thigh strap pulls tight and the knee is drawn inwards."],piri:["t",{archS:.35,valgS:-3},"glmedS","buttS","sciaticS","The deep buttock clamps. In some people it irritates the sciatic nerve."],quadrf:["w",{kneeS:9},"iliopsoasS hamsS","kneeS","","Lifting the leg is slow and the knee does not fully straighten."],vasti:["w",{kneeS:22,valgS:5,shift:-3,lat:-4},"hamsS gastrocS","kneeS","","The knee stays bent and you lean onto the other leg."],sart:["w",{valgS:7},"tflS","kneeinS","","The inner knee loses a stabiliser and drifts inwards."],hams:["w",{ptilt:8,lord:9,kneeS:4},"erlumS gastrocS","lowbackS","","The pelvis tips forward and the lower back holds on."],adduct:["w",{widen:6},"tflS","hipgroinS","","The feet drift apart for balance and side-steps are unsteady."],gastroc:["w",{kneeS:8,archS:.4},"soleusS hamsS","calfS","","Push-off fades, so steps shorten."],soleus:["w",{kneeS:14},"gastrocS","calfS","","The shin tips forward and the knee stays bent when standing."],tibant:["w",{dropS:18,pobl:5},"gastrocS iliopsoasS","shinS","","The toes hang low. Turn on Walk to see the foot drop and the hip hitch."],tibpost:["w",{archS:1,valgS:8},"fibulS","archS kneeinS","","The arch flattens and the leg rolls inwards."],fibul:["w",{archS:-.9},"tibantS","ankleS","","The ankle rolls outwards more easily."],foot:["w",{archS:.8},"gastrocS","heelS archS","","The arch loses its small helpers and balance suffers."],jaw:["t",{},"","templeS","","No posture change. The temple aches and the jaw feels tight."]},To=[["Neck",["uptrap","levscap","scm","scal","dnf","subocc","neckext","hyoid","jaw"]],["Shoulder and chest",["deltant","deltmid","deltpost","cuff","pecmaj","pecmin","serratus","lotrap","rhomb"]],["Arm and hand",["biceps","triceps","faflex","faext","hand"]],["Back and core",["erthor","erlum","multif","ql","lats","rectab","obliq","tra","pelvic","diaph","interc","serpost"]],["Hip",["iliopsoas","glmax","glmed","tfl","piri"]],["Thigh",["quadrf","vasti","hams","adduct","sart"]],["Lower leg and foot",["gastroc","soleus","tibant","tibpost","fibul","foot"]]];for(let i in mn){let e=mn[i][0]==="t"?dh[i]:ea[i];for(let t in e||{})t in mn[i][1]||(mn[i][1][t]=e[t])}var Xu=/^(lat|tiltn|rot|shift|pobl)$/;function Eo(i){let e=Di(),t=new Set;for(let n in i){let s=n.slice(0,-1),a=n.slice(-1),r=a==="L"?"R":"L",{d:o,r:l=0}=i[n],[c,u,d,f,p]=mn[s];if(o<0){t.add(n);let x=-o;e.m[a][s]=Math.max(e.m[a][s],1+.3*x);let y=mn[s][0]==="t"?ea[s]:ea[s];for(let C in y)if(Xu.test(C))e.p[C]=(e.p[C]||0)-(a==="R"?-1:1)*y[C]*x*1.3;else{let A=C.slice(0,-1)+r;e.p[A]=(e.p[A]||0)+y[C]*x*.7}continue}if(o<=.001)continue;t.add(n);let b=o*(1-Xe(0,.45,l)),v=o*(1-Xe(.08,.95,l)),g=Xe(.05,1,o)*(1-Xe(.12,1,l)),m=Xe(.3,1,o)*(1-Xe(.02,.7,l));e.m[a][s]=Math.min(e.m[a][s],1-(c==="t"?.06:.55)*v),c!=="w"&&(e.t[a][s]=Math.max(e.t[a][s],b));for(let x of d.split(" ").filter(Boolean)){let y=x.slice(0,-1),C=x.slice(-1);for(let A of C==="B"?Nn:[C==="S"?a:r])e.t[A][y]=Math.max(e.t[A][y],Xe(.15,.9,o)*(1-Xe(0,.55,l))*.92),t.add(y+A)}for(let x in u){let y=x,C=u[x];/[SO]$/.test(x)&&!/^(lat)$/.test(x)?y=x.slice(0,-1)+(x.endsWith("S")?a:r):Xu.test(x)&&a==="R"&&(C=-C),e.p[y]=(e.p[y]||0)+C*g}let M=x=>x==="bladder"?x:x.slice(0,-1)+a;for(let x of f.split(" ").filter(Boolean))e.pain[M(x)]=Math.max(e.pain[M(x)]||0,m*.85);p&&(e.nv[p.slice(0,-1)+a]=Math.max(e.nv[p.slice(0,-1)+a]||0,m))}for(let n in e.p){let s=Ga[n]??Ga[n.slice(0,-1)]??99;e.p[n]=$e(e.p[n],-s,s)}return e.inv=t,e}var Ao=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),a,r=WebAssembly.instantiate(s,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var M=new Uint8Array(m.length),x=0;x<m.length;++x){var y=m.charCodeAt(x);M[x]=y>96?y-97:y>64?y-39:y+4}for(var C=0,x=0;x<m.length;++x)M[C++]=M[x]<60?n[M[x]]:(M[x]-60)*64+M[++x];return M.buffer.slice(0,C)}function l(m,M,x,y,C,A,P){var L=m.exports.sbrk,T=y+3&-4,S=L(T*C),k=L(A.length),G=new Uint8Array(m.exports.memory.buffer);G.set(A,k);var B=M(S,y,C,k,A.length);if(B==0&&P&&P(S,T,C),x.set(G.subarray(S,S+y*C)),L(S-L(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(m){var M={object:new Worker(m),pending:0,requests:{}};return M.object.onmessage=function(x){var y=x.data;M.pending-=y.count,M.requests[y.id][y.action](y.value),delete M.requests[y.id]},M}function b(m){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),x=new Blob([M],{type:"text/javascript"}),y=URL.createObjectURL(x),C=d.length;C<m;++C)d[C]=p(y);for(var C=m;C<d.length;++C)d[C].object.postMessage({});d.length=m,URL.revokeObjectURL(y)}function v(m,M,x,y,C){for(var A=d[0],P=1;P<d.length;++P)d[P].pending<A.pending&&(A=d[P]);return new Promise(function(L,T){var S=new Uint8Array(x),k=++f;A.pending+=m,A.requests[k]={resolve:L,reject:T},A.object.postMessage({id:k,count:m,size:M,source:S,mode:y,filter:C},[S.buffer])})}function g(m){var M=m.data;self.ready.then(function(x){if(!M.id)return self.close();try{var y=new Uint8Array(M.count*M.size);l(x,x.exports[M.mode],y,M.count,M.size,M.source,x.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:y},[y.buffer])}catch(C){self.postMessage({id:M.id,count:M.count,action:"reject",value:C})}})}return{ready:r,supported:!0,useWorkers:function(m){b(m)},decodeVertexBuffer:function(m,M,x,y,C){l(a,a.exports.meshopt_decodeVertexBuffer,m,M,x,y,a.exports[c[C]])},decodeIndexBuffer:function(m,M,x,y){l(a,a.exports.meshopt_decodeIndexBuffer,m,M,x,y)},decodeIndexSequence:function(m,M,x,y){l(a,a.exports.meshopt_decodeIndexSequence,m,M,x,y)},decodeGltfBuffer:function(m,M,x,y,C,A){l(a,a.exports[u[C]],m,M,x,y,a.exports[c[A]])},decodeGltfBufferAsync:function(m,M,x,y,C){return d.length>0?v(m,M,x,u[y],c[C]):r.then(function(){var A=new Uint8Array(m*M);return l(a,a.exports[u[y]],A,m,M,x,a.exports[c[C]]),A})}}})();var Ui=Math.PI/180,Bn=R,os=fn,ux=new Bn(1,0,0),fx=new Bn(0,1,0),px=new Bn(0,0,1),De={};async function Yu(i,e){let[t,n]=await Promise.all([fetch(i+"anatomy.json").then(c=>c.json()),(async()=>{let c=await fetch(i+"anatomy.bin"),u=+c.headers.get("content-length")||5692738;if(!c.body)return new Uint8Array(await c.arrayBuffer());let d=c.body.getReader(),f=[],p=0;for(;;){let{done:g,value:m}=await d.read();if(g)break;f.push(m),p+=m.length,e(Math.min(1,p/u))}let b=new Uint8Array(p),v=0;for(let g of f)b.set(g,v),v+=g.length;return b})()]);await Ao.ready,De.parts=t.parts,De.joints=t.joints,De.groups=t.groups,De.J=Object.fromEntries(t.joints.map((c,u)=>[c.n,u])),De.geo={},De.raw={};for(let c in t.streams){let u=t.streams[c],d=new Uint8Array(u.nv*24),f=new Uint8Array(u.ni*4);Ao.decodeVertexBuffer(d,u.nv,24,n.subarray(u.v[0],u.v[0]+u.v[1])),Ao.decodeIndexBuffer(f,u.ni,4,n.subarray(u.i[0],u.i[0]+u.i[1]));let p=new qt,b=new Li(new Int16Array(d.buffer),12),v=new Li(new Int8Array(d.buffer),24),g=new Li(new Uint8Array(d.buffer),24),m=new Li(new Uint16Array(d.buffer),12);p.setAttribute("position",new pn(b,3,0)),p.setAttribute("aTh",new pn(b,1,3)),p.setAttribute("normal",new pn(v,3,8,!0)),p.setAttribute("aAO",new pn(v,1,11,!0)),p.setAttribute("aJ",new pn(g,4,12)),p.setAttribute("aW",new pn(g,4,16,!0)),p.setAttribute("aId",new pn(m,1,10)),p.setAttribute("aT",new pn(g,1,22,!0)),p.setIndex(new Jt(new Uint32Array(f.buffer),1)),p.boundingSphere=new Pi(new Bn(0,86,0),400),De.geo[c]=p,De.raw[c]={dv:new DataView(d.buffer)}}De.vert=(c,u)=>{let d=De.raw[c].dv,f=u*24;return{p:[d.getInt16(f,1)/300,d.getInt16(f+2,1)/300+86,d.getInt16(f+4,1)/300],n:[d.getInt8(f+8)/127,d.getInt8(f+9)/127,d.getInt8(f+10)/127],j:[0,1,2,3].map(p=>d.getUint8(f+12+p)),w:[0,1,2,3].map(p=>d.getUint8(f+16+p)/255)}};let s=48,a=new Uint8Array(s*s*s),r=1234567,o=()=>(r=r*1103515245+12345&2147483647)/2147483647;for(let c=0;c<a.length;c++)a[c]=o()*255;let l=new La(a,s,s,s);l.format=uo,l.minFilter=ri,l.magFilter=xn,l.wrapS=l.wrapT=l.wrapR=Ca,l.generateMipmaps=!0,l.needsUpdate=!0,De.noise=l}var Co=`attribute float aTh,aAO,aId,aT;attribute vec4 aJ,aW;uniform vec4 uB[132];uniform sampler2D uS;uniform float uTime;uniform vec2 uPass;
varying vec3 vP;varying float vAO,vTen,vBelly;flat varying vec4 vS0,vS1,vS2;varying vec3 vWp;
void anat(out vec3 P,out vec3 N){int id=int(aId+.5);vS0=texelFetch(uS,ivec2(0,id),0);vS1=texelFetch(uS,ivec2(1,id),0);vS2=texelFetch(uS,ivec2(2,id),0);vec3 p=position/300.+vec3(0.,86.,0.);vec3 n=normalize(normal);float th=aTh/1000.;vP=p;vAO=aAO;vTen=aT;
float rel=clamp(th/vS1.w,0.,1.);vBelly=smoothstep(.15,.8,rel);float m=1.-aT;float d=-(1.-vS0.x)*th*.5*m;float pul=1.+.10*sin(uTime*3.2+vS2.z*6.);d+=vS0.y*m*pul*(.09*th+.34*vBelly);p+=n*d;
vec4 q=vec4(p,1.);P=vec3(0.);N=vec3(0.);for(int k=0;k<4;k++){int b=int(aJ[k]+.5)*3;float w=aW[k];P+=w*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));N+=w*vec3(dot(uB[b].xyz,n),dot(uB[b+1].xyz,n),dot(uB[b+2].xyz,n));}N=normalize(N);vWp=P;
float o=vS0.z;if(uPass.x<.5?o<.98:(o<.02||o>=.98))P=vec3(0.,-1e5,0.);}`,bh=`uniform highp sampler3D uN;uniform float uTime,uDim;varying vec3 vP;varying float vAO,vTen,vBelly;flat varying vec4 vS0,vS1,vS2;varying vec3 vWp;
float nz(vec3 p){return texture(uN,p/48.).r;}
void basis(vec3 a,out vec3 b1,out vec3 b2){b1=normalize(cross(a,abs(a.y)>.8?vec3(1.,0.,0.):vec3(0.,1.,0.)));b2=cross(a,b1);}`,mx={M:`vec3 a=normalize(vS1.xyz+1e-4),b1,b2;basis(a,b1,b2);vec3 fc=vec3(dot(vP,b1),dot(vP,b2),dot(vP,a)*.055);
float f1=nz(fc*vec3(7.,7.,1.)*1.3),f2=nz(fc*vec3(17.,17.,1.6)+9.),f3=nz(vP*.55);float fib=f1*.6+f2*.4;gFib=fib;
vec3 red=mix(vec3(.20,.018,.017),vec3(.52,.082,.062),smoothstep(.2,.85,fib));red*=.86+.3*f3;
float wk=vS2.x;float fat=smoothstep(.72-wk*.42,.86-wk*.3,nz(fc*vec3(3.4,3.4,.7)+4.)*.6+f2*.4)*wk;vec3 pale=mix(vec3(.50,.27,.21),vec3(.70,.47,.37),fib);
red=mix(red,pale,clamp(wk*.85,0.,.8));red=mix(red,vec3(.86,.74,.50),fat*.85);
float tg=vS0.y;red=mix(red,mix(vec3(.60,.02,.015),vec3(1.,.20,.07),fib),tg*.62*(.45+.55*vBelly));
red=mix(red,mix(vec3(.0,.07,.065),vec3(.0,.33,.27),fib),smoothstep(.12,.6,vS2.y)*.95);
vec3 ten=mix(vec3(.72,.66,.55),vec3(.93,.89,.80),f1);float tn=smoothstep(.25,.8,vTen);diffuseColor.rgb=mix(red,ten,tn);
float ao=mix(.22,1.,pow(clamp(vAO,0.,1.),.85));diffuseColor.rgb*=mix(vec3(ao*.92,ao*.86,ao*.86),vec3(ao),.4);gE=vec3(0.);
gE+=vec3(1.,.16,.02)*tg*(.10+.07*sin(uTime*3.2+vS2.z*6.))*vBelly*(1.-tn);gE+=vec3(.0,.40,.30)*smoothstep(.12,.6,vS2.y)*(.05+.05*sin(uTime*4.))*(1.-tn);gSel=vS0.w;`,B:`float n1=nz(vP*2.2),n2=nz(vP*7.);vec3 c=mix(vec3(.66,.58,.45),vec3(.93,.88,.78),.35+.65*n1);c*=.92+.12*n2;float cart=smoothstep(.4,.7,vTen);c=mix(c,vec3(.70,.76,.80),cart*.75);
float po=vS2.x;float hole=smoothstep(.60-po*.25,.68-po*.2,nz(vP*3.6+3.)*.55+n2*.45);c=mix(c,vec3(.23,.15,.11),hole*clamp(po*2.2,0.,.85));c=mix(c,c*vec3(.86,.83,.80),clamp(po,0.,1.));
float ao=mix(.30,1.,clamp(vAO,0.,1.));diffuseColor.rgb=c*mix(vec3(ao,ao*.93,ao*.86),vec3(ao),.5);gE=vec3(1.,.1,.02)*vS0.y*(.22+.1*sin(uTime*3.));gSel=vS0.w;gFib=n2;`,N:"vec3 c=vS1.w>1.5?mix(vec3(.55,.03,.03),vec3(.85,.12,.09),nz(vP*3.)):mix(vec3(.80,.60,.16),vec3(1.,.86,.40),nz(vP*3.));diffuseColor.rgb=c;float pn=vS2.w;float wv=.5+.5*sin(vP.y*.32+uTime*6.5);gE=mix(vec3(1.,.42,.02),vec3(1.,.05,.0),wv)*pn*(.35+.9*wv*wv);gSel=vS0.w;gFib=.5;"};function uh(i,e,t){let n=new Ii({roughness:i==="M"?.46:i==="B"?.62:.5,metalness:0,envMapIntensity:i==="M"?.95:.8});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,e,{uPass:{value:new se(0,0)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+Co).replace("#include <beginnormal_vertex>","vec3 aP,aN;anat(aP,aN);vec3 objectNormal=aN;").replace("#include <begin_vertex>","vec3 transformed=aP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+bh+`
vec3 gE;float gSel,gFib;`).replace("#include <color_fragment>","{"+mx[i]+"}").replace("#include <normal_fragment_maps>",i==="M"?"{vec3 dpx=dFdx(vWp),dpy=dFdy(vWp);float h=gFib*.085*(1.-vTen);float hx=dFdx(h),hy=dFdy(h);vec3 vn=normal;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,vn),r2=cross(vn,sx);float det=dot(sx,r1);vec3 g=sign(det)*(hx*r1+hy*r2);normal=normalize(abs(det)*vn-g*1.4);}":"").replace("#include <emissivemap_fragment>","{float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.4);totalEmissiveRadiance+=gE;totalEmissiveRadiance+=vec3(.55,.85,1.)*step(.5,gSel)*(fr*.9+.10);}")},n.customProgramCacheKey=()=>i+"v1",n}var fh=(i,e,t,n)=>new sn({uniforms:{...i,uPass:{value:new se(1,0)},uC:{value:new qe(e)},uK:{value:new se(t,n)}},transparent:!0,depthWrite:!1,vertexShader:Co+"varying vec3 vN,vV;void main(){vec3 P,N;anat(P,N);vec4 mv=modelViewMatrix*vec4(P,1.);vN=normalMatrix*N;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:"precision highp float;"+bh+"varying vec3 vN,vV;uniform vec3 uC;uniform vec2 uK;void main(){float f=1.-abs(dot(normalize(vN),normalize(vV)));float a=(pow(f,uK.x)*uK.y+.05)*vS0.z*3.;gl_FragColor=vec4(uC,clamp(a,0.,.85));}"}),gx=i=>new sn({uniforms:{...i,uPass:{value:new se(0,0)}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:Co+"void main(){vec3 P,N;anat(P,N);if(vS2.w<.05)P=vec3(0.,-1e5,0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:"precision highp float;"+bh+"void main(){float w=.5+.5*sin(vP.y*.32+uTime*6.5);gl_FragColor=vec4(mix(vec3(1.,.72,.18),vec3(1.,.28,.05),w),(.5+.5*w*w)*min(1.,vS2.w*1.2));}"}),bx=i=>new sn({uniforms:{...i,uPass:{value:new se(0,0)}},vertexShader:Co+"void main(){vec3 P,N;anat(P,N);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);gl_Position.z+=0.;vWp=vec3(aId);}",fragmentShader:"precision highp float;varying vec3 vWp;void main(){float i=floor(vWp.x+1.5);gl_FragColor=vec4(mod(i,256.)/255.,floor(i/256.)/255.,0.,1.);}",blending:Wn}),mi={lowback:["L4",3.2,100,-6],foramen:["L5",2.6,97,-4],butt:["P",7,90,-9],hip:["TH",13,87,-2],hipgroin:["TH",7,87,5],knee:["SH",7.6,45,1.5],kneein:["SH",4,45.5,-3],shin:["SH",9,27,-1],calf:["SH",8,33,-9],heel:["FT",7,2.5,-8],arch:["FT",6.5,2.5,1],ankle:["FT",10,7,-4],neck:["C5",2.5,147,-5],headback:["HD",4,157,-9],temple:["HD",7,160,2],eyes:["HD",3,159.5,7],shoulder:["HU",17.5,138,-1],elbowout:["FA",25,110,-3.5],elbowin:["FA",18.5,110,-4],wrist:["HA",26,86,2],fingers:["FG",27,75,5],upperback:["T6",2.5,131,-9],bladder:["P",0,84,4]},vh={lowback:"Lower back",foramen:"Nerve root",butt:"Buttock",hip:"Hip",hipgroin:"Front of hip",knee:"Knee",kneein:"Inner knee",shin:"Shin",calf:"Calf",heel:"Heel",arch:"Foot arch",ankle:"Ankle",neck:"Neck",headback:"Back of head",temple:"Temple",eyes:"Eyes",shoulder:"Shoulder",elbowout:"Outer elbow",elbowin:"Inner elbow",wrist:"Wrist",fingers:"Fingers",upperback:"Upper back",bladder:"Bladder"},ju={sciatic:/Sciatic|Tibial nerve|fibular nerve|Sural/,median:/Median nerve|digital branches of median/,ulnar:/Ulnar nerve|branches of ulnar/,brachial:/brachial plexus/,artery:/carotid|Vertebral artery/},ph;function vx(){if(ph)return ph;let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,240,215,1)"),t.addColorStop(.13,"rgba(255,150,70,.95)"),t.addColorStop(.38,"rgba(255,50,20,.42)"),t.addColorStop(1,"rgba(255,20,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ph=new Qi(i)}var mh=new os,gy=new os,by=new os,rs=new Bn,$u=new Bn,Xn=i=>new os().setFromAxisAngle(ux,i*Ui),ta=i=>new os().setFromAxisAngle(fx,i*Ui),Ro=i=>new os().setFromAxisAngle(px,i*Ui),Mt=()=>({px:0,py:0,pz:0,rx:0,ry:0,rz:0,sF:0,sL:0,sT:0,head:0,L:{flex:0,abd:0,elb:0,rot:0,wr:0},R:{flex:0,abd:0,elb:0,rot:0,wr:0},FL:[0,0,0,0],FR:[0,0,0,0],drop:0}),Tt=(i,e,t=0)=>Math.sin(i*e+t),Sn=i=>(1-Math.cos(i))/2,gh={idle(i){let e=Mt();return e.sF=.6*Tt(i,1.4),e.L.abd=e.R.abd=.5+.4*Tt(i,1.4),e},walk(i){let e=Mt(),t=5.1,n=a=>{let r=((i*t/(2*Math.PI)+a)%1+1)%1,o=17;if(r<.6){let c=r/.6;return[0,c>.75?(c-.75)*16:0,Je(o,-o,c),c<.12?-14*(1-c/.12):c>.72?(c-.72)*95:0]}let l=(r-.6)/.4;return[0,4+8*Math.sin(l*Math.PI)*(1-.35*l),Je(-o,o,Xe(0,1,l)),Je(26,-14,l)]};e.FL=n(0),e.FR=n(.5);let s=e.FL[2]/17;return e.L.flex=-22*s+3,e.R.flex=22*s+3,e.L.elb=e.R.elb=18,e.L.elb+=Math.max(0,-s)*14,e.R.elb+=Math.max(0,s)*14,e.ry=-5*s,e.sT=9*s,e.rz=2.2*Tt(i,t,.6),e.sL=-e.rz,e.drop=1,e},squat(i){let e=Mt(),t=Sn(i*1.7);return e.drop=1,e.py=-33*t,e.pz=-15*t,e.rx=33*t,e.sF=4*t,e.head=-20*t,e.L.flex=e.R.flex=8+82*t,e.L.elb=e.R.elb=22-10*t,e.FL=[5,0,0,0],e.FR=[-5,0,0,0],e},thruster(i){let e=gh.squat(i),t=Sn(i*1.7);for(let n of["L","R"])e[n].flex=Je(160,72,Xe(0,.55,t)),e[n].elb=Je(10,112,Xe(0,.55,t)),e[n].abd=Je(6,16,t);return e},press(i){let e=Mt(),t=Sn(i*2);for(let n of["L","R"])e[n].flex=Je(28,158,t),e[n].abd=Je(28,8,t),e[n].elb=Je(122,14,t);return e.sF=-3*t,e},row(i){let e=Mt(),t=Sn(i*2.2);e.rx=26,e.head=-18,e.drop=1,e.py=-6,e.pz=-7;for(let n of["L","R"])e[n].flex=Je(62,-14,t),e[n].elb=Je(8,92,t),e[n].abd=Je(3,14,t);return e},dance(i){let e=Mt(),t=Tt(i,2.6);e.px=9*t;let n=Math.max(0,Tt(i,2.6,1.2)),s=Math.max(0,-Tt(i,2.6,1.2));return e.FL=[6+7*Math.max(0,t),9*s,3*t,12*s],e.FR=[-6+7*Math.min(0,t),9*n,-3*t,12*n],e.rz=4*t,e.sL=-8*t,e.sT=12*Tt(i,2.6,.5),e.L.abd=48+22*t,e.R.abd=48-22*t,e.L.elb=e.R.elb=42,e.L.flex=18+14*Tt(i,5.2),e.R.flex=18-14*Tt(i,5.2),e.drop=1,e.py=-3-2.5*Math.abs(Tt(i,2.6)),e},swim(i){let e=Mt(),t=i*2.7;e.rx=84,e.py=10+Tt(i,2.7)*1.2,e.free=1,e.armT=1;let n=(s,a)=>{let r=((t/(2*Math.PI)+s)%1+1)%1,o=e[a];o.flex=168-360*r;let l=r>.5;o.elb=l?70*Math.sin((r-.5)*2*Math.PI):34*Math.sin(r*2*Math.PI),o.abd=l?26*Math.sin((r-.5)*2*Math.PI):6};return n(0,"L"),n(.5,"R"),e.ry=0,e.sT=16*Math.sin(t),e.head=-26,e.fk={L:[4+13*Tt(i,9),8+8*Tt(i,9,1)],R:[4-13*Tt(i,9),8-8*Tt(i,9,1)]},e.point=42,e},mop(i){let e=Mt(),t=Tt(i,1.9);return e.rx=30,e.sF=26,e.head=-16,e.pz=-9,e.py=-7,e.drop=1,e.sT=17*t,e.px=3*t,e.R.flex=52+16*t,e.L.flex=42-12*t,e.R.elb=30-12*t,e.L.elb=46+12*t,e.R.rot=20,e.L.rot=20,e.R.wr=14,e.L.wr=14,e.FL=[3,0,14,0],e.FR=[-3,0,-10,0],e},taichi(i){let e=Mt(),t=Tt(i,.9),n=Xe(.15,.95,t),s=Xe(.15,.95,-t);return e.px=9*t,e.py=-7,e.FL=[4,24*s,14*s,8*s],e.FR=[-4,24*n,14*n,8*n],e.drop=1,e.L.flex=62+26*t,e.R.flex=62-26*t,e.L.elb=48-14*t,e.R.elb=48+14*t,e.L.abd=e.R.abd=20,e.sT=10*t,e},cycle(i){let e=Mt(),t=i*5.4;e.py=0,e.seat=74,e.rx=20,e.sF=14,e.head=-16;let n=s=>[0,20+13*Math.sin(t+s),16+13*Math.cos(t+s),8+10*Math.sin(t+s)];e.FL=n(0),e.FR=n(Math.PI);for(let s of["L","R"])e[s].flex=62,e[s].elb=18;return e},warrior(i){let e=Mt(),t=Tt(i,1.1);return e.px=17,e.drop=1,e.py=-21+1.2*t,e.FL=[30,0,0,0],e.FR=[-30,0,0,0],e.L.abd=78,e.R.abd=78,e.L.elb=e.R.elb=2,e.kneeOut=1,e},sit(i){let e=Mt();return e.seat=50,e.pz=-14,e.rx=-14,e.sF=30+Tt(i,1.2),e.head=6,e.FL=[2,0,26,0],e.FR=[-2,0,26,0],e.L.flex=e.R.flex=34,e.L.elb=e.R.elb=44,e.L.rot=e.R.rot=24,e},raise(i){let e=Mt(),t=Sn(i*1.15);for(let n of["L","R"])e[n].abd=6+146*t,e[n].elb=6;return e},heel(i){let e=Mt(),t=Sn(i*2.2);return e.FL=[0,7*t,3*t,31*t],e.FR=[0,7*t,3*t,31*t],e.heel=t,e},side(i){let e=Mt(),t=Sn(i*1.9);return e.px=-3.5,e.FL=[24*t,9*t,0,0],e.drop=1,e.L.abd=6,e.R.abd=14,e.sL=1.5*t,e},hinge(i){let e=Mt(),t=Sn(i*1.6);return e.drop=1,e.rx=58*t,e.pz=-15*t,e.py=-5*t,e.head=-22*t,e.sF=-3*t,e.L.flex=e.R.flex=54*t,e},march(i){let e=Mt(),t=Tt(i,2.8),n=Math.max(0,t),s=Math.max(0,-t);return e.FL=[0,30*n,17*n,6*n],e.FR=[0,30*s,17*s,6*s],e.L.flex=42*s-8*n,e.R.flex=42*n-8*s,e.L.elb=e.R.elb=34,e.drop=1,e},chin(i){let e=Mt(),t=Sn(i*1.8);return e.tuck=t,e},curl(i){let e=Mt(),t=Sn(i*2);return e.L.elb=e.R.elb=8+112*t,e.L.wr=e.R.wr=10*t,e.grip=t,e},grip(i){let e=Mt(),t=Sn(i*2.4);for(let n of["L","R"])e[n].elb=84,e[n].wr=Je(-34,14,t);return e.grip=t,e},plank(i){let e=Mt(),t=Sn(i*1.3);return e.sL=9*Tt(i,1.3),e.L.abd=8,e.R.abd=8,e.L.elb=e.R.elb=6,e.sF=1-t,e}},Ku={multif:"hinge",glmed:"side",glmax:"hinge",vasti:"squat",hams:"hinge",gastroc:"heel",tibant:"march",tibpost:"heel",iliopsoas:"march",tra:"plank",pelvic:"squat",erthor:"row",uptrap:"row",dnf:"chin",cuff:"row",pecmaj:"row",faflex:"grip",faext:"grip",triceps:"press",biceps:"curl",adduct:"squat"},na=class{constructor(e,t){this.root=new Gn,e.add(this.root),this.f=t?1:0;let n=De.parts.length;this.tex=new Float32Array(16*n),this.st=new Yr(this.tex,4,n,un,In),this.B=new Float32Array(528);let s=[];for(let r=0;r<132;r++)s.push(new tt);this.bv=s,this.U={uB:{value:s},uS:{value:this.st},uTime:{value:0},uN:{value:De.noise},uDim:{value:0}},De.parts.forEach((r,o)=>{let l=o*16;this.tex.set([1,0,1,0,...r.a,r.c==="A"?2:r.m,0,0,o*.618%1,0],l)});let a=(r,o,l)=>{let c=new nt(De.geo[r],o);return c.frustumCulled=!1,c.renderOrder=l,this.root.add(c),c};this.ms={M:a("M",uh("M",this.U),0),B:a("B",uh("B",this.U),0),N:a("N",uh("N",this.U),0),G:a("M",fh(this.U,16751238,2.2,.62),2),X:a("N",gx(this.U),5),S:a("S",fh(this.U,11130076,2,.4),3)},this.idm=bx(this.U);{let r=new Ii({color:9413539,roughness:.6,transparent:!0,opacity:.9}),o=(d,f,p,b,v)=>{let g=new nt(d,r);return g.position.set(f,p,b),v.add(g),g},l=new Gn;o(new qn(17,17,4,40),0,37.5,-16,l),o(new qn(3,3,35,20),0,18,-16,l),o(new qn(15,15,1.6,40),0,.8,-16,l);let c=new Gn;o(new io(4.5,12,6,16),0,63,-5,c).rotation.x=Math.PI/2,o(new qn(1.8,1.8,42,16),0,41,-3,c).rotation.x=.12;let u=o(new so(11,1.1,10,48),0,22,14,c);u.rotation.y=Math.PI/2,o(new fi(24,2.4,54),0,1.2,6,c),o(new qn(1.8,1.8,90,16),0,45,36,c).rotation.x=.18,o(new qn(1.5,1.5,44,16),0,91,44,c).rotation.z=Math.PI/2,o(new qn(2,2,34,16),0,14,24,c).rotation.x=1.1,this.props={sit:l,cycle:c},this.root.add(l,c)}this.glow={};for(let r in mi)for(let o of mi[r][1]===0?[""]:["L","R"]){let l=new $r(new Da({map:vx(),transparent:!0,depthTest:!1,depthWrite:!1,blending:Dr,opacity:0}));l.visible=!1,l.renderOrder=6,this.root.add(l),this.glow[r+o]=l}this.cur={p:{},m:null,t:null},this.vis={},this.clip="idle",this.ct=0,this.mixv=0,this.R=De.joints.map(()=>({q:new os,p:new Bn})),this.rest=De.joints.map(r=>new Bn(...r.p)),this.act={},this.setSex(this.f)}ghostOnly(){for(let e of["M","B","N","G","X"])this.ms[e].visible=!1;for(let e in this.props)this.root.remove(this.props[e]);return this.ms.S.material=fh(this.U,16758344,2.4,.62),this.ms.S.renderOrder=4,this}setSex(e){this.f=e;let t=De.J;this.sc=De.joints.map(n=>{let s=n.n;return e?s==="P"?[1.05,1,1]:/^T([1-9]|1[0-2])$/.test(s)?[.9,1,.92]:/^L/.test(s)?[.93,1,.95]:/^C\d|HD/.test(s)?[.94,.98,.95]:/^CL|^HU|^FA|^HA|^FG/.test(s)?[.88,1,.88]:[.95,1,.95]:[1,1,1]}),this.os=De.joints.map(n=>e?/^CL|^HU/.test(n.n)?[.88,1,.92]:/^TH/.test(n.n)?[1.05,1,1]:[1,1,1]:[1,1,1]),this.H=e?.935:1,this.dirty=1}set(e,t={}){this.target=e,this.opt=t,this.dirty=1}play(e){e!==this.clip&&(this.prev=this.lastC,this.mixv=0,this.clip=e,this.ct=0)}update(e,t){this.U.uTime.value=t,this.ct+=e,this.mixv=Math.min(1,this.mixv+e*1.8);let n=this.target;if(!n)return;let s=1-Math.exp(-e*5),a=this.cur;a.m||(a.m={L:{...n.m.L},R:{...n.m.R}},a.t={L:{...n.t.L},R:{...n.t.R}},a.b=n.b.slice(),a.nv={},a.pain={});for(let r of["L","R"])for(let o in n.m[r])a.m[r][o]+=(n.m[r][o]-a.m[r][o])*s,a.t[r][o]+=(n.t[r][o]-a.t[r][o])*s;for(let r=0;r<3;r++)a.b[r]+=(n.b[r]-a.b[r])*s;for(let r in n.p)a.p[r]=(a.p[r]||0)+(n.p[r]-(a.p[r]||0))*s;for(let r of new Set([...Object.keys(n.nv),...Object.keys(a.nv)]))a.nv[r]=(a.nv[r]||0)+((n.nv[r]||0)-(a.nv[r]||0))*s;for(let r in this.glow)a.pain[r]=(a.pain[r]||0)+((n.pain[r]??0)-(a.pain[r]||0))*s;if(n.pain.eyes!==void 0)for(let r of"LR")a.pain["eyes"+r]=Math.max(a.pain["eyes"+r]||0,n.pain.eyes*Math.min(1,s*8));for(let r in this.props)this.props[r].visible=this.clip===r;this.fill(s),this.pose(t),this.glows(t)}fill(e){let t=this.tex,n=this.opt,s=this.cur,a=De.parts,r=n.act||{};for(let o=0;o<a.length;o++){let l=a[o],c=o*16,u=1,d=1,f=0,p=0,b=0,v=0,g=0;if(l.c==="M"){let y=l.s||"L",C=s.m[y][l.g];if(C!==void 0){let A=this.f?xx.has(l.g)?.88:.78:1;d=Math.max(.12,(1-(1-C)*1.3)*A),C>1&&(d=(1+(C-1)*2)*A),f=s.t[y][l.g],p=$e((1-C)*1.55-.06)}u=n.mus?n.mus(l):1,b=n.sel&&n.sel===l.g&&(!n.selS||!l.s||n.selS===l.s)?1:0,v=r[y]?.[l.g]??0,n.train?.has(l.g+y)&&(v=Math.max(v,1))}else if(l.c==="B"){u=n.bone===!1?0:1;let y=l.n;p=$e((1-(/^Vertebra|rib|Intervert/.test(y)?s.b[0]:/Radius|Ulna|carp|finger of hand/.test(y)?s.b[2]:s.b[1]))*1.5),b=n.selB===y&&(!n.selS||n.selS===l.s)?1:0,l.x===1&&(p=0)}else if(l.c==="N"||l.c==="A"){u=(l.c==="N"?n.nerve:n.art)?1:0;let y=l.s||"L";for(let C in ju)if(ju[C].test(l.n)){let A=Math.max(s.nv[C+y]||0,l.s?0:Math.max(s.nv[C+"L"]||0,s.nv[C+"R"]||0));A>.05&&(g=Math.max(g,A),u=1)}b=n.selB===l.n&&(!n.selS||n.selS===l.s)?1:0}else u=n.ghost?.6:n.skin?.33:0;t[c]=d,t[c+1]=f;let m=t[c+2],M=Math.min(1,e*1.4),x=m+(u-m)*M;(Math.abs(x-u)<.03||u>.9&&x>.9)&&(x=u),t[c+2]=x,t[c+3]=b,t[c+8]=p,t[c+9]+=(v-t[c+9])*e,t[c+11]=g}this.st.needsUpdate=!0}blendC(e){let t=(gh[this.clip]||gh.idle)(this.ct);if(this.prev&&this.mixv<1){let n=this.prev,s=Xe(0,1,this.mixv),a=Mt(),r=(c,u)=>Je(c||0,u||0,s);for(let c of["px","py","pz","rx","ry","rz","sF","sL","sT","head","drop","tuck","grip","armT","point","heel"])a[c]=r(n[c],t[c]);for(let c of["L","R"])for(let u in a[c])a[c][u]=r(n[c][u],t[c][u]);for(let c of["FL","FR"])a[c]=n[c].map((u,d)=>r(u,t[c][d]));let o=n.seat??null,l=t.seat??null;if((o!==null||l!==null)&&(a.seat=Je(o??86,l??86,s)),s<1&&l===null&&s>.98&&delete a.seat,n.fk||t.fk){let c={L:[0,3],R:[0,3]},u=n.fk||c,d=t.fk||c;a.fk={L:u.L.map((f,p)=>r(f,d.L[p])),R:u.R.map((f,p)=>r(f,d.R[p]))},a.fkm=n.fk&&t.fk?1:n.fk?1-s:s,a.free=r(n.free,t.free)}t=a}else t.fk&&(t.fkm=1);return this.lastC=t,t}pose(e){let t=this.blendC(e),n=this.cur.p,s=De.J,a=this.R,r=De.joints,o=D=>n[D]||0,l=t.tuck||0,c={},u=(D,X,O,Q)=>{let J=c[D]||(c[D]=[0,0,0]);J[0]+=X,J[1]+=O,J[2]+=Q},d=o("kyph"),f=o("lat"),p=o("pobl"),b=o("ptilt"),v=["L5","L4","L3","L2","L1"],g=["T12","T11","T10","T9","T8","T7","T6","T5","T4","T3","T2","T1"];v.forEach((D,X)=>u(D,0,-o("rot")*.07,0)),v.forEach((D,X)=>u(D,-(b+o("lord")*.35+d*.36)/5+t.sF*.45/5,t.sT*.15/5,-f/5+(X<2?-p/2:0)-t.sL*.4/5));let m=[.03,.04,.06,.08,.1,.12,.13,.13,.12,.09,.06,.04];g.forEach((D,X)=>(u(D,0,o("rot")*(X<6?.5:1)/9,0),u(D,d*1.3*m[X]+t.sF*.55*m[X]+o("lord")*.35*(X<5?.2:0)*-.4,t.sT*.85/12,(X<6?f*.13:f*.035)-t.sL*.6/12)));let M=b-(b+o("lord")*.35+d*.36)+d*1.3+t.sF+t.rx,x=o("fhead")*(1-l*.8)-l*5,y=-M*(t.free?.75:1)*.92+t.head*.25;["C7","C6","C5","C4"].forEach(D=>u(D,x/4*1.25+y*.12,-t.sT*.1,-o("tiltn")*.12)),["C3","C2","C1","HD"].forEach((D,X)=>u(D,-x/4*1.25+y*.13,-t.sT*.1,-o("tiltn")*.13));let C=1,A=[],P=ta(t.ry).multiply(Ro(p*C+t.rz)).multiply(Xn(b+t.rx)),L=t.px+o("shift")*.55,T=t.pz-d*.1,S=this.rest[0],k={},G=S.y+30;for(let D of["L","R"]){let X=D==="L"?1:-1,O=s["TH"+D],Q=s["SH"+D],J=s["FT"+D],oe=rs.copy(this.rest[O]).sub(S).multiply($u.set(...this.os[O])).clone().applyQuaternion(P),me=t["F"+D],Ve=o("drop"+D)*(t.drop&&me[1]>1?1:0),j=this.rest[J].clone().add(new Bn(me[0]+X*(o("widen")+(this.f?.35:0)),me[1]*(1-Ve/34),me[2])),te=this.rest[O].distanceTo(this.rest[Q]),fe=this.rest[Q].distanceTo(this.rest[J]),ae=Math.max(3,o("knee"+D))*Ui,we=Math.sqrt(te*te+fe*fe+2*te*fe*Math.cos(ae));if(k[D]={off:oe,A:j,l1:te,l2:fe,d:we,F:me,drop:Ve,sg:X,th:O,sh:Q,ft:J},me[1]<14||t.seat===void 0){let Re=S.x+L+oe.x-j.x,Ie=S.z+T+oe.z-j.z,it=j.y+Math.sqrt(Math.max(1,we*we-Re*Re-Ie*Ie))-oe.y;me[1]<6&&(G=Math.min(G,it))}}let B=Math.min(S.y+(t.heel||0)*8,G)+t.py;t.seat!==void 0&&(B=t.seat);let W=t.fkm||0;W&&(B=Je(B,72,W)),a[0].q.copy(P),a[0].p.set(L,B,S.z+T);for(let D=1;D<r.length;D++){let X=r[D].n;if(/^(TH|SH|FT|TO)/.test(X))continue;let O=a[r[D].q],Q=c[X]||[0,0,0];rs.copy(this.rest[D]).sub(this.rest[r[D].q]).multiply($u.set(...this.os[D])).applyQuaternion(O.q),a[D].p.copy(O.p).add(rs);let J=X.slice(-1),oe=J==="L"?1:-1;if(/^CL/.test(X)){let me=t[J],Ve=o("froz"+J),j=Math.max(0,Math.max(me.abd,Math.min(180,Math.abs(me.flex)))-45)*.2*(1+Ve*.25)+o("sh"+J);a[D].q.copy(O.q).multiply(ta(-oe*o("round"+J)*.8)).multiply(Ro(oe*j*.8))}else if(/^HU/.test(X)){let me=t[J],Ve=a[r[D].q].q;mh.identity().slerp(Ve,t.armT?1:.22);let j=o("round"+J);a[D].q.copy(mh).multiply(Ro(oe*(me.abd*(1-.72*o("froz"+J))+o("widen")*.2))).multiply(Xn(-me.flex*(1-.7*o("froz"+J))-j*.25+o("elb"+J)*.12)).multiply(ta(-oe*(me.rot+j*2)))}else if(/^FA/.test(X)){let me=t[J];a[D].q.copy(O.q).multiply(Xn(-Math.max(0,me.elb+o("elb"+J)))).multiply(ta(-oe*(this.clip==="idle"?8:26)*this.mixv))}else/^HA/.test(X)?a[D].q.copy(O.q).multiply(Xn(-(t[J].wr+o("wrist"+J)))).multiply(ta(-oe*(this.clip==="idle"?6:18))):/^FG/.test(X)?a[D].q.copy(O.q).multiply(Xn(-(o("curl"+J)+(t.grip||0)*62+8))):a[D].q.copy(O.q).multiply(mh.setFromEuler(new yn(Q[0]*Ui,Q[1]*Ui,Q[2]*Ui)))}for(let D of["L","R"]){let X=k[D],{sg:O,th:Q,sh:J,ft:oe}=X,me=a[0].p.clone().add(X.off);a[Q].p.copy(me);let Ve=this.rest[J].clone().sub(this.rest[Q]).normalize(),j=this.rest[oe].clone().sub(this.rest[J]).normalize(),te=X.A.clone().sub(me),fe=Math.min(te.length(),(X.l1+X.l2)*.9995),ae=te.clone().normalize(),we=$e((X.l1*X.l1+fe*fe-X.l2*X.l2)/(2*X.l1*fe),-1,1),Re=Math.acos(we),Ie=o("valg"+D),it=new Bn(t.kneeOut?O*1.6:-O*(Ie*.02)+O*.07*(t.py<-8?2.5:1)+O*o("toe"+D)*.008,0,1).normalize();it.addScaledVector(ae,-it.dot(ae)).normalize();let We=ae.clone().multiplyScalar(Math.cos(Re)).addScaledVector(it,Math.sin(Re)),pt=me.clone().addScaledVector(We,X.l1);pt.x-=O*Math.sin(Ie*.55*Ui)*X.l1*.8,We.copy(pt).sub(me).normalize(),a[Q].q.setFromUnitVectors(Ve,We);let Qt=me.clone().addScaledVector(ae,fe).clone().sub(pt).normalize();if(a[J].q.setFromUnitVectors(j,Qt),W){let[ct,Ee]=t.fk[D],E=P.clone().multiply(Xn(-ct)),_=E.clone().multiply(Xn(Ee));a[Q].q.slerp(E,W),a[J].q.slerp(_,W)}a[J].p.copy(me).add(rs.copy(this.rest[J]).sub(this.rest[Q]).applyQuaternion(a[Q].q)),a[oe].p.copy(a[J].p).add(rs.copy(this.rest[oe]).sub(this.rest[J]).applyQuaternion(a[J].q));let Ge=X.F[3]+X.drop*1.5,He=ta(O*(t.kneeOut?20:0)+O*o("arch"+D)*5+O*o("toe"+D)).multiply(Ro(O*o("arch"+D)*7)).multiply(Xn(Ge));W&&He.slerp(a[J].q.clone().multiply(Xn(t.point||0)),W),a[oe].q.copy(He);let Me=s["TO"+D];a[Me].p.copy(a[oe].p).add(rs.copy(this.rest[Me]).sub(this.rest[oe]).applyQuaternion(He)),a[Me].q.copy(He).multiply(Xn(Ge>2&&!W?-Math.min(Ge,32)*.9:0))}let Z=new ht;for(let D=0;D<r.length;D++){let X=this.sc[D];Z.compose(a[D].p,a[D].q,rs.set(...X));let O=Z.elements,Q=this.rest[D],J=this.bv,oe=O[12]-(O[0]*Q.x+O[4]*Q.y+O[8]*Q.z),me=O[13]-(O[1]*Q.x+O[5]*Q.y+O[9]*Q.z),Ve=O[14]-(O[2]*Q.x+O[6]*Q.y+O[10]*Q.z);J[D*3].set(O[0],O[4],O[8],oe),J[D*3+1].set(O[1],O[5],O[9],me),J[D*3+2].set(O[2],O[6],O[10],Ve)}this.root.scale.setScalar(this.H)}xf(e,t,n){let s=this.bv,a=t[0],r=t[1],o=t[2];return n.set(s[e*3].x*a+s[e*3].y*r+s[e*3].z*o+s[e*3].w,s[e*3+1].x*a+s[e*3+1].y*r+s[e*3+1].z*o+s[e*3+1].w,s[e*3+2].x*a+s[e*3+2].y*r+s[e*3+2].z*o+s[e*3+2].w)}skin(e,t,n){t.set(0,0,0),n?.set(0,0,0);let s=new Bn;for(let a=0;a<4;a++){let r=e.w[a];if(r&&(this.xf(e.j[a],e.p,s),t.addScaledVector(s,r),n)){let o=this.bv,l=e.j[a]*3,c=e.n;n.x+=r*(o[l].x*c[0]+o[l].y*c[1]+o[l].z*c[2]),n.y+=r*(o[l+1].x*c[0]+o[l+1].y*c[1]+o[l+1].z*c[2]),n.z+=r*(o[l+2].x*c[0]+o[l+2].y*c[1]+o[l+2].z*c[2])}}return t.multiplyScalar(this.H).add(this.root.position),t}sitePos(e,t){let n=e.match(/^(.*?)([LR]?)$/),s=mi[e]?mi[e]:mi[e.slice(0,-1)],a=mi[e]?"L":e.slice(-1);if(!s)return null;let r=a==="L"?1:-1,o=De.J[s[0]]??De.J[s[0]+a];return this.xf(o,[s[1]*r,s[2],s[3]],t),t.multiplyScalar(this.H).add(this.root.position)}glows(e){for(let t in this.glow){let n=this.glow[t],s=this.opt.showPain===!1?0:this.cur.pain[t]||0;if(s<.08){n.visible=!1;continue}n.visible=!0,this.sitePos(t,n.position),n.position.sub(this.root.position).divideScalar(this.H);let a=1+.16*Math.sin(e*3.6);n.scale.setScalar((5+8*s)*a),n.material.opacity=Math.min(.85,.15+s*.6)}}},xx=new Set(["quadrf","vasti","hams","glmax","glmed","gastroc","soleus","tibant","tibpost","fibul","adduct","sart","tfl","piri","foot"]);var Ae=i=>document.querySelector(i),ln=Ae("#pane"),Yn=()=>innerWidth>=900,xh=(i,e)=>{try{localStorage.setItem("la_"+i,e)}catch{}},h={tab:"explore",sex:"m",labels:!0,peel:1,bone:!0,nerve:!1,art:!1,skin:!0,sel:null,selS:"L",selB:null,age:25,playing:!1,speed:1,acts:["walk"],sched:[{age:25,ids:["walk"]}],move:!0,cmp:null,chain:"multif",side:"L",q:0,cplay:!1,rplay:!1,wk:0,src:"issue",rel:new Set,trn:new Set,rmove:!1,auto:!0,lab:{},lsel:null,lreg:null,lside:"L",lplay:!1,lwalk:!1,outline:!0,simple:!1,zh:!1,issue:"rounded",iside:"B",cause:"m",iset:new Set,ipick:!0},Tn={},St,Ct,ft,_t,Te,Dt,ca=1,Zt=i=>h.zh?Ha[i][h.simple?2:1]:h.simple?Ha[i][0]:Tn[i].label,cf=i=>h.zh?Du[i]:Cu[i],yx=i=>h.simple?cf(i)[1]:h.zh?Uu[i]:mn[i][5],Bi=class{constructor(e,t){this.sex=e,this.set(t)}set(e){this.sched=e,this.c=[_o(this.sex)]}from(e){this.c=this.c.filter(t=>t.age<=e+1e-6),this.c.length||(this.c=[_o(this.sex)])}M(e){let t=this.sched[0];for(let n of this.sched)n.age<=e+1e-6&&(t=n);return t.m||(t.m=ah(t.ids))}at(e){let t=this.c.length-1;for(;t>0&&this.c[t].age>e;)t--;let n=So(this.c[t]);for(;n.age<e-1e-4;){let s=Math.min(e,Math.floor(n.age+1e-4)+1);for(;n.age<s-1e-4;)rh(n,this.M(n.age),Math.min(.125,s-n.age));n.age=s,Number.isInteger(s)&&!this.c.some(a=>a.age===s)&&(this.c.push(So(n)),this.c.sort((a,r)=>a.age-r.age))}return n}},jt,Eh,Ut,ds=null,Ya=()=>jt.M(h.age),hf=()=>h.tab==="chain"||h.tab==="lab"||h.tab==="rebuild"&&h.src!=="age",Kn=()=>h.tab==="rebuild"&&h.src==="issue";function df(){let i=rt[h.chain],e=new Set,t=h.tab==="rebuild"?i.steps.length:Math.max(1,Math.ceil(h.q+.001));for(let n=0;n<Math.min(t,i.steps.length);n++)for(let s in i.steps[n][5]){let a=s.slice(0,-1),r=s.slice(-1);r==="B"?(e.add(a+"L"),e.add(a+"R")):e.add(a+(r==="S"?h.side:h.side==="L"?"R":"L"))}if(h.tab==="rebuild")for(let n of h.trn)e.add(n);return e}function gn(){if(!Te)return;let i={skin:h.skin,bone:h.bone,nerve:h.nerve,art:h.art,sel:h.sel,selS:h.selS==="B"?null:h.selS,selB:h.selB,showPain:!0},e;if(h.tab==="chain"||h.tab==="rebuild"&&h.src==="chain"){let n=df();if(i.mus=s=>s.g==="linea"?0:n.has(s.g+s.s)||!s.s&&n.has(s.g+"L")?1:.16,i.sel=null,i.skin=!1,i.bone=!0,h.tab==="chain")e=wo(h.chain,h.side,h.q);else{let s=rt[h.chain].fix;e=wo(h.chain,h.side,rt[h.chain].steps.length,h.wk/26,{rel:s.release.length?s.release.filter(a=>h.rel.has(a)).length/s.release.length:1,tr:Do().filter(a=>h.trn.has(a)).length/Do().length,set:h.trn}),(h.wk>0&&h.wk<26||h.rplay)&&(i.train=h.trn)}Object.keys(e.nv).some(s=>/sciatic|median|ulnar|brachial/.test(s)&&e.nv[s]>.05)&&(i.nerve=i.nerve)}else if(Kn())e=Zs(h.issue,h.iside,h.cause,h.wk/26,h.iset),i.mus=n=>n.g==="linea"?0:e.inv.has(n.g+n.s)||!n.s&&e.inv.has(n.g+"L")?1:.16,i.sel=null,i.skin=!1,i.train=h.wk>0?h.iset:null;else if(h.tab==="lab"){e=Eo(h.lab);let n=e.inv.size,s=h.lsel?Tn[h.lsel].d:0,a=r=>h.lsel&&r.g===h.lsel&&(h.lside==="B"||!r.s||r.s===h.lside);i.mus=r=>r.g==="linea"?n?0:1:n?e.inv.has(r.g+r.s)||!r.s&&e.inv.has(r.g+"L")||a(r)?1:.16:a(r)?1:(Tn[r.g]?.d||1)<s?.16:1,i.sel=h.lsel||null,i.selS=h.lside==="B"?null:h.lside,i.skin=!1,i.train=null,i.act={L:{},R:{}};for(let r in h.lab)h.lab[r].mode==="t"&&(i.act[r.slice(-1)][r.slice(0,-1)]=1)}else h.tab==="rebuild"?(e=za(ds||Ut,Ya()),i.mus=n=>1,i.skin=!1,i.train=h.trn):h.tab==="ageing"?(e=za(Ut,Ya()),i.mus=n=>1,i.skin=!1,h.move&&h.moving&&(i.act=Ya().u)):(e=Di(),i.mus=n=>{let s=Tn[n.g]?.d||1;return h.sel&&n.g===h.sel||s>=h.peel?1:(h.peel>4,0)});if(h.tab==="ageing"&&!h.moving&&(i.act=null),h.tab==="rebuild"?h.src==="age"?as(e,null,.7):as(e,Za()):h.tab==="ageing"&&as(e,null,.7),h.V=e,_x(i),e.b=e.b||[1,1,1],i.act&&h.tab!=="lab"){let n={L:{},R:{}},s=.2;for(let a in i.act.R)s=Math.max(s,i.act.R[a]);for(let a of"LR")for(let r in i.act[a])n[a][r]=h.acts.includes("sit")||!h.acts.length?0:Xe(.5,.82,i.act[a][r]/s)*.75;i.act=n}if(Te.set(e,i),h.V=e,Dt&&(Dt.root.visible=!!h.cmp&&h.tab==="ageing",Dt.root.visible)){let n=Eh.at(h.age),s={...i,act:null,sel:null};h.move&&h.moving&&h.cmp==="sex"&&(s.act=i.act),Dt.set(as(za(n,Eh.M(h.age)),null,.7),s),h.now2=n}let t=h.tab==="ageing"&&h.moving&&h.move?Mx():Kn()?rn[h.issue].c||"idle":h.tab==="rebuild"&&h.rmove&&h.rplay?h.src==="chain"?Ku[h.chain]:"squat":h.tab==="lab"&&h.lwalk?"walk":"idle";Te.play(t),Dt&&Dt.play(h.cmp==="sex"?t:"idle"),ca=1,Tx()}var Xt=null,Ju="";function _x(i){let e=h.outline&&(h.tab==="rebuild"&&h.wk>.05&&(Kn()||!(h.rmove&&h.rplay))||h.tab==="lab"&&h.base&&!h.lwalk);if(e&&!Xt&&(Xt=new na(Ct,0).ghostOnly()),!Xt||(Xt.root.visible=!!e,!e))return;let t=Za(),n=h.issue+h.iside+h.cause+h.tab+h.sex+h.chain+h.side+h.src+Math.round(h.age*4)+(h.tab==="lab"?h.bid:"");n!==Ju&&(Ju=n,Xt.setSex(h.sex==="f"?1:0),Xt.cur={p:{...t.p},m:null,t:null}),Xt.set({...t,pain:{},nv:{}},{ghost:1,showPain:!1,mus:()=>0,bone:!1})}var Za=()=>h.tab==="lab"?h.base:Kn()?Zs(h.issue,h.iside,h.cause,0,h.iset):h.src==="chain"?wo(h.chain,h.side,rt[h.chain].steps.length):as(za(Ut,Ya()),null,.7),Sx=[["lat","Spine lean"],["kyph","Upper-back rounding"],["fhead","Head forward"],["ptilt","Pelvis tipped"],["lord","Lower-back arch"],["pobl","Pelvis uneven"],["tiltn","Head tilt"],["shL","Left shoulder raised"],["shR","Right shoulder raised"],["roundL","Left shoulder rounded"],["roundR","Right shoulder rounded"],["kneeL","Left knee bent"],["kneeR","Right knee bent"],["valgL","Left knee out of line"],["valgR","Right knee out of line"],["rot","Rib twist"],["toeL","Left foot turned"],["toeR","Right foot turned"],["dropL","Left foot drops"],["dropR","Right foot drops"],["frozL","Left arm stiffness",1],["frozR","Right arm stiffness",1],["elbL","Left elbow bent"],["elbR","Right elbow bent"],["wristL","Left wrist bent"],["wristR","Right wrist bent"],["curlL","Left fingers curled"],["curlR","Right fingers curled"],["archL","Left arch",1],["archR","Right arch",1]];function yh(i,e){let t=Sx.map(([s,a,r])=>[a,Math.abs(i.p[s]||0),Math.abs(e?.p[s]||0),r]).filter(s=>Math.max(s[1],s[2])>(s[3]?.15:1.5)).sort((s,a)=>Math.max(a[1],a[2])*(a[3]?20:1)-Math.max(s[1],s[2])*(s[3]?20:1)).slice(0,7);if(!t.length)return'<p class="mut">Standing straight. No posture change.</p>';let n=(s,a)=>a?Math.round(s*100)+"%":Math.round(s)+"\xB0";return`<div class="list">${t.map(s=>`<div><span>${s[0]}</span><em>${e?`${n(s[2],s[3])} \u2192 <b style="color:var(--teal)">${n(s[1],s[3])}</b>`:`<b style="color:var(--red)">${n(s[1],s[3])}</b>`}</em></div>`).join("")}</div>`}var wx=[["tiltn",1.6,"Head tilts to the left","Head tilts to the right"],["lat",1.6,"Trunk leans left","Trunk leans right"],["pobl",1.6,"Left hip sits higher","Right hip sits higher"]];function _h(i,e){if(!e)return"";let t=i.p,n=[];for(let[o,l,c,u]of wx)Math.abs(t[o]||0)>l&&n.push(t[o]>0?c:u);let s=(t.shL||0)-(t.shR||0);Math.abs(s)>2&&n.push(s>0?"Left shoulder sits higher":"Right shoulder sits higher");let a=(t.roundL||0)-(t.roundR||0);Math.abs(a)>3&&n.push(a>0?"Left shoulder rolls forward more":"Right shoulder rolls forward more");let r=(t.kneeL||0)-(t.kneeR||0);return Math.abs(r)>3&&n.push(r>0?"Left knee bends more":"Right knee bends more"),n.length?`<div class="note"><b>Still uneven</b><br>${n.map(o=>`<span>${o}</span>`).join("<br>")}</div>`:""}var Zu=()=>{let i=Kn()?h.iset:h.trn,e=[...i].filter(s=>!i.has(s.slice(0,-1)+(s.endsWith("L")?"R":"L")));if(!e.length||Kn()&&rn[h.issue].sd==="S"||Kn()&&h.iside!=="B"&&rn[h.issue].sd==="B"||h.src==="chain"&&rt[h.chain].side)return"";let t=e.filter(s=>s.endsWith("L")).length,n=e.length-t;return`<div class="note r">${t&&!n?"Only the left side is being trained. The right side stays weak and tight, so the body is pulled out of line. Train both sides to straighten up.":n&&!t?"Only the right side is being trained. The left side stays weak and tight, so the body is pulled out of line. Train both sides to straighten up.":"Some muscles are trained on one side only, so the pull is uneven. Train both sides to straighten up."}</div>`};function Ch(i,e,t){let n=Math.abs(i.kyph)+Math.abs(i.fhead)+Math.abs(i.ptilt)+Math.abs(i.lord)*.7+(i.kneeL+i.kneeR)*.8+(i.roundL+i.roundR)*.4+(i.elbL+i.elbR+i.wristL+i.wristR)*.4,s=2*Math.abs(i.lat)+2.2*Math.abs(i.pobl)+1.6*(Math.abs(i.valgL)+Math.abs(i.valgR))+(Math.abs(i.toeL||0)+Math.abs(i.toeR||0))+((i.frozL||0)+(i.frozR||0))*90+2*Math.abs(i.tiltn)+(i.shL+i.shR)*1.5+i.widen*3;return n>s?e*80:t?180:0}var Mx=()=>{let i=h.acts;if(!i.length)return"sit";let e=Math.floor(performance.now()/6e3%i.length);return pi[i[e]].clip};function Tx(){let i={explore:"Tap any muscle or bone",ageing:`Age ${Math.floor(h.age)}, ${(h.acts.map(n=>pi[n].n).join(" + ")||pi.sit.n).toLowerCase()}`,chain:rt[h.chain].side?h.side==="L"?"Left side":"Right side":"Both sides",rebuild:`Week ${Math.round(h.wk)} of training`,lab:"Weaken or train any muscle",evidence:"Sources and limits"}[h.tab];Ae("#status").textContent=vt(i);let e=Ae("#cap");if(h.tab==="chain"){let n=rt[h.chain],s=Math.min(n.steps.length-1,Math.max(0,Math.ceil(h.q-.001)-1));e.hidden=!1;let a=h.q<=0?"<small>Start</small>Healthy and balanced":`<small>Step ${s+1} of ${n.steps.length}</small>${n.steps[s][0]}`;e.dataset.h!==a&&(e.innerHTML=a,Qs(e),e.dataset.h=a)}else if(h.tab==="rebuild"){let n=uf(),s=`<small>${vo[n][1]}</small>${vo[n][0]}`;e.hidden=!1,e.dataset.h!==s&&(e.innerHTML=s,Qs(e),e.dataset.h=s)}else if(h.tab==="lab"){let n=Object.entries(h.lab),s=n.find(o=>o[1].mode==="t"),a=n.find(o=>o[1].mode==="w");e.hidden=!n.length&&!h.base;let r=n.length?s?`<small>Training week ${Math.round(s[1].r*26)}</small>Posture returning`:a?"<small>Muscle fading</small>Posture changing":n.some(o=>o[1].d<0)&&!n.some(o=>o[1].d>0)?"<small>Now</small>"+(n.length%2||new Set(n.map(o=>o[0].slice(0,-1))).size===n.length?"One side stronger":"Both sides stronger"):"<small>Now</small>Weak link in place":"<small>After 26 weeks</small>Back in line";e.dataset.h!==r&&(e.innerHTML=r,Qs(e),e.dataset.h=r)}else e.hidden=!0;let t=Ae("#split");t.hidden=!(h.cmp&&h.tab==="ageing"),t.hidden||(Ae("#sp1").textContent=h.cmp==="sex"?h.sex==="m"?"Male":"Female":"Your choice",Ae("#sp2").textContent=h.cmp==="sex"?h.sex==="m"?"Female":"Male":"Mostly sitting")}var uf=()=>h.wk<2?0:h.wk<4?1:h.wk<12?2:h.wk<20?3:4,xt=null,Oo=()=>Yn()?430:0,Ph=()=>Yn()?0:Math.round(Ae("#sheet").getBoundingClientRect().height);function $t(i,e=[0,84,0],t=null,n=4){let s=t||Oi();xt={a:{p:ft.position.clone(),t:_t.target.clone()},b:{t:new R(...e)},t:0,az:i,el:n,d:s};let a=ft.position.clone().sub(_t.target);xt.az0=Math.atan2(a.x,a.z)*57.296,xt.d0=a.length(),xt.el0=Math.asin(a.y/a.length())*57.296;let r=((i-xt.az0)%360+540)%360-180;xt.az1=xt.az0+r}var Oi=()=>{let i=innerWidth-Oo(),e=innerHeight-Ph(),t=Math.tan(ft.fov/2*Math.PI/180),n=h.cmp&&h.tab==="ageing"?200:92;return Math.max(196/(2*t)*(innerHeight/(e-(Yn()?40:132))),n/(2*t)*(innerHeight/i))};function Ka(){ft.aspect=innerWidth/innerHeight,ft.setViewOffset(innerWidth,innerHeight,Oo()/2,(Ph()-(Yn()?0:58))/2,innerWidth,innerHeight),ft.updateProjectionMatrix(),ca=1}function gi(i){if(!h.auto)return;let e=rt[h.chain],t=h.side==="L"?1:-1,n=/multif|glmax|glmed|hams|gastroc|uptrap|erthor/.test(h.chain),s=kh(h.chain,h.side);if(i<=0){let c=s?s.p:[0,90,0];$t(n?180-t*22:t*24,[c[0]*.6,c[1],0],Math.min(150,Oi()*.62));return}if(i>=e.steps.length-1){$t(n?180-t*10:t*14,[0,84,0],Oi());return}let a=Object.keys(e.steps[i][7]),r=s?s.p[1]:90;if(a.length){let c=a.map(u=>mi[u.replace(/[SOLR]$/,"")]?.[2]||mi[u]?.[2]||90);r=(Math.min(...c)+Math.max(...c))/2}let o=a.some(c=>/eyes|temple|knee(?!in)|wrist|fingers|groin|bladder/.test(c))&&!/lowback|butt|headback/.test(a.join()),l=e.steps[i][6].kyph>12||e.steps[i][6].fhead>8||e.steps[i][6].ptilt;$t(l?t*78:o?t*20:n?180-t*16:t*20,[0,Je(r,86,.25),0],Oi()*.74)}var Sh={};function kh(i,e){let t=i+e;if(Sh[t]!==void 0)return Sh[t];let n=null,s=-1;return De.parts.forEach((a,r)=>{a.c==="M"&&a.g===i&&(a.s===e||!a.s)&&(!n||a.i[1]*a.m>n.i[1]*n.m)&&(n=a,s=r)}),Sh[t]=n?{...De.vert("M",n.v),id:s}:null}var Xa=Ae("#lb"),yt=Xa.getContext("2d"),Po,Lo,Ja=0,Io=0;var ha=[],Qu={Mandible:"Jaw (mandible)","Frontal bone":"Skull (frontal bone)","Parietal bone":"Skull (parietal bone)","Occipital bone":"Skull (occipital bone)",Clavicle:"Collarbone (clavicle)",Scapula:"Shoulder blade (scapula)",Humerus:"Upper arm (humerus)",Radius:"Radius",Ulna:"Ulna",Femur:"Thigh bone (femur)",Patella:"Kneecap (patella)",Tibia:"Shin bone (tibia)",Fibula:"Fibula","Hip bone":"Hip bone (pelvis)",Sacrum:"Sacrum","Body of sternum":"Breastbone (sternum)","Sixth rib":"Ribs","Vertebra L3":"Lower spine (L1\u2013L5)","Vertebra T7":"Upper spine (T1\u2013T12)","Vertebra C5":"Neck spine (C1\u2013C7)",Calcaneus:"Heel bone (calcaneus)",Talus:"Ankle bone (talus)","Third metacarpal bone":"Hand bones (metacarpals)","Second metatarsal bone":"Foot bones (metatarsals)","Scaphoid bone":"Wrist bones (carpals)"},wh={"Sciatic nerve":1,"Tibial nerve":1,"Common fibular nerve":1,"Femoral nerve":1,"Median nerve":1,"Ulnar nerve":1,"Radial nerve":1,"White matter of spinal cord":"Spinal cord","Cauda equina":1,"Axillary nerve":1,"Abdominal aorta":1,"Aortic arch":1,"Femoral artery":1,"Popliteal artery":1,"Brachial artery":1,"Vertebral artery":1,"Internal carotid artery":1,"Radial artery":1,"Left common carotid artery":"Common carotid artery"},ff={lotrap:"Lower trapezius",scm:"Neck strap (SCM)",lats:"Latissimus dorsi",hand:"Hand muscles",erthor:"Upper-back erectors",erlum:"Lower-back erectors",multif:"Multifidus",glmed:"Gluteus medius",tfl:"Outer hip (TFL)",piri:"Piriformis",vasti:"Vastus (thigh)",sart:"Sartorius",biceps:"Biceps",tibant:"Tibialis anterior",tibpost:"Tibialis posterior",foot:"Foot muscles",hyoid:"Throat muscles",interc:"Rib muscles",tra:"Transversus abd.",ql:"Quadratus lumb.",cuff:"Rotator cuff",fibul:"Fibularis",serpost:"Serratus post."},ls=null;function Ex(){ls=[];let i={};De.parts.forEach((e,t)=>{if(e.c==="M"){let n=e.g+e.s;if(!Tn[e.g])return;let s=e.i[1]*e.m;(!i[n]||i[n].w<s)&&(i[n]={w:s,i:t,p:e})}else e.c==="B"&&Qu[e.n]?ls.push({i:t,p:e,st:"B",t:Qu[e.n],pr:3}):(e.c==="N"||e.c==="A")&&wh[e.n]&&ls.push({i:t,p:e,st:"N",t:wh[e.n]===1?e.n:wh[e.n],pr:2})});for(let e in i){let{i:t,p:n,w:s}=i[e];n.g!=="face"&&ls.push({i:t,p:n,st:"M",t:"",g:n.g,pr:1+Math.min(1,s/6e4)})}for(let e of ls)e.v=De.vert(e.st,e.p.v)}function pf(i){let e;i&&(e=[],De.parts.forEach((l,c)=>{if(l.c==="M"&&Tn[l.g]){let u=c*16+2;e.push([u,Te.tex[u]]),Te.tex[u]=1}}),Te.st.needsUpdate=!0);let t=Math.min(420,Math.round(innerWidth*.62)),n=Math.round(t*innerHeight/innerWidth);(t!==Ja||n!==Io)&&(Po?.dispose(),Po=new Dn(t,n,{minFilter:Gt,magFilter:Gt}),Ja=t,Io=n,Lo=new Uint8Array(t*n*4));let s=[];for(let l of["M","B","N"])s.push(Te.ms[l].material),Te.ms[l].material=Te.idm;let a=[...Object.values(Te.props),Te.ms.G,Te.ms.S,Te.ms.X,bi,aa,...Xt?[Xt.root]:[],...Dt?[Dt.root]:[]].map(l=>[l,l.visible]);a.forEach(([l])=>l.visible=!1);let r=[];for(let l in Te.glow)r.push([Te.glow[l],Te.glow[l].visible]),Te.glow[l].visible=!1;let o=Ct.background;Ct.background=null,St.setRenderTarget(Po),St.setClearColor(0,0),St.clear(),St.render(Ct,ft),St.readRenderTargetPixels(Po,0,0,t,n,Lo),St.setRenderTarget(null),Ct.background=o,a.forEach(([l,c])=>l.visible=c),r.forEach(([l,c])=>l.visible=c),["M","B","N"].forEach((l,c)=>Te.ms[l].material=s[c]),e&&(e.forEach(([l,c])=>Te.tex[l]=c),Te.st.needsUpdate=!0)}var mf=(i,e)=>{let t=Math.round(i/innerWidth*Ja),n=Math.round((1-e/innerHeight)*Io);if(t<0||n<0||t>=Ja||n>=Io)return-1;let s=(n*Ja+t)*4,a=Lo[s]+Lo[s+1]*256-1;return a<De.parts.length?a:-1},wn=new R,ky=new R,ef=i=>i.st==="M"?h.zh||h.simple?Zt(i.g):ff[i.g]||Zt(i.g):vt(i.t);function gf(){if(ha=[],!h.labels||h.cmp&&h.tab==="ageing"||h.tab==="evidence")return;pf();let i=innerWidth-Oo(),e=innerHeight-Ph(),t=i/2,n=Yn()?112:128,s=e-(h.tab==="chain"||h.tab==="rebuild"||h.tab==="lab"?96:14),a=Te.opt,r=[],o=[],l=(d,f,p,b,v)=>{(f<t?r:o).push({t:d,x:f,y:p,pr:b,c:v})};if(hf()){for(let d of ls){if(d.st!=="M"||Te.tex[d.i*16+2]<.9)continue;let p=d.p.s||"L",b=Te.cur.m[p][d.g],v=Te.cur.t[p][d.g];Te.skin(d.v,wn),wn.project(ft);let g=(wn.x+1)/2*innerWidth,m=(1-wn.y)/2*innerHeight;if(g<0||g>i||m<n||m>s||!tf(g,m,d)&&b>.8&&v<.4)continue;let x=(h.tab==="rebuild"&&(Kn()?h.iset:h.trn).has(d.g+p)&&h.wk>0||h.tab==="lab"&&h.lab[d.g+p]?.mode==="t")&&b<.98?" +":v>.45?" \u2191":b<.9?" \u2193":"";l(ef(d)+x,g,m,3+v+(1-b)*2,v>.45?"#ff9a6b":b<.9?"#e8c4a4":"#fff")}for(let d in Te.glow)if((Te.cur.pain[d]||0)>.3){Te.sitePos(d,wn),wn.project(ft);let f=(wn.x+1)/2*innerWidth,p=(1-wn.y)/2*innerHeight;if(f<0||f>i||p<n||p>s)continue;let b=d==="eyesR"&&Te.cur.pain.eyesL?null:vh[d]||vh[d.slice(0,-1)];b&&l(vt(b+(/^foramen/.test(d)?" squeezed":" strain")),f,p,5,"#ffcf5c")}}else for(let d of ls){if(d.st==="M"&&h.tab==="explore"&&h.peel>4||Te.tex[d.i*16+2]<.9)continue;Te.skin(d.v,wn),wn.project(ft);let f=(wn.x+1)/2*innerWidth,p=(1-wn.y)/2*innerHeight;if(f<0||f>i||p<n||p>s||!tf(f,p,d))continue;let b=d.g&&d.g===h.sel&&(h.selS==="B"||!h.selS||d.p.s===h.selS)||h.selB&&d.p.n===h.selB,v=ef(d),g=d.st==="B"?"#efe6cf":d.st==="N"?"#ffd877":"#fff",m=d.pr;if(h.tab!=="explore"&&d.st==="M"){let M=d.p.s||"L",x=Te.cur.m[M][d.g];Te.cur.t[M][d.g]>.45?(v+=" \u2191",g="#ff9a6b",m+=1):x<.75&&(v+=" "+Math.round(x*100)+"%",g="#e8c4a4",m+=1-x)}l(v,f,p,b?9:m,b?"#8fe6ff":g)}let c=h.simple?28:Yn()?25:23,u=Math.floor((s-n)/c);for(let[d,f]of[[r,0],[o,1]]){let p=new Set,b=d.sort((x,y)=>y.pr-x.pr).filter(x=>!p.has(x.t)&&p.add(x.t)).slice(0,f?Math.min(u,Math.floor((s-n-(h.tab==="explore",0))/c)):u).sort((x,y)=>x.y-y.y),v=f?Math.max(n,document.querySelector("#tools").getBoundingClientRect().bottom+14):n,g=Math.floor((s-v)/c);b.length>g&&(b=b.sort((x,y)=>y.pr-x.pr).slice(0,Math.max(0,g)).sort((x,y)=>x.y-y.y));let m=v;b.forEach((x,y)=>{x.ly=Math.max(m,x.y),m=x.ly+c});let M=s;for(let x=b.length-1;x>=0;x--)b[x].ly=Math.min(b[x].ly,M),M=b[x].ly-c;b.forEach(x=>{x.sd=f,ha.push(x)})}}function tf(i,e,t){for(let[n,s]of[[0,0],[4,0],[-4,0],[0,4],[0,-4]]){let a=mf(i+n,e+s);if(a===t.i||a>=0&&t.st==="M"&&De.parts[a].g===t.g&&De.parts[a].s===t.p.s||a>=0&&t.st==="B"&&/Vertebra|rib|meta|bone$/.test(t.p.n)&&De.parts[a].c==="B"&&De.parts[a].n.split(" ")[0]===t.p.n.split(" ")[0])return!0}return!1}function bf(){let i=Math.min(devicePixelRatio,2.5);if((Xa.width!==Math.round(innerWidth*i)||Xa.height!==Math.round(innerHeight*i))&&(Xa.width=Math.round(innerWidth*i),Xa.height=Math.round(innerHeight*i)),yt.setTransform(i,0,0,i,0,0),yt.clearRect(0,0,innerWidth,innerHeight),!ha.length||hs>0)return;let e=innerWidth-Oo();yt.font=(h.simple?Yn()?"18px":"15px":Yn()?"15px":"13px")+" 'Atkinson Hyperlegible',sans-serif",yt.textBaseline="middle";let t=Yn()?230:e*.33;for(let n of ha){let s=n.t,a=yt.measureText(s).width;if(a>t){let c=s.match(/^(.*?) \((.*)\)$/);for(c&&!/tense|shrink|rebuild/.test(c[2])&&(s=c[1],a=yt.measureText(s).width);a>t&&s.length>6&&(s=s.replace(/.…?$/,"\u2026").replace(/ …$/,"\u2026"),!(s.length<8));)a=yt.measureText(s).width}let r=n.sd?e-10-a:10,o=n.sd?r-5:r+a+5;yt.strokeStyle="rgba(255,255,255,.5)",yt.lineWidth=1,yt.beginPath(),yt.moveTo(o,n.ly);let l=n.sd?o-8:o+8;yt.lineTo(l,n.ly),yt.lineTo(n.x,n.y),yt.stroke(),yt.fillStyle=n.c,yt.beginPath(),yt.arc(n.x,n.y,2.6,0,7),yt.fill(),yt.lineWidth=3.5,yt.strokeStyle="rgba(8,20,21,.85)",yt.lineJoin="round",yt.strokeText(s,r,n.ly),yt.fillText(s,r,n.ly)}}var Ax={lab:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9"/>',explore:'<path d="M12 3a2.6 2.6 0 1 1 0 5.2A2.6 2.6 0 0 1 12 3zM5 10l7 1 7-1M12 11v4M12 15l-3 6M12 15l3 6"/>',ageing:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',chain:'<path d="M9.5 14.5l5-5M8 11l-2.2 2.2a3.5 3.5 0 0 0 5 5L13 16M16 13l2.2-2.2a3.5 3.5 0 0 0-5-5L11 8"/>',rebuild:'<path d="M3 12h2M19 12h2M6 8v8M18 8v8M9 6v12M15 6v12M9 12h6"/>',evidence:'<path d="M5 4h9l5 5v11H5zM14 4v5h5M8.5 13h7M8.5 16.5h5"/>'},Rx=[["explore","Explore"],["ageing","Ageing"],["lab","Lab"],["chain","Chain"],["rebuild","Rebuild"],["evidence","Evidence"]],ja=i=>`<svg viewBox="0 0 24 24">${i?'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>':'<path d="M7 4.5v15l13-7.5z"/>'}</svg>`,Pe=i=>`<a href="${Ks[i][2]}" target="_blank" rel="noopener">${Ks[i][0]}</a>`,zn=(i,e,t)=>`<div class="seg" data-seg="${i}">${e.map(([n,s])=>`<button data-v="${n}" class="${String(t)===String(n)?"on":""}">${s}</button>`).join("")}</div>`,Wa=(i,e)=>`<button class="tog" data-tog="${i}" aria-pressed="${!!h[i]}">${e}<i></i></button>`,sa=(i,e,t,n,s,a="")=>`<input type="range" id="${i}" min="${e}" max="${t}" step="${n}" value="${s}" style="--f:${(s-e)/(t-e)*100}%;${a}">`;var Lh=i=>rt[i]?i:Object.keys(rt).find(e=>rt[e].alias.includes(i)),cs=i=>i.flatMap(e=>[e+"L",e+"R"]),Do=()=>{let i=rt[h.chain];return i.side?i.fix.train.map(e=>e+h.side):cs(i.fix.train)},Cx=()=>h.lside==="B"?["L","R"]:[h.lside],ra=()=>h.lsel?Cx().map(i=>h.lsel+i):[],Uo=i=>To.findIndex(e=>e[1].includes(i)),nf=()=>{let i=h.lreg??(h.lsel?Uo(h.lsel):null);return`<div class="scr" style="margin-top:0">${To.map(([e],t)=>`<button class="chip" data-lreg="${t}" aria-pressed="${i===t}">${e}</button>`).join("")}</div>${i===null?"":`<div class="${h.lsel?"scr":"wrap"}" style="margin-bottom:12px">${To[i][1].map(e=>`<button class="chip g" data-lpick="${e}" aria-pressed="${e===h.lsel}">${Zt(e)}</button>`).join("")}</div>`}`};function Fo(i,e){!i||i===h.lsel&&(!e||e===h.lside||h.lside==="B")?h.lsel=null:(h.lsel=i,h.lreg=Uo(i),e&&h.lside!=="B"&&(h.lside=e)),Oe(1),ln.scrollTop=0,Ni()}var No=i=>{let e=h.lab[i];return e?e.d<0?1-e.d*.55:1-e.d*(1-Xe(.08,.95,e.r||0)):1},Px={lab(){let i=`<div id="lwork"></div><div id="ltense"></div>
<div class="row" style="margin-top:12px"><button class="sec" data-do="ltrainall" ${Object.keys(h.lab).length?"":"disabled"}>Train all</button><button class="sec" data-do="lreset" ${Object.keys(h.lab).length||h.base?"":"disabled"}>Reset body</button><button class="chip" data-tog="lwalk" aria-pressed="${h.lwalk}">Walk</button><button class="chip" data-tog="outline" aria-pressed="${h.outline}">Start outline</button></div><h3>Speed</h3>${zn("speed",[[.4,"Slow"],[1,"Normal"],[3,"Fast"]],h.speed)}
<div class="note" style="margin-top:14px">Most effects here are clinical reasoning about one muscle at a time, drawn larger than life. In real people several muscles change together, and many have no pain. For the studied links, open the Chain tab. Education only, not a diagnosis.</div>`;if(!h.lsel)return`<h2>Pick any muscle</h2><p class="mut">Choose a body area, or tap a muscle on the body. Tap it again to unselect.</p>${nf()}${h.base||Object.keys(h.lab).length?`<h3>Posture${h.base?": start \u2192 now":""}</h3><div id="lpost"></div><div class="met" id="lmet"></div>`:'<div id="lpost" hidden></div><div id="lmet" hidden></div>'}${i}`;let e=Tn[h.lsel],t=mn[h.lsel],n=ra(),s=1-n.reduce((a,r)=>a+No(r),0)/n.length;return`${nf()}<div class="row nw sp"><div><h2>${Zt(h.lsel)}</h2><p class="mut" style="margin:0">${h.simple?"":e.lay+". "}${t[0]==="t"?"Tends to overwork and bulge":t[0]==="b"?"Shrinks and also tightens":"Tends to shrink"}</p></div><button class="play ${Object.values(h.lab).some(a=>a.mode==="t")?"t":""}" data-do="lplay" aria-label="Play or pause">${ja(h.lplay)}</button></div>
<div class="row sp" style="margin:8px 0">${zn("lside",[["L","Left"],["R","Right"],["B","Both"]],h.lside)}<button class="sec" data-do="lunsel">Unselect</button></div>
<div class="row nw"><button class="pri" style="flex:1" data-lab="w">${t[0]==="t"?"Overwork it":"Weaken it"}</button><button class="pri t" style="flex:1" data-lab="t">${n.some(a=>h.lab[a]&&h.lab[a].d>0)?"Train it back":"Train it stronger"}</button></div>
<label class="mut" style="display:block;margin-top:10px">${t[0]==="t"?"Overworked":"Muscle size"}: <b id="lc" style="color:var(--ink)"></b></label>${sa("lr",0,100,1,Math.round((1-s)*100),"--c:var(--teal)")}<div class="row sp mut" style="margin-top:-6px"><span>${t[0]==="t"?"Tense":"Weak"}</span><span>${t[0]==="t"?"Relaxed":"Strong"}</span></div>
<p style="margin-top:6px">${n.some(a=>h.lab[a]?.d<0)?["L","R"].every(a=>h.lab[h.lsel+a]?.d<0)?"Both sides are stronger, so the body stays level.":"This side is now stronger than the other, so the body is pulled slightly out of line. Train the other side too.":yx(h.lsel)}</p>
<h3>Posture${h.base?": start \u2192 now":""}</h3><div id="lpost"></div><div class="met" id="lmet"></div>${i}`},explore(){let i="";if(h.sel){let e=Tn[h.sel],t=yo[h.sel],n=h.sex==="f"?1:0,s=cf(h.sel);i+=`<div class="row sp"><div><h2>${Zt(h.sel)}</h2><p class="mut" style="margin:0">${h.simple?"":e.lay}</p></div>${zn("selS",[["L","Left"],["R","Right"],["B","Both"]],h.selS||"B")}</div><p>${s[0]} <b>When it fades:</b> ${s[1]}</p><p class="mut">${t[2]?`Measured loss: about ${(t[n]*10).toFixed(0)}% per 10 years from age 25 to 75 (${Pe("naruse")}).`:"No direct ageing measurement found for this muscle. The simulator estimates it from neighbouring muscles."}</p>`;let a=Lh(h.sel);a&&(i+=`<div class="row"><button class="pri" data-go="lab:${h.sel}">Weaken or train it</button>${h.simple?"":`<button class="sec" data-go="chain:${a}">See the chain story</button>`}</div>`)}else h.selB?i+=`<h2>${h.selB}</h2><p>${Lx(h.selB)}</p>`:i+="<h2>Explore the body</h2><p>Tap a muscle or bone on the body. Drag to turn, pinch to zoom.</p>";return i+=`<h3>Peel through the layers</h3>${sa("peel",1,5,1,h.peel)}<div class="row sp mut" style="margin-top:-6px"><span>Surface</span><span>Deep muscles</span><span>Skeleton</span></div>${Wa("labels","Names")}${Wa("skin","Skin outline")}${Wa("bone","Bones")}${Wa("nerve","Nerves")}${Wa("art","Main arteries")}<h3>Find a muscle</h3><div class="wrap">${De.groups.filter(e=>e.id!=="face").map(e=>`<button class="chip" data-pick="${e.id}" aria-pressed="${h.sel===e.id}">${e.label}</button>`).join("")}</div>`,i},ageing(){return`<div class="row nw sp"><div class="age"><small>Age</small><span id="ag">${Math.floor(h.age)}</span></div><div class="row nw"><button class="sec" data-do="reset" style="padding:0 14px">Restart</button><button class="play" data-do="play" aria-label="Play or pause ageing">${ja(h.playing)}</button></div></div>${sa("age",25,100,.25,h.age)}<div class="row sp">${zn("speed",[[.4,"Slow"],[1,"Normal"],[3,"Fast"]],h.speed)}<button class="chip" data-tog="moving" aria-pressed="${!!h.moving}">Show movement</button></div>
<h3>What do they do each week?</h3><p class="mut">Pick one or combine up to three. You can change it at any age.</p><div class="scr">${Object.entries(pi).map(([i,e])=>`<button class="act" data-act="${i}" aria-pressed="${h.acts.includes(i)}"><img src="img/${i}.webp?2" alt="" loading="lazy"><span>${e.n}</span></button>`).join("")}</div><div id="actd">${Ix()}</div>
<h3>Compared with age 25</h3><div class="met" id="met"></div><div id="chg"></div><h3>Strength over a lifetime</h3><div id="trend"></div>
<h3>Compare side by side</h3><div class="row">${zn("cmp",[["","Off"],["sit","With sitting"],["sex","Male and female"]],h.cmp||"")}</div><div id="cmpt"></div>
<button class="pri t" style="width:100%;margin-top:14px" data-go="rebuildage">Start training this body</button><p class="mut" style="margin-top:10px">Curves follow typical group averages. Real people vary a lot. <a href="#" data-go="evidence">How the model works</a></p>`},chain(){let i=rt[h.chain];return`<div class="row nw sp"><div><h2>${i.name}</h2><p class="mut" style="margin:0">Starts at: ${Zt(h.chain).toLowerCase()}</p></div><button class="play" data-do="cplay" aria-label="Play or pause">${ja(h.cplay)}</button></div>${sa("cq",0,i.steps.length,.01,h.q)}<div class="row sp">${i.side?zn("side",[["L","Left"],["R","Right"]],h.side):'<span class="mut">Both sides</span>'}${zn("speed",[[.4,"Slow"],[1,"Normal"],[3,"Fast"]],h.speed)}</div><div id="now" class="fig" style="margin-top:10px"></div><h3>All steps</h3><div id="steps">${i.steps.map((e,t)=>`<button class="st" data-step="${t}"><span class="n">${t+1}</span><div><b>${e[0]}</b><small>${e[4]}</small></div></button>`).join("")}</div><h3>Choose another weak link</h3><p class="mut">Or tap a muscle on the body.</p>
<div class="wrap">${Object.entries(rt).map(([e,t])=>`<button class="chip" data-chain="${e}" aria-pressed="${h.chain===e}">${t.name}</button>`).join("")}</div>
${h.chain==="uptrap"?`<div class="note r"><b>Stroke signs: F.A.S.T.</b> Face drooping, Arm weakness, Speech difficulty, Time to call 995. ${Pe("fast")}</div>`:""}${/multif|glmax/.test(h.chain)?`<div class="note r"><b>See a doctor urgently</b> for back pain with loss of bladder or bowel control, numbness around the groin, growing leg weakness, fever or unexplained weight loss. ${Pe("sgback")}</div>`:""}
<div class="note">This is one possible path, not a certainty. Many people have uneven muscles and no pain, and pain often settles.</div><button class="pri t" style="width:100%" data-go="rebuildchain">Rebuild this body</button>`},rebuild(){if(h.src==="issue")return kx();let i=h.src==="chain",e=rt[h.chain],t=i?e.fix.train:["vasti","glmax","glmed","hams","gastroc","tibant","erthor","lotrap","multif","tra","lats","deltmid","triceps","biceps","faflex","dnf"],n=[...new Set([...h.trn].map(s=>s.slice(0,-1)))].filter(s=>!t.includes(s));return`<div class="row nw sp"><div><h2>${i?e.name:"Body at age "+Math.floor(h.age)}</h2><p class="mut" style="margin:0">Week <b id="wk">${Math.round(h.wk)}</b> of 26</p></div><button class="play t" data-do="rplay" aria-label="Play or pause training">${ja(h.rplay)}</button></div>${sa("rw",0,26,.1,h.wk,"--c:var(--teal)")}<div class="row sp">${zn("src",[["issue","Posture problem"],...h.simple?[]:[["chain","Chain problem"]],["age","Aged body"]],h.src)}<button class="chip" data-tog="rmove" aria-pressed="${h.rmove}">Exercise</button><button class="chip" data-tog="outline" aria-pressed="${h.outline}">Start outline</button></div>
 ${i&&e.fix.release.length?`<h3>Loosen the tense muscles</h3><div class="wrap">${e.fix.release.map(s=>`<button class="chip a" data-rel="${s}" aria-pressed="${h.rel.has(s)}">${Zt(s)}</button>`).join("")}</div>`:""}
 <h3>Strengthen the weak muscles</h3><p class="mut">Choose left, right or both. You can also tap a muscle on the body.</p><div class="list">${[...t,...n].map(s=>`<div style="align-items:center"><span>${Zt(s)}</span><span class="row nw" style="gap:6px">${["L","R"].map(a=>`<button class="chip g" data-trn="${s+a}" aria-pressed="${h.trn.has(s+a)}" aria-label="${a==="L"?"Left":"Right"} ${Zt(s)}">${a==="L"?"Left":"Right"}</button>`).join("")}</span></div>`).join("")}</div><div id="adv"></div>
 <h3>Posture: start \u2192 now</h3><div id="rpost"></div><div class="met" id="rmet"></div><h3>Step by step</h3><div id="stg">${vo.map((s,a)=>`<div class="st t" data-stg="${a}"><span class="n">${a+1}</span><div><b>${s[0]}</b><small>${s[1]}</small><p>${s[2]}</p></div></div>`).join("")}</div>
 ${i?`<h3>Exercises a therapist may choose</h3><p>${e.fix.ex.map(vt).join(h.zh?"\u3001":", ")}${h.zh?"\u3002":"."}</p>`:`<p>${Pe("hpb")} advises older adults to do strength and balance work at least 3 days a week. ${Pe("hhub")}</p>`}
 <div class="note g">${i&&e.fix.keep>.2?"Some of this curve may stay, because worn discs and bone do not fully reverse. Comfort, strength and balance can still improve a lot.":"Muscle responds at any age. Worn cartilage does not grow back, but stronger muscles often mean less pain and better movement."}</div><p class="mut">Get cleared by a doctor or physiotherapist first if you have pain, osteoporosis, heart disease or a recent fall. Stop if pain is sharp, or if you feel chest pain or giddy.</p>`},evidence(){return h.zh?Ox():h.simple?Nx():Bx()}},sf=i=>h.zh?rn[i].z:rn[i].n;function kx(){let i=zn("src",[["issue","Posture problem"],...h.simple?[]:[["chain","Chain problem"]],["age","Aged body"]],h.src);if(h.ipick)return`<h2>Choose a posture problem</h2>${i}<div class="pgrid">${Object.keys(rn).map(s=>`<button data-iss="${s}" aria-pressed="${s===h.issue}"><img src="img/i_${s}.webp" alt="" loading="lazy"><span>${sf(s)}</span></button>`).join("")}</div>`;let e=rn[h.issue],t=Js(h.issue,h.iside),n=[...new Set(t.map(s=>s.k.slice(0,-1)))];return`<div class="row nw sp"><div><h2>${sf(h.issue)}</h2><p class="mut" style="margin:0"><span>Week</span> <b id="wk">${Math.round(h.wk)}</b> <span>of 26</span></p></div><button class="play t" data-do="rplay" aria-label="Play or pause training" ${h.iset.size?"":"disabled"}>${ja(h.rplay)}</button></div>${sa("rw",0,26,.1,h.wk,"--c:var(--teal)")}
 <div class="row sp"><button class="sec" data-do="ipick">Change problem</button>${e.sd==="C"?"":zn("iside",[["L","Left"],["R","Right"],...e.sd==="B"?[["B","Both"]]:[]],h.iside)}</div>
 <p style="margin-top:10px">${h.zh?e.az:e.a}</p>
 <h3>Choose muscles to work on</h3><p class="mut">Tap Left or Right and watch the posture turn back. Each muscle adds its share.</p><div class="row"><button class="pri t" data-do="iall">Choose all</button><button class="sec" data-do="inone">Clear</button></div>
 <div class="list">${n.map(s=>{let a=t.filter(o=>o.k.slice(0,-1)===s),r=Lu(s,a[0].t);return`<div style="align-items:center"><span>${Zt(s)}<br><span class="mut">${a[0].t?"Loosen":"Strengthen"}: ${r[h.zh?1:0]}</span></span><span class="row nw" style="gap:6px">${a.sort((o,l)=>o.k<l.k?-1:1).map(o=>`<button class="chip ${o.t?"a":"g"}" data-itg="${o.k}" aria-pressed="${h.iset.has(o.k)}">${o.k.endsWith("L")?"Left":"Right"}</button>`).join("")}</span></div>`}).join("")}</div><div id="adv"></div>
 <h3>Posture: start \u2192 now</h3><div id="rpost"></div><div class="met" id="rmet"></div><button class="chip" data-tog="outline" aria-pressed="${h.outline}">Start outline</button>
 <h3>Can it turn back?</h3><p>${h.zh?e.bz:e.b}</p><div class="row"><span class="mut">Cause</span>${zn("cause",[["m","Muscles"],["b","Bone or joint"]],h.cause)}</div>${e.r.length?`<p style="margin-top:8px;font-size:15px">${e.r.map(Pe).join(", ")}</p>`:""}
 <div class="note" style="margin-top:12px">These links are clinical reasoning. Results vary, so ask a physiotherapist to check the cause first.</div>${i}`}var Lx=i=>/Vertebra|Atlas|Axis|Sacrum/.test(i)?"Part of the spine. Spine bone thins with age, faster in women after menopause, which can wedge the bones and add to a stoop.":/Femur|Hip/.test(i)?"Carries body weight. Hip bone responds to standing, stepping and lifting, and gets little signal from swimming or cycling.":/Radius|Ulna|carp|Scaphoid/.test(i)?"Part of the forearm and wrist. A common fracture site when people put a hand out in a fall.":/disc/i.test(i)?"A cushion between spine bones. Discs dry out and flatten with age.":/rib|stern|cartil/i.test(i)?"Part of the rib cage. Stiffer ribs make breaths shallower.":/Patella|Tibia|Fibula|menisc/.test(i)?"Part of the knee and lower leg. Strong thigh and hip muscles share the load here.":"Bone is living tissue. It keeps renewing itself and gets stronger when muscles pull on it.";function Ix(){let i=h.acts.map(n=>pi[n]);if(!i.length)return`<p>${pi.sit.d}</p>`;let e=ah(h.acts),t=i.length===1?`<img class="actimg" src="img/${h.acts[0]}.webp" alt=""><p>${i[0].d}</p><p class="mut">Trains: ${i[0].good}. Misses: ${i[0].miss}.</p>`:"";if(i.length>1){let n=["deltmid","triceps","lats","vasti","glmed","erthor"].filter(s=>e.u.L[s]<.3).map(s=>Zt(s).toLowerCase());t+=`<p>Together: ${n.length?"still light on "+n.join(", "):"every major region gets a useful signal"}. Bone signal is ${e.bone[1]>.5?"strong":e.bone[1]>.25?"moderate":"low"}. Balance signal is ${e.bal>.6?"strong":e.bal>.35?"moderate":"low"}.</p>`}return h.acts.some(n=>n==="swim"||n==="cycle")&&(t+=`<p class="mut">Water and bicycles carry your weight, so bone gains little (${Pe("swim")}).</p>`),h.acts.includes("walk")&&i.length===1&&(t+=`<p class="mut">Pooled trials in sarcopenia found aerobic exercise alone did not raise strength (${Pe("nma2")}).</p>`),h.acts.includes("chores")&&(t+='<p class="mut">Tense areas here: forearm, neck-shoulder and one side of the lower back.</p>'),t}var Nt=(i,e,t)=>`<span>${i}</span><span class="b"><i style="width:${$e(e)*100}%;background:${t||(e>.75?"var(--teal)":e>.55?"#c98a14":"var(--red)")}"></i></span><b>${Math.round(e*100)}%</b>`;function $n(){if(h.tab==="ageing"&&Ae("#ag")){Ae("#ag").textContent=Math.floor(h.age);let i=Ae("#age");i.value=h.age,i.style.setProperty("--f",(h.age-25)/75*100+"%");let e=Ba(Ut);Ae("#met").innerHTML=Nt("Muscle size",Math.min(1.1,e.mus))+Nt("Strength",e.str)+Nt("Hip bone",Ut.b[1])+Nt("Spine bone",Ut.b[0])+Nt("Balance",Ut.bal)+Nt("Heart fitness",Ut.heart);let t=h.V;if(t){let n=[];for(let o of On)if(o!=="face"){let l=(t.m.L[o]+t.m.R[o])/2;n.push([o,l,t.t.L[o],t.t.R[o]])}let s=n.filter(o=>o[1]<.93).sort((o,l)=>o[1]-l[1]).slice(0,5),a=n.filter(o=>Math.max(o[2],o[3])>.35).sort((o,l)=>Math.max(l[2],l[3])-Math.max(o[2],o[3])).slice(0,5),r=o=>Math.abs(o[2]-o[3])<.15?"both sides":o[2]>o[3]?"more on left":"more on right";Ae("#chg").innerHTML=(s.length?`<h3>Shrinking most</h3><div class="list">${s.map(o=>`<div><span>${Zt(o[0])}</span><em>${Math.round((1-o[1])*100)}% smaller</em></div>`).join("")}</div>`:'<p class="mut">No clear muscle loss yet.</p>')+(a.length?`<h3>Tense and bulging</h3><div class="list">${a.map(o=>`<div><span>${Zt(o[0])}</span><em class="te">${r(o)}</em></div>`).join("")}</div>`:"")+Dx(t)}if(h.cmp&&h.now2){let n=Ba(h.now2),s=e;Ae("#cmpt").innerHTML=h.cmp==="sit"?`<p>At ${Math.floor(h.age)}: strength ${Math.round(s.str*100)}% with your choice, ${Math.round(n.str*100)}% with mostly sitting.</p>`:`<p>Each is shown against their own age-25 peak. Men start with more muscle, and the gap is widest in the upper body (${Pe("jans")}). Women lose bone faster around menopause.</p>`}else Ae("#cmpt")&&(Ae("#cmpt").innerHTML="");Ux()}if(h.tab==="chain"&&Ae("#cq")){let i=rt[h.chain],e=Ae("#cq");e.value=h.q,e.style.setProperty("--f",h.q/i.steps.length*100+"%");let t=h.q<=0?-1:Math.ceil(h.q-.001)-1,n=Ae("#now");if(n.dataset.i!==String(t)){n.dataset.i=t;let s=i.steps[t];n.innerHTML=s?`<div class="row nw sp" style="font-size:16px;align-items:flex-start"><strong>${t+1}. ${s[0]}</strong><span class="mut" style="white-space:nowrap">${s[4]}</span></div><p style="font-size:16px;margin:4px 0 6px">${s[1]}</p><span class="ev ${s[2]}">${ih[s[2]][0]}</span><span style="font-size:14px">${s[3].map(Pe).join(", ")}</span>`:'<p style="font-size:16px">Press play to see how one weak muscle spreads through the body, step by step.</p>'}document.querySelectorAll("#steps .st").forEach((s,a)=>{s.classList.toggle("done",a<=t)})}if(h.tab==="lab"&&Ae("#lpost")&&h.V){let i=ra();if(i.length&&Ae("#lr")){let f=i.reduce((b,v)=>b+No(v),0)/i.length;Ae("#lc").textContent=mn[h.lsel][0]==="t"?Math.round((1-f)*100)+"%":Math.round(45+55*f)+"% of normal";let p=Ae("#lr");p.value=f*100,p.style.setProperty("--f",Math.min(100,f*100)+"%")}let e=h.V;Ae("#lpost").innerHTML=_h(e,Object.keys(h.lab).length)+yh(e,h.base);let t=0,n=0;for(let f of"LR")for(let p of On)t=Math.max(t,e.t[f][p]);for(let f in e.pain)n=Math.max(n,e.pain[f]);Ae("#lmet").innerHTML=Nt("Upright posture",Mh(e.p))+Nt("Tension",t,t>.5?"var(--amb)":"var(--teal)")+Nt("Strain signals",n,n>.5?"var(--red)":"var(--teal)");let s=Object.keys(h.lab),a=f=>`${Zt(f.slice(0,-1))}, ${f.endsWith("L")?"left":"right"}`,r=[];for(let f of"LR")for(let p of On)e.t[f][p]>.3&&!h.lab[p+f]&&r.push([a(p+f),e.t[f][p]]);let o=f=>h.lab[f].d<0?"Stronger than normal":h.lab[f].mode==="t"?"Training, week "+Math.round(h.lab[f].r*26):mn[f.slice(0,-1)][0]==="t"?"Overworked":Math.round(45+55*No(f))+"% of normal size",l=s.length?`<h3>Muscles you changed</h3><div class="list">${s.map(f=>`<div style="align-items:center"><span>${a(f)}<br><span class="mut" data-lst="${f}"></span></span><span class="row nw" style="gap:10px"><button class="sec" style="min-height:42px;padding:0 14px" data-lone="${f}">${h.lab[f].mode==="t"?"Weaken":"Train"}</button><button class="sec" style="min-height:42px;padding:0 14px;margin-left:-4px" data-lundo="${f}">Undo</button></span></div>`).join("")}</div>`:"",c=r.length?`<h3>Tense because of it</h3><div class="list">${r.sort((f,p)=>p[1]-f[1]).map(f=>`<div><span>${f[0]}</span><em class="te">${f[1]>.65?"Bulging":"Tight"}</em></div>`).join("")}</div>`:"",u=Ae("#lwork"),d=Ae("#ltense");u.dataset.h!==l&&(u.innerHTML=l,u.dataset.h=l),d.dataset.h!==c&&(d.innerHTML=c,d.dataset.h=c),u.querySelectorAll("[data-lst]").forEach(f=>{let p=o(f.dataset.lst);f.dataset.v!==p&&(f.textContent=p,f.dataset.v=p)})}if(h.tab==="rebuild"&&Ae("#rw")&&Ae("#wk")){Ae("#wk").textContent=Math.round(h.wk);let i=Ae("#rw");i.value=h.wk,i.style.setProperty("--f",h.wk/26*100+"%");let e=uf();document.querySelectorAll("#stg .st").forEach((r,o)=>{r.classList.toggle("done",o<=e),r.classList.toggle("on",o===e)});let t=h.V;if(t&&Kn()){let r=0,o=0,l=0,c=Js(h.issue,h.iside),u=0;for(let d of c){let f=d.k.slice(-1),p=d.k.slice(0,-1);d.t?r=Math.max(r,t.t[f][p]):(l+=t.m[f][p],u++)}for(let d in t.pain)o=Math.max(o,t.pain[d]);Ae("#rpost").innerHTML=yh(t,h.wk>0?Za():null),Ae("#rmet").innerHTML=Nt("Upright posture",Mh(t.p))+Nt("Muscle size",l/(u||1))+Nt("Tension",r,r>.5?"var(--amb)":"var(--teal)")+Nt("Strain signals",o,o>.5?"var(--red)":"var(--teal)"),Ae("#adv").innerHTML=`<p class="mut">${h.iset.size?`${Math.round(t.cov*100)}% of the correction chosen`:"Choose at least one muscle to start training."}</p>${Zu()}${h.wk>4?_h(t,h.iset.size):""}`;return}if(t){let r,o=0,l=h.src==="chain"?[...new Set([...df()])]:[...h.trn],c=h.src==="chain"?l.map(f=>t.m[f.slice(-1)][f.slice(0,-1)]):l.map(f=>{let p=ds||Ut,b=f.slice(-1),v=f.slice(0,-1);return p.m[b][v]*p.n[b][v]});r=c.length?c.reduce((f,p)=>f+p,0)/c.length:0;for(let f of"LR")for(let p of On)o=Math.max(o,t.t[f][p]);let u=Mh(t.p),d=0;for(let f in t.pain)d=Math.max(d,t.pain[f]);Ae("#rpost").innerHTML=yh(t,Za()),Ae("#rmet").innerHTML=Nt(h.src==="chain"?"Muscle size":"Strength",Math.min(1,r))+Nt("Upright posture",u)+Nt("Tension",o,o>.5?"var(--amb)":"var(--teal)")+Nt("Strain signals",d,d>.5?"var(--red)":"var(--teal)")}let n=rt[h.chain].fix,s=!h.trn.size,a=h.src==="chain"&&n.release.length&&!h.rel.size;Ae("#adv").innerHTML=(s?"":Zu())+(h.wk>4&&!s?_h(t,1):"")+(s?'<div class="note r">Nothing is being strengthened. Loosening alone gives short relief, then the tension returns because the weak muscle is still weak.</div>':a?'<div class="note">The tight muscles are not being loosened, so posture improves more slowly.</div>':h.src==="chain"&&Do().some(r=>!h.trn.has(r))?`<div class="note">Not trained: ${Do().filter(r=>!h.trn.has(r)).map(r=>(r.endsWith("L")?"left ":"right ")+Zt(r.slice(0,-1)).toLowerCase()).join(", ")}. Watch how much posture is left uncorrected.</div>`:"")}}var Mh=i=>$e(1-(i.kyph/70+i.fhead/70+Math.abs(i.lat)/42+Math.abs(i.pobl)/36+(i.kneeL+i.kneeR)/110+(i.roundL+i.roundR)/90+(i.shL+i.shR)/80+(Math.abs(i.valgL)+Math.abs(i.valgR))/60+Math.abs(i.rot||0)/80+(Math.abs(i.toeL||0)+Math.abs(i.toeR||0))/150+((i.frozL||0)+(i.frozR||0))/3+(i.dropL+i.dropR)/90+Math.abs(i.ptilt)/60+(Math.abs(i.archL)+Math.abs(i.archR))/8+(i.wristL+i.wristR+i.curlL+i.curlR)/260+Math.abs(i.lord)/90+(i.elbL+i.elbR)/200)),Dx=i=>{let e=i.p,t=[];return e.kyph>8&&t.push(["Upper back rounding",e.kyph>28?"Marked":e.kyph>16?"Moderate":"Mild"]),e.fhead>7&&t.push(["Head forward",e.fhead>20?"Marked":"Mild to moderate"]),e.kneeL>6&&t.push(["Knees stay bent",e.kneeL>16?"Marked":"Mild"]),e.valgL>2.5&&t.push(["Knees drift inwards",e.valgL>6?"Moderate":"Mild"]),Math.abs(e.lat)>1&&t.push(["Trunk leans "+(e.lat>0?"left":"right"),Math.abs(e.lat)>3?"Moderate":"Slight"]),e.archL>.2&&t.push(["Foot arch flattens",e.archL>.6?"Moderate":"Mild"]),t.length?`<h3>Posture changes</h3><div class="list">${t.map(n=>`<div><span>${n[0]}</span><em>${n[1]}</em></div>`).join("")}</div>`:""},af="";function Ux(){let i=h.sex+JSON.stringify(h.sched.map(c=>[c.age,c.ids]))+Math.round(h.age),e=Ae("#trend");if(!e||i===af&&e.innerHTML)return;af=i;let t=c=>{let u=[];for(let d=25;d<=100;d+=5)u.push([d,Ba(c.at(d)).str]);return u},n=t(new Bi(h.sex,[{age:25,ids:["sit"]}])),s=t(jt),a=c=>30+(c-25)/75*300,r=c=>128-c*108,o=c=>c.map((u,d)=>(d?"L":"M")+a(u[0]).toFixed(1)+" "+r(u[1]).toFixed(1)).join(""),l=Ba(Ut).str;e.innerHTML=`<svg class="tr" viewBox="0 0 345 150" role="img" aria-label="Strength by age for your choice and for mostly sitting">${[0,.5,1].map(c=>`<line x1="30" x2="330" y1="${r(c)}" y2="${r(c)}" stroke="#ddd5c5"/><text x="25" y="${r(c)+4}" text-anchor="end" font-size="11" fill="#54625f">${c*100}%</text>`).join("")}${[25,50,75,100].map(c=>`<text x="${a(c)}" y="145" text-anchor="middle" font-size="11" fill="#54625f">${c}</text>`).join("")}<path d="${o(n)}" fill="none" stroke="#a89c84" stroke-width="2.5" stroke-dasharray="5 4"/><path d="${o(s)}" fill="none" stroke="#0c6f62" stroke-width="3"/><circle cx="${a(h.age)}" cy="${r(l)}" r="5" fill="#b1301c" stroke="#fff" stroke-width="2"/></svg><p class="mut" style="margin-top:-2px"><b style="color:#0c6f62">Solid:</b> your choice. <b style="color:#7d7159">Dashed:</b> mostly sitting.</p>`}var rf=(i,e,t,n="%")=>{let s=a=>Math.max(0,Math.abs(a)/t*100);return`<div class="cmp"><span>Trained</span><span class="b"><i style="width:${s(i)*.72}%"></i>${i>0?"+":""}${i}${n}</span><span>Not trained</span><span class="b n"><i style="width:${s(e)*.72}%"></i>${e>0?"+":""}${e}${n}</span></div>`},Fx=()=>`<h3>${h.zh?"\u8D44\u6599\u6765\u6E90":"All sources"}</h3>${Object.keys(Ks).map(i=>`<p style="font-size:15px" data-raw>${Pe(i)}</p>`).join("")}`,vf=()=>`<h3>${h.zh?"3D\u6A21\u578B\u6765\u6E90":"3D anatomy credits"}</h3><p class="mut" data-raw>BodyParts3D, The Database Center for Life Science, CC BY-SA 2.1 Japan. Z-Anatomy, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Cover and activity art: Higgsfield AI.</p>`;function Nx(){return`<h2>It is never too late</h2><p><b>Muscle can grow at any age.</b> At age 90, a small group did 8 weeks of strength exercise. On average, they became more than twice as strong. ${Pe("fia90")}</p><p>People over 85 grew their thigh muscles by 11% in 12 weeks. ${Pe("marz")}</p><h3>What about bone?</h3><p>Exercise mostly slows bone loss. It helps a little. Standing, stepping and lifting are better for bone than swimming or cycling. ${Pe("lift")} ${Pe("swim")}</p><h3>In Singapore</h3><p>About 1 in 3 people aged 60 and above in one study had weak, small muscles. ${Pe("yish")}</p><h3>What should I do each week?</h3><p>Do strength and balance exercise at least 3 days. Walk or move until you breathe faster, 150 to 300 minutes in total. ${Pe("hpb")} ${Pe("hhub")}</p><h3>Stay safe</h3><div class="note r">Stop if you have chest pain, feel giddy or have sharp pain. See a doctor for numbness, weak legs or falls. If the face droops, an arm is weak or speech is slurred, <b>call 995</b>. ${Pe("fast")}</div><div class="note">This app is for learning only. It is not medical advice. The body changes are drawn bigger than real life.</div>${vf()}`}function Ox(){let i=(t,n,s)=>`<div class="fig ${s?"w":""}"><b>${t}</b><p>${n}</p></div>`,e=`<h2>80\u5C81\u4EE5\u540E\u8FD8\u80FD\u957F\u808C\u8089\u548C\u9AA8\u9ABC\u5417?</h2><p><b>\u808C\u8089:\u53EF\u4EE5\u3002</b>80\u591A\u5C81\u300190\u5C81\u957F\u8005\u7684\u7814\u7A76\u663E\u793A,\u529B\u91CF\u548C\u808C\u8089\u90FD\u660E\u663E\u8FDB\u6B65\u3002<b>\u9AA8\u9ABC:\u5C11\u8BB8\u3002</b>\u8FD0\u52A8\u4E3B\u8981\u662F\u51CF\u6162\u9AA8\u8D28\u6D41\u5931;\u5C11\u91CF\u589E\u52A0\u591A\u89C1\u4E8E65\u5C81\u5DE6\u53F3,80\u5C81\u4EE5\u4E0A\u7684\u7814\u7A76\u8F83\u5C11\u3002</p><div class="big">${i("+174%","90\u5C81\u957F\u8005\u8BAD\u7EC38\u5468\u540E,\u529B\u91CF\u5E73\u5747\u589E\u5E45;\u5927\u817F\u808C\u8089\u9762\u79EF\u589E\u52A09%\u3002\u53EA\u67099\u4EBA\u5B8C\u6210\u3002"+Pe("fia90"))}${i("+11%","85\u5C81\u4EE5\u4E0A\u957F\u8005\u8BAD\u7EC312\u5468\u540E,\u5927\u817F\u808C\u8089\u7684\u589E\u5E45,\u4E0E65\u81F375\u5C81\u76F8\u8FD1(+10%)\u3002"+Pe("marz"))}</div>`;return h.simple||(e+=`<h3>\u5E73\u574787\u5C81,\u8BAD\u7EC310\u5468</h3><p>\u517B\u8001\u9662100\u4F4D72\u81F398\u5C81\u957F\u8005:\u8BAD\u7EC3\u7EC4\u529B\u91CF\u589E\u52A0113%,\u6CA1\u8BAD\u7EC3\u7684\u53EA\u67093%\u3002\u8D70\u8DEF\u901F\u5EA6\u7EA6\u5FEB12%\u3002\u53EA\u8865\u5145\u8425\u517B\u3001\u4E0D\u8FD0\u52A8\u6CA1\u6709\u5E2E\u52A9\u3002${Pe("fia94")}</p><h3>\u810A\u690E\u9AA8\u5BC6\u5EA6,8\u4E2A\u6708</h3><p>101\u4F4D\u5E73\u574765\u5C81\u3001\u9AA8\u91CF\u4F4E\u7684\u5973\u6027,\u5728\u4E13\u4EBA\u76D1\u7763\u4E0B\u6BCF\u5468\u4E24\u6B21\u91CD\u91CF\u8BAD\u7EC3:+2.9%,\u5BF9\u7167\u7EC4\u22121.2%\u3002${Pe("lift")} \u8BF7\u52FF\u81EA\u884C\u6A21\u4EFF\u3002</p><h3>\u9ACB\u9AA8,5\u5E74</h3><p>\u7A7F\u8D1F\u91CD\u80CC\u5FC3\u52A0\u8DF3\u8DC3\u8FD0\u52A8\u7684\u5973\u6027(\u7EA664\u81F370\u5C81)\u4FDD\u4F4F\u4E86\u9ACB\u9AA8,\u5BF9\u7167\u7EC4\u51CF\u5C113\u81F34%\u3002${Pe("vest")}</p><h3>\u9A7C\u80CC\u80FD\u6539\u5584\u5417?</h3><p>\u53EF\u4EE5,\u4F46\u5E45\u5EA6\u4E0D\u5927\u300260\u81F388\u5C81\u6210\u4EBA\u505A6\u4E2A\u6708\u810A\u690E\u529B\u91CF\u8BAD\u7EC3,\u4E0A\u80CC\u5F27\u5EA6\u51CF\u5C11\u7EA63\u5EA6\u3002${Pe("sheaf")} \u6A21\u62DF\u5668\u628A\u53D8\u5316\u753B\u5F97\u8F83\u5938\u5F20,\u65B9\u4FBF\u770B\u6E05\u695A\u3002</p><h3>\u54EA\u79CD\u8FD0\u52A8\u6700\u6709\u6548?</h3><p>\u5BF9\u808C\u5C11\u75C7\u957F\u8005,\u529B\u91CF\u8BAD\u7EC3(\u5355\u72EC\u6216\u52A0\u4E0A\u5E73\u8861\u3001\u6709\u6C27)\u6548\u679C\u6700\u597D\u3002${Pe("nma")}</p>`),e+=`<h2 style="margin-top:24px">\u65B0\u52A0\u5761</h2><div class="big">${i("\u4E09\u5206\u4E4B\u4E00","\u4E49\u987A\u7814\u7A76\u4E2D,60\u5C81\u53CA\u4EE5\u4E0A\u6709\u808C\u5C11\u75C7\u7684\u6BD4\u4F8B(32.2%;\u753733.7%,\u597330.9%)\u3002"+Pe("yish"),1)}${i("\u4E94\u5206\u4E4B\u4E00","65\u5C81\u53CA\u4EE5\u4E0A\u808C\u8089\u91CF\u504F\u4F4E\u7684\u6BD4\u4F8B(20.6%;\u753715.5%,\u597324.9%)\u3002"+Pe("shld"),1)}</div><p><b>\u7ED9\u5E74\u957F\u8005\u7684\u5EFA\u8BAE:</b>\u6BCF\u5468\u81F3\u5C113\u5929\u505A\u529B\u91CF\u548C\u5E73\u8861\u8BAD\u7EC3,\u518D\u52A0150\u81F3300\u5206\u949F\u4E2D\u7B49\u5F3A\u5EA6\u6709\u6C27\u8FD0\u52A8\u3002${Pe("hpb")} ${Pe("hhub")}</p>`,h.simple||(e+=`<h2 style="margin-top:24px">\u7537\u5973\u5DEE\u522B</h2><p>\u7EA625\u81F375\u5C81\u4E4B\u95F4,\u6BCF10\u5E74\u808C\u8089\u51CF\u5C11\u7684\u5E45\u5EA6\u3002${Pe("naruse")}</p><table><tr><th>\u808C\u8089</th><th>\u7537</th><th>\u5973</th></tr>${[["\u5927\u817F\u524D\u4FA7",5.2,5.5],["\u5927\u817F\u540E\u4FA7",3.7,3.2],["\u5927\u817F\u5185\u4FA7",1.6,2.6],["\u5C0F\u817F\u540E\u4FA7",2.6,5.6],["\u5C0F\u817F\u524D\u4FA7",.9,2.5],["\u8170\u5927\u808C",5.8,5.8]].map(t=>`<tr><td>${t[0]}</td><td>${t[1]}%</td><td>${t[2]}%</td></tr>`).join("")}</table><p class="mut" style="margin-top:8px">\u7537\u6027\u529B\u91CF\u4E0B\u964D\u901F\u5EA6\u51E0\u4E4E\u662F\u5973\u6027\u7684\u4E24\u500D,\u4F46\u8D77\u70B9\u8F83\u9AD8\u3002\u4E24\u6027\u7684\u529B\u91CF\u4E0B\u964D\u90FD\u7EA6\u4E3A\u808C\u8089\u6D41\u5931\u76843\u500D\u3002${Pe("good")} \u5973\u6027\u5728\u66F4\u5E74\u671F\u524D\u540E\u9AA8\u8D28\u6D41\u5931\u52A0\u5FEB\u3002</p><h2 style="margin-top:24px">\u8BC1\u636E\u6709\u591A\u53EF\u9760?</h2><p><span class="ev s">\u8BC1\u636E\u5145\u5206</span>\u591A\u9879\u4EBA\u4F53\u7814\u7A76\u6216\u8BD5\u9A8C\u652F\u6301\u3002</p><p><span class="ev m">\u8BC1\u636E\u4E2D\u7B49</span>\u7814\u7A76\u663E\u793A\u6709\u5173\u8054,\u56E0\u679C\u5C1A\u672A\u5B8C\u5168\u8BC1\u5B9E\u3002</p><p><span class="ev l">\u5408\u7406\u63A8\u65AD</span>\u4E34\u5E8A\u63A8\u7406,\u7814\u7A76\u6709\u9650\u3002</p><p><span class="ev x">\u7834\u89E3\u8FF7\u601D</span>\u5E38\u89C1\u8BF4\u6CD5,\u4F46\u8BC1\u636E\u5E76\u4E0D\u652F\u6301\u3002</p><h3>\u6A21\u578B\u7684\u9650\u5236</h3><p>\u6A21\u578B\u4F7F\u7528\u7FA4\u4F53\u5E73\u5747\u503C\u548C\u7B80\u5355\u89C4\u5219,\u5E76\u5BF9\u7167\u4E0A\u8FF0\u7814\u7A76\u3002\u6CA1\u6709\u8870\u8001\u6570\u636E\u7684\u808C\u8089(\u5982\u81C0\u90E8\u3001\u80A9\u90E8)\u4E3A\u4F30\u7B97\u3002\u8FDE\u9501\u5F71\u54CD\u53EA\u662F\u5176\u4E2D\u4E00\u79CD\u53EF\u80FD\u3002\u5973\u6027\u8EAB\u4F53\u7531\u7537\u6027\u8D44\u6599\u8C03\u6574\u800C\u6765,\u5E76\u975E\u771F\u5B9E\u5973\u6027\u626B\u63CF\u3002</p>`),e+`<div class="note r"><b>\u514D\u8D23\u58F0\u660E\u3002</b>\u4EC5\u4F9B\u6559\u80B2,\u5E76\u975E\u533B\u7597\u5EFA\u8BAE\u3001\u8BCA\u65AD\u6216\u6CBB\u7597\u3002\u82E5\u6709\u75BC\u75DB\u3001\u9EBB\u6728\u3001\u65E0\u529B\u6216\u8DCC\u5012,\u6216\u60F3\u5F00\u59CB\u65B0\u8FD0\u52A8,\u8BF7\u54A8\u8BE2\u533B\u751F\u6216\u7269\u7406\u6CBB\u7597\u5E08\u3002\u65B0\u52A0\u5761\u7D27\u6025\u60C5\u51B5\u8BF7\u6253995\u3002${Pe("fast")}</div>${h.simple?"":Fx()}${vf()}`}function Bx(){return`<h2>Can you still build muscle and bone after 80?</h2><p><b>Muscle: yes.</b> Trials in people in their late 80s and 90s show clear gains in strength and size. <b>Bone: a little.</b> Training mostly slows bone loss. Small rises have been measured, mainly around age 65, and there is much less research above 80.</p>
<div class="big"><div class="fig"><b>+174%</b><p>average strength gain after 8 weeks at age 90, with thigh muscle area up 9%. Only 9 people finished. ${Pe("fia90")}</p></div><div class="fig"><b>+11%</b><p>thigh muscle size after 12 weeks in people over 85, about the same as those aged 65 to 75 (+10%). ${Pe("marz")}</p></div></div>
<h3>Strength at mean age 87, 10 weeks</h3>${rf(113,3,113)}<p class="mut">100 nursing-home residents aged 72 to 98. Walking speed rose about 12% and stair power 28%. A supplement without exercise did not help. ${Pe("fia94")}</p>
<h3>Spine bone density, 8 months</h3>${rf(2.9,-1.2,2.9)}<p class="mut">101 women, average age 65, with low bone mass. Heavy lifting twice a week, closely supervised. At the hip neck: +0.3% against \u22121.9%. ${Pe("lift")} Do not copy this without a professional.</p>
<h3>Hip bone over 5 years</h3><p>Women who did weighted-vest and jumping exercise from about 64 to 70 kept their hip bone, while the comparison group lost 3 to 4%. ${Pe("vest")}</p>
<h3>Can posture improve?</h3><p>Yes, modestly. Six months of spine strengthening reduced the upper-back curve by about 3 degrees in adults aged 60 to 88. ${Pe("sheaf")} The simulator exaggerates movement so you can see it.</p>
<h3>Which exercise works best?</h3><p>For older adults with sarcopenia, resistance exercise, alone or with balance and aerobic work, ranked best for quality of life and function. ${Pe("nma")}</p>
<h2 style="margin-top:24px">Singapore</h2><div class="big"><div class="fig w"><b>1 in 3</b><p>adults aged 60 and above in the Yishun Study had sarcopenia (32.2%; men 33.7%, women 30.9%). ${Pe("yish")}</p></div><div class="fig w"><b>1 in 5</b><p>aged 65 and above had low muscle mass (20.6%; men 15.5%, women 24.9%). ${Pe("shld")}</p></div></div>
<p><b>National advice for older adults:</b> strength and balance activities at least 3 days a week, plus 150 to 300 minutes of moderate aerobic activity a week. ${Pe("hpb")} ${Pe("hhub")}</p>
<h2 style="margin-top:24px">Men and women</h2><p>Loss of muscle size per 10 years, measured between about 25 and 75. ${Pe("naruse")}</p><table><tr><th>Muscle</th><th>Men</th><th>Women</th></tr>${[["Front thigh",5.2,5.5],["Back thigh",3.7,3.2],["Inner thigh",1.6,2.6],["Calf",2.6,5.6],["Shin",.9,2.5],["Hip flexor (psoas)",5.8,5.8]].map(i=>`<tr><td>${i[0]}</td><td>${i[1]}%</td><td>${i[2]}%</td></tr>`).join("")}</table><p class="mut" style="margin-top:8px">Men lost strength at almost twice the rate of women, but started higher. Strength fell about 3 times faster than size in both. ${Pe("good")} In women, bone loss speeds up around menopause.</p>
<h2 style="margin-top:24px">How sure are we?</h2>${Object.entries(ih).map(([i,e])=>`<p><span class="ev ${i}">${e[0]}</span>${e[1]}.</p>`).join("")}
<h3>What this model cannot do</h3><p>It uses group averages and simple rules, checked against the trials above. Muscles without published ageing data (such as the buttocks and shoulder) are estimated. Chain effects show one plausible path. Shrinking, bulging and posture are drawn larger than life so they are visible. The female body is adapted from a male reference dataset and is not a scan of a woman.</p>
<div class="note r"><b>Disclaimer.</b> For education only. Not medical advice, diagnosis or treatment. See a doctor or physiotherapist about pain, numbness, weakness or falls, and before starting a new programme. In an emergency in Singapore, call 995.</div>
<h3>All sources</h3>${Object.keys(Ks).map(i=>`<p style="font-size:15px">${Pe(i)}<br><span class="mut">${Ks[i][1]}</span></p>`).join("")}
<h3>3D anatomy credits</h3><p class="mut">BodyParts3D, The Database Center for Life Science, CC BY-SA 2.1 Japan. Z-Anatomy, the open source atlas of anatomy, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Meshes were simplified, rigged and recoloured for this app. Cover and activity art made with Higgsfield AI. The adapted 3D model files are shared under CC BY-SA 4.0.</p>`}function Ah(){Hu(h.zh?"zh":"en"),document.documentElement.lang=h.zh?"zh-Hans":"en",document.documentElement.classList.toggle("easy",h.simple),document.querySelectorAll("[data-m=zh]").forEach(t=>t.textContent=h.zh?"English":"\u4E2D\u6587"),document.querySelectorAll("[data-m=easy]").forEach(t=>{t.textContent=h.zh?h.simple?"\u6807\u51C6\u6A21\u5F0F":"\u957F\u8F88\u6A21\u5F0F":h.simple?"Normal mode":"Easy mode"});let i=h.simple?{explore:"Body",lab:"Muscle",rebuild:"Posture",evidence:"Facts"}:{},e=Rx.filter(([t])=>!(h.simple&&t==="chain"));Ae("#tabs").style.gridTemplateColumns=`repeat(${e.length},1fr)`,Ae("#tabs").innerHTML=e.map(([t,n])=>`<button role="tab" data-t="${t}"><svg viewBox="0 0 24 24">${Ax[t]}</svg><span>${i[t]||n}</span></button>`).join(""),Qs(document.body),ca=1;for(let t of["#cap"])delete Ae(t).dataset.h}function Oe(i){let e=ln.scrollTop,t=ln.querySelector(".scr")?.scrollLeft;if(ln.innerHTML=Px[h.tab](),ln.scrollTop=i?e:0,i&&t){let n=ln.querySelector(".scr");n&&(n.scrollLeft=t)}document.querySelectorAll("#tabs button").forEach(n=>n.setAttribute("aria-selected",n.dataset.t===h.tab)),document.querySelectorAll("#sex button").forEach(n=>n.classList.toggle("on",n.dataset.v===h.sex)),Ae("#tools [data-a=labels]").setAttribute("aria-pressed",h.labels),h.tab==="lab"&&ln.querySelectorAll(".scr").forEach(n=>{let s=n.querySelector("[aria-pressed=true]");s&&(n.scrollLeft=s.offsetLeft-n.offsetLeft-(n.clientWidth-s.offsetWidth)/2)}),gn(),$n()}function jn(i){let e=h.tab;if(h.tab=i,h.playing=h.cplay=h.rplay=h.lplay=!1,i!=="rebuild"&&(h.wk=0,ds=null),h.auto=!0,Oe(),i==="chain")gi(h.q<=0?0:Math.ceil(h.q)-1);else if(i==="rebuild"&&h.src==="issue")Uh();else if(i==="rebuild"){let t=/multif|glmax|glmed|hams|gastroc|uptrap|erthor/.test(h.chain),n=Za().p;$t(Ch(n,h.side==="L"?1:-1,t))}else i==="lab"?Ni():e!==i&&i!=="evidence"&&$t(i==="ageing"?28:0)}function Ni(){if(Object.keys(h.lab).length){let i=h.lsel&&kh(h.lsel,h.lside==="R"?"R":"L");$t(Ch((h.base||Eo(Object.fromEntries(Object.entries(h.lab).map(([e])=>[e,{d:1}])))).p,h.lside==="R"?-1:1,i&&i.n[2]<0))}else h.lsel?(Rh(h.lsel,h.lside==="R"?"R":"L"),xt.d=Math.min(Oi(),300)):$t(0)}function $a(i,e){if(h.lwalk=!1,e==="w"){h.base=null;for(let t of i){let n=h.lab[t];h.lab[t]={d:n?Math.max(.02,1-No(t)):.02,r:0,mode:"w"}}}else{for(let t of i){let n=h.lab[t];if(!n||n.d<=0){h.lab[t]={d:n?n.d:0,r:0,mode:"s"};continue}n.mode!=="t"&&(h.lab[t]={d:Math.max(n.d,.05),r:0,mode:"t"})}h.base=Eo(Object.fromEntries(Object.entries(h.lab).map(([t,n])=>[t,{d:n.d,r:n.mode==="t"?0:n.r}]))),h.bid=(h.bid||0)+1}h.lplay=!0,Oe(1),Ni()}function zx(i){let e=!1;for(let t in h.lab){let n=h.lab[t];n.mode==="w"?(n.d=Math.min(1,n.d+i*.2*h.speed),n.d>=1?n.mode=null:e=!0):n.mode==="s"?(n.d=Math.max(-.5,n.d-i*.07*h.speed),n.d<=-.5?n.mode=null:e=!0):n.mode==="t"&&(n.r+=i*.1*h.speed,n.r>=1?delete h.lab[t]:e=!0)}gn(),Mn-Fi>.12&&(Fi=Mn,$n()),e||(h.lplay=!1,Oe(1))}function oa(i,e=0){h.chain=i,h.q=e,h.cplay=!1,h.auto=!0;let t=rt[i].fix;h.rel=new Set(t.release),h.trn=new Set(cs(t.train)),h.wk=0}function xf(){let i=h.sched[h.sched.length-1];h.sched=h.sched.filter(e=>e.age<h.age-1e-6),h.sched.push({age:h.sched.length?h.age:25,ids:[...h.acts]}),jt.sched=h.sched,jt.from(h.age),h.sched.length===1&&(jt.c=[_o(h.sex)]),la(),Ut=jt.at(h.age)}function la(){Eh=h.cmp==="sex"?new Bi(h.sex==="m"?"f":"m",h.sched):new Bi(h.sex,[{age:25,ids:["sit"]}]),h.cmp&&!Dt&&(Dt=new na(Ct,0)),Dt&&Dt.setSex(h.cmp==="sex"?h.sex==="m"?1:0:h.sex==="f"?1:0),yf()}function yf(){let i=h.cmp&&h.tab==="ageing";Te.tx=i?-46:0}function Ih(i){let e=Ya(),t=JSON.parse(JSON.stringify(e));for(let r of h.trn)t.u[r.slice(-1)][r.slice(0,-1)]=.88;t.flex=Math.max(t.flex,.5);let n=cs(["vasti","glmax","glmed"]).filter(r=>h.trn.has(r)).length/6;t.bal=Math.max(t.bal,.3+.5*n),t.bone=t.bone.map((r,o)=>Math.max(r,o===1?.7*n:.4*(h.trn.size>10?1:.4)));for(let r of"LR")for(let o in t.t[r])t.t[r][o]*=.4;let s=So(Ut),a=s.age;for(let r=0;r<i-1e-6;r+=.5)rh(s,t,Math.min(.5,i-r)/52);return s}document.addEventListener("click",i=>{let e=i.target.closest("button,a");if(!e)return;let t=e.dataset;if(t.t)return jn(t.t);if(e.closest("#sex"))return h.sex=t.v,xh("sex",h.sex),Te.setSex(h.sex==="f"?1:0),jt=new Bi(h.sex,h.sched),la(),Ut=jt.at(h.age),Oe(1);if(t.m)return t.m==="zh"?(h.zh=!h.zh,xh("zh",h.zh?1:"")):(h.simple=!h.simple,xh("simple",h.simple?1:""),h.simple&&h.tab==="chain"&&(h.tab="lab"),h.simple&&h.src==="chain"&&(h.src="issue")),Ah(),Oe(1);if(t.a){if(t.a==="labels")h.labels=!h.labels,Oe(1);else if(t.a==="key"){let s=Ae("#key");s.hidden=!s.hidden,e.setAttribute("aria-pressed",!s.hidden)}else h.auto=!1,$t({front:0,side:90,back:180}[t.a]);return}if(t.seg)return;let n=e.closest("[data-seg]");if(n){let s=n.dataset.seg,a=t.v;if(s==="speed"&&(a=+a),s==="cmp")return h.cmp=a||null,la(),Oe(1),$t(h.cmp?0:28);if(s==="side")return h.side=a,h.auto=!0,Oe(1),gi(Math.max(0,Math.ceil(h.q)-1));if(s==="selS")return h.selS=a,Oe(1),Rh(h.sel,a==="R"?"R":"L");if(s==="iside")return h.iside=a,h.iset=new Set,h.wk=0,h.rplay=!1,Oe(1),Uh();if(s==="cause")return h.cause=a,Oe(1);if(s==="lside")return h.lside=a,Oe(1),Ni();if(s==="src"){if(h.src=a,h.wk=0,h.rplay=!1,ds=null,a==="issue")return h.ipick=!0,jn("rebuild");if(a==="age")h.age<60&&(h.age=78,Ut=jt.at(78)),h.trn=new Set(cs(["vasti","glmax","glmed","erthor","lotrap","multif"]));else{let r=rt[h.chain].fix;h.trn=new Set(cs(r.train)),h.rel=new Set(r.release)}return jn("rebuild")}return h[s]=a,Oe(1)}if(t.tog)return h[t.tog]=!h[t.tog],t.tog==="moving"&&(h.move=!0),Oe(1);if(t.iss)return _f(t.iss);if(t.itg)return Dh(t.itg);if(t.lpick)return Fo(t.lpick);if(t.lreg){let s=+t.lreg;return h.lreg=h.lreg===s&&!h.lsel?null:s,h.lsel&&Uo(h.lsel)!==s&&(h.lsel=null),Oe(1),ln.scrollTop=0,Ni()}if(t.lundo)return delete h.lab[t.lundo],Object.keys(h.lab).length||(h.base=null,h.lplay=!1),Oe(1),Ni();if(t.lab)return $a(ra(),t.lab);if(t.lone)return $a([t.lone],h.lab[t.lone].mode==="t"?"w":"t");if(t.act){let s=h.acts.indexOf(t.act);return s>=0?h.acts.splice(s,1):(t.act==="sit"?h.acts=[]:h.acts=h.acts.filter(a=>a!=="sit"),h.acts.push(t.act),h.acts.length>3&&h.acts.shift()),xf(),h.moving=!0,Oe(1)}if(t.pick)return h.sel=h.sel===t.pick?null:t.pick,h.selB=null,h.sel&&(h.peel=Math.min(5,Tn[h.sel].d),Rh(h.sel,h.selS==="R"?"R":"L")),ln.scrollTop=0,Oe();if(t.chain)return oa(t.chain),h.cplay=!0,Oe(1),ln.scrollTop=0,gi(0);if(t.step)return h.q=+t.step+1,h.cplay=!1,h.auto=!0,Oe(1),ln.scrollTop=0,gi(+t.step);if(t.rel)return h.rel.has(t.rel)?h.rel.delete(t.rel):h.rel.add(t.rel),Oe(1);if(t.trn)return Fh(t.trn);if(t.go){i.preventDefault();let[s,a]=t.go.split(":");if(s==="lab")h.lsel=a,h.lreg=Uo(a),h.lside=h.selS||"B",jn("lab");else if(s==="chain")oa(a),jn("chain"),h.cplay=!0,Oe(1);else if(s==="train"){let r=Lh(a);r&&oa(r),h.src="chain",h.trn.add(a+"L"),h.trn.add(a+"R"),jn("rebuild")}else if(s==="rebuildage")h.src="age",h.trn=new Set(cs(["vasti","glmax","glmed","erthor","lotrap","multif"])),jn("rebuild"),h.rplay=!0,Oe(1);else if(s==="rebuildchain"){h.src="chain";let r=rt[h.chain].fix;h.rel=new Set(r.release),h.trn=new Set(cs(r.train)),jn("rebuild"),h.rplay=!0,Oe(1)}else jn(s);return}if(t.do){if(t.do==="play"&&(h.age>=100&&(h.age=25),h.playing=!h.playing),t.do==="reset"&&(h.age=25,h.playing=!1,h.sched=[{age:25,ids:[...h.acts]}],jt=new Bi(h.sex,h.sched),la(),Ut=jt.at(25)),t.do==="cplay"&&(h.q>=rt[h.chain].steps.length&&(h.q=0),h.cplay=!h.cplay,h.auto=!0,h.cplay&&gi(Math.floor(h.q))),t.do==="lplay"){if(!h.lplay&&!Object.values(h.lab).some(s=>s.mode))return $a(ra(),ra().some(s=>h.lab[s])?"t":"w");h.lplay=!h.lplay}return t.do==="lunsel"?Fo(null):t.do==="ltrainall"?$a(Object.keys(h.lab),"t"):t.do==="lreset"?(h.lab={},h.base=null,h.lplay=!1,h.lsel=null,h.lreg=null,Oe(1),ln.scrollTop=0,Ni()):t.do==="ipick"?(h.ipick=!0,h.rplay=!1,Oe()):(t.do==="iall"&&(Js(h.issue,h.iside).forEach(s=>h.iset.add(s.k)),(h.wk===0||h.wk>=26)&&(h.wk=0,h.rplay=!0)),t.do==="inone"&&(h.iset.clear(),h.wk=0,h.rplay=!1),t.do==="rplay"&&(h.wk>=26&&(h.wk=0),h.rplay=!h.rplay),Oe(1))}if(e.id==="go"){let s=Ae("#load");s.style.opacity=0,setTimeout(()=>s.remove(),500)}});function Dh(i){Js(h.issue,h.iside).some(e=>e.k===i)&&(h.iset.has(i)?h.iset.delete(i):h.iset.add(i),h.iset.size&&h.wk===0&&(h.rplay=!0),Oe(1),(h.auto||h.wk<1)&&Hx())}function _f(i){h.issue=i;let e=rn[i];h.iside=e.sd==="B"?"B":"L",h.cause="m",h.iset=new Set,h.wk=0,h.rplay=!1,h.ipick=!1,Oe(),Uh()}function Hx(){let i=as(Zs(h.issue,h.iside,h.cause,1,h.iset),Zs(h.issue,h.iside,h.cause,0,h.iset)).p;Math.abs(i.lat)+Math.abs(i.tiltn)+Math.abs(i.pobl)+Math.abs(i.shL-i.shR)>9&&!rn[h.issue].c&&$t(180)}function Uh(){let i=Zs(h.issue,h.iside,"m",0,new Set);$t(rn[h.issue].c==="raise"?0:rn[h.issue].c==="walk"?70:Ch(i.p,h.iside==="R"?-1:1,/scoli|wing/.test(h.issue)))}function Fh(i){h.trn.has(i)?h.trn.delete(i):h.trn.add(i),h.src==="age"&&(ds=Ih(h.wk)),Oe(1)}function Rh(i,e){let t=kh(i,e);if(!t)return;h.auto=!1;let n=Math.atan2(t.n[0],t.n[2])*57.3;$t(n*.85,[t.p[0]*.6,t.p[1],0],Math.min(Oi(),135))}ln.addEventListener("input",i=>{let e=i.target,t=+e.value;if(e.style.setProperty("--f",(t-e.min)/(e.max-e.min)*100+"%"),e.id==="lr"){h.lplay=!1;for(let n of ra()){let s=h.lab[n],a=t/100;if(s&&s.mode==="t"){let r=0,o=1;for(let l=0;l<18;l++){let c=(r+o)/2;1-s.d*(1-Xe(.08,.95,c))<a?r=c:o=c}s.r=r}else a>=.995?delete h.lab[n]:h.lab[n]={d:1-a,r:0,mode:null}}gn(),$n()}if(e.id==="peel"&&(h.peel=t,gn()),e.id==="age"&&(h.playing=!1,h.age=t,Ut=jt.at(t),gn(),$n()),e.id==="cq"){h.cplay=!1;let n=Math.ceil(h.q);h.q=t,Math.ceil(t)!==n&&gi(Math.max(0,Math.ceil(t)-1)),gn(),$n()}e.id==="rw"&&(h.rplay=!1,h.wk=t,h.src==="age"&&(ds=Ih(t)),gn(),$n())});ln.addEventListener("change",i=>{i.target.type==="range"&&Oe(1)});{let i=Ae("#grab"),e=null,t,n;i.addEventListener("pointerdown",s=>{e=s.clientY,t=Ae("#sheet").offsetHeight,n=0,i.setPointerCapture(s.pointerId)}),i.addEventListener("pointermove",s=>{if(e===null)return;let a=$e(t+e-s.clientY,110,innerHeight*.86);n=Math.max(n,Math.abs(e-s.clientY)),document.documentElement.style.setProperty("--sh",a+"px"),Ka()}),i.addEventListener("pointerup",()=>{if(n<5){let s=Ae("#sheet").offsetHeight;document.documentElement.style.setProperty("--sh",s<innerHeight*.35?"46vh":"110px")}e=null,Ka(),$t(Math.atan2(ft.position.x-_t.target.x,ft.position.z-_t.target.z)*57.3)})}var ia=null;function of(i,e){pf(hf());let t=-1;for(let s of[0,5,10]){for(let a=0;a<(s?8:1)&&(t=mf(i+Math.cos(a*.785)*s,e+Math.sin(a*.785)*s),!(t>=0));a++);if(t>=0)break}if(h.tab==="lab"&&(t<0||De.parts[t].c!=="M"||!mn[De.parts[t].g])){t<0&&h.lsel&&Fo(null);return}if(t<0){h.tab==="explore"&&(h.sel=h.selB=null,Oe(1));return}let n=De.parts[t];if(h.tab==="rebuild"&&n.c==="M"&&Tn[n.g]&&n.g!=="face"){let s=n.g+(n.s||"L");return Kn()?Dh(s):Fh(s)}if(h.tab==="lab"&&n.c==="M"&&mn[n.g])return Fo(n.g,n.s);if(h.tab==="chain"&&n.c==="M"){let s=Lh(n.g);s&&(h.side=n.s||"L",oa(s),h.cplay=!0,Oe(),gi(0));return}if((h.tab==="ageing"||h.tab==="evidence")&&(h.tab="explore"),h.tab==="explore"&&(n.c==="M"&&h.sel===n.g&&(h.selS==="B"||h.selS===(n.s||"B"))||n.c!=="M"&&h.selB===n.n&&h.selS===n.s))return h.sel=h.selB=null,Oe();n.c==="M"&&Tn[n.g]?(h.sel=n.g,h.selS=n.s||"B",h.side=n.s||"L",h.selB=null):(h.selB=n.n,h.selS=n.s,h.sel=null),Oe()}var bi,aa,hs=0,qa=0,Mn=0,lf=0;async function Vx(){St=new jr({canvas:Ae("#gl"),antialias:!0,powerPreference:"high-performance"}),St.setPixelRatio(Math.min(devicePixelRatio,Yn()?1.75:2)),St.setSize(innerWidth,innerHeight,!1),St.toneMapping=Gc,St.toneMappingExposure=1.12,Ct=new qs;{let r=document.createElement("canvas");r.width=16,r.height=256;let o=r.getContext("2d"),l=o.createLinearGradient(0,0,0,256);l.addColorStop(0,"#16292b"),l.addColorStop(.45,"#294547"),l.addColorStop(1,"#0c1819"),o.fillStyle=l,o.fillRect(0,0,16,256);let c=new Qi(r);c.colorSpace=tn,Ct.background=c}ft=new Ht(26,innerWidth/innerHeight,10,3e3),ft.position.set(120,100,520);let i=new Ws(St);Ct.environment=i.fromScene(new bo,.04).texture,Ct.environmentIntensity=.55;let e=new ns(16773602,2.5);e.position.set(120,240,200),Ct.add(e);let t=new ns(10473727,2.1);t.position.set(-180,160,-220),Ct.add(t);let n=new ns(16762539,.7);n.position.set(-200,40,160),Ct.add(n);let s=new ns(16777215,.55);ft.add(s),Ct.add(ft);{let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d"),l=o.createRadialGradient(128,128,4,128,128,128);l.addColorStop(0,"rgba(0,0,0,.62)"),l.addColorStop(.35,"rgba(0,0,0,.28)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,256,256),bi=new nt(new Gs(150,150),new ki({map:new Qi(r),transparent:!0,depthWrite:!1})),bi.rotation.x=-Math.PI/2,bi.renderOrder=-1,Ct.add(bi)}{let r=[];for(let o=0;o<178;o+=5)r.push(new R(0,o,-3),new R(0,o+2.6,-3));aa=new Zr(new qt().setFromPoints(r),new Ua({color:13625572,transparent:!0,opacity:.55,depthTest:!1})),aa.renderOrder=7,aa.visible=!1,Ct.add(aa)}_t=new go(ft,St.domElement),_t.target.set(0,84,0),_t.enableDamping=!0,_t.dampingFactor=.09,_t.minDistance=45,_t.maxDistance=1100,_t.maxPolarAngle=1.75,_t.addEventListener("start",()=>{xt=null,h.auto=!1}),_t.addEventListener("change",()=>{hs=.25,ca=1}),St.domElement.addEventListener("pointerdown",r=>ia=[r.clientX,r.clientY,performance.now()]),St.domElement.addEventListener("pointerup",r=>{ia&&Math.hypot(r.clientX-ia[0],r.clientY-ia[1])<8&&performance.now()-ia[2]<450&&of(r.clientX,r.clientY),ia=null});try{await Yu("data/",r=>Ae("#lp").style.width=r*100+"%")}catch(r){throw Ae("#lt").textContent="The 3D model could not load. Check your connection and reload.",r}Tn=Object.fromEntries(De.groups.map(r=>[r.id,r])),zu(De.groups,ff),Ex();try{h.sex=localStorage.getItem("la_sex")||"m"}catch{}try{h.zh=!!localStorage.getItem("la_zh"),h.simple=!!localStorage.getItem("la_simple")}catch{}Gu(),Ah(),Te=new na(Ct,h.sex==="f"?1:0),jt=new Bi(h.sex,h.sched),Ut=jt.at(25),la(),oa("multif"),Ka(),Oe();let a=Oi();_t.target.set(0,84,0),ft.position.set(a*.42,100,a*.9),$t(0),addEventListener("resize",()=>{St.setSize(innerWidth,innerHeight,!1),Ka(),$t(Math.atan2(ft.position.x-_t.target.x,ft.position.z-_t.target.z)*57.3)}),St.compile(Ct,ft),window.__shot||requestAnimationFrame(wf),window.LA={setIssue:_f,togI:Dh,modes:Ah,labDo:$a,labCam:Ni,S:h,step:Sf,go:jn,setChain:oa,render:Oe,view:$t,chainCam:gi,get body(){return Te},get body2(){return Dt},cam:ft,ctl:_t,rn:St,scene:Ct,refresh:gn,fit:Oi,togTrain:Fh,acts:xf,mk2:la,setAge(r){h.age=r,Ut=jt.at(r),gn(),$n()},labels(){hs=0,gf(),bf()},lab:()=>ha,DATA:De,offset:Ka,pick:of},Ae("#lt").hidden=!0,document.querySelector("#load .bar").hidden=!0,Ae("#agree").hidden=!1}var Fi=0;function Sf(i){Mn+=i;let e=h.speed;if(h.tab==="ageing"&&h.playing&&(h.age=Math.min(100,h.age+i*2.6*e),h.age>=100&&(h.playing=!1),Ut=jt.at(h.age),gn(),Mn-Fi>.12&&(Fi=Mn,$n()),h.playing||Oe(1)),h.tab==="chain"&&h.cplay){let t=rt[h.chain].steps.length,n=Math.floor(h.q+1e-6),s=h.q-Math.floor(h.q),a=s>.55||s===0?.16:.4;h.q=Math.min(t,h.q+i*a*e);let r=Math.floor(h.q+1e-6);r!==n&&r<t&&gi(r),gn(),Mn-Fi>.12&&(Fi=Mn,$n()),h.q>=t&&(h.cplay=!1,Oe(1))}if(h.tab==="lab"&&h.lplay&&zx(i),h.tab==="rebuild"&&h.rplay&&(h.wk=Math.min(26,h.wk+i*1.25*e),h.src==="age"&&(ds=Ih(h.wk)),gn(),Mn-Fi>.12&&(Fi=Mn,$n()),h.wk>=26&&(h.rplay=!1,Oe(1))),h.tab==="ageing"&&h.moving&&h.acts.length>1&&Math.random()<i*2&&gn(),xt){xt.t=Math.min(1,xt.t+i*1.15);let t=Xe(0,1,xt.t),n=Je(xt.az0,xt.az1,t)/57.296,s=Je(xt.el0,xt.el,t)/57.296,a=Je(xt.d0,xt.d,t);_t.target.lerpVectors(xt.a.t,xt.b.t,t),ft.position.set(_t.target.x+Math.sin(n)*Math.cos(s)*a,_t.target.y+Math.sin(s)*a,_t.target.z+Math.cos(n)*Math.cos(s)*a),ft.lookAt(_t.target),hs=.2,xt.t>=1&&(xt=null)}else _t.update();yf();{let t=ft.matrixWorld.elements,n=Math.hypot(t[0],t[2])||1,s=t[0]/n,a=t[2]/n,r=Te.tx?46:0;Te.ox=(Te.ox||0)+(r-(Te.ox||0))*Math.min(1,i*6),Te.root.position.set(-s*Te.ox,0,-a*Te.ox),Dt&&Dt.root.position.set(s*46,0,a*46),bi.rotation.z=Math.atan2(-a,s)}Te.update(i,Mn),Xt?.root.visible&&(Xt.root.position.copy(Te.root.position),Xt.clip!==Te.clip&&Xt.play(Te.clip),Xt.ct=Te.ct-i,Xt.mixv=Te.mixv,Xt.update(i,Mn)),aa.visible=(h.tab==="rebuild"||h.tab==="lab")&&Te.clip==="idle",Dt?.root.visible&&Dt.update(i,Mn),bi.position.x=(Dt?.root.visible,0),bi.scale.x=Dt?.root.visible?1.7:1,bi.visible=Te.clip!=="swim"}var Th=0,ko=0;function wf(i){requestAnimationFrame(wf),qa&&i-qa<400&&!document.hidden&&(ko++,Th+=i-qa,ko===70&&(Th/ko>30&&St.getPixelRatio()>1&&(St.setPixelRatio(Math.max(1,St.getPixelRatio()*.75)),St.setSize(innerWidth,innerHeight,!1)),ko=Th=0));let e=Math.min(1,(i-qa)/1e3||.016),t=Math.min(.05,e);if(qa=i,document.hidden)return;Sf(t),St.render(Ct,ft),hs=xt?.2:Math.max(0,hs-e);let n=Te.clip!=="idle";h.labels&&!hs&&!n&&i-lf>(h.cplay||h.playing||h.rplay?700:1100)&&(ca||h.cplay||h.playing)&&(lf=i,gf(),ca=0),(n||h.tab==="evidence")&&(ha=[]),bf()}window.__noBoot!==1&&Vx();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
