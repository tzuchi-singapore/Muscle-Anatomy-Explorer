(()=>{var Yi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lu=0,ph=1,ku=2;var wd=1,Iu=2,Yn=3,yi=0,zt=1,Kn=2,Fn=0,Ss=1,xr=2,mh=3,gh=4,Du=5,Bi=100,Uu=101,Nu=102,Fu=103,Ou=104,Bu=200,zu=201,Hu=202,Vu=203,nl=204,il=205,Gu=206,Wu=207,qu=208,Xu=209,ju=210,Yu=211,Ku=212,$u=213,Ju=214,sl=0,al=1,rl=2,Es=3,ol=4,ll=5,cl=6,hl=7,Td=0,Zu=1,Qu=2,_i=0,ef=1,tf=2,nf=3,wc=4,sf=5,af=6,rf=7;var Ed=300,As=301,Rs=302,dl=303,ul=304,Yr=306,ma=1e3,Hi=1001,fl=1002,Ht=1003,of=1004;var Ba=1005;var un=1006,yo=1007;var $n=1008;var ei=1009,Ad=1010,Rd=1011,ga=1012,Tc=1013,Vi=1014,En=1015,wa=1016,Ec=1017,Ac=1018,Cs=1020,Cd=35902,Pd=1021,Ld=1022,sn=1023,kd=1024,Id=1025,Ms=1026,Ps=1027,Kr=1028,Rc=1029,Dd=1030,Cc=1031;var Pc=1033,fr=33776,pr=33777,mr=33778,gr=33779,pl=35840,ml=35841,gl=35842,bl=35843,xl=36196,vl=37492,_l=37496,yl=37808,Sl=37809,Ml=37810,wl=37811,Tl=37812,El=37813,Al=37814,Rl=37815,Cl=37816,Pl=37817,Ll=37818,kl=37819,Il=37820,Dl=37821,br=36492,Ul=36494,Nl=36495,Ud=36283,Fl=36284,Ol=36285,Bl=36286;var vr=2300,zl=2301,So=2302,bh=2400,xh=2401,vh=2402;var lf=3200,cf=3201;var Nd=0,hf=1,xi="",$t="srgb",Fs="srgb-linear",$r="linear",at="srgb";var is=7680;var _h=519,df=512,uf=513,ff=514,Fd=515,pf=516,mf=517,gf=518,bf=519,Hl=35044;var yh="300 es",Jn=2e3,_r=2001,ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=1234567,ha=Math.PI/180,ba=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function Lc(i,e){return(i%e+e)%e}function xf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vf(i,e,t){return i!==e?(t-i)/(e-i):0}function da(i,e,t){return(1-t)*i+t*e}function _f(i,e,t,n){return da(i,e,1-Math.exp(-t*n))}function yf(i,e=1){return e-Math.abs(Lc(i,e*2)-e)}function Sf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tf(i,e){return i+Math.random()*(e-i)}function Ef(i){return i*(.5-Math.random())}function Af(i){i!==void 0&&(Sh=i);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rf(i){return i*ha}function Cf(i){return i*ba}function Pf(i){return(i&i-1)===0&&i!==0}function Lf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function If(i,e,t,n,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),d=r((e+n)/2),h=a((e-n)/2),u=r((e-n)/2),p=a((n-e)/2),b=r((n-e)/2);switch(s){case"XYX":i.set(o*d,l*h,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*h,o*c);break;case"ZXZ":i.set(l*h,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*b,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*b,o*c);break;case"ZYZ":i.set(l*b,l*p,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Od={DEG2RAD:ha,RAD2DEG:ba,generateUUID:Zn,clamp:Ct,euclideanModulo:Lc,mapLinear:xf,inverseLerp:vf,lerp:da,damp:_f,pingpong:yf,smoothstep:Sf,smootherstep:Mf,randInt:wf,randFloat:Tf,randFloatSpread:Ef,seededRandom:Af,degToRad:Rf,radToDeg:Cf,isPowerOfTwo:Pf,ceilPowerOfTwo:Lf,floorPowerOfTwo:kf,setQuaternionFromProperEuler:If,normalize:it,denormalize:Tn},se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class i{constructor(e,t,n,s,a,r,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],b=n[8],x=s[0],g=s[3],f=s[6],w=s[1],v=s[4],_=s[7],P=s[2],A=s[5],C=s[8];return a[0]=r*x+o*w+l*P,a[3]=r*g+o*v+l*A,a[6]=r*f+o*_+l*C,a[1]=c*x+d*w+h*P,a[4]=c*g+d*v+h*A,a[7]=c*f+d*_+h*C,a[2]=u*x+p*w+b*P,a[5]=u*g+p*v+b*A,a[8]=u*f+p*_+b*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-n*a*d+n*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*r-o*c,u=o*l-d*a,p=c*a-r*l,b=t*h+n*u+s*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/b;return e[0]=h*x,e[1]=(s*c-d*n)*x,e[2]=(o*n-s*r)*x,e[3]=u*x,e[4]=(d*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new Ue;function Bd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){let i=yr("canvas");return i.style.display="block",i}var Mh={};function la(i){i in Mh||(Mh[i]=!0,console.warn(i))}function Uf(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function Nf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ff(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Xe={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?$r:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wh=[.64,.33,.3,.6,.15,.06],Th=[.2126,.7152,.0722],Eh=[.3127,.329],Ah=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xe.define({[Fs]:{primaries:wh,whitePoint:Eh,transfer:$r,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:Th,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:wh,whitePoint:Eh,transfer:at,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:Th,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}});var ss,Vl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ss===void 0&&(ss=yr("canvas")),ss.width=e.width,ss.height=e.height;let n=ss.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Qn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Of=0,Sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(wo(s[r].image)):a.push(wo(s[r]))}else a=wo(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bf=0,Jt=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hi,s=Hi,a=un,r=$n,o=sn,l=ei,c=i.DEFAULT_ANISOTROPY,d=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Zn(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ma:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ma:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Ed;Jt.DEFAULT_ANISOTROPY=1;var Qe=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],b=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(b-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(b+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,P=(f+1)/2,A=(d+u)/4,C=(h+x)/4,k=(b+g)/4;return v>_&&v>P?v<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(v),s=A/n,a=C/n):_>P?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=A/s,a=k/s):P<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),n=C/a,s=k/a),this.set(n,s,a,t),this}let w=Math.sqrt((g-b)*(g-b)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(w)<.001&&(w=1),this.x=(g-b)/w,this.y=(h-x)/w,this.z=(u-d)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let a=new Jt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Sr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=a[r+0],p=a[r+1],b=a[r+2],x=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=b,e[t+3]=x;return}if(h!==x||l!==u||c!==p||d!==b){let g=1-o,f=l*u+c*p+d*b+h*x,w=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let P=Math.sqrt(v),A=Math.atan2(P,f*w);g=Math.sin(g*A)/P,o=Math.sin(o*A)/P}let _=o*w;if(l=l*g+u*_,c=c*g+p*_,d=d*g+b*_,h=h*g+x*_,g===1-o){let P=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=P,c*=P,d*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=a[r],u=a[r+1],p=a[r+2],b=a[r+3];return e[t]=o*b+d*h+l*p-c*u,e[t+1]=l*b+d*u+c*h-o*p,e[t+2]=c*b+d*p+o*u-l*h,e[t+3]=d*b-o*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(a/2),u=l(n/2),p=l(s/2),b=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*p*b,this._y=c*p*h-u*d*b,this._z=c*d*b+u*p*h,this._w=c*d*h-u*p*b;break;case"YXZ":this._x=u*d*h+c*p*b,this._y=c*p*h-u*d*b,this._z=c*d*b-u*p*h,this._w=c*d*h+u*p*b;break;case"ZXY":this._x=u*d*h-c*p*b,this._y=c*p*h+u*d*b,this._z=c*d*b+u*p*h,this._w=c*d*h-u*p*b;break;case"ZYX":this._x=u*d*h-c*p*b,this._y=c*p*h+u*d*b,this._z=c*d*b-u*p*h,this._w=c*d*h+u*p*b;break;case"YZX":this._x=u*d*h+c*p*b,this._y=c*p*h+u*d*b,this._z=c*d*b-u*p*h,this._w=c*d*h-u*p*b;break;case"XZY":this._x=u*d*h-c*p*b,this._y=c*p*h-u*d*b,this._z=c*d*b+u*p*h,this._w=c*d*h+u*p*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-s*o,this._w=r*d-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,a=this._z,r=this._w,o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*r+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),d=2*(o*t-a*s),h=2*(a*n-r*t);return this.x=t+l*c+r*h-o*d,this.y=n+l*d+o*c-a*h,this.z=s+l*h+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new R,Ch=new an,Gi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,yn):yn.fromBufferAttribute(a,r),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),Ha.subVectors(this.max,Qs),as.subVectors(e.a,Qs),rs.subVectors(e.b,Qs),os.subVectors(e.c,Qs),ui.subVectors(rs,as),fi.subVectors(os,rs),ki.subVectors(as,os);let t=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-ki.z,ki.y,ui.z,0,-ui.x,fi.z,0,-fi.x,ki.z,0,-ki.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-ki.y,ki.x,0];return!Eo(t,as,rs,os,Ha)||(t=[1,0,0,0,1,0,0,0,1],!Eo(t,as,rs,os,Ha))?!1:(Va.crossVectors(ui,fi),t=[Va.x,Va.y,Va.z],Eo(t,as,rs,os,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gn=[new R,new R,new R,new R,new R,new R,new R,new R],yn=new R,za=new Gi,as=new R,rs=new R,os=new R,ui=new R,fi=new R,ki=new R,Qs=new R,Ha=new R,Va=new R,Ii=new R;function Eo(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ii.fromArray(i,a);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),d=n.dot(Ii);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var zf=new Gi,ea=new R,Ao=new R,Si=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zf.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Ao)),this.expandByPoint(ea.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new R,Ro=new R,Ga=new R,pi=new R,Co=new R,Wa=new R,Po=new R,Ls=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ro.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(Ro);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Ga),o=pi.dot(this.direction),l=-pi.dot(Ga),c=pi.lengthSq(),d=Math.abs(1-r*r),h,u,p,b;if(d>0)if(h=r*l-o,u=r*o-l,b=a*d,h>=0)if(u>=-b)if(u<=b){let x=1/d;h*=x,u*=x,p=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-b?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+u*(u+2*l)+c):u<=b?(h=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ro).addScaledVector(Ga,u),p}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,a){Co.subVectors(t,e),Wa.subVectors(n,e),Po.crossVectors(Co,Wa);let r=this.direction.dot(Po),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;pi.subVectors(this.origin,e);let l=o*this.direction.dot(Wa.crossVectors(pi,Wa));if(l<0)return null;let c=o*this.direction.dot(Co.cross(pi));if(c<0||l+c>r)return null;let d=-o*pi.dot(Po);return d<0?null:this.at(d/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,a,r,o,l,c,d,h,u,p,b,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,d,h,u,p,b,x,g)}set(e,t,n,s,a,r,o,l,c,d,h,u,p,b,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=b,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),a=1/ls.setFromMatrixColumn(e,1).length(),r=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let u=r*d,p=r*h,b=o*d,x=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+b*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=b+p*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*d,p=l*h,b=c*d,x=c*h;t[0]=u+x*o,t[4]=b*o-p,t[8]=r*c,t[1]=r*h,t[5]=r*d,t[9]=-o,t[2]=p*o-b,t[6]=x+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*d,p=l*h,b=c*d,x=c*h;t[0]=u-x*o,t[4]=-r*h,t[8]=b+p*o,t[1]=p+b*o,t[5]=r*d,t[9]=x-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*d,p=r*h,b=o*d,x=o*h;t[0]=l*d,t[4]=b*c-p,t[8]=u*c+x,t[1]=l*h,t[5]=x*c+u,t[9]=p*c-b,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,p=r*c,b=o*l,x=o*c;t[0]=l*d,t[4]=x-u*h,t[8]=b*h+p,t[1]=h,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*h+b,t[10]=u-x*h}else if(e.order==="XZY"){let u=r*l,p=r*c,b=o*l,x=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+x,t[5]=r*d,t[9]=p*h-b,t[2]=b*h-p,t[6]=o*d,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hf,e,Vf)}lookAt(e,t,n){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),mi.crossVectors(n,tn),mi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),mi.crossVectors(n,tn)),mi.normalize(),qa.crossVectors(tn,mi),s[0]=mi.x,s[4]=qa.x,s[8]=tn.x,s[1]=mi.y,s[5]=qa.y,s[9]=tn.y,s[2]=mi.z,s[6]=qa.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],b=n[2],x=n[6],g=n[10],f=n[14],w=n[3],v=n[7],_=n[11],P=n[15],A=s[0],C=s[4],k=s[8],T=s[12],S=s[1],L=s[5],G=s[9],B=s[13],W=s[2],J=s[6],U=s[10],X=s[14],O=s[3],Q=s[7],Z=s[11],oe=s[15];return a[0]=r*A+o*S+l*W+c*O,a[4]=r*C+o*L+l*J+c*Q,a[8]=r*k+o*G+l*U+c*Z,a[12]=r*T+o*B+l*X+c*oe,a[1]=d*A+h*S+u*W+p*O,a[5]=d*C+h*L+u*J+p*Q,a[9]=d*k+h*G+u*U+p*Z,a[13]=d*T+h*B+u*X+p*oe,a[2]=b*A+x*S+g*W+f*O,a[6]=b*C+x*L+g*J+f*Q,a[10]=b*k+x*G+g*U+f*Z,a[14]=b*T+x*B+g*X+f*oe,a[3]=w*A+v*S+_*W+P*O,a[7]=w*C+v*L+_*J+P*Q,a[11]=w*k+v*G+_*U+P*Z,a[15]=w*T+v*B+_*X+P*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],p=e[14],b=e[3],x=e[7],g=e[11],f=e[15];return b*(+a*l*h-s*c*h-a*o*u+n*c*u+s*o*p-n*l*p)+x*(+t*l*p-t*c*u+a*r*u-s*r*p+s*c*d-a*l*d)+g*(+t*c*h-t*o*p-a*r*h+n*r*p+a*o*d-n*c*d)+f*(-s*o*d-t*l*h+t*o*u+s*r*h-n*r*u+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],p=e[11],b=e[12],x=e[13],g=e[14],f=e[15],w=h*g*c-x*u*c+x*l*p-o*g*p-h*l*f+o*u*f,v=b*u*c-d*g*c-b*l*p+r*g*p+d*l*f-r*u*f,_=d*x*c-b*h*c+b*o*p-r*x*p-d*o*f+r*h*f,P=b*h*l-d*x*l-b*o*u+r*x*u+d*o*g-r*h*g,A=t*w+n*v+s*_+a*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=w*C,e[1]=(x*u*a-h*g*a-x*s*p+n*g*p+h*s*f-n*u*f)*C,e[2]=(o*g*a-x*l*a+x*s*c-n*g*c-o*s*f+n*l*f)*C,e[3]=(h*l*a-o*u*a-h*s*c+n*u*c+o*s*p-n*l*p)*C,e[4]=v*C,e[5]=(d*g*a-b*u*a+b*s*p-t*g*p-d*s*f+t*u*f)*C,e[6]=(b*l*a-r*g*a-b*s*c+t*g*c+r*s*f-t*l*f)*C,e[7]=(r*u*a-d*l*a+d*s*c-t*u*c-r*s*p+t*l*p)*C,e[8]=_*C,e[9]=(b*h*a-d*x*a-b*n*p+t*x*p+d*n*f-t*h*f)*C,e[10]=(r*x*a-b*o*a+b*n*c-t*x*c-r*n*f+t*o*f)*C,e[11]=(d*o*a-r*h*a-d*n*c+t*h*c+r*n*p-t*o*p)*C,e[12]=P*C,e[13]=(d*x*s-b*h*s+b*n*u-t*x*u-d*n*g+t*h*g)*C,e[14]=(b*o*s-r*x*s-b*n*l+t*x*l+r*n*g-t*o*g)*C,e[15]=(r*h*s-d*o*s+d*n*l-t*h*l-r*n*u+t*o*u)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,d=r+r,h=o+o,u=a*c,p=a*d,b=a*h,x=r*d,g=r*h,f=o*h,w=l*c,v=l*d,_=l*h,P=n.x,A=n.y,C=n.z;return s[0]=(1-(x+f))*P,s[1]=(p+_)*P,s[2]=(b-v)*P,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(u+f))*A,s[6]=(g+w)*A,s[7]=0,s[8]=(b+v)*C,s[9]=(g-w)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,a=ls.set(s[0],s[1],s[2]).length(),r=ls.set(s[4],s[5],s[6]).length(),o=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);let c=1/a,d=1/r,h=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=d,Sn.elements[5]*=d,Sn.elements[6]*=d,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=Jn){let l=this.elements,c=2*a/(t-e),d=2*a/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s),p,b;if(o===Jn)p=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===_r)p=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=Jn){let l=this.elements,c=1/(t-e),d=1/(n-s),h=1/(r-a),u=(t+e)*c,p=(n+s)*d,b,x;if(o===Jn)b=(r+a)*h,x=-2*h;else if(o===_r)b=a*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new R,Sn=new lt,Hf=new R(0,0,0),Vf=new R(1,1,1),mi=new R,qa=new R,tn=new R,Ph=new lt,Lh=new an,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gf=0,kh=new R,cs=new an,qn=new lt,Xa=new R,ta=new R,Wf=new R,qf=new an,Ih=new R(1,0,0),Dh=new R(0,1,0),Uh=new R(0,0,1),Nh={type:"added"},Xf={type:"removed"},hs={type:"childadded",child:null},Lo={type:"childremoved",child:null},Vt=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new fn,n=new an,s=new R(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ue}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return kh.copy(e).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(ta,Xa,this.up):qn.lookAt(Xa,ta,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(qn),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nh),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xf),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nh),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,Wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),h=r(e.shapes),u=r(e.skeletons),p=r(e.animations),b=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=s,n;function r(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new R(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new R,Xn=new R,ko=new R,jn=new R,ds=new R,us=new R,Fh=new R,Io=new R,Do=new R,Uo=new R,No=new Qe,Fo=new Qe,Oo=new Qe,vi=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Mn.subVectors(s,t),Xn.subVectors(n,t),ko.subVectors(e,t);let r=Mn.dot(Mn),o=Mn.dot(Xn),l=Mn.dot(ko),c=Xn.dot(Xn),d=Xn.dot(ko),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;let u=1/h,p=(c*l-o*d)*u,b=(r*d-o*l)*u;return a.set(1-p-b,b,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,jn.x),l.addScaledVector(r,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return No.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),No.fromBufferAttribute(e,t),Fo.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(No,a.x),r.addScaledVector(Fo,a.y),r.addScaledVector(Oo,a.z),r}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Xn.subVectors(e,t),Mn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Mn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;ds.subVectors(s,n),us.subVectors(a,n),Io.subVectors(e,n);let l=ds.dot(Io),c=us.dot(Io);if(l<=0&&c<=0)return t.copy(n);Do.subVectors(e,s);let d=ds.dot(Do),h=us.dot(Do);if(d>=0&&h<=d)return t.copy(s);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),t.copy(n).addScaledVector(ds,r);Uo.subVectors(e,a);let p=ds.dot(Uo),b=us.dot(Uo);if(b>=0&&p<=b)return t.copy(a);let x=p*c-l*b;if(x<=0&&c>=0&&b<=0)return o=c/(c-b),t.copy(n).addScaledVector(us,o);let g=d*b-p*h;if(g<=0&&h-d>=0&&p-b>=0)return Fh.subVectors(a,s),o=(h-d)/(h-d+(p-b)),t.copy(s).addScaledVector(Fh,o);let f=1/(g+x+u);return r=x*f,o=u*f,t.copy(n).addScaledVector(ds,r).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},ja={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=Lc(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Bo(r,a,e+1/3),this.g=Bo(r,a,e),this.b=Bo(r,a,e-1/3)}return Xe.toWorkingColorSpace(this,s),this}setStyle(e,t=$t){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Xe.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Ct(Ot.r*255,0,255))*65536+Math.round(Ct(Ot.g*255,0,255))*256+Math.round(Ct(Ot.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,a=Ot.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,d=(o+r)/2;if(o===r)l=0,c=0;else{let h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case n:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-n)/h+2;break;case a:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=$t){Xe.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(ja);let n=da(gi.h,ja.h,t),s=da(gi.s,ja.s,t),a=da(gi.l,ja.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Ge;Ge.NAMES=zd;var jf=0,ni=class extends ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Zn(),this.name="",this.blending=Ss,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mi=class extends ni{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new R,Ya=new se,jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),a=it(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var Tr=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Er=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yf=0,dn=new lt,zo=new Vt,fs=new R,nn=new Gi,na=new Gi,Ut=new R,Gt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bd(e)?Er:Tr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ue().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new At(n,3))}else{for(let n=0,s=t.count;n<s;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];nn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];na.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(nn.min,na.min),nn.expandByPoint(Ut),Ut.addVectors(nn.max,na.max),nn.expandByPoint(Ut)):(nn.expandByPoint(na.min),nn.expandByPoint(na.max))}nn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Ut.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ut.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(e,c),Ut.add(fs)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new R,l[k]=new R;let c=new R,d=new R,h=new R,u=new se,p=new se,b=new se,x=new R,g=new R;function f(k,T,S){c.fromBufferAttribute(n,k),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),u.fromBufferAttribute(a,k),p.fromBufferAttribute(a,T),b.fromBufferAttribute(a,S),d.sub(c),h.sub(c),p.sub(u),b.sub(u);let L=1/(p.x*b.y-b.x*p.y);isFinite(L)&&(x.copy(d).multiplyScalar(b.y).addScaledVector(h,-p.y).multiplyScalar(L),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-b.x).multiplyScalar(L),o[k].add(x),o[T].add(x),o[S].add(x),l[k].add(g),l[T].add(g),l[S].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let k=0,T=w.length;k<T;++k){let S=w[k],L=S.start,G=S.count;for(let B=L,W=L+G;B<W;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new R,_=new R,P=new R,A=new R;function C(k){P.fromBufferAttribute(s,k),A.copy(P);let T=o[k];v.copy(T),v.sub(P.multiplyScalar(P.dot(T))).normalize(),_.crossVectors(A,T);let L=_.dot(l[k])<0?-1:1;r.setXYZW(k,v.x,v.y,v.z,L)}for(let k=0,T=w.length;k<T;++k){let S=w[k],L=S.start,G=S.count;for(let B=L,W=L+G;B<W;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new R,a=new R,r=new R,o=new R,l=new R,c=new R,d=new R,h=new R;if(e)for(let u=0,p=e.count;u<p;u+=3){let b=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),p=0,b=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*d;for(let f=0;f<d;f++)u[b++]=c[p++]}return new jt(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let a=e.morphAttributes;for(let c in a){let d=[],h=a[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,d=r.length;c<d;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new lt,Di=new Ls,Ka=new Si,Bh=new R,$a=new R,Ja=new R,Za=new R,Ho=new R,Qa=new R,zh=new R,er=new R,et=class extends Vt{constructor(e=new Gt,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Qa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let d=o[l],h=a[l];d!==0&&(Ho.fromBufferAttribute(h,e),r?Qa.addScaledVector(Ho,d):Qa.addScaledVector(Ho.sub(t),d))}t.add(Qa)}return t}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(a),Di.copy(e.ray).recast(e.near),!(Ka.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Ka,Bh)===null||Di.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Oh.copy(a).invert(),Di.copy(e.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let b=0,x=u.length;b<x;b++){let g=u[b],f=r[g.materialIndex],w=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=w,P=v;_<P;_+=3){let A=o.getX(_),C=o.getX(_+1),k=o.getX(_+2);s=tr(this,f,e,n,c,d,h,A,C,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=b,f=x;g<f;g+=3){let w=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=tr(this,r,e,n,c,d,h,w,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let b=0,x=u.length;b<x;b++){let g=u[b],f=r[g.materialIndex],w=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=w,P=v;_<P;_+=3){let A=_,C=_+1,k=_+2;s=tr(this,f,e,n,c,d,h,A,C,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=b,f=x;g<f;g+=3){let w=g,v=g+1,_=g+2;s=tr(this,r,e,n,c,d,h,w,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Kf(i,e,t,n,s,a,r,o){let l;if(e.side===zt?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===yi,o),l===null)return null;er.copy(o),er.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(er);return c<t.near||c>t.far?null:{distance:c,point:er.clone(),object:i}}function tr(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,$a),i.getVertexPosition(l,Ja),i.getVertexPosition(c,Za);let d=Kf(i,e,t,n,$a,Ja,Za,zh);if(d){let h=new R;vi.getBarycoord(zh,$a,Ja,Za,h),s&&(d.uv=vi.getInterpolatedAttribute(s,o,l,c,h,new se)),a&&(d.uv1=vi.getInterpolatedAttribute(a,o,l,c,h,new se)),r&&(d.normal=vi.getInterpolatedAttribute(r,o,l,c,h,new R),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new R,materialIndex:0};vi.getNormal($a,Ja,Za,u.normal),d.face=u,d.barycoord=h}return d}var ii=class i extends Gt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],d=[],h=[],u=0,p=0;b("z","y","x",-1,-1,n,t,e,r,a,0),b("z","y","x",1,-1,n,t,-e,r,a,1),b("x","z","y",1,1,e,n,t,s,r,2),b("x","z","y",1,-1,e,n,-t,s,r,3),b("x","y","z",1,-1,e,t,n,s,a,4),b("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(h,2));function b(x,g,f,w,v,_,P,A,C,k,T){let S=_/C,L=P/k,G=_/2,B=P/2,W=A/2,J=C+1,U=k+1,X=0,O=0,Q=new R;for(let Z=0;Z<U;Z++){let oe=Z*L-B;for(let me=0;me<J;me++){let ze=me*S-G;Q[x]=ze*w,Q[g]=oe*v,Q[f]=W,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[f]=A>0?1:-1,d.push(Q.x,Q.y,Q.z),h.push(me/C),h.push(1-Z/k),X+=1}}for(let Z=0;Z<k;Z++)for(let oe=0;oe<C;oe++){let me=u+oe+J*Z,ze=u+oe+J*(Z+1),j=u+(oe+1)+J*(Z+1),te=u+(oe+1)+J*Z;l.push(me,ze,te),l.push(ze,j,te),O+=6}o.addGroup(p,O,T),p+=O,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let s in n)e[s]=n[s]}return e}function $f(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Jf={clone:ks,merge:Xt},Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends ni{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=$f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ar=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new R,Hh=new se,Vh=new se,Bt=class extends Ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,Vh),t.subVectors(Vh,Hh)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=-90,ms=1,Wl=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(ps,ms,e,t);s.layers=this.layers,this.add(s);let a=new Bt(ps,ms,e,t);a.layers=this.layers,this.add(a);let r=new Bt(ps,ms,e,t);r.layers=this.layers,this.add(r);let o=new Bt(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new Bt(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Bt(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Rr=class extends Jt{constructor(e,t,n,s,a,r,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:As,super(e,t,n,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ql=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),a=new Zt({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Fn});a.uniforms.tEquirect.value=t;let r=new et(s,a),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=un),new Wl(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}},Vo=new R,ep=new R,tp=new Ue,wn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vo.subVectors(n,t).cross(ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tp.getNormalMatrix(e),s=this.coplanarPoint(Vo).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Si,nr=new R,va=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,a=new wn,r=new wn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn){let n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],d=s[5],h=s[6],u=s[7],p=s[8],b=s[9],x=s[10],g=s[11],f=s[12],w=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-a,u-c,g-p,_-f).normalize(),n[1].setComponents(l+a,u+c,g+p,_+f).normalize(),n[2].setComponents(l+r,u+d,g+b,_+w).normalize(),n[3].setComponents(l-r,u-d,g-b,_-w).normalize(),n[4].setComponents(l-o,u-h,g-x,_-v).normalize(),t===Jn)n[5].setComponents(l+o,u+h,g+x,_+v).normalize();else if(t===_r)n[5].setComponents(o,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(nr.x=s.normal.x>0?e.max.x:e.min.x,nr.y=s.normal.y>0?e.max.y:e.min.y,nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vd(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function np(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((p,b)=>p.start-b.start);let u=0;for(let p=1;p<h.length;p++){let b=h[u],x=h[p];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++u,h[u]=x)}h.length=u+1;for(let p=0,b=h.length;p<b;p++){let x=h[p];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Is=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,p=[],b=[],x=[],g=[];for(let f=0;f<d;f++){let w=f*u-r;for(let v=0;v<c;v++){let _=v*h-a;b.push(_,-w,0),x.push(0,0,1),g.push(v/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let v=w+c*f,_=w+c*(f+1),P=w+1+c*(f+1),A=w+1+c*f;p.push(v,_,A),p.push(_,P,A)}this.setIndex(p),this.setAttribute("position",new At(b,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,tm=`struct PhysicalMaterial {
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:ap,alphamap_pars_fragment:rp,alphatest_fragment:op,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:dp,batching_vertex:up,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:bp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:yp,color_fragment:Sp,color_pars_fragment:Mp,color_pars_vertex:wp,color_vertex:Tp,common:Ep,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Pp,emissivemap_fragment:Lp,emissivemap_pars_fragment:kp,colorspace_fragment:Ip,colorspace_pars_fragment:Dp,envmap_fragment:Up,envmap_common_pars_fragment:Np,envmap_pars_fragment:Fp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Kp,envmap_vertex:Bp,fog_vertex:zp,fog_pars_vertex:Hp,fog_fragment:Vp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:qp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:jp,lights_pars_begin:Yp,lights_toon_fragment:$p,lights_toon_pars_fragment:Jp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Qp,lights_physical_fragment:em,lights_physical_pars_fragment:tm,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:dm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:bm,morphtarget_pars_vertex:xm,morphtarget_vertex:vm,normal_fragment_begin:_m,normal_fragment_maps:ym,normal_pars_fragment:Sm,normal_pars_vertex:Mm,normal_vertex:wm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Pm,packing:Lm,premultiplied_alpha_fragment:km,project_vertex:Im,dithering_fragment:Dm,dithering_pars_fragment:Um,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:zm,shadowmask_pars_fragment:Hm,skinbase_vertex:Vm,skinning_pars_vertex:Gm,skinning_vertex:Wm,skinnormal_vertex:qm,specularmap_fragment:Xm,specularmap_pars_fragment:jm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Km,transmission_fragment:$m,transmission_pars_fragment:Jm,uv_pars_fragment:Zm,uv_pars_vertex:Qm,uv_vertex:eg,worldpos_vertex:tg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:ag,cube_vert:rg,cube_frag:og,depth_vert:lg,depth_frag:cg,distanceRGBA_vert:hg,distanceRGBA_frag:dg,equirect_vert:ug,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:bg,meshlambert_vert:xg,meshlambert_frag:vg,meshmatcap_vert:_g,meshmatcap_frag:yg,meshnormal_vert:Sg,meshnormal_frag:Mg,meshphong_vert:wg,meshphong_frag:Tg,meshphysical_vert:Eg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Pg,points_frag:Lg,shadow_vert:kg,shadow_frag:Ig,sprite_vert:Dg,sprite_frag:Ug},re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Un={basic:{uniforms:Xt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Xt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Xt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Xt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Xt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Xt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Xt([re.points,re.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Xt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Xt([re.common,re.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Xt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Xt([re.sprite,re.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Xt([re.common,re.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Xt([re.lights,re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Un.physical={uniforms:Xt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var ir={r:0,b:0,g:0},Ni=new fn,Ng=new lt;function Fg(i,e,t,n,s,a,r){let o=new Ge(0),l=a===!0?0:1,c,d,h=null,u=0,p=null;function b(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?t:e).get(v)),v}function x(w){let v=!1,_=b(w);_===null?f(o,l):_&&_.isColor&&(f(_,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,v){let _=b(v);_&&(_.isCubeTexture||_.mapping===Yr)?(d===void 0&&(d=new et(new ii(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:ks(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ni.copy(v.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Ni)),d.material.toneMapped=Xe.getTransfer(_.colorSpace)!==at,(h!==_||u!==_.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,h=_,u=_.version,p=i.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new et(new Is(2,2),new Zt({name:"BackgroundMaterial",uniforms:ks(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,v){w.getRGB(ir,Hd(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,v,r)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:x,addToRenderList:g}}function Og(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),a=s,r=!1;function o(S,L,G,B,W){let J=!1,U=h(B,G,L);a!==U&&(a=U,c(a.object)),J=p(S,B,G,W),J&&b(S,B,G,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,_(S,L,G,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function d(S){return i.deleteVertexArray(S)}function h(S,L,G){let B=G.wireframe===!0,W=n[S.id];W===void 0&&(W={},n[S.id]=W);let J=W[L.id];J===void 0&&(J={},W[L.id]=J);let U=J[B];return U===void 0&&(U=u(l()),J[B]=U),U}function u(S){let L=[],G=[],B=[];for(let W=0;W<t;W++)L[W]=0,G[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,L,G,B){let W=a.attributes,J=L.attributes,U=0,X=G.getAttributes();for(let O in X)if(X[O].location>=0){let Z=W[O],oe=J[O];if(oe===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),Z===void 0||Z.attribute!==oe||oe&&Z.data!==oe.data)return!0;U++}return a.attributesNum!==U||a.index!==B}function b(S,L,G,B){let W={},J=L.attributes,U=0,X=G.getAttributes();for(let O in X)if(X[O].location>=0){let Z=J[O];Z===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));let oe={};oe.attribute=Z,Z&&Z.data&&(oe.data=Z.data),W[O]=oe,U++}a.attributes=W,a.attributesNum=U,a.index=B}function x(){let S=a.newAttributes;for(let L=0,G=S.length;L<G;L++)S[L]=0}function g(S){f(S,0)}function f(S,L){let G=a.newAttributes,B=a.enabledAttributes,W=a.attributeDivisors;G[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),W[S]!==L&&(i.vertexAttribDivisor(S,L),W[S]=L)}function w(){let S=a.newAttributes,L=a.enabledAttributes;for(let G=0,B=L.length;G<B;G++)L[G]!==S[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function v(S,L,G,B,W,J,U){U===!0?i.vertexAttribIPointer(S,L,G,W,J):i.vertexAttribPointer(S,L,G,B,W,J)}function _(S,L,G,B){x();let W=B.attributes,J=G.getAttributes(),U=L.defaultAttributeValues;for(let X in J){let O=J[X];if(O.location>=0){let Q=W[X];if(Q===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){let Z=Q.normalized,oe=Q.itemSize,me=e.get(Q);if(me===void 0)continue;let ze=me.buffer,j=me.type,te=me.bytesPerElement,fe=j===i.INT||j===i.UNSIGNED_INT||Q.gpuType===Tc;if(Q.isInterleavedBufferAttribute){let ae=Q.data,Me=ae.stride,Ee=Q.offset;if(ae.isInstancedInterleavedBuffer){for(let ke=0;ke<O.locationSize;ke++)f(O.location+ke,ae.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ke=0;ke<O.locationSize;ke++)g(O.location+ke);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let ke=0;ke<O.locationSize;ke++)v(O.location+ke,oe/O.locationSize,j,Z,Me*te,(Ee+oe/O.locationSize*ke)*te,fe)}else{if(Q.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)f(O.location+ae,Q.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ae=0;ae<O.locationSize;ae++)g(O.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let ae=0;ae<O.locationSize;ae++)v(O.location+ae,oe/O.locationSize,j,Z,oe*te,oe/O.locationSize*ae*te,fe)}}else if(U!==void 0){let Z=U[X];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(O.location,Z);break;case 3:i.vertexAttrib3fv(O.location,Z);break;case 4:i.vertexAttrib4fv(O.location,Z);break;default:i.vertexAttrib1fv(O.location,Z)}}}}w()}function P(){k();for(let S in n){let L=n[S];for(let G in L){let B=L[G];for(let W in B)d(B[W].object),delete B[W];delete L[G]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let G in L){let B=L[G];for(let W in B)d(B[W].object),delete B[W];delete L[G]}delete n[S.id]}function C(S){for(let L in n){let G=n[L];if(G[S.id]===void 0)continue;let B=G[S.id];for(let W in B)d(B[W].object),delete B[W];delete G[S.id]}}function k(){T(),r=!0,a!==s&&(a=s,c(a.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function Bg(i,e,t){let n;function s(c){n=c}function a(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function r(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let b=0;b<h;b++)p+=d[b];t.update(p,n,1)}function l(c,d,h,u){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let b=0;b<c.length;b++)r(c[b],d[b],u[b]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let b=0;for(let x=0;x<h;x++)b+=d[x]*u[x];t.update(b,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zg(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==sn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let k=C===wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ei&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==En&&!k)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=b>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:b,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:P,maxSamples:A}}function Hg(i){let e=this,t=null,n=0,s=!1,a=!1,r=new wn,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){let b=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!s||b===null||b.length===0||a&&!g)a?d(null):c();else{let w=a?0:n,v=w*4,_=f.clippingState||null;l.value=_,_=d(b,u,v,p);for(let P=0;P!==v;++P)_[P]=t[P];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,p,b){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,b!==!0||g===null){let f=p+x*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)r.copy(h[v]).applyMatrix4(w,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Vg(i){let e=new WeakMap;function t(r,o){return o===dl?r.mapping=As:o===ul&&(r.mapping=Rs),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===dl||o===ul)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new ql(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}var Cr=class extends Ar{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ys=4,Gh=[.125,.215,.35,.446,.526,.582],zi=20,Go=new Cr,Wh=new Ge,Wo=null,qo=0,Xo=0,jo=!1,Oi=(1+Math.sqrt(5))/2,gs=1/Oi,qh=[new R(-Oi,gs,0),new R(Oi,gs,0),new R(-gs,0,Oi),new R(gs,0,Oi),new R(0,Oi,-gs),new R(0,Oi,gs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Ds=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Wo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,qo,Xo),this._renderer.xr.enabled=jo,e.scissorTest=!1,sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:wa,format:sn,colorSpace:Fs,depthBuffer:!1},s=Xh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(a)),this._blurMaterial=Wg(a,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,n,s){let o=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Wh),d.toneMapping=_i,d.autoClear=!1;let p=new Mi({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),b=new et(new ii,p),x=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,x=!0):(p.color.copy(Wh),x=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):w===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let v=this._cubeSize;sr(s,w*v,f>2?v:0,v,v),d.setRenderTarget(s),x&&d.render(b,o),d.render(e,o)}b.geometry.dispose(),b.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===As||e.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jh());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new et(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;sr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=qh[(s-a-1)%qh.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new et(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,b=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*zi-1),x=a/b,g=isFinite(a)?1+Math.floor(d*x):zi;g>zi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);let f=[],w=0;for(let C=0;C<zi;++C){let k=C/x,T=Math.exp(-k*k/2);f.push(T),C===0?w+=T:C<g&&(w+=2*T)}for(let C=0;C<f.length;C++)f[C]=f[C]/w;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=b,u.mipInt.value=v-n;let _=this._sizeLods[s],P=3*_*(s>v-ys?s-v+ys:0),A=4*(this._cubeSize-_);sr(t,P,A,3*_,2*_),l.setRenderTarget(t),l.render(h,Go)}};function Gg(i){let e=[],t=[],n=[],s=i,a=i-ys+1+Gh.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);t.push(o);let l=1/o;r>i-ys?l=Gh[r-i+ys-1]:r===0&&(l=0),n.push(l);let c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,b=6,x=3,g=2,f=1,w=new Float32Array(x*b*p),v=new Float32Array(g*b*p),_=new Float32Array(f*b*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,k=A>2?0:-1,T=[C,k,0,C+2/3,k,0,C+2/3,k+1,0,C,k,0,C+2/3,k+1,0,C,k+1,0];w.set(T,x*b*A),v.set(u,g*b*A);let S=[A,A,A,A,A,A];_.set(S,f*b*A)}let P=new Gt;P.setAttribute("position",new jt(w,x)),P.setAttribute("uv",new jt(v,g)),P.setAttribute("faceIndex",new jt(_,f)),e.push(P),s>ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xh(i,e,t){let n=new An(i,e,t);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Wg(i,e,t){let n=new Float32Array(zi),s=new R(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function jh(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Yh(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function qg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===dl||l===ul,d=l===As||l===Rs;if(c||d){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Ds(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new Ds(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Xg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&la("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jg(i,e,t,n){let s={},a=new WeakMap;function r(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let b in u.attributes)e.remove(u.attributes[b]);for(let b in u.morphAttributes){let x=u.morphAttributes[b];for(let g=0,f=x.length;g<f;g++)e.remove(x[g])}u.removeEventListener("dispose",r),delete s[u.id];let p=a.get(u);p&&(e.remove(p),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(h){let u=h.attributes;for(let b in u)e.update(u[b],i.ARRAY_BUFFER);let p=h.morphAttributes;for(let b in p){let x=p[b];for(let g=0,f=x.length;g<f;g++)e.update(x[g],i.ARRAY_BUFFER)}}function c(h){let u=[],p=h.index,b=h.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let v=0,_=w.length;v<_;v+=3){let P=w[v+0],A=w[v+1],C=w[v+2];u.push(P,A,A,C,C,P)}}else if(b!==void 0){let w=b.array;x=b.version;for(let v=0,_=w.length/3-1;v<_;v+=3){let P=v+0,A=v+1,C=v+2;u.push(P,A,A,C,C,P)}}else return;let g=new(Bd(u)?Er:Tr)(u,1);g.version=x;let f=a.get(h);f&&e.remove(f),a.set(h,g)}function d(h){let u=a.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Yg(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,p){i.drawElements(n,p,a,u*r),t.update(p,n,1)}function c(u,p,b){b!==0&&(i.drawElementsInstanced(n,p,a,u*r,b),t.update(p,n,b))}function d(u,p,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,u,0,b);let g=0;for(let f=0;f<b;f++)g+=p[f];t.update(g,n,1)}function h(u,p,b,x){if(b===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,a,u,0,x,0,b);let f=0;for(let w=0;w<b;w++)f+=p[w]*x[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Kg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $g(i,e,t){let n=new WeakMap,s=new Qe;function a(r,o,l){let c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let T=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],v=0;p===!0&&(v=1),b===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,P=1;_>e.maxTextureSize&&(P=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*P*4*h),C=new Mr(A,_,P,h);C.type=En,C.needsUpdate=!0;let k=v*4;for(let S=0;S<h;S++){let L=g[S],G=f[S],B=w[S],W=_*P*4*S;for(let J=0;J<L.count;J++){let U=J*k;p===!0&&(s.fromBufferAttribute(L,J),A[W+U+0]=s.x,A[W+U+1]=s.y,A[W+U+2]=s.z,A[W+U+3]=0),b===!0&&(s.fromBufferAttribute(G,J),A[W+U+4]=s.x,A[W+U+5]=s.y,A[W+U+6]=s.z,A[W+U+7]=0),x===!0&&(s.fromBufferAttribute(B,J),A[W+U+8]=s.x,A[W+U+9]=s.y,A[W+U+10]=s.z,A[W+U+11]=B.itemSize===4?s.w:1)}}u={count:h,texture:C,size:new se(_,P)},n.set(o,u),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let b=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",b),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Jg(i,e,t,n){let s=new WeakMap;function a(l){let c=n.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}var Pr=class extends Jt{constructor(e,t,n,s,a,r,o,l,c,d=Ms){if(d!==Ms&&d!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ms&&(n=Vi),n===void 0&&d===Ps&&(n=Cs),super(null,s,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ht,this.minFilter=l!==void 0?l:Ht,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gd=new Jt,Kh=new Pr(1,1),Wd=new Mr,qd=new xa,Xd=new Rr,$h=[],Jh=[],Zh=new Float32Array(16),Qh=new Float32Array(9),ed=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=$h[s];if(a===void 0&&(a=new Float32Array(s),$h[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jr(i,e){let t=Jh[e];t===void 0&&(t=new Int32Array(e),Jh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;ed.set(n),i.uniformMatrix2fv(this.addr,!1,ed),Lt(t,n)}}function ib(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),Lt(t,n)}}function sb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),Lt(t,n)}}function ab(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function cb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function fb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Kh.compareFunction=Fd,a=Kh):a=Gd,t.setTexture2D(e||a,s)}function pb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qd,s)}function mb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xd,s)}function gb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wd,s)}function bb(i){switch(i){case 5126:return Zg;case 35664:return Qg;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return ab;case 35667:case 35671:return rb;case 35668:case 35672:return ob;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return db;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function xb(i,e){i.uniform1fv(this.addr,e)}function vb(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function _b(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function yb(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function Sb(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mb(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wb(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tb(i,e){i.uniform1iv(this.addr,e)}function Eb(i,e){i.uniform2iv(this.addr,e)}function Ab(i,e){i.uniform3iv(this.addr,e)}function Rb(i,e){i.uniform4iv(this.addr,e)}function Cb(i,e){i.uniform1uiv(this.addr,e)}function Pb(i,e){i.uniform2uiv(this.addr,e)}function Lb(i,e){i.uniform3uiv(this.addr,e)}function kb(i,e){i.uniform4uiv(this.addr,e)}function Ib(i,e,t){let n=this.cache,s=e.length,a=Jr(t,s);Pt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Gd,a[r])}function Db(i,e,t){let n=this.cache,s=e.length,a=Jr(t,s);Pt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||qd,a[r])}function Ub(i,e,t){let n=this.cache,s=e.length,a=Jr(t,s);Pt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Xd,a[r])}function Nb(i,e,t){let n=this.cache,s=e.length,a=Jr(t,s);Pt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Wd,a[r])}function Fb(i){switch(i){case 5126:return xb;case 35664:return vb;case 35665:return _b;case 35666:return yb;case 35674:return Sb;case 35675:return Mb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Eb;case 35668:case 35672:return Ab;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Lb;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Nb}}var Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bb(t.type)}},jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fb(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},Yo=/(\w+)(\])?(\[|\.)?/g;function td(i,e){i.seq.push(e),i.map[e.id]=e}function Ob(i,e,t){let n=i.name,s=n.length;for(Yo.lastIndex=0;;){let a=Yo.exec(n),r=Yo.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){td(t,c===void 0?new Xl(o,i,e):new jl(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Yl(o),td(t,h)),t=h}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);Ob(a,r,this)}}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function nd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bb=37297,zb=0;function Hb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var id=new Ue;function Vb(i){Xe._getMatrix(id,Xe.workingColorSpace,i);let e=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Hb(i.getShaderSource(e),r)}else return s}function Gb(i,e){let t=Vb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wb(i,e){let t;switch(e){case ef:t="Linear";break;case tf:t="Reinhard";break;case nf:t="Cineon";break;case wc:t="ACESFilmic";break;case af:t="AgX";break;case rf:t="Neutral";break;case sf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ar=new R;function qb(){Xe.getLuminanceCoefficients(ar);let i=ar.x.toFixed(4),e=ar.y.toFixed(4),t=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function jb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function ca(i){return i!==""}function ad(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(i){return i.replace(Kb,Jb)}var $b=new Map;function Jb(i,e){let t=Fe[e];if(t===void 0){let n=$b.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kl(t)}var Zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(i){return i.replace(Zb,Qb)}function Qb(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function ld(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function e0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function t0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:e="ENVMAP_TYPE_CUBE";break;case Yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function n0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(e="ENVMAP_MODE_REFRACTION"),e}function i0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Td:e="ENVMAP_BLENDING_MULTIPLY";break;case Zu:e="ENVMAP_BLENDING_MIX";break;case Qu:e="ENVMAP_BLENDING_ADD";break}return e}function s0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function a0(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=e0(t),c=t0(t),d=n0(t),h=i0(t),u=s0(t),p=Xb(t),b=jb(a),x=s.createProgram(),g,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ca).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ca).join(`
`),f.length>0&&(f+=`
`)):(g=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),f=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Fe.tonemapping_pars_fragment:"",t.toneMapping!==_i?Wb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Gb("linearToOutputTexel",t.outputColorSpace),qb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),r=Kl(r),r=ad(r,t),r=rd(r,t),o=Kl(o),o=ad(o,t),o=rd(o,t),r=od(r),o=od(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=w+g+r,_=w+f+o,P=nd(s,s.VERTEX_SHADER,v),A=nd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(L){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(P).trim(),W=s.getShaderInfoLog(A).trim(),J=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,A);else{let X=sd(s,P,"vertex"),O=sd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+X+`
`+O)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||W==="")&&(U=!1);U&&(L.diagnostics={runnable:J,programLog:G,vertexShader:{log:B,prefix:g},fragmentShader:{log:W,prefix:f}})}s.deleteShader(P),s.deleteShader(A),k=new Ts(s,x),T=Yb(s,x)}let k;this.getUniforms=function(){return k===void 0&&C(this),k};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Bb)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}var r0=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jl(e),t.set(e,n)),n}},Jl=class{constructor(e){this.id=r0++,this.code=e,this.usedTimes=0}};function o0(i,e,t,n,s,a,r){let o=new wr,l=new $l,c=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,S,L,G,B){let W=G.fog,J=B.geometry,U=T.isMeshStandardMaterial?G.environment:null,X=(T.isMeshStandardMaterial?t:e).get(T.envMap||U),O=X&&X.mapping===Yr?X.image.height:null,Q=b[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let Z=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,oe=Z!==void 0?Z.length:0,me=0;J.morphAttributes.position!==void 0&&(me=1),J.morphAttributes.normal!==void 0&&(me=2),J.morphAttributes.color!==void 0&&(me=3);let ze,j,te,fe;if(Q){let nt=Un[Q];ze=nt.vertexShader,j=nt.fragmentShader}else ze=T.vertexShader,j=T.fragmentShader,l.update(T),te=l.getVertexShaderID(T),fe=l.getFragmentShaderID(T);let ae=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ee=B.isInstancedMesh===!0,ke=B.isBatchedMesh===!0,tt=!!T.map,Ve=!!T.matcap,ut=!!X,F=!!T.aoMap,Yt=!!T.lightMap,He=!!T.bumpMap,Oe=!!T.normalMap,we=!!T.displacementMap,ot=!!T.emissiveMap,Te=!!T.metalnessMap,E=!!T.roughnessMap,y=T.anisotropy>0,z=T.clearcoat>0,K=T.dispersion>0,ee=T.iridescence>0,Y=T.sheen>0,ye=T.transmission>0,ce=y&&!!T.anisotropyMap,pe=z&&!!T.clearcoatMap,qe=z&&!!T.clearcoatNormalMap,ne=z&&!!T.clearcoatRoughnessMap,ge=ee&&!!T.iridescenceMap,Ae=ee&&!!T.iridescenceThicknessMap,Ce=Y&&!!T.sheenColorMap,be=Y&&!!T.sheenRoughnessMap,We=!!T.specularMap,Ne=!!T.specularColorMap,ct=!!T.specularIntensityMap,I=ye&&!!T.transmissionMap,le=ye&&!!T.thicknessMap,q=!!T.gradientMap,$=!!T.alphaMap,ue=T.alphaTest>0,he=!!T.alphaHash,Ie=!!T.extensions,St=_i;T.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(St=i.toneMapping);let Nt={shaderID:Q,shaderType:T.type,shaderName:T.name,vertexShader:ze,fragmentShader:j,defines:T.defines,customVertexShaderID:te,customFragmentShaderID:fe,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:ke,batchingColor:ke&&B._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&B.instanceColor!==null,instancingMorph:Ee&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Fs,alphaToCoverage:!!T.alphaToCoverage,map:tt,matcap:Ve,envMap:ut,envMapMode:ut&&X.mapping,envMapCubeUVHeight:O,aoMap:F,lightMap:Yt,bumpMap:He,normalMap:Oe,displacementMap:u&&we,emissiveMap:ot,normalMapObjectSpace:Oe&&T.normalMapType===hf,normalMapTangentSpace:Oe&&T.normalMapType===Nd,metalnessMap:Te,roughnessMap:E,anisotropy:y,anisotropyMap:ce,clearcoat:z,clearcoatMap:pe,clearcoatNormalMap:qe,clearcoatRoughnessMap:ne,dispersion:K,iridescence:ee,iridescenceMap:ge,iridescenceThicknessMap:Ae,sheen:Y,sheenColorMap:Ce,sheenRoughnessMap:be,specularMap:We,specularColorMap:Ne,specularIntensityMap:ct,transmission:ye,transmissionMap:I,thicknessMap:le,gradientMap:q,opaque:T.transparent===!1&&T.blending===Ss&&T.alphaToCoverage===!1,alphaMap:$,alphaTest:ue,alphaHash:he,combine:T.combine,mapUv:tt&&x(T.map.channel),aoMapUv:F&&x(T.aoMap.channel),lightMapUv:Yt&&x(T.lightMap.channel),bumpMapUv:He&&x(T.bumpMap.channel),normalMapUv:Oe&&x(T.normalMap.channel),displacementMapUv:we&&x(T.displacementMap.channel),emissiveMapUv:ot&&x(T.emissiveMap.channel),metalnessMapUv:Te&&x(T.metalnessMap.channel),roughnessMapUv:E&&x(T.roughnessMap.channel),anisotropyMapUv:ce&&x(T.anisotropyMap.channel),clearcoatMapUv:pe&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:qe&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(T.sheenRoughnessMap.channel),specularMapUv:We&&x(T.specularMap.channel),specularColorMapUv:Ne&&x(T.specularColorMap.channel),specularIntensityMapUv:ct&&x(T.specularIntensityMap.channel),transmissionMapUv:I&&x(T.transmissionMap.channel),thicknessMapUv:le&&x(T.thicknessMap.channel),alphaMapUv:$&&x(T.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Oe||y),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!J.attributes.uv&&(tt||$),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Me,skinning:B.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:tt&&T.map.isVideoTexture===!0&&Xe.getTransfer(T.map.colorSpace)===at,decodeVideoTextureEmissive:ot&&T.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(T.emissiveMap.colorSpace)===at,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Kn,flipSided:T.side===zt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ie&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&T.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function f(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let L in T.defines)S.push(L),S.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(w(S,T),v(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function w(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function v(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function _(T){let S=b[T.type],L;if(S){let G=Un[S];L=Jf.clone(G.uniforms)}else L=T.uniforms;return L}function P(T,S){let L;for(let G=0,B=d.length;G<B;G++){let W=d[G];if(W.cacheKey===S){L=W,++L.usedTimes;break}}return L===void 0&&(L=new a0(i,S,T,a),d.push(L)),L}function A(T){if(--T.usedTimes===0){let S=d.indexOf(T);d[S]=d[d.length-1],d.pop(),T.destroy()}}function C(T){l.remove(T)}function k(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:d,dispose:k}}function l0(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function c0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hd(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h,u,p,b,x,g){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:b,renderOrder:h.renderOrder,z:x,group:g},i[e]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=b,f.renderOrder=h.renderOrder,f.z=x,f.group=g),e++,f}function o(h,u,p,b,x,g){let f=r(h,u,p,b,x,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,u,p,b,x,g){let f=r(h,u,p,b,x,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,u){t.length>1&&t.sort(h||c0),n.length>1&&n.sort(u||cd),s.length>1&&s.sort(u||cd)}function d(){for(let h=e,u=i.length;h<u;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:d,sort:c}}function h0(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new hd,i.set(n,[r])):s>=a.length?(r=new hd,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function d0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ge};break;case"SpotLight":t={position:new R,direction:new R,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function u0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var f0=0;function p0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function m0(i){let e=new d0,t=u0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,a=new lt,r=new lt;function o(c){let d=0,h=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,b=0,x=0,g=0,f=0,w=0,v=0,_=0,P=0,A=0,C=0;c.sort(p0);for(let T=0,S=c.length;T<S;T++){let L=c[T],G=L.color,B=L.intensity,W=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=G.r*B,h+=G.g*B,u+=G.b*B;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],B);C++}else if(L.isDirectionalLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,O=t.get(L);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=U,p++}else if(L.isSpotLight){let U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(G).multiplyScalar(B),U.distance=W,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[x]=U;let X=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,X.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=X.matrix,L.castShadow){let O=t.get(L);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=J,_++}x++}else if(L.isRectAreaLight){let U=e.get(L);U.color.copy(G).multiplyScalar(B),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=U,g++}else if(L.isPointLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let X=L.shadow,O=t.get(L);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[b]=O,n.pointShadowMap[b]=J,n.pointShadowMatrix[b]=L.shadow.matrix,v++}n.point[b]=U,b++}else if(L.isHemisphereLight){let U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(B),U.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[f]=U,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let k=n.hash;(k.directionalLength!==p||k.pointLength!==b||k.spotLength!==x||k.rectAreaLength!==g||k.hemiLength!==f||k.numDirectionalShadows!==w||k.numPointShadows!==v||k.numSpotShadows!==_||k.numSpotMaps!==P||k.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=b,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,k.directionalLength=p,k.pointLength=b,k.spotLength=x,k.rectAreaLength=g,k.hemiLength=f,k.numDirectionalShadows=w,k.numPointShadows=v,k.numSpotShadows=_,k.numSpotMaps=P,k.numLightProbes=C,n.version=f0++)}function l(c,d){let h=0,u=0,p=0,b=0,x=0,g=d.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let v=c[f];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let _=n.rectArea[b];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),r.identity(),a.copy(v.matrixWorld),a.premultiply(g),r.extractRotation(a),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),b++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function dd(i){let e=new m0(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function r(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function g0(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new dd(i),e.set(s,[o])):a>=r.length?(o=new dd(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zl=class extends ni{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends ni{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`;function v0(i,e,t){let n=new va,s=new se,a=new se,r=new Qe,o=new Zl({depthPacking:cf}),l=new Ql,c={},d=t.maxTextureSize,h={[yi]:zt,[zt]:yi,[Kn]:Kn},u=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:b0,fragmentShader:x0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let b=new Gt;b.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(b,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wd;let f=this.type;this.render=function(A,C,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Fn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=f!==Yn&&this.type===Yn,W=f===Yn&&this.type!==Yn;for(let J=0,U=A.length;J<U;J++){let X=A[J],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();if(s.multiply(Q),a.copy(O.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/Q.x),s.x=a.x*Q.x,O.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/Q.y),s.y=a.y*Q.y,O.mapSize.y=a.y)),O.map===null||B===!0||W===!0){let oe=this.type!==Yn?{minFilter:Ht,magFilter:Ht}:{};O.map!==null&&O.map.dispose(),O.map=new An(s.x,s.y,oe),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let Z=O.getViewportCount();for(let oe=0;oe<Z;oe++){let me=O.getViewport(oe);r.set(a.x*me.x,a.y*me.y,a.x*me.z,a.y*me.w),G.viewport(r),O.updateMatrices(X,oe),n=O.getFrustum(),_(C,k,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===Yn&&w(O,k),O.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(T,S,L)};function w(A,C){let k=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new An(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,k,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,k,p,x,null)}function v(A,C,k,T){let S=null,L=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=k.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let G=S.uuid,B=C.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let J=W[B];J===void 0&&(J=S.clone(),W[B]=J,C.addEventListener("dispose",P)),S=J}if(S.visible=C.visible,S.wireframe=C.wireframe,T===Yn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,k.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=i.properties.get(S);G.light=k}return S}function _(A,C,k,T,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Yn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);let B=e.update(A),W=A.material;if(Array.isArray(W)){let J=B.groups;for(let U=0,X=J.length;U<X;U++){let O=J[U],Q=W[O.materialIndex];if(Q&&Q.visible){let Z=v(A,Q,T,S);A.onBeforeShadow(i,A,C,k,B,Z,O),i.renderBufferDirect(k,null,B,Z,A,O),A.onAfterShadow(i,A,C,k,B,Z,O)}}}else if(W.visible){let J=v(A,W,T,S);A.onBeforeShadow(i,A,C,k,B,J,null),i.renderBufferDirect(k,null,B,J,A,null),A.onAfterShadow(i,A,C,k,B,J,null)}}let G=A.children;for(let B=0,W=G.length;B<W;B++)_(G[B],C,k,T,S)}function P(A){A.target.removeEventListener("dispose",P);for(let k in c){let T=c[k],S=A.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var _0={[sl]:al,[rl]:cl,[ol]:hl,[Es]:ll,[al]:sl,[cl]:rl,[hl]:ol,[ll]:Es};function y0(i,e){function t(){let I=!1,le=new Qe,q=null,$=new Qe(0,0,0,0);return{setMask:function(ue){q!==ue&&!I&&(i.colorMask(ue,ue,ue,ue),q=ue)},setLocked:function(ue){I=ue},setClear:function(ue,he,Ie,St,Nt){Nt===!0&&(ue*=St,he*=St,Ie*=St),le.set(ue,he,Ie,St),$.equals(le)===!1&&(i.clearColor(ue,he,Ie,St),$.copy(le))},reset:function(){I=!1,q=null,$.set(-1,0,0,0)}}}function n(){let I=!1,le=!1,q=null,$=null,ue=null;return{setReversed:function(he){if(le!==he){let Ie=e.get("EXT_clip_control");le?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT);let St=ue;ue=null,this.setClear(St)}le=he},getReversed:function(){return le},setTest:function(he){he?ae(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(he){q!==he&&!I&&(i.depthMask(he),q=he)},setFunc:function(he){if(le&&(he=_0[he]),$!==he){switch(he){case sl:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=he}},setLocked:function(he){I=he},setClear:function(he){ue!==he&&(le&&(he=1-he),i.clearDepth(he),ue=he)},reset:function(){I=!1,q=null,$=null,ue=null,le=!1}}}function s(){let I=!1,le=null,q=null,$=null,ue=null,he=null,Ie=null,St=null,Nt=null;return{setTest:function(nt){I||(nt?ae(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(nt){le!==nt&&!I&&(i.stencilMask(nt),le=nt)},setFunc:function(nt,vn,Hn){(q!==nt||$!==vn||ue!==Hn)&&(i.stencilFunc(nt,vn,Hn),q=nt,$=vn,ue=Hn)},setOp:function(nt,vn,Hn){(he!==nt||Ie!==vn||St!==Hn)&&(i.stencilOp(nt,vn,Hn),he=nt,Ie=vn,St=Hn)},setLocked:function(nt){I=nt},setClear:function(nt){Nt!==nt&&(i.clearStencil(nt),Nt=nt)},reset:function(){I=!1,le=null,q=null,$=null,ue=null,he=null,Ie=null,St=null,Nt=null}}}let a=new t,r=new n,o=new s,l=new WeakMap,c=new WeakMap,d={},h={},u=new WeakMap,p=[],b=null,x=!1,g=null,f=null,w=null,v=null,_=null,P=null,A=null,C=new Ge(0,0,0),k=0,T=!1,S=null,L=null,G=null,B=null,W=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=X>=2);let Q=null,Z={},oe=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),ze=new Qe().fromArray(oe),j=new Qe().fromArray(me);function te(I,le,q,$){let ue=new Uint8Array(4),he=i.createTexture();i.bindTexture(I,he),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<q;Ie++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(le+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return he}let fe={};fe[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),r.setFunc(Es),He(!1),Oe(ph),ae(i.CULL_FACE),F(Fn);function ae(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Me(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function Ee(I,le){return h[I]!==le?(i.bindFramebuffer(I,le),h[I]=le,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=le),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=le),!0):!1}function ke(I,le){let q=p,$=!1;if(I){q=u.get(le),q===void 0&&(q=[],u.set(le,q));let ue=I.textures;if(q.length!==ue.length||q[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ie=ue.length;he<Ie;he++)q[he]=i.COLOR_ATTACHMENT0+he;q.length=ue.length,$=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,$=!0);$&&i.drawBuffers(q)}function tt(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let Ve={[Bi]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};Ve[Fu]=i.MIN,Ve[Ou]=i.MAX;let ut={[Bu]:i.ZERO,[zu]:i.ONE,[Hu]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function F(I,le,q,$,ue,he,Ie,St,Nt,nt){if(I===Fn){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(ae(i.BLEND),x=!0),I!==Du){if(I!==g||nt!==T){if((f!==Bi||_!==Bi)&&(i.blendEquation(i.FUNC_ADD),f=Bi,_=Bi),nt)switch(I){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,v=null,P=null,A=null,C.set(0,0,0),k=0,g=I,T=nt}return}ue=ue||le,he=he||q,Ie=Ie||$,(le!==f||ue!==_)&&(i.blendEquationSeparate(Ve[le],Ve[ue]),f=le,_=ue),(q!==w||$!==v||he!==P||Ie!==A)&&(i.blendFuncSeparate(ut[q],ut[$],ut[he],ut[Ie]),w=q,v=$,P=he,A=Ie),(St.equals(C)===!1||Nt!==k)&&(i.blendColor(St.r,St.g,St.b,Nt),C.copy(St),k=Nt),g=I,T=!1}function Yt(I,le){I.side===Kn?Me(i.CULL_FACE):ae(i.CULL_FACE);let q=I.side===zt;le&&(q=!q),He(q),I.blending===Ss&&I.transparent===!1?F(Fn):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let $=I.stencilWrite;o.setTest($),$&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ot(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(I){S!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),S=I)}function Oe(I){I!==Lu?(ae(i.CULL_FACE),I!==L&&(I===ph?i.cullFace(i.BACK):I===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),L=I}function we(I){I!==G&&(U&&i.lineWidth(I),G=I)}function ot(I,le,q){I?(ae(i.POLYGON_OFFSET_FILL),(B!==le||W!==q)&&(i.polygonOffset(le,q),B=le,W=q)):Me(i.POLYGON_OFFSET_FILL)}function Te(I){I?ae(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function E(I){I===void 0&&(I=i.TEXTURE0+J-1),Q!==I&&(i.activeTexture(I),Q=I)}function y(I,le,q){q===void 0&&(Q===null?q=i.TEXTURE0+J-1:q=Q);let $=Z[q];$===void 0&&($={type:void 0,texture:void 0},Z[q]=$),($.type!==I||$.texture!==le)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(I,le||fe[I]),$.type=I,$.texture=le)}function z(){let I=Z[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(I){ze.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ze.copy(I))}function be(I){j.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),j.copy(I))}function We(I,le){let q=c.get(le);q===void 0&&(q=new WeakMap,c.set(le,q));let $=q.get(I);$===void 0&&($=i.getUniformBlockIndex(le,I.name),q.set(I,$))}function Ne(I,le){let $=c.get(le).get(I);l.get(le)!==$&&(i.uniformBlockBinding(le,$,I.__bindingPointIndex),l.set(le,$))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Q=null,Z={},h={},u=new WeakMap,p=[],b=null,x=!1,g=null,f=null,w=null,v=null,_=null,P=null,A=null,C=new Ge(0,0,0),k=0,T=!1,S=null,L=null,G=null,B=null,W=null,ze.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ae,disable:Me,bindFramebuffer:Ee,drawBuffers:ke,useProgram:tt,setBlending:F,setMaterial:Yt,setFlipSided:He,setCullFace:Oe,setLineWidth:we,setPolygonOffset:ot,setScissorTest:Te,activeTexture:E,bindTexture:y,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:ge,texImage3D:Ae,updateUBOMapping:We,uniformBlockBinding:Ne,texStorage2D:qe,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:ye,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Ce,viewport:be,reset:ct}}function ud(i,e,t,n){let s=S0(n);switch(t){case Pd:return i*e;case kd:return i*e;case Id:return i*e*2;case Kr:return i*e/s.components*s.byteLength;case Rc:return i*e/s.components*s.byteLength;case Dd:return i*e*2/s.components*s.byteLength;case Cc:return i*e*2/s.components*s.byteLength;case Ld:return i*e*3/s.components*s.byteLength;case sn:return i*e*4/s.components*s.byteLength;case Pc:return i*e*4/s.components*s.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case bl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case xl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case br:case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ud:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S0(i){switch(i){case ei:case Ad:return{byteLength:1,components:1};case ga:case Rd:case wa:return{byteLength:2,components:1};case Ec:case Ac:return{byteLength:2,components:4};case Vi:case Tc:case En:return{byteLength:4,components:1};case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function M0(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,d=new WeakMap,h,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(E,y){return p?new OffscreenCanvas(E,y):yr("canvas")}function x(E,y,z){let K=1,ee=Te(E);if((ee.width>z||ee.height>z)&&(K=z/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(K*ee.width),ye=Math.floor(K*ee.height);h===void 0&&(h=b(Y,ye));let ce=y?b(Y,ye):h;return ce.width=Y,ce.height=ye,ce.getContext("2d").drawImage(E,0,0,Y,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+ye+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function g(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,y,z,K,ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=y;if(y===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),y===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),y===i.RGBA){let ye=ee?$r:Xe.getTransfer(K);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=ye===at?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(E,y){let z;return E?y===null||y===Vi||y===Cs?z=i.DEPTH24_STENCIL8:y===En?z=i.DEPTH32F_STENCIL8:y===ga&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Vi||y===Cs?z=i.DEPTH_COMPONENT24:y===En?z=i.DEPTH_COMPONENT32F:y===ga&&(z=i.DEPTH_COMPONENT16),z}function P(E,y){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ht&&E.minFilter!==un?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){let y=E.target;y.removeEventListener("dispose",A),k(y),y.isVideoTexture&&d.delete(y)}function C(E){let y=E.target;y.removeEventListener("dispose",C),S(y)}function k(E){let y=n.get(E);if(y.__webglInit===void 0)return;let z=E.source,K=u.get(z);if(K){let ee=K[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&T(E),Object.keys(K).length===0&&u.delete(z)}n.remove(E)}function T(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let z=E.source,K=u.get(z);delete K[y.__cacheKey],r.memory.textures--}function S(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ee=0;ee<y.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=E.textures;for(let K=0,ee=z.length;K<ee;K++){let Y=n.get(z[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(z[K])}n.remove(E)}let L=0;function G(){L=0}function B(){let E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function W(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function J(E,y){let z=n.get(E);if(E.isVideoTexture&&we(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,E,y);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function U(E,y){let z=n.get(E);if(E.version>0&&z.__version!==E.version){j(z,E,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function X(E,y){let z=n.get(E);if(E.version>0&&z.__version!==E.version){j(z,E,y);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function O(E,y){let z=n.get(E);if(E.version>0&&z.__version!==E.version){te(z,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let Q={[ma]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[fl]:i.MIRRORED_REPEAT},Z={[Ht]:i.NEAREST,[of]:i.NEAREST_MIPMAP_NEAREST,[Ba]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},oe={[df]:i.NEVER,[bf]:i.ALWAYS,[uf]:i.LESS,[Fd]:i.LEQUAL,[ff]:i.EQUAL,[gf]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function me(E,y){if(y.type===En&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===un||y.magFilter===yo||y.magFilter===Ba||y.magFilter===$n||y.minFilter===un||y.minFilter===yo||y.minFilter===Ba||y.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Q[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Q[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Q[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Z[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Z[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,oe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ht||y.minFilter!==Ba&&y.minFilter!==$n||y.type===En&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ze(E,y){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));let K=y.source,ee=u.get(K);ee===void 0&&(ee={},u.set(K,ee));let Y=W(y);if(Y!==E.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,z=!0),ee[Y].usedTimes++;let ye=ee[E.__cacheKey];ye!==void 0&&(ee[E.__cacheKey].usedTimes--,ye.usedTimes===0&&T(y)),E.__cacheKey=Y,E.__webglTexture=ee[Y].texture}return z}function j(E,y,z){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);let ee=ze(E,y),Y=y.source;t.bindTexture(K,E.__webglTexture,i.TEXTURE0+z);let ye=n.get(Y);if(Y.version!==ye.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);let ce=Xe.getPrimaries(Xe.workingColorSpace),pe=y.colorSpace===xi?null:Xe.getPrimaries(y.colorSpace),qe=y.colorSpace===xi||ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ne=x(y.image,!1,s.maxTextureSize);ne=ot(y,ne);let ge=a.convert(y.format,y.colorSpace),Ae=a.convert(y.type),Ce=v(y.internalFormat,ge,Ae,y.colorSpace,y.isVideoTexture);me(K,y);let be,We=y.mipmaps,Ne=y.isVideoTexture!==!0,ct=ye.__version===void 0||ee===!0,I=Y.dataReady,le=P(y,ne);if(y.isDepthTexture)Ce=_(y.format===Ps,y.type),ct&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,Ce,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ne.width,ne.height,0,ge,Ae,null));else if(y.isDataTexture)if(We.length>0){Ne&&ct&&t.texStorage2D(i.TEXTURE_2D,le,Ce,We[0].width,We[0].height);for(let q=0,$=We.length;q<$;q++)be=We[q],Ne?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,ge,Ae,be.data):t.texImage2D(i.TEXTURE_2D,q,Ce,be.width,be.height,0,ge,Ae,be.data);y.generateMipmaps=!1}else Ne?(ct&&t.texStorage2D(i.TEXTURE_2D,le,Ce,ne.width,ne.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,ge,Ae,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,ne.width,ne.height,0,ge,Ae,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ne&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ce,We[0].width,We[0].height,ne.depth);for(let q=0,$=We.length;q<$;q++)if(be=We[q],y.format!==sn)if(ge!==null)if(Ne){if(I)if(y.layerUpdates.size>0){let ue=ud(be.width,be.height,y.format,y.type);for(let he of y.layerUpdates){let Ie=be.data.subarray(he*ue/be.data.BYTES_PER_ELEMENT,(he+1)*ue/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,he,be.width,be.height,1,ge,Ie)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,be.width,be.height,ne.depth,ge,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ce,be.width,be.height,ne.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,be.width,be.height,ne.depth,ge,Ae,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ce,be.width,be.height,ne.depth,0,ge,Ae,be.data)}else{Ne&&ct&&t.texStorage2D(i.TEXTURE_2D,le,Ce,We[0].width,We[0].height);for(let q=0,$=We.length;q<$;q++)be=We[q],y.format!==sn?ge!==null?Ne?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,ge,be.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ce,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,ge,Ae,be.data):t.texImage2D(i.TEXTURE_2D,q,Ce,be.width,be.height,0,ge,Ae,be.data)}else if(y.isDataArrayTexture)if(Ne){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ce,ne.width,ne.height,ne.depth),I)if(y.layerUpdates.size>0){let q=ud(ne.width,ne.height,y.format,y.type);for(let $ of y.layerUpdates){let ue=ne.data.subarray($*q/ne.data.BYTES_PER_ELEMENT,($+1)*q/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ne.width,ne.height,1,ge,Ae,ue)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ae,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ne.width,ne.height,ne.depth,0,ge,Ae,ne.data);else if(y.isData3DTexture)Ne?(ct&&t.texStorage3D(i.TEXTURE_3D,le,Ce,ne.width,ne.height,ne.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ae,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ne.width,ne.height,ne.depth,0,ge,Ae,ne.data);else if(y.isFramebufferTexture){if(ct)if(Ne)t.texStorage2D(i.TEXTURE_2D,le,Ce,ne.width,ne.height);else{let q=ne.width,$=ne.height;for(let ue=0;ue<le;ue++)t.texImage2D(i.TEXTURE_2D,ue,Ce,q,$,0,ge,Ae,null),q>>=1,$>>=1}}else if(We.length>0){if(Ne&&ct){let q=Te(We[0]);t.texStorage2D(i.TEXTURE_2D,le,Ce,q.width,q.height)}for(let q=0,$=We.length;q<$;q++)be=We[q],Ne?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,ge,Ae,be):t.texImage2D(i.TEXTURE_2D,q,Ce,ge,Ae,be);y.generateMipmaps=!1}else if(Ne){if(ct){let q=Te(ne);t.texStorage2D(i.TEXTURE_2D,le,Ce,q.width,q.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ae,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ce,ge,Ae,ne);g(y)&&f(K),ye.__version=Y.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function te(E,y,z){if(y.image.length!==6)return;let K=ze(E,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let Y=n.get(ee);if(ee.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+z);let ye=Xe.getPrimaries(Xe.workingColorSpace),ce=y.colorSpace===xi?null:Xe.getPrimaries(y.colorSpace),pe=y.colorSpace===xi||ye===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let qe=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let $=0;$<6;$++)!qe&&!ne?ge[$]=x(y.image[$],!0,s.maxCubemapSize):ge[$]=ne?y.image[$].image:y.image[$],ge[$]=ot(y,ge[$]);let Ae=ge[0],Ce=a.convert(y.format,y.colorSpace),be=a.convert(y.type),We=v(y.internalFormat,Ce,be,y.colorSpace),Ne=y.isVideoTexture!==!0,ct=Y.__version===void 0||K===!0,I=ee.dataReady,le=P(y,Ae);me(i.TEXTURE_CUBE_MAP,y);let q;if(qe){Ne&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,We,Ae.width,Ae.height);for(let $=0;$<6;$++){q=ge[$].mipmaps;for(let ue=0;ue<q.length;ue++){let he=q[ue];y.format!==sn?Ce!==null?Ne?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,he.width,he.height,Ce,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,We,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,he.width,he.height,Ce,be,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,We,he.width,he.height,0,Ce,be,he.data)}}}else{if(q=y.mipmaps,Ne&&ct){q.length>0&&le++;let $=Te(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,We,$.width,$.height)}for(let $=0;$<6;$++)if(ne){Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ge[$].width,ge[$].height,Ce,be,ge[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,ge[$].width,ge[$].height,0,Ce,be,ge[$].data);for(let ue=0;ue<q.length;ue++){let Ie=q[ue].image[$].image;Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,Ie.width,Ie.height,Ce,be,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,We,Ie.width,Ie.height,0,Ce,be,Ie.data)}}else{Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ce,be,ge[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,Ce,be,ge[$]);for(let ue=0;ue<q.length;ue++){let he=q[ue];Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,Ce,be,he.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,We,Ce,be,he.image[$])}}}g(y)&&f(i.TEXTURE_CUBE_MAP),Y.__version=ee.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function fe(E,y,z,K,ee,Y){let ye=a.convert(z.format,z.colorSpace),ce=a.convert(z.type),pe=v(z.internalFormat,ye,ce,z.colorSpace),qe=n.get(y),ne=n.get(z);if(ne.__renderTarget=y,!qe.__hasExternalTextures){let ge=Math.max(1,y.width>>Y),Ae=Math.max(1,y.height>>Y);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,pe,ge,Ae,y.depth,0,ye,ce,null):t.texImage2D(ee,Y,pe,ge,Ae,0,ye,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Oe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,ne.__webglTexture,0,He(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,ne.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(E,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let K=y.depthTexture,ee=K&&K.isDepthTexture?K.type:null,Y=_(y.stencilBuffer,ee),ye=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=He(y);Oe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Y,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,E)}else{let K=y.textures;for(let ee=0;ee<K.length;ee++){let Y=K[ee],ye=a.convert(Y.format,Y.colorSpace),ce=a.convert(Y.type),pe=v(Y.internalFormat,ye,ce,Y.colorSpace),qe=He(y);z&&Oe(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,pe,y.width,y.height):Oe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,pe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,pe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let ee=K.__webglTexture,Y=He(y);if(y.depthTexture.format===Ms)Oe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(y.depthTexture.format===Ps)Oe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ee(E){let y=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Me(y.__webglFramebuffer,E)}else if(z){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),ae(y.__webglDepthbuffer[K],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ae(y.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(E,y,z){let K=n.get(E);y!==void 0&&fe(K.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ee(E)}function tt(E){let y=E.texture,z=n.get(E),K=n.get(y);E.addEventListener("dispose",C);let ee=E.textures,Y=E.isWebGLCubeRenderTarget===!0,ye=ee.length>1;if(ye||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,r.memory.textures++),Y){z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[ce]=[];for(let pe=0;pe<y.mipmaps.length;pe++)z.__webglFramebuffer[ce][pe]=i.createFramebuffer()}else z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)z.__webglFramebuffer[ce]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ce=0,pe=ee.length;ce<pe;ce++){let qe=n.get(ee[ce]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),r.memory.textures++)}if(E.samples>0&&Oe(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ce=0;ce<ee.length;ce++){let pe=ee[ce];z.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);let qe=a.convert(pe.format,pe.colorSpace),ne=a.convert(pe.type),ge=v(pe.internalFormat,qe,ne,pe.colorSpace,E.isXRRenderTarget===!0),Ae=He(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ge,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,z.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),me(i.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)fe(z.__webglFramebuffer[ce][pe],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else fe(z.__webglFramebuffer[ce],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ce=0,pe=ee.length;ce<pe;ce++){let qe=ee[ce],ne=n.get(qe);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),me(i.TEXTURE_2D,qe),fe(z.__webglFramebuffer,E,qe,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),g(qe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),me(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)fe(z.__webglFramebuffer[pe],E,y,i.COLOR_ATTACHMENT0,ce,pe);else fe(z.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,ce,0);g(y)&&f(ce),t.unbindTexture()}E.depthBuffer&&Ee(E)}function Ve(E){let y=E.textures;for(let z=0,K=y.length;z<K;z++){let ee=y[z];if(g(ee)){let Y=w(E),ye=n.get(ee).__webglTexture;t.bindTexture(Y,ye),f(Y),t.unbindTexture()}}}let ut=[],F=[];function Yt(E){if(E.samples>0){if(Oe(E)===!1){let y=E.textures,z=E.width,K=E.height,ee=i.COLOR_BUFFER_BIT,Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(E),ce=y.length>1;if(ce)for(let pe=0;pe<y.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let pe=0;pe<y.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);let qe=n.get(y[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,ee,i.NEAREST),l===!0&&(ut.length=0,F.length=0,ut.push(i.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ut.push(Y),F.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<y.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);let qe=n.get(y[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function He(E){return Math.min(s.maxSamples,E.samples)}function Oe(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(E){let y=r.render.frame;d.get(E)!==y&&(d.set(E,y),E.update())}function ot(E,y){let z=E.colorSpace,K=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Fs&&z!==xi&&(Xe.getTransfer(z)===at?(K!==sn||ee!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function Te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=J,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=ke,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Oe}function w0(i,e){function t(n,s=xi){let a,r=Xe.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ad)return i.BYTE;if(n===Rd)return i.SHORT;if(n===ga)return i.UNSIGNED_SHORT;if(n===Tc)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===wa)return i.HALF_FLOAT;if(n===Pd)return i.ALPHA;if(n===Ld)return i.RGB;if(n===sn)return i.RGBA;if(n===kd)return i.LUMINANCE;if(n===Id)return i.LUMINANCE_ALPHA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===Kr)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===Dd)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Pc)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(r===at)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===fr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===fr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===bl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===pl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===vl||n===_l)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===xl||n===vl)return r===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===_l)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===Sl||n===Ml||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===kl||n===Il||n===Dl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===yl)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===br||n===Ul||n===Nl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===br)return r===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ud||n===Fl||n===Ol||n===Bl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===br)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ec=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Nn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,b=.005;c.inputState.pinching&&u>p+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},E0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A0=`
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

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Jt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:E0,fragmentShader:A0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends ti{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,b=null,x=new tc,g=t.getContextAttributes(),f=null,w=null,v=[],_=[],P=new se,A=null,C=new Bt;C.viewport=new Qe;let k=new Bt;k.viewport=new Qe;let T=[C,k],S=new ec,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=v[j];return te===void 0&&(te=new ua,v[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=v[j];return te===void 0&&(te=new ua,v[j]=te),te.getGripSpace()},this.getHand=function(j){let te=v[j];return te===void 0&&(te=new ua,v[j]=te),te.getHandSpace()};function B(j){let te=_.indexOf(j.inputSource);if(te===-1)return;let fe=v[te];fe!==void 0&&(fe.update(j.inputSource,j.frame,c||r),fe.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let j=0;j<v.length;j++){let te=_[j];te!==null&&(_[j]=null,v[j].disconnect(te))}L=null,G=null,x.reset(),e.setRenderTarget(f),p=null,u=null,h=null,s=null,w=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new An(p.framebufferWidth,p.framebufferHeight,{format:sn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let te=null,fe=null,ae=null;g.depth&&(ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=g.stencil?Ps:Ms,fe=g.stencil?Cs:Vi);let Me={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:a};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(Me),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new An(u.textureWidth,u.textureHeight,{format:sn,type:ei,depthTexture:new Pr(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(j){for(let te=0;te<j.removed.length;te++){let fe=j.removed[te],ae=_.indexOf(fe);ae>=0&&(_[ae]=null,v[ae].disconnect(fe))}for(let te=0;te<j.added.length;te++){let fe=j.added[te],ae=_.indexOf(fe);if(ae===-1){for(let Ee=0;Ee<v.length;Ee++)if(Ee>=_.length){_.push(fe),ae=Ee;break}else if(_[Ee]===null){_[Ee]=fe,ae=Ee;break}if(ae===-1)break}let Me=v[ae];Me&&Me.connect(fe)}}let U=new R,X=new R;function O(j,te,fe){U.setFromMatrixPosition(te.matrixWorld),X.setFromMatrixPosition(fe.matrixWorld);let ae=U.distanceTo(X),Me=te.projectionMatrix.elements,Ee=fe.projectionMatrix.elements,ke=Me[14]/(Me[10]-1),tt=Me[14]/(Me[10]+1),Ve=(Me[9]+1)/Me[5],ut=(Me[9]-1)/Me[5],F=(Me[8]-1)/Me[0],Yt=(Ee[8]+1)/Ee[0],He=ke*F,Oe=ke*Yt,we=ae/(-F+Yt),ot=we*-F;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ot),j.translateZ(we),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Me[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Te=ke+we,E=tt+we,y=He-ot,z=Oe+(ae-ot),K=Ve*tt/E*Te,ee=ut*tt/E*Te;j.projectionMatrix.makePerspective(y,z,K,ee,Te,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Q(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let te=j.near,fe=j.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(fe=x.depthFar)),S.near=k.near=C.near=te,S.far=k.far=C.far=fe,(L!==S.near||G!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,G=S.far),C.layers.mask=j.layers.mask|2,k.layers.mask=j.layers.mask|4,S.layers.mask=C.layers.mask|k.layers.mask;let ae=j.parent,Me=S.cameras;Q(S,ae);for(let Ee=0;Ee<Me.length;Ee++)Q(Me[Ee],ae);Me.length===2?O(S,C,k):S.projectionMatrix.copy(C.projectionMatrix),Z(j,S,ae)};function Z(j,te,fe){fe===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ba*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let oe=null;function me(j,te){if(d=te.getViewerPose(c||r),b=te,d!==null){let fe=d.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ae=!1;fe.length!==S.cameras.length&&(S.cameras.length=0,ae=!0);for(let Ee=0;Ee<fe.length;Ee++){let ke=fe[Ee],tt=null;if(p!==null)tt=p.getViewport(ke);else{let ut=h.getViewSubImage(u,ke);tt=ut.viewport,Ee===0&&(e.setRenderTargetTextures(w,ut.colorTexture,u.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(w))}let Ve=T[Ee];Ve===void 0&&(Ve=new Bt,Ve.layers.enable(Ee),Ve.viewport=new Qe,T[Ee]=Ve),Ve.matrix.fromArray(ke.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(ke.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(tt.x,tt.y,tt.width,tt.height),Ee===0&&(S.matrix.copy(Ve.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ae===!0&&S.cameras.push(Ve)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")){let Ee=h.getDepthInformation(fe[0]);Ee&&Ee.isValid&&Ee.texture&&x.init(e,Ee,s.renderState)}}for(let fe=0;fe<v.length;fe++){let ae=_[fe],Me=v[fe];ae!==null&&Me!==void 0&&Me.update(ae,te,c||r)}oe&&oe(j,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),b=null}let ze=new Vd;ze.setAnimationLoop(me),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},Fi=new fn,R0=new lt;function C0(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Hd(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,w,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(g,f):f.isMeshToonMaterial?(a(g,f),h(g,f)):f.isMeshPhongMaterial?(a(g,f),d(g,f)):f.isMeshStandardMaterial?(a(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,_)):f.isMeshMatcapMaterial?(a(g,f),b(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),x(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,w,v):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===zt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===zt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let w=e.get(f),v=w.envMap,_=w.envMapRotation;v&&(g.envMap.value=v,Fi.copy(_),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),g.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(Fi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,w,v){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=v*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let w=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P0(i,e,t,n){let s={},a={},r=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,v){let _=v.program;n.uniformBlockBinding(w,_)}function c(w,v){let _=s[w.id];_===void 0&&(b(w),_=d(w),s[w.id]=_,w.addEventListener("dispose",g));let P=v.program;n.updateUBOMapping(w,P);let A=e.render.frame;a[w.id]!==A&&(u(w),a[w.id]=A)}function d(w){let v=h();w.__bindingPointIndex=v;let _=i.createBuffer(),P=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let w=0;w<o;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let v=s[w.id],_=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,C=_.length;A<C;A++){let k=Array.isArray(_[A])?_[A]:[_[A]];for(let T=0,S=k.length;T<S;T++){let L=k[T];if(p(L,A,T,P)===!0){let G=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],W=0;for(let J=0;J<B.length;J++){let U=B[J],X=x(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,G+W,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,W),W+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,v,_,P){let A=w.value,C=v+"_"+_;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{let k=P[C];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return P[C]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function b(w){let v=w.uniforms,_=0,P=16;for(let C=0,k=v.length;C<k;C++){let T=Array.isArray(v[C])?v[C]:[v[C]];for(let S=0,L=T.length;S<L;S++){let G=T[S],B=Array.isArray(G.value)?G.value:[G.value];for(let W=0,J=B.length;W<J;W++){let U=B[W],X=x(U),O=_%P,Q=O%X.boundary,Z=O+Q;_+=Q,Z!==0&&P-Z<X.storage&&(_+=P-Z),G.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=X.storage}}}let A=_%P;return A>0&&(_+=P-A),w.__size=_,w.__cache={},this}function x(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function g(w){let v=w.target;v.removeEventListener("dispose",g);let _=r.indexOf(v.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete a[v.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);r=[],s={},a={}}return{bind:l,update:c,dispose:f}}var Lr=class{constructor(e={}){let{canvas:t=Df(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let b=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,w=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this.toneMapping=_i,this.toneMappingExposure=1;let _=this,P=!1,A=0,C=0,k=null,T=-1,S=null,L=new Qe,G=new Qe,B=null,W=new Ge(0),J=0,U=t.width,X=t.height,O=1,Q=null,Z=null,oe=new Qe(0,0,U,X),me=new Qe(0,0,U,X),ze=!1,j=new va,te=!1,fe=!1,ae=new lt,Me=new lt,Ee=new R,ke=new Qe,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ut(){return k===null?O:1}let F=n;function Yt(M,D){return t.getContext(M,D)}try{let M={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",he,!1),F===null){let D="webgl2";if(F=Yt(D,M),F===null)throw Yt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let He,Oe,we,ot,Te,E,y,z,K,ee,Y,ye,ce,pe,qe,ne,ge,Ae,Ce,be,We,Ne,ct,I;function le(){He=new Xg(F),He.init(),Ne=new w0(F,He),Oe=new zg(F,He,e,Ne),we=new y0(F,He),Oe.reverseDepthBuffer&&u&&we.buffers.depth.setReversed(!0),ot=new Kg(F),Te=new l0,E=new M0(F,He,we,Te,Oe,Ne,ot),y=new Vg(_),z=new qg(_),K=new np(F),ct=new Og(F,K),ee=new jg(F,K,ot,ct),Y=new Jg(F,ee,K,ot),Ce=new $g(F,Oe,E),ne=new Hg(Te),ye=new o0(_,y,z,He,Oe,ct,ne),ce=new C0(_,Te),pe=new h0,qe=new g0(He),Ae=new Fg(_,y,z,we,Y,p,l),ge=new v0(_,Y,Oe),I=new P0(F,ot,Oe,we),be=new Bg(F,He,ot),We=new Yg(F,He,ot),ot.programs=ye.programs,_.capabilities=Oe,_.extensions=He,_.properties=Te,_.renderLists=pe,_.shadowMap=ge,_.state=we,_.info=ot}le();let q=new nc(_,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=He.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=He.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(M){M!==void 0&&(O=M,this.setSize(U,X,!1))},this.getSize=function(M){return M.set(U,X)},this.setSize=function(M,D,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=M,X=D,t.width=Math.floor(M*O),t.height=Math.floor(D*O),H===!0&&(t.style.width=M+"px",t.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(U*O,X*O).floor()},this.setDrawingBufferSize=function(M,D,H){U=M,X=D,O=H,t.width=Math.floor(M*H),t.height=Math.floor(D*H),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(oe)},this.setViewport=function(M,D,H,V){M.isVector4?oe.set(M.x,M.y,M.z,M.w):oe.set(M,D,H,V),we.viewport(L.copy(oe).multiplyScalar(O).round())},this.getScissor=function(M){return M.copy(me)},this.setScissor=function(M,D,H,V){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,D,H,V),we.scissor(G.copy(me).multiplyScalar(O).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(M){we.setScissorTest(ze=M)},this.setOpaqueSort=function(M){Q=M},this.setTransparentSort=function(M){Z=M},this.getClearColor=function(M){return M.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(M=!0,D=!0,H=!0){let V=0;if(M){let N=!1;if(k!==null){let ie=k.texture.format;N=ie===Pc||ie===Cc||ie===Rc}if(N){let ie=k.texture.type,de=ie===ei||ie===Vi||ie===ga||ie===Cs||ie===Ec||ie===Ac,xe=Ae.getClearColor(),ve=Ae.getClearAlpha(),Pe=xe.r,De=xe.g,_e=xe.b;de?(b[0]=Pe,b[1]=De,b[2]=_e,b[3]=ve,F.clearBufferuiv(F.COLOR,0,b)):(x[0]=Pe,x[1]=De,x[2]=_e,x[3]=ve,F.clearBufferiv(F.COLOR,0,x))}else V|=F.COLOR_BUFFER_BIT}D&&(V|=F.DEPTH_BUFFER_BIT),H&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),qe.dispose(),Te.dispose(),y.dispose(),z.dispose(),Y.dispose(),ct.dispose(),I.dispose(),ye.dispose(),q.dispose(),q.removeEventListener("sessionstart",rh),q.removeEventListener("sessionend",oh),Li.stop()};function $(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let M=ot.autoReset,D=ge.enabled,H=ge.autoUpdate,V=ge.needsUpdate,N=ge.type;le(),ot.autoReset=M,ge.enabled=D,ge.autoUpdate=H,ge.needsUpdate=V,ge.type=N}function he(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ie(M){let D=M.target;D.removeEventListener("dispose",Ie),St(D)}function St(M){Nt(M),Te.remove(M)}function Nt(M){let D=Te.get(M).programs;D!==void 0&&(D.forEach(function(H){ye.releaseProgram(H)}),M.isShaderMaterial&&ye.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,H,V,N,ie){D===null&&(D=tt);let de=N.isMesh&&N.matrixWorld.determinant()<0,xe=Ru(M,D,H,V,N);we.setMaterial(V,de);let ve=H.index,Pe=1;if(V.wireframe===!0){if(ve=ee.getWireframeAttribute(H),ve===void 0)return;Pe=2}let De=H.drawRange,_e=H.attributes.position,Ye=De.start*Pe,ht=(De.start+De.count)*Pe;ie!==null&&(Ye=Math.max(Ye,ie.start*Pe),ht=Math.min(ht,(ie.start+ie.count)*Pe)),ve!==null?(Ye=Math.max(Ye,0),ht=Math.min(ht,ve.count)):_e!=null&&(Ye=Math.max(Ye,0),ht=Math.min(ht,_e.count));let ft=ht-Ye;if(ft<0||ft===1/0)return;ct.setup(N,V,xe,H,ve);let Kt,Je=be;if(ve!==null&&(Kt=K.get(ve),Je=We,Je.setIndex(Kt)),N.isMesh)V.wireframe===!0?(we.setLineWidth(V.wireframeLinewidth*ut()),Je.setMode(F.LINES)):Je.setMode(F.TRIANGLES);else if(N.isLine){let Se=V.linewidth;Se===void 0&&(Se=1),we.setLineWidth(Se*ut()),N.isLineSegments?Je.setMode(F.LINES):N.isLineLoop?Je.setMode(F.LINE_LOOP):Je.setMode(F.LINE_STRIP)}else N.isPoints?Je.setMode(F.POINTS):N.isSprite&&Je.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Je.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))Je.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Se=N._multiDrawStarts,Vn=N._multiDrawCounts,Ze=N._multiDrawCount,_n=ve?K.get(ve).bytesPerElement:1,ns=Te.get(V).currentProgram.getUniforms();for(let en=0;en<Ze;en++)ns.setValue(F,"_gl_DrawID",en),Je.render(Se[en]/_n,Vn[en])}else if(N.isInstancedMesh)Je.renderInstances(Ye,ft,N.count);else if(H.isInstancedBufferGeometry){let Se=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Vn=Math.min(H.instanceCount,Se);Je.renderInstances(Ye,ft,Vn)}else Je.render(Ye,ft)};function nt(M,D,H){M.transparent===!0&&M.side===Kn&&M.forceSinglePass===!1?(M.side=zt,M.needsUpdate=!0,Oa(M,D,H),M.side=yi,M.needsUpdate=!0,Oa(M,D,H),M.side=Kn):Oa(M,D,H)}this.compile=function(M,D,H=null){H===null&&(H=M),f=qe.get(H),f.init(D),v.push(f),H.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),M!==H&&M.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let V=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ie=N.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let xe=ie[de];nt(xe,H,N),V.add(xe)}else nt(ie,H,N),V.add(ie)}),v.pop(),f=null,V},this.compileAsync=function(M,D,H=null){let V=this.compile(M,D,H);return new Promise(N=>{function ie(){if(V.forEach(function(de){Te.get(de).currentProgram.isReady()&&V.delete(de)}),V.size===0){N(M);return}setTimeout(ie,10)}He.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let vn=null;function Hn(M){vn&&vn(M)}function rh(){Li.stop()}function oh(){Li.start()}let Li=new Vd;Li.setAnimationLoop(Hn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(M){vn=M,q.setAnimationLoop(M),M===null?Li.stop():Li.start()},q.addEventListener("sessionstart",rh),q.addEventListener("sessionend",oh),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(D),D=q.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,D,k),f=qe.get(M,v.length),f.init(D),v.push(f),Me.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),j.setFromProjectionMatrix(Me),fe=this.localClippingEnabled,te=ne.init(this.clippingPlanes,fe),g=pe.get(M,w.length),g.init(),w.push(g),q.enabled===!0&&q.isPresenting===!0){let ie=_.xr.getDepthSensingMesh();ie!==null&&_o(ie,D,-1/0,_.sortObjects)}_o(M,D,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Q,Z),Ve=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ve&&Ae.addToRenderList(g,M),this.info.render.frame++,te===!0&&ne.beginShadows();let H=f.state.shadowsArray;ge.render(H,M,D),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,N=g.transmissive;if(f.setupLights(),D.isArrayCamera){let ie=D.cameras;if(N.length>0)for(let de=0,xe=ie.length;de<xe;de++){let ve=ie[de];ch(V,N,M,ve)}Ve&&Ae.render(M);for(let de=0,xe=ie.length;de<xe;de++){let ve=ie[de];lh(g,M,ve,ve.viewport)}}else N.length>0&&ch(V,N,M,D),Ve&&Ae.render(M),lh(g,M,D);k!==null&&(E.updateMultisampleRenderTarget(k),E.updateRenderTargetMipmap(k)),M.isScene===!0&&M.onAfterRender(_,M,D),ct.resetDefaultState(),T=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],te===!0&&ne.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function _o(M,D,H,V){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||j.intersectsSprite(M)){V&&ke.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Me);let de=Y.update(M),xe=M.material;xe.visible&&g.push(M,de,xe,H,ke.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||j.intersectsObject(M))){let de=Y.update(M),xe=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ke.copy(M.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ke.copy(de.boundingSphere.center)),ke.applyMatrix4(M.matrixWorld).applyMatrix4(Me)),Array.isArray(xe)){let ve=de.groups;for(let Pe=0,De=ve.length;Pe<De;Pe++){let _e=ve[Pe],Ye=xe[_e.materialIndex];Ye&&Ye.visible&&g.push(M,de,Ye,H,ke.z,_e)}}else xe.visible&&g.push(M,de,xe,H,ke.z,null)}}let ie=M.children;for(let de=0,xe=ie.length;de<xe;de++)_o(ie[de],D,H,V)}function lh(M,D,H,V){let N=M.opaque,ie=M.transmissive,de=M.transparent;f.setupLightsView(H),te===!0&&ne.setGlobalState(_.clippingPlanes,H),V&&we.viewport(L.copy(V)),N.length>0&&Fa(N,D,H),ie.length>0&&Fa(ie,D,H),de.length>0&&Fa(de,D,H),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function ch(M,D,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new An(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?wa:ei,minFilter:$n,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let ie=f.state.transmissionRenderTarget[V.id],de=V.viewport||L;ie.setSize(de.z,de.w);let xe=_.getRenderTarget();_.setRenderTarget(ie),_.getClearColor(W),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),Ve&&Ae.render(H);let ve=_.toneMapping;_.toneMapping=_i;let Pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),te===!0&&ne.setGlobalState(_.clippingPlanes,V),Fa(M,H,V),E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie),He.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let _e=0,Ye=D.length;_e<Ye;_e++){let ht=D[_e],ft=ht.object,Kt=ht.geometry,Je=ht.material,Se=ht.group;if(Je.side===Kn&&ft.layers.test(V.layers)){let Vn=Je.side;Je.side=zt,Je.needsUpdate=!0,hh(ft,H,V,Kt,Je,Se),Je.side=Vn,Je.needsUpdate=!0,De=!0}}De===!0&&(E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie))}_.setRenderTarget(xe),_.setClearColor(W,J),Pe!==void 0&&(V.viewport=Pe),_.toneMapping=ve}function Fa(M,D,H){let V=D.isScene===!0?D.overrideMaterial:null;for(let N=0,ie=M.length;N<ie;N++){let de=M[N],xe=de.object,ve=de.geometry,Pe=V===null?de.material:V,De=de.group;xe.layers.test(H.layers)&&hh(xe,D,H,ve,Pe,De)}}function hh(M,D,H,V,N,ie){M.onBeforeRender(_,D,H,V,N,ie),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(_,D,H,V,M,ie),N.transparent===!0&&N.side===Kn&&N.forceSinglePass===!1?(N.side=zt,N.needsUpdate=!0,_.renderBufferDirect(H,D,V,N,M,ie),N.side=yi,N.needsUpdate=!0,_.renderBufferDirect(H,D,V,N,M,ie),N.side=Kn):_.renderBufferDirect(H,D,V,N,M,ie),M.onAfterRender(_,D,H,V,N,ie)}function Oa(M,D,H){D.isScene!==!0&&(D=tt);let V=Te.get(M),N=f.state.lights,ie=f.state.shadowsArray,de=N.state.version,xe=ye.getParameters(M,N.state,ie,D,H),ve=ye.getProgramCacheKey(xe),Pe=V.programs;V.environment=M.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(M.isMeshStandardMaterial?z:y).get(M.envMap||V.environment),V.envMapRotation=V.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Pe===void 0&&(M.addEventListener("dispose",Ie),Pe=new Map,V.programs=Pe);let De=Pe.get(ve);if(De!==void 0){if(V.currentProgram===De&&V.lightsStateVersion===de)return uh(M,xe),De}else xe.uniforms=ye.getUniforms(M),M.onBeforeCompile(xe,_),De=ye.acquireProgram(xe,ve),Pe.set(ve,De),V.uniforms=xe.uniforms;let _e=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(_e.clippingPlanes=ne.uniform),uh(M,xe),V.needsLights=Pu(M),V.lightsStateVersion=de,V.needsLights&&(_e.ambientLightColor.value=N.state.ambient,_e.lightProbe.value=N.state.probe,_e.directionalLights.value=N.state.directional,_e.directionalLightShadows.value=N.state.directionalShadow,_e.spotLights.value=N.state.spot,_e.spotLightShadows.value=N.state.spotShadow,_e.rectAreaLights.value=N.state.rectArea,_e.ltc_1.value=N.state.rectAreaLTC1,_e.ltc_2.value=N.state.rectAreaLTC2,_e.pointLights.value=N.state.point,_e.pointLightShadows.value=N.state.pointShadow,_e.hemisphereLights.value=N.state.hemi,_e.directionalShadowMap.value=N.state.directionalShadowMap,_e.directionalShadowMatrix.value=N.state.directionalShadowMatrix,_e.spotShadowMap.value=N.state.spotShadowMap,_e.spotLightMatrix.value=N.state.spotLightMatrix,_e.spotLightMap.value=N.state.spotLightMap,_e.pointShadowMap.value=N.state.pointShadowMap,_e.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=De,V.uniformsList=null,De}function dh(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Ts.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function uh(M,D){let H=Te.get(M);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Ru(M,D,H,V,N){D.isScene!==!0&&(D=tt),E.resetTextureUnits();let ie=D.fog,de=V.isMeshStandardMaterial?D.environment:null,xe=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Fs,ve=(V.isMeshStandardMaterial?z:y).get(V.envMap||de),Pe=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,De=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),_e=!!H.morphAttributes.position,Ye=!!H.morphAttributes.normal,ht=!!H.morphAttributes.color,ft=_i;V.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ft=_.toneMapping);let Kt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Je=Kt!==void 0?Kt.length:0,Se=Te.get(V),Vn=f.state.lights;if(te===!0&&(fe===!0||M!==S)){let hn=M===S&&V.id===T;ne.setState(V,M,hn)}let Ze=!1;V.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Vn.state.version||Se.outputColorSpace!==xe||N.isBatchedMesh&&Se.batching===!1||!N.isBatchedMesh&&Se.batching===!0||N.isBatchedMesh&&Se.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Se.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Se.instancing===!1||!N.isInstancedMesh&&Se.instancing===!0||N.isSkinnedMesh&&Se.skinning===!1||!N.isSkinnedMesh&&Se.skinning===!0||N.isInstancedMesh&&Se.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Se.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Se.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Se.instancingMorph===!1&&N.morphTexture!==null||Se.envMap!==ve||V.fog===!0&&Se.fog!==ie||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==ne.numPlanes||Se.numIntersection!==ne.numIntersection)||Se.vertexAlphas!==Pe||Se.vertexTangents!==De||Se.morphTargets!==_e||Se.morphNormals!==Ye||Se.morphColors!==ht||Se.toneMapping!==ft||Se.morphTargetsCount!==Je)&&(Ze=!0):(Ze=!0,Se.__version=V.version);let _n=Se.currentProgram;Ze===!0&&(_n=Oa(V,D,N));let ns=!1,en=!1,Js=!1,pt=_n.getUniforms(),Dn=Se.uniforms;if(we.useProgram(_n.program)&&(ns=!0,en=!0,Js=!0),V.id!==T&&(T=V.id,en=!0),ns||S!==M){we.buffers.depth.getReversed()?(ae.copy(M.projectionMatrix),Nf(ae),Ff(ae),pt.setValue(F,"projectionMatrix",ae)):pt.setValue(F,"projectionMatrix",M.projectionMatrix),pt.setValue(F,"viewMatrix",M.matrixWorldInverse);let hi=pt.map.cameraPosition;hi!==void 0&&hi.setValue(F,Ee.setFromMatrixPosition(M.matrixWorld)),Oe.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,en=!0,Js=!0)}if(N.isSkinnedMesh){pt.setOptional(F,N,"bindMatrix"),pt.setOptional(F,N,"bindMatrixInverse");let hn=N.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),pt.setValue(F,"boneTexture",hn.boneTexture,E))}N.isBatchedMesh&&(pt.setOptional(F,N,"batchingTexture"),pt.setValue(F,"batchingTexture",N._matricesTexture,E),pt.setOptional(F,N,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",N._indirectTexture,E),pt.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",N._colorsTexture,E));let Zs=H.morphAttributes;if((Zs.position!==void 0||Zs.normal!==void 0||Zs.color!==void 0)&&Ce.update(N,H,_n),(en||Se.receiveShadow!==N.receiveShadow)&&(Se.receiveShadow=N.receiveShadow,pt.setValue(F,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Dn.envMap.value=ve,Dn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Dn.envMapIntensity.value=D.environmentIntensity),en&&(pt.setValue(F,"toneMappingExposure",_.toneMappingExposure),Se.needsLights&&Cu(Dn,Js),ie&&V.fog===!0&&ce.refreshFogUniforms(Dn,ie),ce.refreshMaterialUniforms(Dn,V,O,X,f.state.transmissionRenderTarget[M.id]),Ts.upload(F,dh(Se),Dn,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ts.upload(F,dh(Se),Dn,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pt.setValue(F,"center",N.center),pt.setValue(F,"modelViewMatrix",N.modelViewMatrix),pt.setValue(F,"normalMatrix",N.normalMatrix),pt.setValue(F,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let hn=V.uniformsGroups;for(let hi=0,di=hn.length;hi<di;hi++){let fh=hn[hi];I.update(fh,_n),I.bind(fh,_n)}}return _n}function Cu(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Pu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(M,D,H){Te.get(M.texture).__webglTexture=D,Te.get(M.depthTexture).__webglTexture=H;let V=Te.get(M);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,D){let H=Te.get(M);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,H=0){k=M,A=D,C=H;let V=!0,N=null,ie=!1,de=!1;if(M){let ve=Te.get(M);if(ve.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(ve.__webglFramebuffer===void 0)E.setupRenderTarget(M);else if(ve.__hasExternalTextures)E.rebindTextures(M,Te.get(M.texture).__webglTexture,Te.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let _e=M.depthTexture;if(ve.__boundDepthTexture!==_e){if(_e!==null&&Te.has(_e)&&(M.width!==_e.image.width||M.height!==_e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(M)}}let Pe=M.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(de=!0);let De=Te.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[D])?N=De[D][H]:N=De[D],ie=!0):M.samples>0&&E.useMultisampledRTT(M)===!1?N=Te.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?N=De[H]:N=De,L.copy(M.viewport),G.copy(M.scissor),B=M.scissorTest}else L.copy(oe).multiplyScalar(O).floor(),G.copy(me).multiplyScalar(O).floor(),B=ze;if(we.bindFramebuffer(F.FRAMEBUFFER,N)&&V&&we.drawBuffers(M,N),we.viewport(L),we.scissor(G),we.setScissorTest(B),ie){let ve=Te.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ve.__webglTexture,H)}else if(de){let ve=Te.get(M.texture),Pe=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.__webglTexture,H||0,Pe)}T=-1},this.readRenderTargetPixels=function(M,D,H,V,N,ie,de){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){we.bindFramebuffer(F.FRAMEBUFFER,xe);try{let ve=M.texture,Pe=ve.format,De=ve.type;if(!Oe.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-V&&H>=0&&H<=M.height-N&&F.readPixels(D,H,V,N,Ne.convert(Pe),Ne.convert(De),ie)}finally{let ve=k!==null?Te.get(k).__webglFramebuffer:null;we.bindFramebuffer(F.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(M,D,H,V,N,ie,de){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){let ve=M.texture,Pe=ve.format,De=ve.type;if(!Oe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=M.width-V&&H>=0&&H<=M.height-N){we.bindFramebuffer(F.FRAMEBUFFER,xe);let _e=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_e),F.bufferData(F.PIXEL_PACK_BUFFER,ie.byteLength,F.STREAM_READ),F.readPixels(D,H,V,N,Ne.convert(Pe),Ne.convert(De),0);let Ye=k!==null?Te.get(k).__webglFramebuffer:null;we.bindFramebuffer(F.FRAMEBUFFER,Ye);let ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Uf(F,ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_e),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ie),F.deleteBuffer(_e),F.deleteSync(ht),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,D=null,H=0){M.isTexture!==!0&&(la("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,M=arguments[1]);let V=Math.pow(2,-H),N=Math.floor(M.image.width*V),ie=Math.floor(M.image.height*V),de=D!==null?D.x:0,xe=D!==null?D.y:0;E.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,de,xe,N,ie),we.unbindTexture()},this.copyTextureToTexture=function(M,D,H=null,V=null,N=0){M.isTexture!==!0&&(la("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1],D=arguments[2],N=arguments[3]||0,H=null);let ie,de,xe,ve,Pe,De,_e,Ye,ht,ft=M.isCompressedTexture?M.mipmaps[N]:M.image;H!==null?(ie=H.max.x-H.min.x,de=H.max.y-H.min.y,xe=H.isBox3?H.max.z-H.min.z:1,ve=H.min.x,Pe=H.min.y,De=H.isBox3?H.min.z:0):(ie=ft.width,de=ft.height,xe=ft.depth||1,ve=0,Pe=0,De=0),V!==null?(_e=V.x,Ye=V.y,ht=V.z):(_e=0,Ye=0,ht=0);let Kt=Ne.convert(D.format),Je=Ne.convert(D.type),Se;D.isData3DTexture?(E.setTexture3D(D,0),Se=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(E.setTexture2DArray(D,0),Se=F.TEXTURE_2D_ARRAY):(E.setTexture2D(D,0),Se=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let Vn=F.getParameter(F.UNPACK_ROW_LENGTH),Ze=F.getParameter(F.UNPACK_IMAGE_HEIGHT),_n=F.getParameter(F.UNPACK_SKIP_PIXELS),ns=F.getParameter(F.UNPACK_SKIP_ROWS),en=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ft.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,De);let Js=M.isDataArrayTexture||M.isData3DTexture,pt=D.isDataArrayTexture||D.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Dn=Te.get(M),Zs=Te.get(D),hn=Te.get(Dn.__renderTarget),hi=Te.get(Zs.__renderTarget);we.bindFramebuffer(F.READ_FRAMEBUFFER,hn.__webglFramebuffer),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let di=0;di<xe;di++)Js&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(M).__webglTexture,N,De+di),M.isDepthTexture?(pt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(D).__webglTexture,N,ht+di),F.blitFramebuffer(ve,Pe,ie,de,_e,Ye,ie,de,F.DEPTH_BUFFER_BIT,F.NEAREST)):pt?F.copyTexSubImage3D(Se,N,_e,Ye,ht+di,ve,Pe,ie,de):F.copyTexSubImage2D(Se,N,_e,Ye,ht+di,ve,Pe,ie,de);we.bindFramebuffer(F.READ_FRAMEBUFFER,null),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else pt?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Se,N,_e,Ye,ht,ie,de,xe,Kt,Je,ft.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Se,N,_e,Ye,ht,ie,de,xe,Kt,ft.data):F.texSubImage3D(Se,N,_e,Ye,ht,ie,de,xe,Kt,Je,ft):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,_e,Ye,ie,de,Kt,Je,ft.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,_e,Ye,ft.width,ft.height,Kt,ft.data):F.texSubImage2D(F.TEXTURE_2D,N,_e,Ye,ie,de,Kt,Je,ft);F.pixelStorei(F.UNPACK_ROW_LENGTH,Vn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ze),F.pixelStorei(F.UNPACK_SKIP_PIXELS,_n),F.pixelStorei(F.UNPACK_SKIP_ROWS,ns),F.pixelStorei(F.UNPACK_SKIP_IMAGES,en),N===0&&D.generateMipmaps&&F.generateMipmap(Se),we.unbindTexture()},this.copyTextureToTexture3D=function(M,D,H=null,V=null,N=0){return M.isTexture!==!0&&(la("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,M=arguments[2],D=arguments[3],N=arguments[4]||0),la('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,D,H,V,N)},this.initRenderTarget=function(M){Te.get(M).__webglFramebuffer===void 0&&E.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?E.setTextureCube(M,0):M.isData3DTexture?E.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?E.setTexture2DArray(M,0):E.setTexture2D(M,0),we.unbindTexture()},this.resetState=function(){A=0,C=0,k=null,we.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var Us=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new R,rn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),a=it(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_a=class extends ni{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bs,ia=new R,xs=new R,vs=new R,_s=new se,sa=new se,jd=new lt,rr=new R,aa=new R,or=new R,fd=new se,Ko=new se,pd=new se,kr=class extends Vt{constructor(e=new _a){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new Gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wi(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new rn(n,3,0,!1)),bs.setAttribute("uv",new rn(n,2,3,!1))}this.geometry=bs,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),jd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-vs.z);let n=this.material.rotation,s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));let r=this.center;lr(rr.set(-.5,-.5,0),vs,r,xs,s,a),lr(aa.set(.5,-.5,0),vs,r,xs,s,a),lr(or.set(.5,.5,0),vs,r,xs,s,a),fd.set(0,0),Ko.set(1,0),pd.set(1,1);let o=e.ray.intersectTriangle(rr,aa,or,!1,ia);if(o===null&&(lr(aa.set(-.5,.5,0),vs,r,xs,s,a),Ko.set(0,1),o=e.ray.intersectTriangle(rr,or,aa,!1,ia),o===null))return;let l=e.ray.origin.distanceTo(ia);l<e.near||l>e.far||t.push({distance:l,point:ia.clone(),uv:vi.getInterpolation(ia,rr,aa,or,fd,Ko,pd,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function lr(i,e,t,n,s,a){_s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(sa.x=a*_s.x-s*_s.y,sa.y=s*_s.x+a*_s.y):sa.copy(_s),i.copy(e),i.x+=sa.x,i.y+=sa.y,i.applyMatrix4(jd)}var Ir=class extends Jt{constructor(e=null,t=1,n=1,s,a,r,o,l,c=Ht,d=Ht,h,u){super(null,r,o,l,c,d,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ya=class extends ni{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dr=new R,Ur=new R,md=new lt,ra=new Ls,cr=new Si,$o=new R,gd=new R,ic=class extends Vt{constructor(e=new Gt,t=new ya){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Dr.fromBufferAttribute(t,s-1),Ur.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Dr.distanceTo(Ur);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=a,e.ray.intersectsSphere(cr)===!1)return;md.copy(s).invert(),ra.copy(e.ray).applyMatrix4(md);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){let p=Math.max(0,r.start),b=Math.min(d.count,r.start+r.count);for(let x=p,g=b-1;x<g;x+=c){let f=d.getX(x),w=d.getX(x+1),v=hr(this,e,ra,l,f,w);v&&t.push(v)}if(this.isLineLoop){let x=d.getX(b-1),g=d.getX(p),f=hr(this,e,ra,l,x,g);f&&t.push(f)}}else{let p=Math.max(0,r.start),b=Math.min(u.count,r.start+r.count);for(let x=p,g=b-1;x<g;x+=c){let f=hr(this,e,ra,l,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=hr(this,e,ra,l,b-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function hr(i,e,t,n,s,a){let r=i.geometry.attributes.position;if(Dr.fromBufferAttribute(r,s),Ur.fromBufferAttribute(r,a),t.distanceSqToSegment(Dr,Ur,$o,gd)>n)return;$o.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo($o);if(!(l<e.near||l>e.far))return{distance:l,point:gd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var bd=new R,xd=new R,Nr=class extends ic{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)bd.fromBufferAttribute(t,s),xd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(xd);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wi=class extends Jt{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,a=n.length,r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);let d=n[s],u=n[s+1]-d,p=(r-d)/u;return(s+p)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new se:new R);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],a=[],r=[],o=new R,l=new lt;for(let p=0;p<=e;p++){let b=p/e;s[p]=this.getTangentAt(b,new R)}a[0]=new R,r[0]=new R;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let b=Math.acos(Ct(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,b))}r[p].crossVectors(s[p],a[p])}if(t===!0){let p=Math.acos(Ct(a[0].dot(a[e]),-1,1));p/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let b=1;b<=e;b++)a[b].applyMatrix4(l.makeRotationAxis(s[b],p*b)),r[b].crossVectors(s[b],a[b])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Sa=class extends pn{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*h+this.aX,c=u*h+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sc=class extends Sa{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,h){let u=(r-a)/c-(o-a)/(c+d)+(o-r)/d,p=(o-r)/d-(l-r)/(d+h)+(l-o)/h;u*=d,p*=d,s(r,o,u,p)},calc:function(a){let r=a*a,o=r*a;return i+e*a+t*r+n*o}}}var dr=new R,Jo=new Ic,Zo=new Ic,Qo=new Ic,ac=class extends pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%a]:(dr.subVectors(s[0],s[1]).add(s[0]),c=dr);let h=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(dr.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=dr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,b=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p);x<1e-4&&(x=1),b<1e-4&&(b=x),g<1e-4&&(g=x),Jo.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,b,x,g),Zo.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,b,x,g),Qo.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,b,x,g)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Zo.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),Qo.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(Jo.calc(l),Zo.calc(l),Qo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vd(i,e,t,n,s){let a=(n-e)*.5,r=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*i+t}function L0(i,e){let t=1-i;return t*t*e}function k0(i,e){return 2*(1-i)*i*e}function I0(i,e){return i*i*e}function fa(i,e,t,n){return L0(i,e)+k0(i,t)+I0(i,n)}function D0(i,e){let t=1-i;return t*t*t*e}function U0(i,e){let t=1-i;return 3*t*t*i*e}function N0(i,e){return 3*(1-i)*i*i*e}function F0(i,e){return i*i*i*e}function pa(i,e,t,n,s){return D0(i,e)+U0(i,t)+N0(i,n)+F0(i,s)}var Fr=class extends pn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(pa(e,s.x,a.x,r.x,o.x),pa(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends pn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(pa(e,s.x,a.x,r.x,o.x),pa(e,s.y,a.y,r.y,o.y),pa(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends pn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends pn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends pn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(fa(e,s.x,a.x,r.x),fa(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends pn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(fa(e,s.x,a.x,r.x),fa(e,s.y,a.y,r.y),fa(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(vd(o,l.x,c.x,d.x,h.x),vd(o,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},_d=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:ac,CubicBezierCurve:Fr,CubicBezierCurve3:rc,EllipseCurve:Sa,LineCurve:Or,LineCurve3:oc,QuadraticBezierCurve:Br,QuadraticBezierCurve3:lc,SplineCurve:zr}),cc=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _d[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=n){let r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new _d[s.type]().fromJSON(s))}return this}},hc=class extends cc{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Or(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let a=new Br(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){let o=new Fr(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,a,r,o,l),this}absellipse(e,t,n,s,a,r,o,l){let c=new Sa(e,t,n,s,a,r,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dc=class i extends Gt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ct(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],d=1/t,h=new R,u=new se,p=new R,b=new R,x=new R,g=0,f=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:g=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-g,p.z=f*0,b.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(b)}for(let w=0;w<=t;w++){let v=n+w*d*s,_=Math.sin(v),P=Math.cos(v);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*_,h.y=e[A].y,h.z=e[A].x*P,r.push(h.x,h.y,h.z),u.x=w/t,u.y=A/(e.length-1),o.push(u.x,u.y);let C=l[3*A+0]*_,k=l[3*A+1],T=l[3*A+0]*P;c.push(C,k,T)}}for(let w=0;w<t;w++)for(let v=0;v<e.length-1;v++){let _=v+w*e.length,P=_,A=_+e.length,C=_+e.length+1,k=_+1;a.push(P,A,k),a.push(C,k,A)}this.setIndex(a),this.setAttribute("position",new At(r,3)),this.setAttribute("uv",new At(o,2)),this.setAttribute("normal",new At(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Hr=class i extends dc{constructor(e=1,t=1,n=4,s=8){let a=new hc;a.absarc(0,-t/2,e,Math.PI*1.5,0),a.absarc(0,t/2,e,0,Math.PI*.5),super(a.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}};var On=class i extends Gt{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let d=[],h=[],u=[],p=[],b=0,x=[],g=n/2,f=0;w(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(p,2));function w(){let _=new R,P=new R,A=0,C=(t-e)/n;for(let k=0;k<=a;k++){let T=[],S=k/a,L=S*(t-e)+e;for(let G=0;G<=s;G++){let B=G/s,W=B*l+o,J=Math.sin(W),U=Math.cos(W);P.x=L*J,P.y=-S*n+g,P.z=L*U,h.push(P.x,P.y,P.z),_.set(J,C,U).normalize(),u.push(_.x,_.y,_.z),p.push(B,1-S),T.push(b++)}x.push(T)}for(let k=0;k<s;k++)for(let T=0;T<a;T++){let S=x[T][k],L=x[T+1][k],G=x[T+1][k+1],B=x[T][k+1];(e>0||T!==0)&&(d.push(S,L,B),A+=3),(t>0||T!==a-1)&&(d.push(L,G,B),A+=3)}c.addGroup(f,A,0),f+=A}function v(_){let P=b,A=new se,C=new R,k=0,T=_===!0?e:t,S=_===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),b++;let L=b;for(let G=0;G<=s;G++){let W=G/s*l+o,J=Math.cos(W),U=Math.sin(W);C.x=T*U,C.y=g*S,C.z=T*J,h.push(C.x,C.y,C.z),u.push(0,S,0),A.x=J*.5+.5,A.y=U*.5*S+.5,p.push(A.x,A.y),b++}for(let G=0;G<s;G++){let B=P+G,W=L+G;_===!0?d.push(W,W+1,B):d.push(W+1,W,B),k+=3}c.addGroup(f,k,_===!0?1:2),f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vr=class i extends Gt{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);let r=[],o=[],l=[],c=[],d=new R,h=new R,u=new R;for(let p=0;p<=n;p++)for(let b=0;b<=s;b++){let x=b/s*a,g=p/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(b/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let b=1;b<=s;b++){let x=(s+1)*p+b-1,g=(s+1)*(p-1)+b-1,f=(s+1)*(p-1)+b,w=(s+1)*p+b;r.push(x,g,w),r.push(g,f,w)}this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ti=class extends ni{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nd,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ur(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function O0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case xh:a=e,o=2*t-n;break;case vh:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:r=e,l=2*n-t;break;case vh:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*d,this._offsetNext=r*d}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,b=(n-t)/(s-t),x=b*b,g=x*b,f=-u*g+2*u*x-u*b,w=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*b+1,v=(-1-p)*g+(1.5+p)*x+.5*b,_=p*g-p*x;for(let P=0;P!==o;++P)a[P]=f*r[d+P]+w*r[c+P]+v*r[l+P]+_*r[h+P];return a}},fc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)a[u]=r[c+u]*h+r[l+u]*d;return a}},pc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case zl:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&O0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let b=0;b!==n;++b){let x=t[h+b];if(x!==t[u+b]||x!==t[p+b]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*n,u=r*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=zl;var qi=class extends Rn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=vr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Rn{};mc.prototype.ValueTypeName="color";var gc=class extends Rn{};gc.prototype.ValueTypeName="number";var bc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)an.slerpFlat(a,0,r,c-o,r,c,l);return a}},Gr=class extends Rn{InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=vr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Rn{};xc.prototype.ValueTypeName="vector";var vc=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],b=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return b}return null}}},B0=new vc,_c=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var el=new lt,yd=new R,Sd=new R,qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),el.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(el),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Md=new lt,oa=new R,tl=new R,yc=class extends qr{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),oa.setFromMatrixPosition(e.matrixWorld),n.position.copy(oa),tl.copy(n.position),tl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tl),n.updateMatrixWorld(),s.makeTranslation(-oa.x,-oa.y,-oa.z),Md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Md)}},Xr=class extends Wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Sc=class extends qr{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Sc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dc="\\[\\]\\.:\\/",z0=new RegExp("["+Dc+"]","g"),Uc="[^"+Dc+"]",H0="[^"+Dc.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",Uc),G0=/(WCOD+)?/.source.replace("WCOD",H0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),X0=new RegExp("^"+V0+G0+W0+q0+"$"),j0=["material","materials","bones","map"],Mc=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);j0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Mc;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);var Ma=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var jr=class extends ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Kd={type:"change"},Fc={type:"start"},Jd={type:"end"},Zr=new Ls,$d=new wn,Y0=Math.cos(70*Od.DEG2RAD),kt=new R,Qt=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nc=1e-6,Qr=class extends jr{constructor(e,t=null){super(e,t),this.state=rt.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yi.ROTATE,MIDDLE:Yi.DOLLY,RIGHT:Yi.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new an,this._lastTargetPosition=new R,this._quat=new an().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ma,this._sphericalDelta=new Ma,this._scale=1,this._panOffset=new R,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new R,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$0.bind(this),this._onPointerDown=K0.bind(this),this._onPointerUp=J0.bind(this),this._onContextMenu=sx.bind(this),this._onMouseWheel=ex.bind(this),this._onKeyDown=tx.bind(this),this._onTouchStart=nx.bind(this),this._onTouchMove=ix.bind(this),this._onMouseDown=Z0.bind(this),this._onMouseMove=Q0.bind(this),this._interceptControlDown=ax.bind(this),this._interceptControlUp=rx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kd),this.update(),this.state=rt.NONE}update(e=null){let t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Qt:n>Math.PI&&(n-=Qt),s<-Math.PI?s+=Qt:s>Math.PI&&(s-=Qt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=kt.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Zr.origin.copy(this.object.position),Zr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zr.direction))<Y0?this.object.lookAt(this.target):($d.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zr.intersectPlane($d,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Nc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nc||this._lastTargetPosition.distanceToSquared(this.target)>Nc?(this.dispatchEvent(Kd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Qt/60*this.autoRotateSpeed*e:Qt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;kt.copy(s).sub(this.target);let a=kt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,a=t-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function K0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function $0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function J0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jd),this.state=rt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Z0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=rt.DOLLY;break;case Yi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rt.ROTATE}break;case Yi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Fc)}function Q0(i){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ex(i){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(i.preventDefault(),this.dispatchEvent(Fc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jd))}function tx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function nx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=rt.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=rt.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Fc)}function ix(i){switch(this._trackPointer(i),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=rt.NONE}}function sx(i){this.enabled!==!1&&i.preventDefault()}function ax(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var eo=class extends Us{constructor(){super();let e=new ii;e.deleteAttribute("uv");let t=new Ti({side:zt}),n=new Ti,s=new Xr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new et(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new et(e,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let o=new et(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new et(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new et(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let d=new et(e,n);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let h=new et(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let u=new et(e,Bs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new et(e,Bs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let b=new et(e,Bs(17));b.position.set(14.904,12.198,-1.832),b.scale.set(.15,4.265,6.331),this.add(b);let x=new et(e,Bs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new et(e,Bs(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let f=new et(e,Bs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Bs(i){let e=new Mi;return e.color.setScalar(i),e}var Ta={naruse:["Naruse et al. 2023, J Appl Physiol","Muscle-by-muscle ageing review (about age 25 to 75)","https://pmc.ncbi.nlm.nih.gov/articles/PMC10069966/"],good:["Goodpaster et al. 2006, Health ABC study","Strength falls about 3 times faster than muscle size","https://pubmed.ncbi.nlm.nih.gov/17077199/"],jans:["Janssen et al. 2000, J Appl Physiol","MRI of 468 men and women: sex differences in muscle","https://pubmed.ncbi.nlm.nih.gov/10904038/"],abe:["Abe et al. 2011, J Sports Sci Med","1,507 Japanese adults: thigh and abdominal muscles shrink most","https://jssm.org/10-1-145.p_d_f"],fia90:["Fiatarone et al. 1990, JAMA","Strength training at age 90","https://pubmed.ncbi.nlm.nih.gov/2342214/"],fia94:["Fiatarone et al. 1994, NEJM","100 nursing-home residents, mean age 87","https://pubmed.ncbi.nlm.nih.gov/8190152/"],marz:["Marzuca-Nassr et al. 2024, Int J Sport Nutr Exerc Metab","Muscle growth above age 85","https://doi.org/10.1123/ijsnem.2023-0087"],lift:["Watson et al. 2018, LIFTMOR trial, J Bone Miner Res","Supervised heavy training and bone density","https://pubmed.ncbi.nlm.nih.gov/28975661/"],lift2:["Watson et al. 2019, LIFTMOR posture results","Upper-back curve improved, no added spine fracture risk seen","https://pubmed.ncbi.nlm.nih.gov/30612163/"],sheaf:["Katzman et al. 2017, SHEAF trial, Osteoporos Int","Spine strengthening reduced stooping (age 60 to 88)","https://pmc.ncbi.nlm.nih.gov/articles/PMC5873977"],hides:["Hides et al. 1996, Spine","Multifidus does not recover by itself after back pain","https://pubmed.ncbi.nlm.nih.gov/8979323/"],dls1:["Paraspinal muscle and degenerative scoliosis, 2020","Uneven multifidus linked with a larger spine curve","https://pmc.ncbi.nlm.nih.gov/articles/PMC7271738"],dls2:["Adult degenerative scoliosis, J Clin Med 2025","Discs and nerve openings worse on the hollow side","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12525163/"],most:["Multicenter Osteoarthritis Study 2023","Side-hip weakness and knee pain","https://pubmed.ncbi.nlm.nih.gov/37221156/"],hipmri:["Hip abductor strength and knee MRI, 2 years","Stronger side hips, better knee outcomes","https://pmc.ncbi.nlm.nih.gov/articles/PMC6536333"],hipstr:["Hip strengthening trial in knee arthritis, 2010","Pain and function improved; knee load did not","https://pubmed.ncbi.nlm.nih.gov/20378679/"],fhp:["Fern\xE1ndez-de-las-Pe\xF1as et al. 2006, Cephalalgia","Forward head posture and chronic tension headache","https://pubmed.ncbi.nlm.nih.gov/16472338/"],trp:["Fern\xE1ndez-de-las-Pe\xF1as et al. 2007, Headache","Trigger points in trapezius and headache","https://pubmed.ncbi.nlm.nih.gov/17501847/"],stiff:["Opara & Kozinc 2023, systematic review","Which neck muscles are stiffer in chronic neck pain","https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2023.1172514"],nvis:["Neck pain and visual complaints, Man Ther 2014","Visual symptoms are more common with neck pain","https://pubmed.ncbi.nlm.nih.gov/24521926/"],tthex:["Strength exercise for tension headache, 2023 trial","12-week programme","https://pubmed.ncbi.nlm.nih.gov/37789886/"],nma:["Exercise for sarcopenia, network meta-analysis 2023","Resistance exercise, alone or combined, ranked best","https://pubmed.ncbi.nlm.nih.gov/37057640/"],nma2:["Exercise in sarcopenia, meta-analysis 2022","Aerobic exercise alone did not raise strength","https://pmc.ncbi.nlm.nih.gov/articles/PMC9266336"],vest:["Snow et al. 2000, 5-year weighted-vest study","Hip bone held steady in exercisers","https://pubmed.ncbi.nlm.nih.gov/10995045/"],swim:["Swimming and cycling and bone density, review","No positive effect on bone density","https://scielo.br/j/rbr/a/793hwydLhwdGN9H9pTMCHxt/?lang=en"],yish:["Yishun Study, Singapore (JAMDA 2021)","Sarcopenia in Singapore adults","https://pubmed.ncbi.nlm.nih.gov/32693999/"],shld:["SHIELD study, Singapore 2019","Low muscle mass at age 65 and above","https://pmc.ncbi.nlm.nih.gov/articles/PMC6785067"],hpb:["Health Promotion Board, Singapore Physical Activity Guidelines","Strength and balance at least 3 days a week for older adults","https://hpb.gov.sg/newsroom/singapore-s-physical-activity-guidelines-revised-to-tackle-sedentarism-and-promote-variation-in-physical-activity"],hhub:["HealthHub Singapore, Healthy Ageing exercises","Free guided exercises for seniors","https://www.healthhub.sg/programmes/AAP/easy-exercises"],fast:["HealthHub Singapore, Stroke F.A.S.T.","Face, Arm, Speech, Time to call 995","https://www.healthhub.sg/programmes/stroke"],sgback:["SingHealth, low back pain","Warning signs and care","https://www.singhealth.com.sg/symptoms-treatments/low-back-pain-spinal-care"],sgsci:["HealthXchange (SingHealth), sciatica","Buttock and leg pain from an irritated nerve","https://www.healthxchange.sg:443/syndication/Pages/sciatica-back-pain.aspx"]},Zd={uptrap:["Lifts and steadies the shoulders and neck.","It usually gets tight and overworked rather than small."],lotrap:["Pulls the shoulder blades back and down.","Shoulders round forward and the neck works harder."],rhomb:["Holds the shoulder blades close to the spine.","Shoulder blades drift apart and the upper back rounds."],levscap:["Lifts the shoulder blade and turns the neck.","Tightens when the head sits forward."],scm:["Turns and bends the head.","Tightens when deep neck muscles are weak."],scal:["Bends the neck and lifts the top ribs to breathe.","Tightness can crowd the nerves to the arm."],dnf:["Keeps the chin tucked and the head balanced.","The head slides forward."],subocc:["Fine control of the head on the neck.","Tightens to keep the eyes level when the head is forward."],neckext:["Holds the head up.","Tires easily, so the head drops by evening."],hyoid:["Moves the tongue bone and voice box for swallowing.","Swallowing and speech become less strong."],deltant:["Raises the arm forward.","Reaching a shelf becomes hard."],deltmid:["Raises the arm sideways.","Putting on a shirt becomes hard."],deltpost:["Pulls the arm back.","Shoulders roll forward."],cuff:["Centres the ball in the shoulder socket.","The shoulder pinches when the arm is raised."],pecmaj:["Pushes and hugs.","Often tight as well as weak, pulling shoulders forward."],pecmin:["Tilts the shoulder blade forward.","Tightness rounds the shoulders."],serratus:["Holds the shoulder blade flat on the ribs.","The shoulder blade sticks out like a wing."],lats:["Pulls the arm down and back.","Pulling up from a chair or bath is harder."],biceps:["Bends the elbow and lifts loads.","Carrying groceries is harder."],triceps:["Straightens the elbow and pushes.","Pushing up from a chair is harder."],faflex:["Grips and curls the fingers.","Jars, keys and handrails become difficult."],faext:["Lifts the wrist and opens the hand.","Grip weakens because the wrist cannot stay steady."],hand:["Fine finger and thumb control.","Buttons and chopsticks become difficult."],erthor:["Keeps the upper back straight.","The upper back rounds into a stoop."],erlum:["Keeps the lower back upright.","The back tires when standing or washing dishes."],multif:["Steadies each spinal joint.","Spinal joints lose fine control and back pain returns more often."],ql:["Links ribs to pelvis and keeps the waist level.","One-sided tightness hikes the hip."],serpost:["Helps rib movement.","Little everyday effect."],interc:["Moves the ribs to breathe.","Breaths become shallower."],diaph:["Main muscle of breathing.","Less reserve when climbing stairs."],rectab:["Curls the trunk and helps you sit up.","Getting out of bed is harder."],obliq:["Turns and bends the trunk.","Turning and catching a stumble is slower."],tra:["Acts like a natural corset.","Less support for the lower back."],pelvic:["Holds up the bladder and bowel.","Leaks when coughing or rushing to the toilet."],iliopsoas:["Lifts the knee and steadies the lower back.","Steps get shorter. Long sitting also makes it tight."],glmax:["Stands you up and climbs stairs.","Rising from a chair needs the hands."],glmed:["Keeps the pelvis level on one leg.","The hips sway and balance worsens."],tfl:["Steadies the outer hip and knee.","Tightens when the side hip is weak."],piri:["Turns the hip out.","Tightness can irritate the sciatic nerve."],quadrf:["Kicks and lifts the thigh.","One of the fastest muscles to shrink."],vasti:["Straightens the knee and controls sitting down.","Knees give way and stairs feel unsafe."],sart:["Crosses the legs and steadies the inner knee.","Less inner-knee control."],hams:["Bends the knee and brakes each step.","Shorter steps and less push-off."],adduct:["Pulls the legs together.","Side-steps are less stable."],gastroc:["Pushes off when walking.","Walking slows."],soleus:["Holds you upright all day.","The most age-resistant leg muscle measured."],tibant:["Lifts the toes.","Toes catch on kerbs and mats: a trip risk."],tibpost:["Holds up the foot arch.","The arch flattens."],fibul:["Stops the ankle rolling.","Ankle sprains happen more easily."],foot:["Grips the ground.","Balance suffers."],jaw:["Chews.","Tougher food is avoided, including protein."],face:["Facial expression.","Not modelled."]};var gt={multif:{name:"Deep lower-back weakness",side:1,alias:["erlum","ql"],steps:[["The deep stabiliser switches off","The multifidus beside the spine shrinks and fills with fat on one side. In people with first-time one-sided back pain, it did not recover by itself.","m",["hides"],"Weeks 0\u20134",{multifS:[.55,0]},{},{lowbackS:.3},{}],["Bigger muscles clench to protect","The longer back muscle and waist muscle on that side tighten and bulge to guard the joint. This is the hard rope you can feel beside the spine.","m",["hides"],"Weeks 2\u201312",{erlumS:[.95,.9],qlS:[.9,.85]},{lat:5},{lowbackS:.6},{}],["The spine leans and curves","Uneven pull lets the trunk lean to that side. In older adults, uneven deep-muscle loss goes together with larger degenerative curves. Which one comes first is still debated.","m",["dls1","dls2"],"Months 3\u201324",{multifS:[.42,0],erlumS:[.85,1],qlS:[.82,1],erthorO:[.85,.6]},{lat:15,shift:2.2,shO:5},{lowbackS:.75},{}],["The nerve opening narrows","On the hollow side the disc and nerve opening become tighter. An irritated root can send pain, tingling or numbness down the leg.","m",["dls2","sgsci"],"Years 1\u20135",{piriS:[.9,.6]},{lat:19,shift:3},{lowbackS:.8,foramenS:.9,buttS:.5,calfS:.35},{sciaticS:1}],["Buttock and leg muscles weaken","Pain and poor nerve signals mean the leg is used less, so the buttock, thigh and calf on that side shrink.","m",["naruse","sgsci"],"Years 1\u20135",{glmaxS:[.62,0],glmedS:[.6,0],hamsS:[.72,.4],gastrocS:[.72,.3],vastiS:[.75,0]},{lat:20,shift:3.6,pobl:4},{buttS:.6,calfS:.5},{sciaticS:1}],["Weight shifts and the knee complains","More body weight passes through one leg. With weak hip and thigh muscles, the knee can become sore, swollen and stiff.","l",["most","hipmri"],"Years 2\u201310",{tflS:[.9,.7],vastiS:[.66,0],glmedO:[.85,.2]},{lat:22,shift:4.2,pobl:6,valgS:6,kneeS:10},{kneeS:.85,hipS:.4},{sciaticS:.9}]],fix:{release:["erlum","ql","piri"],train:["multif","glmed","glmax","tra","vasti"],keep:.35,ex:["Hip hinge practice","Bird-dog","Side plank from the knees","Sit to stand","Suitcase carry, both sides"]}},glmed:{name:"Side-hip weakness",side:1,alias:["tfl"],steps:[["The side hip shrinks","The gluteus medius holds the pelvis level each time you stand on one leg. Sitting a lot lets it fade.","m",["hipmri"],"Months 0\u20136",{glmedS:[.55,0]},{},{},{}],["The pelvis drops","With each step the other side of the pelvis dips, and the trunk leans over to help.","m",["most"],"Months 3\u201312",{glmedS:[.48,0]},{pobl:8,lat:5,shift:1.8},{hipS:.35},{}],["The outer thigh strap tightens","The tensor fasciae latae takes over and pulls on the iliotibial band. The waist on the other side tightens too.","l",[],"Months 6\u201318",{tflS:[1,1],qlO:[.95,.85]},{pobl:9,lat:7,valgS:5},{hipS:.6},{}],["The knee turns inwards","Poor hip control changes how load passes through the knee. Weak side hips were linked with worsening knee pain in some women.","m",["most","hipstr"],"Years 1\u20135",{vastiS:[.75,0],piriS:[.95,.6]},{valgS:10,kneeS:6},{kneeinS:.8,hipS:.6},{}],["Balance fails","One-leg standing time drops and side-steps are slow, so a stumble becomes a fall.","m",["hpb"],"Years 1\u201310",{footS:[.75,0],glmaxS:[.75,0]},{pobl:10,valgS:12,archS:.5},{kneeinS:.85,lowbackO:.4},{}]],fix:{release:["tfl","ql"],train:["glmed","glmax","vasti","foot"],keep:.12,ex:["Side leg raise","Clamshell","Side-step with band","Single-leg stand at a counter","Step-ups"]}},glmax:{name:"Buttock weakness",side:1,alias:["piri"],steps:[["The main buttock muscle fades","Long hours of sitting give the gluteus maximus almost no work.","l",[],"Months 0\u20136",{glmaxS:[.55,0]},{},{},{}],["Lower back and hamstring take over","To stand up, the lower back and back-of-thigh muscles pull harder. They feel tight and look braced.","l",[],"Months 2\u201312",{erlumS:[.98,.85],hamsS:[.95,.8]},{ptilt:7,lord:6},{lowbackS:.5},{}],["Deep buttock muscles clamp","The piriformis works overtime. In some people it irritates the sciatic nerve beside it.","l",["sgsci"],"Months 3\u201318",{piriS:[1,1]},{ptilt:8,lord:7},{buttS:.8,lowbackS:.55},{sciaticS:.7}],["Rising from a chair needs hands","Without hip power, the knees do more of the lifting and get sore.","m",["naruse"],"Years 1\u20135",{vastiS:[.75,.3]},{kneeS:12,ptilt:6},{kneeS:.65,buttS:.6},{sciaticS:.6}]],fix:{release:["piri","hams","erlum"],train:["glmax","glmed","tra","vasti"],keep:.1,ex:["Glute bridge","Sit to stand","Hip hinge with weight","Standing hip extension","Step-ups"]}},vasti:{name:"Thigh weakness",side:1,alias:["quadrf","sart"],steps:[["The front thigh shrinks first","The quadriceps lose about a quarter of their size between 25 and 75, and the rectus femoris about a third. Strength falls faster still.","s",["naruse","good"],"Years",{vastiS:[.6,0],quadrfS:[.52,0]},{},{},{}],["The knee stays slightly bent","A weak thigh cannot lock the knee, so you stand and walk a little crouched.","m",["naruse"],"Months 6\u201324",{},{kneeS:14},{kneeS:.4},{}],["Hamstring and calf tighten","They hold the bent position all day and slowly stiffen.","l",[],"Months 6\u201324",{hamsS:[.92,.9],gastrocS:[.92,.7]},{kneeS:18},{kneeS:.6},{}],["The knee joint gets sore","Less muscle to absorb each step means more stress on the joint. Swelling then switches the thigh off further.","m",["hipmri"],"Years 1\u20135",{vastiS:[.48,0]},{kneeS:22,valgS:5},{kneeS:.95},{}],["The other leg and back overwork","You lean on the good leg. That hip and the lower back begin to ache.","l",[],"Years 1\u20135",{glmedO:[.9,.7],erlumO:[.9,.8],vastiO:[.85,.4]},{kneeS:24,shift:-3,lat:-6},{kneeS:.95,hipO:.5,lowbackO:.5},{}]],fix:{release:["hams","gastroc"],train:["vasti","quadrf","glmax","hams"],keep:.12,ex:["Seated knee extension","Sit to stand","Leg press","Step-ups","Slow stair descent"]}},hams:{name:"Hamstring tightness and weakness",side:1,alias:[],steps:[["Short and weak from sitting","The back of the thigh loses size and also stays shortened in a chair.","m",["naruse"],"Months 0\u201312",{hamsS:[.72,.7]},{},{},{}],["The pelvis tucks under","A tight hamstring pulls the sitting bones down, and the lower back flattens.","l",[],"Months 3\u201312",{hamsS:[.7,1]},{ptilt:-9,lord:-14},{lowbackS:.4},{}],["The lower back rounds and strains","Bending now comes from the back instead of the hips.","l",[],"Months 6\u201324",{erlumS:[.85,.8],multifS:[.75,0]},{lord:-18,kyph:8},{lowbackS:.75},{}],["Steps get shorter","Less swing and less braking make walking slower and less steady.","l",[],"Years 1\u20133",{glmaxS:[.78,0],gastrocS:[.85,.5]},{kneeS:12,kyph:10},{lowbackS:.75,kneeS:.4},{}]],fix:{release:["hams","erlum"],train:["hams","glmax","multif","tra"],keep:.08,ex:["Hamstring stretch, seated","Hip hinge","Glute bridge","Heel slides","Romanian deadlift, light"]}},gastroc:{name:"Calf weakness and tightness",side:1,alias:["soleus"],steps:[["The calf thins","The gastrocnemius shrinks much faster than the soleus beneath it. The loss measured in women was about twice that in men.","m",["naruse"],"Years",{gastrocS:[.62,.3],soleusS:[.85,0]},{},{},{}],["What remains tightens","The shorter calf limits how far the ankle bends.","l",[],"Months 6\u201318",{gastrocS:[.6,.95],soleusS:[.85,.6]},{},{calfS:.5},{}],["The heel and arch take the strain","With a stiff ankle, the foot rolls inwards and the sole tissue is pulled.","l",[],"Months 6\u201324",{footS:[.8,.7],tibpostS:[.8,.4]},{archS:.8},{heelS:.8},{}],["Weak push-off slows walking","Steps shorten and the hip flexors pull the leg through instead.","m",["naruse"],"Years 1\u20135",{iliopsoasS:[.95,.8],glmaxS:[.8,0]},{archS:.9,kneeS:8,ptilt:5},{heelS:.7,hipgroinS:.4},{}]],fix:{release:["gastroc","soleus","foot"],train:["gastroc","soleus","tibpost","foot"],keep:.12,ex:["Calf stretch at the wall","Heel raises, two feet","Heel raises, one foot","Short-foot exercise","Brisk walking"]}},tibant:{name:"Shin weakness and trips",side:1,alias:["fibul"],steps:[["The toe lifter weakens","The shin muscle lifts the toes clear of the ground at every step.","m",["naruse"],"Years",{tibantS:[.55,0]},{},{},{}],["Toes hang low","Clearance drops to almost nothing. Mats, kerbs and slippers become hazards.","m",[],"Months 6\u201324",{gastrocS:[.95,.8]},{dropS:14},{shinS:.4},{}],["Hip hitching to clear the foot","The hip flexor and waist lift the whole leg instead, and become tight.","l",[],"Months 6\u201324",{iliopsoasS:[1,.85],qlS:[1,.8]},{dropS:16,pobl:-6,lat:4},{hipgroinS:.5,lowbackS:.4},{}],["A trip becomes a fall","Weak ankles also react slowly. A sudden or one-sided foot drop needs a doctor, because a nerve may be involved.","m",["hpb"],"Any time",{fibulS:[.65,0],glmedS:[.75,0]},{dropS:18,pobl:-7},{ankleS:.7,hipS:.4},{sciaticS:.35}]],fix:{release:["gastroc","iliopsoas","ql"],train:["tibant","fibul","glmed"],keep:.08,ex:["Toe raises, seated","Toe raises, standing","Heel walking by a rail","Ankle band work","Obstacle stepping"]}},tibpost:{name:"Fallen arch",side:1,alias:["foot"],steps:[["Arch support fades","The tibialis posterior and small foot muscles hold up the arch.","l",[],"Years",{tibpostS:[.6,.2],footS:[.6,0]},{archS:.4},{archS:.3},{}],["The arch flattens","The heel tips outwards and the foot looks longer.","m",[],"Months 6\u201324",{fibulS:[.95,.8]},{archS:1},{archS:.8},{}],["The shin and knee follow inwards","The leg bones rotate in, and the inner knee is loaded.","l",[],"Years 1\u20133",{tflS:[.95,.7]},{archS:1,valgS:9},{archS:.7,kneeinS:.65},{}],["The hip and back adapt","The leg acts a little shorter, so the pelvis tips and one side of the lower back tightens.","l",[],"Years 2\u20135",{glmedS:[.75,0],qlS:[.95,.8]},{archS:1,valgS:11,pobl:-5,lat:5},{kneeinS:.65,lowbackS:.5},{}]],fix:{release:["fibul","tfl","ql"],train:["tibpost","foot","glmed","soleus"],keep:.3,ex:["Short-foot exercise","Towel scrunches","Heel raises with ball squeeze","Side leg raise","Supportive footwear"]}},iliopsoas:{name:"Tight hip flexors",side:1,alias:[],steps:[["Sitting shortens the front of the hip","The iliopsoas shrinks with age and, in a chair, also stays short.","m",["naruse"],"Months 0\u201312",{iliopsoasS:[.75,.9],quadrfS:[.85,.6]},{},{hipgroinS:.3},{}],["The pelvis tips forward","The tight muscle pulls the lower spine forward and deepens its curve.","l",[],"Months 3\u201312",{iliopsoasS:[.72,1]},{ptilt:11,lord:14},{hipgroinS:.5},{}],["The buttock and tummy switch off","They are stretched long and work less.","l",[],"Months 3\u201318",{glmaxS:[.68,0],rectabS:[.72,0],rectabO:[.75,0],traS:[.72,0]},{ptilt:13,lord:17},{},{}],["The lower back is squeezed","Back muscles bunch up and the small spinal joints ache, mostly when standing.","l",["sgback"],"Months 6\u201324",{erlumS:[.95,1],erlumO:[.95,.7]},{ptilt:14,lord:19},{lowbackS:.8},{}],["Steps shorten and you stoop","If the hip cannot open, the trunk bends forward to help you step.","l",[],"Years 1\u20135",{hamsS:[.85,.6]},{ptilt:16,kneeS:10,kyph:10,fhead:6},{lowbackS:.8,hipgroinS:.6},{}]],fix:{release:["iliopsoas","quadrf","erlum"],train:["glmax","tra","rectab","iliopsoas"],keep:.08,ex:["Hip flexor stretch","Glute bridge","Dead bug","Standing march","Stand up every 30 minutes"]}},tra:{name:"Weak tummy and core",side:0,alias:["rectab","obliq","diaph"],steps:[["The corset loosens","Abdominal muscles are among the clearest to shrink with age in a study of 1,507 Japanese adults.","m",["abe"],"Years",{traB:[.55,0],obliqB:[.62,0],rectabB:[.55,0]},{},{},{}],["The belly drops, the back arches","Less front support lets the pelvis tip and the lower back curve in.","l",[],"Months 6\u201324",{},{ptilt:9,lord:13},{},{}],["Back muscles brace","The lower-back muscles hold the load alone and feel hard.","l",["sgback"],"Months 6\u201324",{erlumB:[.95,.95],qlB:[.95,.7]},{ptilt:10,lord:15},{lowbackL:.65,lowbackR:.65},{}],["Breathing and balance suffer","The core also supports breathing and catching a stumble.","l",[],"Years 1\u20135",{diaphB:[.8,0],multifB:[.7,0],pelvicB:[.72,0]},{ptilt:10,lord:15,kyph:9,fhead:6},{lowbackL:.7,lowbackR:.7},{}]],fix:{release:["erlum","ql"],train:["tra","obliq","rectab","multif","diaph"],keep:.06,ex:["Belly breathing","Dead bug","Modified plank","Suitcase carry","Pallof press"]}},pelvic:{name:"Pelvic floor weakness",side:0,alias:[],steps:[["The sling sags","The pelvic floor weakens after childbirth, menopause and prostate surgery, and with constant straining.","m",[],"Years",{pelvicB:[.5,0]},{},{},{}],["Leaks appear","Coughing, laughing or standing up can cause a leak.","m",[],"Months to years",{},{},{bladder:.7},{}],["You move less","Fear of leaking keeps people at home, so hips and core weaken too.","l",[],"Years 1\u20135",{glmaxB:[.75,0],traB:[.7,0],vastiB:[.78,0]},{ptilt:5,kyph:6},{bladder:.7},{}],["Rushing adds fall risk","Hurrying to the toilet at night with weaker legs is a common way to fall.","l",["hpb"],"Any time",{glmedB:[.75,0]},{kyph:8,kneeS:8,kneeO:8},{bladder:.75,hipL:.3},{}]],fix:{release:[],train:["pelvic","tra","glmax","glmed"],keep:.1,ex:["Pelvic floor squeezes, slow","Pelvic floor squeezes, quick","Glute bridge","Sit to stand with breath out","See a pelvic physiotherapist"]}},erthor:{name:"Upper-back weakness and stoop",side:0,alias:["lotrap","rhomb","neckext","lats","serpost","interc"],steps:[["The straighteners tire","The muscles along the upper spine and between the shoulder blades lose size and stamina.","m",["naruse"],"Years",{erthorB:[.6,0],lotrapB:[.6,0],rhombB:[.62,0]},{kyph:8},{upperback:.3},{}],["The chest tightens and pulls","Chest muscles shorten and draw the shoulders forward.","l",[],"Months 6\u201324",{pecminB:[.95,1],pecmajB:[.9,.7]},{kyph:16,roundS:10,roundO:10},{upperback:.5},{}],["The head slides forward","To keep looking ahead, the chin pokes out. Muscles at the base of the skull and top of the shoulder clench.","m",["fhp","stiff"],"Months 6\u201324",{suboccB:[1,1],uptrapB:[1,.95],levscapB:[1,.9],dnfB:[.6,0]},{kyph:22,fhead:20,roundS:13,roundO:13},{neck:.7},{}],["Bone adds to the curve","If the spine bones are thin, they can compress and make the stoop partly permanent. More common in women after menopause.","m",["sheaf","lift2"],"Years 5\u201320",{erthorB:[.48,.3]},{kyph:32,fhead:26,roundS:15,roundO:15},{upperback:.75,neck:.7},{}],["Lungs, shoulders and balance pay","The ribs open less, arms cannot reach overhead, and body weight moves in front of the feet.","m",["sheaf"],"Years 5\u201320",{intercB:[.8,.5],diaphB:[.8,0],cuffB:[.75,.4],glmaxB:[.75,0],hamsB:[.85,.6]},{kyph:36,fhead:28,roundS:16,roundO:16,kneeS:12,kneeO:12},{upperback:.75,neck:.7,shoulderL:.5,shoulderR:.5},{}]],fix:{release:["pecmin","pecmaj","subocc","uptrap","levscap"],train:["erthor","lotrap","rhomb","dnf","glmax"],keep:.4,ex:["Chest opener on a towel roll","Wall angels","Seated row","Prone back lift","Chin tuck"]}},uptrap:{name:"Tight neck and shoulder",side:1,alias:["levscap","scm","scal","subocc"],steps:[["The upper trapezius clenches","Stress, screens, carrying bags on one side and weak lower shoulder muscles keep it switched on. It hardens and bulges.","m",["stiff"],"Days to weeks",{uptrapS:[1.02,1],lotrapS:[.7,0]},{shS:7},{neck:.4},{}],["Blood flow inside the muscle drops","A muscle held tight squeezes its own small vessels, so it becomes sore and tender. This is local to the muscle, not the brain.","l",["trp"],"Weeks",{levscapS:[1,1],suboccS:[1,.9]},{shS:9,tiltn:5},{neck:.7,upperback:.4},{}],["Tension headache","Tender points in the trapezius and neck are more common in people with tension-type headache. Pain spreads to the back of the head and temple.","m",["trp","fhp"],"Weeks to months",{scmS:[1,.9],jawS:[1,.7]},{shS:10,tiltn:6,fhead:10},{neck:.7,headbackS:.85,templeS:.85},{occipS:1}],["Eyes feel strained or blurry","People with neck pain report more visual complaints. The cause is not clear, so new blurred vision needs an eye check.","l",["nvis"],"Weeks to months",{},{shS:10,tiltn:6,fhead:12},{eyes:.7,templeS:.75,headbackS:.7,neck:.7},{occipS:1}],["Tight front-neck muscles crowd arm nerves","In some people this gives tingling in the arm or hand.","l",[],"Months",{scalS:[1,1],pecminS:[1,.9]},{shS:11,tiltn:7,fhead:13,roundS:10},{neck:.7,shoulderS:.6,fingersS:.5},{brachialS:1,medianS:.7}],["Does it cause a stroke?","No good evidence shows that a tight trapezius causes stroke. The shared risks are inactivity, high blood pressure, smoking and diabetes. Sudden face droop, arm weakness or slurred speech is an emergency: call 995.","x",["fast"],"Know the difference",{},{shS:11,tiltn:7,fhead:13,roundS:10},{neck:.5},{arteryS:.8}]],fix:{release:["uptrap","levscap","subocc","scal","pecmin","scm"],train:["lotrap","dnf","serratus","rhomb"],keep:.05,ex:["Slow breathing, shoulders heavy","Neck side stretch","Chin tuck","Wall slide","Seated row"]}},dnf:{name:"Forward head",side:0,alias:["hyoid","jaw"],steps:[["Chin-tuck muscles fade","The deep muscles at the front of the neck stop holding the head back.","m",["fhp"],"Months",{dnfB:[.5,0]},{fhead:9},{},{}],["The head moves forward","The further forward the head sits, the harder the back of the neck must work.","m",[],"Months",{neckextB:[1,.8],suboccB:[1,1]},{fhead:22,kyph:8},{neck:.6},{}],["Strap muscles stand out","The front strap muscles and upper trapezius overwork and become visible cords.","m",["stiff"],"Months 3\u201312",{scmB:[1,1],uptrapB:[1,.9],scalB:[1,.7]},{fhead:25,kyph:12,roundS:8,roundO:8},{neck:.75,headbackL:.5,headbackR:.5},{occipL:.8,occipR:.8}],["Jaw, swallowing and arms join in","Jaw muscles tighten, swallowing is less efficient, and arm nerves may be irritated.","l",[],"Years 1\u20135",{jawB:[1,.8],hyoidB:[.8,.4],lotrapB:[.7,0]},{fhead:27,kyph:15,roundS:10,roundO:10},{neck:.75,templeL:.5,templeR:.5,shoulderL:.4,shoulderR:.4},{brachialL:.7,brachialR:.7}]],fix:{release:["subocc","scm","uptrap","scal","jaw"],train:["dnf","lotrap","erthor","neckext"],keep:.08,ex:["Chin tuck, lying","Chin tuck, sitting","Towel-resisted neck hold","Wall angels","Screen at eye level"]}},cuff:{name:"Shoulder weakness",side:1,alias:["deltant","deltmid","deltpost"],steps:[["The small stabilisers thin","The rotator cuff keeps the ball centred in the socket.","m",[],"Years",{cuffS:[.55,0],deltmidS:[.7,0]},{},{},{}],["The ball rides up","Raising the arm now pinches the tendon under the shoulder tip.","l",[],"Months",{deltmidS:[.75,.6]},{shS:4,roundS:7},{shoulderS:.8},{}],["The neck helps out","The upper trapezius hikes the shoulder to lift the arm, and tightens.","l",["stiff"],"Months 1\u20136",{uptrapS:[1,.95],levscapS:[1,.8]},{shS:10,roundS:9,tiltn:4},{shoulderS:.8,neck:.5},{}],["Pain leads to disuse","The arm is kept still. The deltoid and arm shrink and the shoulder may freeze.","m",[],"Months 3\u201318",{deltmidS:[.55,.3],deltantS:[.58,0],deltpostS:[.58,0],bicepsS:[.7,.5],tricepsS:[.68,0]},{shS:11,roundS:11,elbS:18},{shoulderS:.95,neck:.5},{}],["Forearm and hand overwork","A shoulder that cannot hold steady makes the forearm grip harder.","l",[],"Months 6\u201324",{faextS:[.95,.8],faflexS:[.95,.7]},{shS:11,roundS:11,elbS:20},{shoulderS:.9,elbowoutS:.6},{}]],fix:{release:["uptrap","levscap","pecmin"],train:["cuff","lotrap","serratus","deltmid","deltpost"],keep:.1,ex:["Pendulum swings","Band external rotation","Wall slide","Seated row","Light lateral raise"]}},pecmaj:{name:"Tight chest",side:1,alias:["pecmin","serratus"],steps:[["The chest shortens","Desk work, driving and cooking all happen with the arms in front.","l",[],"Months",{pecmajS:[.9,.9],pecminS:[1,1]},{roundS:9},{},{}],["The shoulder rolls in","The shoulder blade tips forward, and the serratus and lower trapezius lose their hold.","l",[],"Months 3\u201312",{serratusS:[.65,0],lotrapS:[.65,0],rhombS:[.68,0]},{roundS:16,shS:3},{upperback:.4},{}],["The shoulder pinches","There is less room to raise the arm.","l",[],"Months 6\u201324",{cuffS:[.75,.4]},{roundS:18,shS:4,kyph:8},{shoulderS:.7,upperback:.5},{}],["Nerves and vessels to the arm are crowded","Tingling can appear when the arm is up or carrying a load.","l",[],"Months 6\u201324",{scalS:[1,.7]},{roundS:19,kyph:10,fhead:8},{shoulderS:.7,fingersS:.6},{brachialS:1,medianS:.8,ulnarS:.8}]],fix:{release:["pecmaj","pecmin","scal"],train:["serratus","lotrap","rhomb","cuff"],keep:.06,ex:["Doorway chest stretch","Push-up plus at the wall","Seated row","Band pull-apart","Wall slide"]}},faflex:{name:"Tight forearm and grip",side:1,alias:["hand"],steps:[["The grip muscles harden","Wringing cloths, phones, tools and gripping handles keep the forearm flexors tight. They swell into a firm band.","l",[],"Days to weeks",{faflexS:[1,1]},{wristS:8,curlS:12},{elbowinS:.4},{}],["The wrist loses its straight line","The wrist sits bent and its tendons rub in a narrow tunnel.","l",[],"Weeks to months",{faextS:[.8,.4]},{wristS:20,curlS:22},{wristS:.75,elbowinS:.5},{}],["The median nerve is squeezed","Swelling in the carpal tunnel gives tingling in the thumb, index and middle fingers, often at night.","m",[],"Months",{},{wristS:22,curlS:26},{wristS:.85,fingersS:.8},{medianS:1}],["Fingers stiffen and thumb muscles shrink","Fingers may catch or curl, and buttons, chopsticks and jars become hard.","m",[],"Months 6\u201324",{handS:[.5,.4],faflexS:[.85,1]},{wristS:23,curlS:36},{fingersS:.9,wristS:.8},{medianS:1}],["The elbow and shoulder compensate","The elbow stays bent and the shoulder hikes and rolls in to do the hand\u2019s work.","l",[],"Months 6\u201324",{bicepsS:[.95,.85],deltantS:[.9,.6],uptrapS:[1,.95],cuffS:[.8,.3]},{wristS:22,curlS:36,elbS:26,shS:9,roundS:10},{shoulderS:.65,elbowinS:.6,fingersS:.8},{medianS:1}],["The neck joins the chain","The shoulder pulls on the neck. Neck nerve problems can also cause hand symptoms, so a check of both is wise.","l",["stiff"],"Months 6\u201336",{levscapS:[1,.9],scalS:[1,.7]},{wristS:22,curlS:36,elbS:26,shS:11,roundS:11,tiltn:6},{neck:.7,shoulderS:.6,fingersS:.75},{medianS:1,brachialS:.7}]],fix:{release:["faflex","biceps","uptrap","scal"],train:["faext","hand","cuff","lotrap"],keep:.12,ex:["Forearm stretch","Tendon glides","Wrist extension curls","Rubber-band finger opening","Farmer carry, light"]}},faext:{name:"Outer elbow overload",side:1,alias:[],steps:[["Wrist lifters overload","Mopping, wringing and mouse work strain the muscles on the back of the forearm.","l",[],"Weeks",{faextS:[.85,1]},{wristS:-8},{elbowoutS:.5},{}],["The outer elbow becomes sore","The shared tendon is irritated: tennis elbow.","m",[],"Weeks to months",{},{wristS:-6,elbS:14},{elbowoutS:.95},{}],["Grip strength drops","Grip needs a steady wrist, so holding a kettle hurts.","m",[],"Months",{faflexS:[.75,.5],handS:[.75,0]},{elbS:18,curlS:10},{elbowoutS:.9,wristS:.4},{}],["The shoulder and neck brace","The upper arm and shoulder tighten to protect the elbow.","l",[],"Months",{bicepsS:[.9,.8],uptrapS:[1,.85]},{elbS:24,shS:8,roundS:7},{elbowoutS:.85,shoulderS:.45,neck:.45},{}]],fix:{release:["faext","biceps","uptrap"],train:["faext","faflex","cuff","lotrap"],keep:.05,ex:["Isometric wrist hold","Slow wrist lowering","Towel twist","Band external rotation","Light carries"]}},triceps:{name:"Weak pushing arms",side:1,alias:[],steps:[["The back of the arm thins","The triceps lose about a fifth of their size between 25 and 75.","m",["naruse"],"Years",{tricepsS:[.55,0]},{},{},{}],["Pushing up from a chair fails","The arms can no longer help the legs, so you rock and pull instead.","l",[],"Months to years",{pecmajS:[.72,0],deltantS:[.7,0]},{elbS:12},{},{}],["The front of the arm shortens","The elbow rests bent and the biceps tightens.","l",[],"Months to years",{bicepsS:[.85,.8]},{elbS:26,roundS:7},{elbowinS:.4},{}],["No safety net in a fall","Arms that cannot brace mean a trip more easily injures the wrist, hip or head.","l",[],"Any time",{cuffS:[.72,0]},{elbS:26,roundS:9},{wristS:.6,shoulderS:.5},{}]],fix:{release:["biceps"],train:["triceps","pecmaj","deltant","cuff"],keep:.05,ex:["Chair push-up","Wall push-up","Band press-down","Overhead press, light","Floor transfer practice"]}},biceps:{name:"Weak lifting arms",side:1,alias:[],steps:[["The front of the arm thins","Elbow flexors lose about a fifth of their size between 25 and 75.","m",["naruse"],"Years",{bicepsS:[.55,0]},{},{},{}],["The forearm grips harder","Lifting bags now overloads the forearm.","l",[],"Months",{faflexS:[.95,.85],faextS:[.92,.7]},{wristS:8},{elbowoutS:.5},{}],["The trunk swings to help","You lean back or sideways to lift, and the lower back braces.","l",[],"Months",{erlumO:[.95,.8],qlO:[.95,.8]},{lat:-7,wristS:8},{lowbackO:.55,elbowoutS:.5},{}],["You stop carrying things","Avoiding loads speeds up muscle and bone loss in the arms.","m",["nma"],"Years",{deltmidS:[.7,0],faflexS:[.7,.3],handS:[.72,0]},{lat:-7,roundS:7},{lowbackO:.5},{}]],fix:{release:["faflex","ql"],train:["biceps","lats","faflex","tra"],keep:.04,ex:["Biceps curl","Seated row","Farmer carry","Towel wring","Lift with the legs"]}},adduct:{name:"Inner-thigh weakness",side:1,alias:[],steps:[["The inner thigh thins","Adductors shrink with age, and faster in women than in men.","m",["naruse"],"Years",{adductS:[.58,0]},{},{},{}],["The stance widens","Feet drift apart to feel stable.","l",[],"Months to years",{tflS:[.95,.8]},{widen:5},{hipS:.3},{}],["Groin and pelvic floor lose support","Side-stepping is weaker and the groin strains easily.","l",[],"Months to years",{pelvicB:[.75,0],glmedS:[.78,0]},{widen:7,pobl:4},{hipgroinS:.6},{}],["Falls to the side","Side falls are the ones that most threaten the hip.","m",["hpb"],"Any time",{vastiS:[.78,0]},{widen:7,pobl:6},{hipS:.7,hipgroinS:.5},{}]],fix:{release:["tfl"],train:["adduct","glmed","pelvic","vasti"],keep:.05,ex:["Ball squeeze","Side-lying inner leg lift","Side-steps","Sumo sit to stand","Tandem standing"]}}},Oc={s:["Strong evidence","Repeated human studies or trials"],m:["Moderate evidence","Human studies show a link; cause is not fully proven"],l:["Plausible","Clinical reasoning; limited research"],x:["Myth check","Common belief that evidence does not support"]},to=[["Settle and move","Weeks 0\u20132","Ease the tense muscles with heat, breathing and gentle movement. The bulge softens first."],["Wake up","Weeks 2\u20134","Light, slow contractions switch the sleeping muscle back on. Strength rises before size."],["Strengthen","Weeks 4\u201312","Heavier effort two to three times a week. Muscle size starts to return."],["Re-balance","Weeks 8\u201320","Train both sides, posture and balance together so the new strength holds you straight."],["Keep it","Week 20 onwards","Strength and balance work at least 3 days a week, for life."]];var st=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),je=(i,e,t)=>i+(e-i)*t,$e=(i,e,t)=>(t=st((t-i)/(e-i)),t*t*(3-2*t)),io={quadrf:[.65,.68,1],vasti:[.51,.54,1],hams:[.37,.32,1],adduct:[.16,.26,1],gastroc:[.36,.6,1],soleus:[.12,.24,1],tibant:[.09,.25,1],erlum:[.47,.55,1],erthor:[.47,.55,1],multif:[.5,.6,1],iliopsoas:[.58,.58,1],triceps:[.39,.39,1],biceps:[.38,.38,1],glmax:[.42,.48],glmed:[.42,.5],tfl:[.25,.25],piri:[.3,.3],sart:[.35,.38],ql:[.4,.46],rectab:[.5,.58],obliq:[.45,.5],tra:[.4,.5],uptrap:[.18,.22],lotrap:[.4,.48],rhomb:[.4,.48],levscap:[.15,.18],scm:[.18,.2],scal:[.2,.2],dnf:[.38,.42],subocc:[.15,.15],neckext:[.3,.38],hyoid:[.3,.3],deltant:[.33,.36],deltmid:[.35,.38],deltpost:[.35,.4],cuff:[.42,.45],pecmaj:[.36,.36],pecmin:[.2,.2],serratus:[.35,.4],lats:[.4,.42],faflex:[.33,.33],faext:[.33,.33],hand:[.45,.5],serpost:[.25,.25],interc:[.25,.28],diaph:[.22,.22],pelvic:[.3,.55],tibpost:[.28,.32],fibul:[.28,.32],foot:[.42,.45],jaw:[.25,.3],face:[.15,.15]},Ln=Object.keys(io),Qd={leg:["quadrf","vasti","hams","gastroc","soleus","tibant","tibpost","fibul","foot","adduct","sart"],hip:["glmax","glmed","tfl","piri","iliopsoas"],core:["erlum","multif","ql","rectab","obliq","tra","pelvic","diaph"],back:["erthor","lotrap","rhomb","neckext","serpost","lats"],sh:["deltant","deltmid","deltpost","cuff","serratus","pecmaj"],arm:["biceps","triceps","faflex","faext","hand"],neck:["uptrap","levscap","scm","scal","dnf","subocc","pecmin","hyoid","jaw","interc","face"]},Cn=(i,e={})=>{let t={};for(let n in Qd)for(let s of Qd[n])t[s]=i[n]??.05;return Object.assign(t,e)},si={sit:{n:"Mostly sitting",ic:"sofa",u:Cn({leg:.02,hip:.02,core:.02,back:.02,sh:.03,arm:.04,neck:.05}),bone:[.02,.02,.02],bal:0,cardio:0,flex:0,tight:{iliopsoas:.55,hams:.4,pecmin:.5,uptrap:.45,subocc:.4},clip:"sit",d:"Little load on any muscle. Loss runs ahead of the typical rate everywhere.",good:"Rest",miss:"Everything"},walk:{n:"Walking only",ic:"walk",u:Cn({leg:.4,hip:.32,core:.22,back:.12,sh:.07,arm:.06,neck:.06},{gastroc:.55,soleus:.6,tibant:.5,vasti:.27,quadrf:.25,adduct:.25}),bone:[.18,.35,.02],bal:.4,cardio:.7,flex:.1,tight:{gastroc:.2},clip:"walk",d:"Calves, shins and hips slow their loss and the heart benefits. The chest, arms and upper back are hardly trained, so they keep shrinking.",good:"Calves, hips, heart",miss:"Arms, chest, upper back"},strength:{n:"Full-body strength",ic:"dumbbell",u:Cn({leg:.82,hip:.82,core:.72,back:.8,sh:.8,arm:.8,neck:.35},{lotrap:.8,dnf:.45,foot:.5,tibant:.45}),bone:[.75,.75,.55],bal:.4,cardio:.25,flex:.25,tight:{},clip:"thruster",d:"The strongest signal for muscle and bone at any age. Add walking for the heart and balance work for falls.",good:"All muscles, bone",miss:"Heart, balance (partly)"},upper:{n:"Upper body only",ic:"arm",u:Cn({leg:.05,hip:.06,core:.3,back:.75,sh:.8,arm:.8,neck:.3},{lotrap:.75}),bone:[.3,.05,.5],bal:.05,cardio:.15,flex:.1,tight:{iliopsoas:.3},clip:"press",d:"Shoulders, arms and upper back hold up well. Thighs and hips, the muscles that prevent falls, still shrink.",good:"Arms, chest, upper back",miss:"Thighs, hips, balance"},lower:{n:"Lower body only",ic:"leg",u:Cn({leg:.8,hip:.82,core:.45,back:.18,sh:.07,arm:.08,neck:.06}),bone:[.55,.75,.03],bal:.4,cardio:.3,flex:.1,tight:{pecmin:.25},clip:"squat",d:"Protects walking, stairs and hip bone. The upper back and arms fade, so stooping can still develop.",good:"Thighs, hips, hip bone",miss:"Arms, upper back, wrists"},dance:{n:"Dancing",ic:"dance",u:Cn({leg:.48,hip:.45,core:.36,back:.25,sh:.22,arm:.12,neck:.12}),bone:[.25,.42,.05],bal:.8,cardio:.7,flex:.4,tight:{},clip:"dance",d:"Excellent for balance, side hips, heart and memory of steps. The load is light, so heavy muscles are only partly kept.",good:"Balance, hips, heart",miss:"Arms, heavy strength"},swim:{n:"Swimming",ic:"swim",u:Cn({leg:.3,hip:.33,core:.42,back:.6,sh:.6,arm:.42,neck:.35},{lats:.68,triceps:.55,cuff:.55}),bone:[.06,.03,.06],bal:.12,cardio:.85,flex:.5,tight:{},clip:"swim",d:"Very good for back, shoulders, heart and sore joints. Water carries your weight, so bone gets little signal.",good:"Back, shoulders, heart",miss:"Bone, standing balance"},chores:{n:"House chores",ic:"broom",u:Cn({leg:.2,hip:.2,core:.2,back:.2,sh:.32,arm:.4,neck:.3},{faflex:.5,faext:.46,uptrap:.4}),asym:{faflex:.12,faext:.12,biceps:.12,deltant:.12,uptrap:.1},bone:[.12,.12,.15],bal:.2,cardio:.3,flex:.05,tight:{erlum:.6,ql:.45,uptrap:.65,levscap:.5,faflex:.7,faext:.55,pecmin:.3},side:.25,strain:.7,clip:"mop",d:"Forearms and shoulders do most of the work and the lower back strains in a bent position. It is activity, but one-sided and not enough to keep the legs strong.",good:"Forearms, daily movement",miss:"Thighs, back posture"},taichi:{n:"Tai chi",ic:"taichi",u:Cn({leg:.4,hip:.38,core:.33,back:.22,sh:.18,arm:.1,neck:.2}),bone:[.15,.25,.02],bal:.85,cardio:.35,flex:.6,tight:{},clip:"taichi",d:"Slow weight shifts train balance and ankles very well. The load is too light to rebuild big muscles alone.",good:"Balance, ankles, calm",miss:"Arms, heavy strength"},cycle:{n:"Cycling",ic:"bike",u:Cn({leg:.42,hip:.35,core:.16,back:.1,sh:.08,arm:.1,neck:.1},{vasti:.55,quadrf:.5,glmax:.42}),bone:[.03,.06,.02],bal:.15,cardio:.85,flex:.02,tight:{iliopsoas:.4,pecmin:.3,uptrap:.3},clip:"cycle",d:"Kind to sore knees, good for thighs and heart. Bone and upper body get little, and the hips stay bent.",good:"Thighs, heart",miss:"Bone, upper body"},yoga:{n:"Yoga and stretching",ic:"yoga",u:Cn({leg:.28,hip:.3,core:.36,back:.3,sh:.25,arm:.18,neck:.2}),bone:[.12,.12,.08],bal:.6,cardio:.1,flex:.95,tight:{},clip:"warrior",d:"Eases tight muscles and improves balance. On its own it slows muscle loss only a little.",good:"Flexibility, balance",miss:"Muscle size, heart"}},ox=i=>i<30?0:i<50?.6:i<65?1.1:i<80?1.8:2.2,Pn=["L","R"];function zc(i){let e=i.length?i.map(d=>si[d]):[si.sit],t={L:{},R:{}},n={L:{},R:{}},s=[0,0,0],a=0,r=0,o=0,l=0;for(let d of Pn)for(let h of Ln){let u=1,p=0;for(let b of e){let x=b.u[h]||0;d==="R"&&b.asym?.[h]&&(x+=b.asym[h]),u*=1-x*.96;let g=b.tight[h]||0;b.side&&(g*=d==="R"?1:1-b.side*1.6),p=Math.max(p,g)}t[d][h]=1-u,n[d][h]=p}let c=d=>1-e.reduce((h,u)=>h*(1-d(u)),1);return s=[0,1,2].map(d=>c(h=>h.bone[d])),a=c(d=>d.bal),r=c(d=>d.cardio),o=c(d=>d.flex),l=Math.max(...e.map(d=>d.strain||0)),{u:t,t:n,bone:s,bal:a,cardio:r,flex:o,strain:l}}function so(i){let e={L:{},R:{}},t={L:{},R:{}},n={L:{},R:{}},s={L:{},R:{}};for(let a of Pn)for(let r of Ln)e[a][r]=1,t[a][r]=0,n[a][r]=1,s[a][r]=0;return{sex:i,age:25,m:e,D:t,n,t:s,b:[1,1,1],cum:0,bal:1,heart:1,weeks:0}}function ao(i){return JSON.parse(JSON.stringify(i))}function Hc(i,e,t){let n=ox(i.age),s=i.sex==="f"?1:0,a=je(1,.5,$e(60,95,i.age));for(let h of Pn)for(let u of Ln){let p=io[u][s]/100,b=e.u[h][u],x=b<.25?1.35-1.4*b:1-.733*(b-.25),g=p*n*x;i.D[h][u]+=g*.86*t;let w=1+.13*st((b-.35)/.65)*a-i.D[h][u]*(1+.24*st((x-.45)/.6,0,1.4)),v=i.m[h][u];i.m[h][u]=Math.max(.18,v+(w-v)*(1-Math.exp(-(w>v?1.8:.6)*t)));let _=1-.42*$e(40,100,i.age)*(1-.72*b)-(b<.1?.05:0);i.n[h][u]+=(_-i.n[h][u])*(1-Math.exp(-(_>i.n[h][u]?5:1)*t));let P=st(e.t[h][u]*je(.45,1,$e(30,65,i.age))*(1-.6*e.flex));i.t[h][u]+=(P-i.t[h][u])*(1-Math.exp(-3*t))}let r=i.age,o=s===1,l=[0,1,2].map(h=>(r<40?0:o?r>=50&&r<58?[2,1.5,1.6][h]:r<50?.3:[.6,.8,.8][h]:r<50?.15:r<70?.4:.7)/100);for(let h=0;h<3;h++){let u=l[h]*(1-.62*e.bone[h])*t;i.b[h]=Math.max(.4,i.b[h]-u+.004*Math.max(0,e.bone[h]-.5)*t*(r>45?1:0))}let c=st(1-.75*$e(45,100,r)*(1-.6*e.bal)-(1-eu(i,["glmed","vasti","tibant","foot"]))*.4);i.bal+=(c-i.bal)*(1-Math.exp(-2.5*t));let d=st(1-.62*$e(30,100,r)*(1-.55*e.cardio));return i.heart+=(d-i.heart)*(1-Math.exp(-2*t)),i.age+=t,i}var eu=(i,e,t="m")=>e.reduce((n,s)=>n+(i[t].L[s]+i[t].R[s])/2,0)/e.length,Bc=["quadrf","vasti","hams","glmax","gastroc","soleus","adduct","erlum","lats","pecmaj","deltmid","triceps","biceps","rectab"],Ea=i=>({mus:eu(i,Bc),str:Bc.reduce((e,t)=>e+(i.m.L[t]*i.n.L[t]+i.m.R[t]*i.n.R[t])/2,0)/Bc.length}),lx=()=>({kyph:0,fhead:0,lord:0,lat:0,shift:0,pobl:0,ptilt:0,tiltn:0,widen:0,shL:0,shR:0,roundL:0,roundR:0,kneeL:0,kneeR:0,valgL:0,valgR:0,archL:0,archR:0,dropL:0,dropR:0,wristL:0,wristR:0,curlL:0,curlR:0,elbL:0,elbR:0});function zs(){let i={L:{},R:{}},e={L:{},R:{}};for(let t of Pn)for(let n of Ln)i[t][n]=1,e[t][n]=0;return{m:i,t:e,p:lx(),pain:{},nv:{},b:[1,1,1],tr:{L:{},R:{}}}}function Aa(i,e){let t=zs(),n=(h,u)=>1-i.m[u][h]*i.n[u][h],s=h=>(n(h,"L")+n(h,"R"))/2,a=t.p;for(let h of Pn)for(let u of Ln)t.m[h][u]=i.m[h][u],t.t[h][u]=i.t[h][u];t.b=i.b.slice(),a.kyph=st(62*Math.max(0,s("erthor")-.16)+30*Math.max(0,1-i.b[0]-.08)+6*i.t.L.pecmin,0,44),a.fhead=st(a.kyph*.55+34*Math.max(0,s("dnf")-.14),0,30);let r=(i.t.L.iliopsoas+i.t.R.iliopsoas)/2;a.lord=st(12*r-34*Math.max(0,s("erlum")-.2),-16,14),a.ptilt=9*r-14*Math.max(0,s("erlum")-.25)+4*Math.max(0,s("tra")-.2);for(let h of Pn)a["knee"+h]=st(46*Math.max(0,n("vasti",h)-.24)+a.kyph*.12,0,26),a["valg"+h]=st(26*Math.max(0,n("glmed",h)-.22),0,10),a["arch"+h]=st(2.2*Math.max(0,n("tibpost",h)-.15)),a["round"+h]=st(40*Math.max(0,s("lotrap")-.14)+8*i.t[h].pecmin,0,17),a["sh"+h]=7*i.t[h].uptrap,a["drop"+h]=st(22*Math.max(0,n("tibant",h)-.22),0,8),a["elb"+h]=st(24*Math.max(0,n("triceps",h)-.2),0,14),a["curl"+h]=st(26*i.t[h].faflex+20*Math.max(0,n("hand",h)-.25),0,26),a["wrist"+h]=8*i.t[h].faflex;let o=(i.t.R.ql-i.t.L.ql)*9+(n("multif","R")-n("multif","L"))*20;a.lat=-o,a.shift=-o*.12;let l=(h,u,p)=>t.t[h][u]=st(Math.max(t.t[h][u],p));for(let h of Pn)if(l(h,"subocc",a.fhead/26),l(h,"uptrap",a.fhead/34+Math.max(0,s("lotrap")-.2)*1.2),l(h,"levscap",a.fhead/34),l(h,"pecmin",a.kyph/38),l(h,"hams",a["knee"+h]/24),l(h,"gastroc",a["knee"+h]/34),l(h,"tfl",Math.max(0,n("glmed",h)-.25)*2.2),l(h,"erlum",Math.max(0,n("multif",h)-.28)*1.9),l(h,"iliopsoas",Math.max(0,n("glmax",h)-.28)*1.6),l(h,"scm",a.fhead/34),e)for(let u of Ln)t.t[h][u]*=1-.35*e.flex;let c=t.pain,d=(h,u)=>{u>.12&&(c[h]=st(u))};d("neck",a.fhead/34),d("upperback",a.kyph/52);for(let h of Pn)d("knee"+h,a["knee"+h]/24),d("lowback"+h,t.t[h].erlum*.8),d("shoulder"+h,Math.max(0,n("cuff",h)-.25)*1.9),d("hip"+h,Math.max(0,n("glmed",h)-.32)*2),t.t[h].faflex>.45&&d("wrist"+h,t.t[h].faflex*.7),t.t[h].faext>.4&&d("elbowout"+h,t.t[h].faext*.7);return t}var no=(i,e)=>i.endsWith("S")?i.slice(0,-1)+e:i.endsWith("O")?i.slice(0,-1)+(e==="L"?"R":"L"):i;function ro(i,e,t,n=0,s={rel:1,tr:1}){let a=gt[i],r=zs();if(!a)return r;let o=a.steps.length,l={m:{},p:{},pain:{},nv:{}};for(let b=0;b<o;b++){let x=$e(0,1,st(t-b));if(x<=0)break;let g=a.steps[b];for(let v in g[5]){let _=v.slice(0,-1),A=v.slice(-1)==="B"?Pn:[no(v,e).slice(-1)];for(let C of A){let k=_+C,T=l.m[k]||[1,0];l.m[k]=[je(T[0],g[5][v][0],x),je(T[1],g[5][v][1],x)]}}for(let v in g[6]){let _=no(v,e),P=g[6][v];(v==="lat"||v==="shift"||v==="tiltn"||v==="pobl")&&e==="R"&&(P=-P),l.p[_]=je(l.p[_]||0,P,x)}let f={};for(let v in g[7])f[no(v,e)]=g[7][v];for(let v of new Set([...Object.keys(l.pain),...Object.keys(f)]))l.pain[v]=je(l.pain[v]||0,f[v]||0,x);let w={};for(let v in g[8])w[no(v,e)]=g[8][v];for(let v of new Set([...Object.keys(l.nv),...Object.keys(w)]))l.nv[v]=je(l.nv[v]||0,w[v]||0,x)}let c=s.rel,d=s.tr,h=1-$e(0,.34,n)*je(.35,.95,c*.45+d*.55),u=1-$e(.2,1,n)*Math.min(1-a.fix.keep,je(.15,1,d*.75+c*.25)),p=1-$e(.02,.6,n)*je(.25,.92,(c+d)/2);for(let b in l.m){let x=b.slice(0,-1),g=b.slice(-1),f=s.set?s.set.has(x+g):!0,w=a.fix.train.includes(x),v=$e(.12,.95,n)*(f?.92:w?.12:.5*d);r.m[g][x]=je(l.m[b][0],1,v),r.t[g][x]=l.m[b][1]*h}for(let b in l.p)r.p[b]=l.p[b]*u;for(let b in l.pain)r.pain[b]=l.pain[b]*p;for(let b in l.nv)r.nv[b]=l.nv[b]*p;return r}var Hs={uptrap:["t",{shS:9,tiltn:6},"levscapS suboccS","neckS headbackS","","The shoulder hikes up and the head tips to that side. The muscle stands out as a hard band."],lotrap:["w",{roundS:12,shS:5,kyph:5},"uptrapS pecminS","shoulderS","","The shoulder blade is no longer held down and back, so the shoulder rounds and the upper trapezius takes over."],rhomb:["w",{roundS:13,kyph:5},"pecminS levscapS","upperbackS","","The shoulder blade drifts away from the spine and the shoulder rolls forward."],levscap:["t",{shS:6,tiltn:8},"uptrapS","neckS","","The neck feels locked on that side and turning the head is stiff."],scm:["t",{tiltn:9,fhead:5},"scalS","neckS headbackS","","A cord stands out at the front of the neck and the head tilts."],scal:["t",{tiltn:6},"pecminS","neckS fingersS","brachialS","The side of the neck tightens. In some people this irritates the nerves to the arm."],dnf:["w",{fhead:20},"suboccS scmS","neckS","","The chin pokes forward and the muscles at the base of the skull clench to keep the eyes level."],subocc:["t",{fhead:12},"uptrapS","headbackS","","The head sits forward and tilts back a little. A common sore spot with tension headache."],neckext:["w",{fhead:16,kyph:6},"suboccS uptrapS","neckS","","The head feels heavy and drifts forward, most by evening."],hyoid:["w",{fhead:5},"jawS","","","Posture barely changes. Swallowing and voice are what suffer."],deltant:["w",{roundS:5,elbS:6},"uptrapS","shoulderS","","Raising the arm forward is weak, so the neck helps lift."],deltmid:["w",{shS:7},"uptrapS","shoulderS","","Raising the arm sideways makes the whole shoulder shrug."],deltpost:["w",{roundS:11},"pecmajS","shoulderS","","The chest wins the tug of war and the shoulder rolls forward."],cuff:["w",{shS:6,roundS:9},"uptrapS levscapS","shoulderS","","The ball is not centred in its socket, so lifting the arm can pinch."],pecmaj:["w",{elbS:5},"bicepsS deltantS","","","Posture barely changes. Pushing up from a chair or the floor becomes hard."],pecmin:["t",{roundS:15,kyph:5},"scalS","shoulderS","brachialS","It tips the shoulder blade forward and rounds the shoulder."],serratus:["w",{roundS:13,shS:3},"pecminS uptrapS","shoulderS","","The shoulder blade lifts off the ribs like a wing."],lats:["w",{shS:5},"uptrapS erlumS","","","Small posture change. Pulling yourself up is weaker."],biceps:["w",{elbS:-3},"faflexS","elbowinS","","Posture barely changes. The forearm grips harder to lift the same bag."],triceps:["w",{elbS:26},"bicepsS","","","The elbow rests bent and pushing up from a chair fails."],faflex:["b",{wristS:22,curlS:34},"bicepsS","wristS fingersS","medianS","The forearm hardens, the wrist bends and the fingers curl. The median nerve may tingle."],faext:["w",{wristS:20,curlS:12},"faflexS","elbowoutS","","The wrist drops, so grip loses power and the outer elbow is strained."],hand:["w",{curlS:34},"faflexS","fingersS","","The fingers claw and fine tasks such as buttons become difficult."],erthor:["w",{kyph:26,fhead:12,lat:4},"pecminS suboccS uptrapS","upperbackS neckS","","The upper back rounds and the head follows forward."],erlum:["w",{lat:12,kyph:7,lord:-9,shift:2},"qlS hamsS","lowbackS","","The trunk sags to that side and the lower back flattens."],multif:["w",{lat:17,shift:2.6},"erlumS qlS","lowbackS foramenS","sciaticS","The joints lose fine control, the larger back muscles clench, and the spine leans. The nerve root may be irritated."],ql:["w",{pobl:-7,lat:6},"erlumS qlO","lowbackS","","The waist cannot hold the pelvis level, so it dips on that side."],serpost:["w",{},"","","","No clear posture change. It only assists breathing."],interc:["w",{kyph:6},"scalS","","","The ribs open less and breaths become shallow."],diaph:["w",{kyph:5},"scalB uptrapB","","","The neck muscles start helping with every breath and tighten."],rectab:["w",{ptilt:10,lord:14},"erlumS iliopsoasS","lowbackS","","The pelvis tips forward, the belly drops and the lower back arches."],obliq:["w",{lat:6,ptilt:5,lord:6},"qlO erlumS","lowbackS","","The waist loses its side support and turning is weak."],tra:["w",{ptilt:8,lord:11},"erlumB","lowbackS","","The natural corset loosens, so the back muscles brace instead."],pelvic:["w",{ptilt:3},"adductB","bladder","","Posture barely changes. Leaks are the usual sign."],iliopsoas:["b",{ptilt:13,lord:17,kneeS:8,kyph:6},"erlumS quadrfS","lowbackS hipgroinS","","It shrinks yet stays short, tipping the pelvis forward and arching the back."],glmax:["w",{ptilt:9,lord:8,kneeS:9},"hamsS erlumS piriS","lowbackS buttS","","The hip cannot fully straighten, so the hamstring and lower back do the work."],glmed:["w",{pobl:11,lat:6,shift:2.6,valgS:9},"tflS qlO","hipS kneeinS","","The pelvis drops on the other side, the trunk leans over and the knee drifts in."],tfl:["t",{valgS:8,ptilt:3},"vastiS","hipS kneeinS","","The outer thigh strap pulls tight and the knee is drawn inwards."],piri:["t",{archS:.35,valgS:-3},"glmedS","buttS","sciaticS","The deep buttock clamps. In some people it irritates the sciatic nerve."],quadrf:["w",{kneeS:9},"iliopsoasS hamsS","kneeS","","Lifting the leg is slow and the knee does not fully straighten."],vasti:["w",{kneeS:22,valgS:5,shift:-3,lat:-4},"hamsS gastrocS","kneeS","","The knee stays bent and you lean onto the other leg."],sart:["w",{valgS:7},"tflS","kneeinS","","The inner knee loses a stabiliser and drifts inwards."],hams:["w",{ptilt:8,lord:9,kneeS:4},"erlumS gastrocS","lowbackS","","The pelvis tips forward and the lower back holds on."],adduct:["w",{widen:6},"tflS","hipgroinS","","The feet drift apart for balance and side-steps are unsteady."],gastroc:["w",{kneeS:8,archS:.4},"soleusS hamsS","calfS","","Push-off fades, so steps shorten."],soleus:["w",{kneeS:14},"gastrocS","calfS","","The shin tips forward and the knee stays bent when standing."],tibant:["w",{dropS:18,pobl:-5},"gastrocS iliopsoasS","shinS","","The toes hang low. Turn on Walk to see the foot drop and the hip hitch."],tibpost:["w",{archS:1,valgS:8},"fibulS","archS kneeinS","","The arch flattens and the leg rolls inwards."],fibul:["w",{archS:-.9},"tibantS","ankleS","","The ankle rolls outwards more easily."],foot:["w",{archS:.8},"gastrocS","heelS archS","","The arch loses its small helpers and balance suffers."],jaw:["t",{},"","templeS","","No posture change. The temple aches and the jaw feels tight."]},nu=[["Neck",["uptrap","levscap","scm","scal","dnf","subocc","neckext","hyoid","jaw"]],["Shoulder and chest",["deltant","deltmid","deltpost","cuff","pecmaj","pecmin","serratus","lotrap","rhomb"]],["Arm and hand",["biceps","triceps","faflex","faext","hand"]],["Back and core",["erthor","erlum","multif","ql","lats","rectab","obliq","tra","pelvic","diaph","interc","serpost"]],["Hip",["iliopsoas","glmax","glmed","tfl","piri"]],["Thigh",["quadrf","vasti","hams","adduct","sart"]],["Lower leg and foot",["gastroc","soleus","tibant","tibpost","fibul","foot"]]],tu={kyph:46,fhead:32,lord:22,lat:26,shift:6,pobl:13,ptilt:18,tiltn:14,widen:8,sh:14,round:20,knee:28,valg:15,arch:1.1,drop:20,wrist:28,curl:44,elb:32};function oo(i){let e=zs(),t=new Set;for(let n in i){let s=n.slice(0,-1),a=n.slice(-1),r=a==="L"?"R":"L",{d:o,r:l=0}=i[n],[c,d,h,u,p]=Hs[s];if(o<=.001)continue;t.add(n);let b=o*(1-$e(0,.45,l)),x=o*(1-$e(.08,.95,l)),g=$e(.05,1,o)*(1-$e(.12,1,l)),f=$e(.3,1,o)*(1-$e(.02,.7,l));e.m[a][s]=Math.min(e.m[a][s],1-(c==="t"?.06:.55)*x),c!=="w"&&(e.t[a][s]=Math.max(e.t[a][s],b));for(let v of h.split(" ").filter(Boolean)){let _=v.slice(0,-1),P=v.slice(-1);for(let A of P==="B"?Pn:[P==="S"?a:r])e.t[A][_]=Math.max(e.t[A][_],$e(.15,.9,o)*(1-$e(0,.55,l))*.92),t.add(_+A)}for(let v in d){let _=v,P=d[v];/[SO]$/.test(v)&&!/^(lat)$/.test(v)?_=v.slice(0,-1)+(v.endsWith("S")?a:r):/^(lat|shift|tiltn|pobl)$/.test(v)&&a==="R"&&(P=-P),e.p[_]=(e.p[_]||0)+P*g}let w=v=>v==="bladder"?v:v.slice(0,-1)+a;for(let v of u.split(" ").filter(Boolean))e.pain[w(v)]=Math.max(e.pain[w(v)]||0,f*.85);p&&(e.nv[p.slice(0,-1)+a]=Math.max(e.nv[p.slice(0,-1)+a]||0,f))}for(let n in e.p){let s=tu[n]??tu[n.slice(0,-1)]??99;e.p[n]=st(e.p[n],-s,s)}return e.inv=t,e}var lo=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),a,r=WebAssembly.instantiate(s,{}).then(function(f){a=f.instance,a.exports.__wasm_call_ctors()});function o(f){for(var w=new Uint8Array(f.length),v=0;v<f.length;++v){var _=f.charCodeAt(v);w[v]=_>96?_-97:_>64?_-39:_+4}for(var P=0,v=0;v<f.length;++v)w[P++]=w[v]<60?n[w[v]]:(w[v]-60)*64+w[++v];return w.buffer.slice(0,P)}function l(f,w,v,_,P,A,C){var k=f.exports.sbrk,T=_+3&-4,S=k(T*P),L=k(A.length),G=new Uint8Array(f.exports.memory.buffer);G.set(A,L);var B=w(S,_,P,L,A.length);if(B==0&&C&&C(S,T,P),v.set(G.subarray(S,S+_*P)),k(S-k(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function p(f){var w={object:new Worker(f),pending:0,requests:{}};return w.object.onmessage=function(v){var _=v.data;w.pending-=_.count,w.requests[_.id][_.action](_.value),delete w.requests[_.id]},w}function b(f){for(var w="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),v=new Blob([w],{type:"text/javascript"}),_=URL.createObjectURL(v),P=h.length;P<f;++P)h[P]=p(_);for(var P=f;P<h.length;++P)h[P].object.postMessage({});h.length=f,URL.revokeObjectURL(_)}function x(f,w,v,_,P){for(var A=h[0],C=1;C<h.length;++C)h[C].pending<A.pending&&(A=h[C]);return new Promise(function(k,T){var S=new Uint8Array(v),L=++u;A.pending+=f,A.requests[L]={resolve:k,reject:T},A.object.postMessage({id:L,count:f,size:w,source:S,mode:_,filter:P},[S.buffer])})}function g(f){var w=f.data;self.ready.then(function(v){if(!w.id)return self.close();try{var _=new Uint8Array(w.count*w.size);l(v,v.exports[w.mode],_,w.count,w.size,w.source,v.exports[w.filter]),self.postMessage({id:w.id,count:w.count,action:"resolve",value:_},[_.buffer])}catch(P){self.postMessage({id:w.id,count:w.count,action:"reject",value:P})}})}return{ready:r,supported:!0,useWorkers:function(f){b(f)},decodeVertexBuffer:function(f,w,v,_,P){l(a,a.exports.meshopt_decodeVertexBuffer,f,w,v,_,a.exports[c[P]])},decodeIndexBuffer:function(f,w,v,_){l(a,a.exports.meshopt_decodeIndexBuffer,f,w,v,_)},decodeIndexSequence:function(f,w,v,_){l(a,a.exports.meshopt_decodeIndexSequence,f,w,v,_)},decodeGltfBuffer:function(f,w,v,_,P,A){l(a,a.exports[d[P]],f,w,v,_,a.exports[c[A]])},decodeGltfBufferAsync:function(f,w,v,_,P){return h.length>0?x(f,w,v,d[_],c[P]):r.then(function(){var A=new Uint8Array(f*w);return l(a,a.exports[d[_]],A,f,w,v,a.exports[c[P]]),A})}}})();var Ei=Math.PI/180,In=R,Ji=an,cx=new In(1,0,0),hx=new In(0,1,0),dx=new In(0,0,1),Be={};async function au(i,e){let[t,n]=await Promise.all([fetch(i+"anatomy.json").then(c=>c.json()),(async()=>{let c=await fetch(i+"anatomy.bin"),d=+c.headers.get("content-length")||5692738;if(!c.body)return new Uint8Array(await c.arrayBuffer());let h=c.body.getReader(),u=[],p=0;for(;;){let{done:g,value:f}=await h.read();if(g)break;u.push(f),p+=f.length,e(Math.min(1,p/d))}let b=new Uint8Array(p),x=0;for(let g of u)b.set(g,x),x+=g.length;return b})()]);await lo.ready,Be.parts=t.parts,Be.joints=t.joints,Be.groups=t.groups,Be.J=Object.fromEntries(t.joints.map((c,d)=>[c.n,d])),Be.geo={},Be.raw={};for(let c in t.streams){let d=t.streams[c],h=new Uint8Array(d.nv*24),u=new Uint8Array(d.ni*4);lo.decodeVertexBuffer(h,d.nv,24,n.subarray(d.v[0],d.v[0]+d.v[1])),lo.decodeIndexBuffer(u,d.ni,4,n.subarray(d.i[0],d.i[0]+d.i[1]));let p=new Gt,b=new wi(new Int16Array(h.buffer),12),x=new wi(new Int8Array(h.buffer),24),g=new wi(new Uint8Array(h.buffer),24),f=new wi(new Uint16Array(h.buffer),12);p.setAttribute("position",new rn(b,3,0)),p.setAttribute("aTh",new rn(b,1,3)),p.setAttribute("normal",new rn(x,3,8,!0)),p.setAttribute("aAO",new rn(x,1,11,!0)),p.setAttribute("aJ",new rn(g,4,12)),p.setAttribute("aW",new rn(g,4,16,!0)),p.setAttribute("aId",new rn(f,1,10)),p.setAttribute("aT",new rn(g,1,22,!0)),p.setIndex(new jt(new Uint32Array(u.buffer),1)),p.boundingSphere=new Si(new In(0,86,0),400),Be.geo[c]=p,Be.raw[c]={dv:new DataView(h.buffer)}}Be.vert=(c,d)=>{let h=Be.raw[c].dv,u=d*24;return{p:[h.getInt16(u,1)/300,h.getInt16(u+2,1)/300+86,h.getInt16(u+4,1)/300],n:[h.getInt8(u+8)/127,h.getInt8(u+9)/127,h.getInt8(u+10)/127],j:[0,1,2,3].map(p=>h.getUint8(u+12+p)),w:[0,1,2,3].map(p=>h.getUint8(u+16+p)/255)}};let s=48,a=new Uint8Array(s*s*s),r=1234567,o=()=>(r=r*1103515245+12345&2147483647)/2147483647;for(let c=0;c<a.length;c++)a[c]=o()*255;let l=new xa(a,s,s,s);l.format=Kr,l.minFilter=$n,l.magFilter=un,l.wrapS=l.wrapT=l.wrapR=ma,l.generateMipmaps=!0,l.needsUpdate=!0,Be.noise=l}var ho=`attribute float aTh,aAO,aId,aT;attribute vec4 aJ,aW;uniform vec4 uB[132];uniform sampler2D uS;uniform float uTime;uniform vec2 uPass;
varying vec3 vP;varying float vAO,vTen,vBelly;flat varying vec4 vS0,vS1,vS2;varying vec3 vWp;
void anat(out vec3 P,out vec3 N){int id=int(aId+.5);vS0=texelFetch(uS,ivec2(0,id),0);vS1=texelFetch(uS,ivec2(1,id),0);vS2=texelFetch(uS,ivec2(2,id),0);vec3 p=position/300.+vec3(0.,86.,0.);vec3 n=normalize(normal);float th=aTh/1000.;vP=p;vAO=aAO;vTen=aT;
float rel=clamp(th/vS1.w,0.,1.);vBelly=smoothstep(.15,.8,rel);float m=1.-aT;float d=-(1.-vS0.x)*th*.5*m;float pul=1.+.10*sin(uTime*3.2+vS2.z*6.);d+=vS0.y*m*pul*(.09*th+.34*vBelly);p+=n*d;
vec4 q=vec4(p,1.);P=vec3(0.);N=vec3(0.);for(int k=0;k<4;k++){int b=int(aJ[k]+.5)*3;float w=aW[k];P+=w*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));N+=w*vec3(dot(uB[b].xyz,n),dot(uB[b+1].xyz,n),dot(uB[b+2].xyz,n));}N=normalize(N);vWp=P;
float o=vS0.z;if(uPass.x<.5?o<.98:(o<.02||o>=.98))P=vec3(0.,-1e5,0.);}`,jc=`uniform highp sampler3D uN;uniform float uTime,uDim;varying vec3 vP;varying float vAO,vTen,vBelly;flat varying vec4 vS0,vS1,vS2;varying vec3 vWp;
float nz(vec3 p){return texture(uN,p/48.).r;}
void basis(vec3 a,out vec3 b1,out vec3 b2){b1=normalize(cross(a,abs(a.y)>.8?vec3(1.,0.,0.):vec3(0.,1.,0.)));b2=cross(a,b1);}`,ux={M:`vec3 a=normalize(vS1.xyz+1e-4),b1,b2;basis(a,b1,b2);vec3 fc=vec3(dot(vP,b1),dot(vP,b2),dot(vP,a)*.055);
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
float ao=mix(.30,1.,clamp(vAO,0.,1.));diffuseColor.rgb=c*mix(vec3(ao,ao*.93,ao*.86),vec3(ao),.5);gE=vec3(1.,.1,.02)*vS0.y*(.22+.1*sin(uTime*3.));gSel=vS0.w;gFib=n2;`,N:"vec3 c=vS1.w>1.5?mix(vec3(.55,.03,.03),vec3(.85,.12,.09),nz(vP*3.)):mix(vec3(.80,.60,.16),vec3(1.,.86,.40),nz(vP*3.));diffuseColor.rgb=c;float pn=vS2.w;float wv=.5+.5*sin(vP.y*.32+uTime*6.5);gE=mix(vec3(1.,.42,.02),vec3(1.,.05,.0),wv)*pn*(.35+.9*wv*wv);gSel=vS0.w;gFib=.5;"};function Vc(i,e,t){let n=new Ti({roughness:i==="M"?.46:i==="B"?.62:.5,metalness:0,envMapIntensity:i==="M"?.95:.8});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,e,{uPass:{value:new se(0,0)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+ho).replace("#include <beginnormal_vertex>","vec3 aP,aN;anat(aP,aN);vec3 objectNormal=aN;").replace("#include <begin_vertex>","vec3 transformed=aP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+jc+`
vec3 gE;float gSel,gFib;`).replace("#include <color_fragment>","{"+ux[i]+"}").replace("#include <normal_fragment_maps>",i==="M"?"{vec3 dpx=dFdx(vWp),dpy=dFdy(vWp);float h=gFib*.085*(1.-vTen);float hx=dFdx(h),hy=dFdy(h);vec3 vn=normal;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,vn),r2=cross(vn,sx);float det=dot(sx,r1);vec3 g=sign(det)*(hx*r1+hy*r2);normal=normalize(abs(det)*vn-g*1.4);}":"").replace("#include <emissivemap_fragment>","{float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.4);totalEmissiveRadiance+=gE;totalEmissiveRadiance+=vec3(.55,.85,1.)*step(.5,gSel)*(fr*.9+.10);}")},n.customProgramCacheKey=()=>i+"v1",n}var Gc=(i,e,t,n)=>new Zt({uniforms:{...i,uPass:{value:new se(1,0)},uC:{value:new Ge(e)},uK:{value:new se(t,n)}},transparent:!0,depthWrite:!1,vertexShader:ho+"varying vec3 vN,vV;void main(){vec3 P,N;anat(P,N);vec4 mv=modelViewMatrix*vec4(P,1.);vN=normalMatrix*N;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:"precision highp float;"+jc+"varying vec3 vN,vV;uniform vec3 uC;uniform vec2 uK;void main(){float f=1.-abs(dot(normalize(vN),normalize(vV)));float a=(pow(f,uK.x)*uK.y+.05)*vS0.z*3.;gl_FragColor=vec4(uC,clamp(a,0.,.85));}"}),fx=i=>new Zt({uniforms:{...i,uPass:{value:new se(0,0)}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:ho+"void main(){vec3 P,N;anat(P,N);if(vS2.w<.05)P=vec3(0.,-1e5,0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:"precision highp float;"+jc+"void main(){float w=.5+.5*sin(vP.y*.32+uTime*6.5);gl_FragColor=vec4(mix(vec3(1.,.72,.18),vec3(1.,.28,.05),w),(.5+.5*w*w)*min(1.,vS2.w*1.2));}"}),px=i=>new Zt({uniforms:{...i,uPass:{value:new se(0,0)}},vertexShader:ho+"void main(){vec3 P,N;anat(P,N);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);gl_Position.z+=0.;vWp=vec3(aId);}",fragmentShader:"precision highp float;varying vec3 vWp;void main(){float i=floor(vWp.x+1.5);gl_FragColor=vec4(mod(i,256.)/255.,floor(i/256.)/255.,0.,1.);}",blending:Fn}),ai={lowback:["L4",3.2,100,-6],foramen:["L5",2.6,97,-4],butt:["P",7,90,-9],hip:["TH",13,87,-2],hipgroin:["TH",7,87,5],knee:["SH",7.6,45,1.5],kneein:["SH",4,45.5,-3],shin:["SH",9,27,-1],calf:["SH",8,33,-9],heel:["FT",7,2.5,-8],arch:["FT",6.5,2.5,1],ankle:["FT",10,7,-4],neck:["C5",2.5,147,-5],headback:["HD",4,157,-9],temple:["HD",7,160,2],eyes:["HD",3,159.5,7],shoulder:["HU",17.5,138,-1],elbowout:["FA",25,110,-3.5],elbowin:["FA",18.5,110,-4],wrist:["HA",26,86,2],fingers:["FG",27,75,5],upperback:["T6",2.5,131,-9],bladder:["P",0,84,4]},Yc={lowback:"Lower back",foramen:"Nerve root",butt:"Buttock",hip:"Hip",hipgroin:"Front of hip",knee:"Knee",kneein:"Inner knee",shin:"Shin",calf:"Calf",heel:"Heel",arch:"Foot arch",ankle:"Ankle",neck:"Neck",headback:"Back of head",temple:"Temple",eyes:"Eyes",shoulder:"Shoulder",elbowout:"Outer elbow",elbowin:"Inner elbow",wrist:"Wrist",fingers:"Fingers",upperback:"Upper back",bladder:"Bladder"},iu={sciatic:/Sciatic|Tibial nerve|fibular nerve|Sural/,median:/Median nerve|digital branches of median/,ulnar:/Ulnar nerve|branches of ulnar/,brachial:/brachial plexus/,artery:/carotid|Vertebral artery/},Wc;function mx(){if(Wc)return Wc;let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,240,215,1)"),t.addColorStop(.13,"rgba(255,150,70,.95)"),t.addColorStop(.38,"rgba(255,50,20,.42)"),t.addColorStop(1,"rgba(255,20,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Wc=new Wi(i)}var qc=new Ji,Kx=new Ji,$x=new Ji,$i=new In,su=new In,Bn=i=>new Ji().setFromAxisAngle(cx,i*Ei),Vs=i=>new Ji().setFromAxisAngle(hx,i*Ei),co=i=>new Ji().setFromAxisAngle(dx,i*Ei),Tt=()=>({px:0,py:0,pz:0,rx:0,ry:0,rz:0,sF:0,sL:0,sT:0,head:0,L:{flex:0,abd:0,elb:0,rot:0,wr:0},R:{flex:0,abd:0,elb:0,rot:0,wr:0},FL:[0,0,0,0],FR:[0,0,0,0],drop:0}),wt=(i,e,t=0)=>Math.sin(i*e+t),kn=i=>(1-Math.cos(i))/2,Xc={idle(i){let e=Tt();return e.sF=.6*wt(i,1.4),e.L.abd=e.R.abd=.5+.4*wt(i,1.4),e},walk(i){let e=Tt(),t=5.1,n=a=>{let r=((i*t/(2*Math.PI)+a)%1+1)%1,o=17;if(r<.6){let c=r/.6;return[0,c>.75?(c-.75)*16:0,je(o,-o,c),c<.12?-14*(1-c/.12):c>.72?(c-.72)*95:0]}let l=(r-.6)/.4;return[0,4+8*Math.sin(l*Math.PI)*(1-.35*l),je(-o,o,$e(0,1,l)),je(26,-14,l)]};e.FL=n(0),e.FR=n(.5);let s=e.FL[2]/17;return e.L.flex=-22*s+3,e.R.flex=22*s+3,e.L.elb=e.R.elb=18,e.L.elb+=Math.max(0,-s)*14,e.R.elb+=Math.max(0,s)*14,e.ry=-5*s,e.sT=9*s,e.rz=2.2*wt(i,t,.6),e.sL=-e.rz,e.drop=1,e},squat(i){let e=Tt(),t=kn(i*1.7);return e.drop=1,e.py=-33*t,e.pz=-15*t,e.rx=33*t,e.sF=4*t,e.head=-20*t,e.L.flex=e.R.flex=8+82*t,e.L.elb=e.R.elb=22-10*t,e.FL=[5,0,0,0],e.FR=[-5,0,0,0],e},thruster(i){let e=Xc.squat(i),t=kn(i*1.7);for(let n of["L","R"])e[n].flex=je(160,72,$e(0,.55,t)),e[n].elb=je(10,112,$e(0,.55,t)),e[n].abd=je(6,16,t);return e},press(i){let e=Tt(),t=kn(i*2);for(let n of["L","R"])e[n].flex=je(28,158,t),e[n].abd=je(28,8,t),e[n].elb=je(122,14,t);return e.sF=-3*t,e},row(i){let e=Tt(),t=kn(i*2.2);e.rx=26,e.head=-18,e.drop=1,e.py=-6,e.pz=-7;for(let n of["L","R"])e[n].flex=je(62,-14,t),e[n].elb=je(8,92,t),e[n].abd=je(3,14,t);return e},dance(i){let e=Tt(),t=wt(i,2.6);e.px=9*t;let n=Math.max(0,wt(i,2.6,1.2)),s=Math.max(0,-wt(i,2.6,1.2));return e.FL=[6+7*Math.max(0,t),9*s,3*t,12*s],e.FR=[-6+7*Math.min(0,t),9*n,-3*t,12*n],e.rz=4*t,e.sL=-8*t,e.sT=12*wt(i,2.6,.5),e.L.abd=48+22*t,e.R.abd=48-22*t,e.L.elb=e.R.elb=42,e.L.flex=18+14*wt(i,5.2),e.R.flex=18-14*wt(i,5.2),e.drop=1,e.py=-3-2.5*Math.abs(wt(i,2.6)),e},swim(i){let e=Tt(),t=i*2.7;e.rx=84,e.py=10+wt(i,2.7)*1.2,e.free=1,e.armT=1;let n=(s,a)=>{let r=((t/(2*Math.PI)+s)%1+1)%1,o=e[a];o.flex=168-360*r;let l=r>.5;o.elb=l?70*Math.sin((r-.5)*2*Math.PI):34*Math.sin(r*2*Math.PI),o.abd=l?26*Math.sin((r-.5)*2*Math.PI):6};return n(0,"L"),n(.5,"R"),e.ry=0,e.sT=16*Math.sin(t),e.head=-26,e.fk={L:[4+13*wt(i,9),8+8*wt(i,9,1)],R:[4-13*wt(i,9),8-8*wt(i,9,1)]},e.point=42,e},mop(i){let e=Tt(),t=wt(i,1.9);return e.rx=30,e.sF=26,e.head=-16,e.pz=-9,e.py=-7,e.drop=1,e.sT=17*t,e.px=3*t,e.R.flex=52+16*t,e.L.flex=42-12*t,e.R.elb=30-12*t,e.L.elb=46+12*t,e.R.rot=20,e.L.rot=20,e.R.wr=14,e.L.wr=14,e.FL=[3,0,14,0],e.FR=[-3,0,-10,0],e},taichi(i){let e=Tt(),t=wt(i,.9),n=$e(.15,.95,t),s=$e(.15,.95,-t);return e.px=9*t,e.py=-7,e.FL=[4,24*s,14*s,8*s],e.FR=[-4,24*n,14*n,8*n],e.drop=1,e.L.flex=62+26*t,e.R.flex=62-26*t,e.L.elb=48-14*t,e.R.elb=48+14*t,e.L.abd=e.R.abd=20,e.sT=10*t,e},cycle(i){let e=Tt(),t=i*5.4;e.py=0,e.seat=74,e.rx=20,e.sF=14,e.head=-16;let n=s=>[0,20+13*Math.sin(t+s),16+13*Math.cos(t+s),8+10*Math.sin(t+s)];e.FL=n(0),e.FR=n(Math.PI);for(let s of["L","R"])e[s].flex=62,e[s].elb=18;return e},warrior(i){let e=Tt(),t=wt(i,1.1);return e.px=17,e.drop=1,e.py=-21+1.2*t,e.FL=[30,0,0,0],e.FR=[-30,0,0,0],e.L.abd=78,e.R.abd=78,e.L.elb=e.R.elb=2,e.kneeOut=1,e},sit(i){let e=Tt();return e.seat=50,e.pz=-14,e.rx=-14,e.sF=30+wt(i,1.2),e.head=6,e.FL=[2,0,26,0],e.FR=[-2,0,26,0],e.L.flex=e.R.flex=34,e.L.elb=e.R.elb=44,e.L.rot=e.R.rot=24,e},heel(i){let e=Tt(),t=kn(i*2.2);return e.FL=[0,7*t,3*t,31*t],e.FR=[0,7*t,3*t,31*t],e.heel=t,e},side(i){let e=Tt(),t=kn(i*1.9);return e.px=-3.5,e.FL=[24*t,9*t,0,0],e.drop=1,e.L.abd=6,e.R.abd=14,e.sL=1.5*t,e},hinge(i){let e=Tt(),t=kn(i*1.6);return e.drop=1,e.rx=58*t,e.pz=-15*t,e.py=-5*t,e.head=-22*t,e.sF=-3*t,e.L.flex=e.R.flex=54*t,e},march(i){let e=Tt(),t=wt(i,2.8),n=Math.max(0,t),s=Math.max(0,-t);return e.FL=[0,30*n,17*n,6*n],e.FR=[0,30*s,17*s,6*s],e.L.flex=42*s-8*n,e.R.flex=42*n-8*s,e.L.elb=e.R.elb=34,e.drop=1,e},chin(i){let e=Tt(),t=kn(i*1.8);return e.tuck=t,e},curl(i){let e=Tt(),t=kn(i*2);return e.L.elb=e.R.elb=8+112*t,e.L.wr=e.R.wr=10*t,e.grip=t,e},grip(i){let e=Tt(),t=kn(i*2.4);for(let n of["L","R"])e[n].elb=84,e[n].wr=je(-34,14,t);return e.grip=t,e},plank(i){let e=Tt(),t=kn(i*1.3);return e.sL=9*wt(i,1.3),e.L.abd=8,e.R.abd=8,e.L.elb=e.R.elb=6,e.sF=1-t,e}},ru={multif:"hinge",glmed:"side",glmax:"hinge",vasti:"squat",hams:"hinge",gastroc:"heel",tibant:"march",tibpost:"heel",iliopsoas:"march",tra:"plank",pelvic:"squat",erthor:"row",uptrap:"row",dnf:"chin",cuff:"row",pecmaj:"row",faflex:"grip",faext:"grip",triceps:"press",biceps:"curl",adduct:"squat"},Gs=class{constructor(e,t){this.root=new Nn,e.add(this.root),this.f=t?1:0;let n=Be.parts.length;this.tex=new Float32Array(16*n),this.st=new Ir(this.tex,4,n,sn,En),this.B=new Float32Array(528);let s=[];for(let r=0;r<132;r++)s.push(new Qe);this.bv=s,this.U={uB:{value:s},uS:{value:this.st},uTime:{value:0},uN:{value:Be.noise},uDim:{value:0}},Be.parts.forEach((r,o)=>{let l=o*16;this.tex.set([1,0,1,0,...r.a,r.c==="A"?2:r.m,0,0,o*.618%1,0],l)});let a=(r,o,l)=>{let c=new et(Be.geo[r],o);return c.frustumCulled=!1,c.renderOrder=l,this.root.add(c),c};this.ms={M:a("M",Vc("M",this.U),0),B:a("B",Vc("B",this.U),0),N:a("N",Vc("N",this.U),0),G:a("M",Gc(this.U,16751238,2.2,.62),2),X:a("N",fx(this.U),5),S:a("S",Gc(this.U,11130076,2,.4),3)},this.idm=px(this.U);{let r=new Ti({color:9413539,roughness:.6,transparent:!0,opacity:.9}),o=(h,u,p,b,x)=>{let g=new et(h,r);return g.position.set(u,p,b),x.add(g),g},l=new Nn;o(new On(17,17,4,40),0,37.5,-16,l),o(new On(3,3,35,20),0,18,-16,l),o(new On(15,15,1.6,40),0,.8,-16,l);let c=new Nn;o(new Hr(4.5,12,6,16),0,63,-5,c).rotation.x=Math.PI/2,o(new On(1.8,1.8,42,16),0,41,-3,c).rotation.x=.12;let d=o(new Vr(11,1.1,10,48),0,22,14,c);d.rotation.y=Math.PI/2,o(new ii(24,2.4,54),0,1.2,6,c),o(new On(1.8,1.8,90,16),0,45,36,c).rotation.x=.18,o(new On(1.5,1.5,44,16),0,91,44,c).rotation.z=Math.PI/2,o(new On(2,2,34,16),0,14,24,c).rotation.x=1.1,this.props={sit:l,cycle:c},this.root.add(l,c)}this.glow={};for(let r in ai)for(let o of ai[r][1]===0?[""]:["L","R"]){let l=new kr(new _a({map:mx(),transparent:!0,depthTest:!1,depthWrite:!1,blending:xr,opacity:0}));l.visible=!1,l.renderOrder=6,this.root.add(l),this.glow[r+o]=l}this.cur={p:{},m:null,t:null},this.vis={},this.clip="idle",this.ct=0,this.mixv=0,this.R=Be.joints.map(()=>({q:new Ji,p:new In})),this.rest=Be.joints.map(r=>new In(...r.p)),this.act={},this.setSex(this.f)}ghostOnly(){for(let e of["M","B","N","G","X"])this.ms[e].visible=!1;for(let e in this.props)this.root.remove(this.props[e]);return this.ms.S.material=Gc(this.U,16758344,2.4,.62),this.ms.S.renderOrder=4,this}setSex(e){this.f=e;let t=Be.J;this.sc=Be.joints.map(n=>{let s=n.n;return e?s==="P"?[1.05,1,1]:/^T([1-9]|1[0-2])$/.test(s)?[.9,1,.92]:/^L/.test(s)?[.93,1,.95]:/^C\d|HD/.test(s)?[.94,.98,.95]:/^CL|^HU|^FA|^HA|^FG/.test(s)?[.88,1,.88]:[.95,1,.95]:[1,1,1]}),this.os=Be.joints.map(n=>e?/^CL|^HU/.test(n.n)?[.88,1,.92]:/^TH/.test(n.n)?[1.05,1,1]:[1,1,1]:[1,1,1]),this.H=e?.935:1,this.dirty=1}set(e,t={}){this.target=e,this.opt=t,this.dirty=1}play(e){e!==this.clip&&(this.prev=this.lastC,this.mixv=0,this.clip=e,this.ct=0)}update(e,t){this.U.uTime.value=t,this.ct+=e,this.mixv=Math.min(1,this.mixv+e*1.8);let n=this.target;if(!n)return;let s=1-Math.exp(-e*5),a=this.cur;a.m||(a.m={L:{...n.m.L},R:{...n.m.R}},a.t={L:{...n.t.L},R:{...n.t.R}},a.b=n.b.slice(),a.nv={},a.pain={});for(let r of["L","R"])for(let o in n.m[r])a.m[r][o]+=(n.m[r][o]-a.m[r][o])*s,a.t[r][o]+=(n.t[r][o]-a.t[r][o])*s;for(let r=0;r<3;r++)a.b[r]+=(n.b[r]-a.b[r])*s;for(let r in n.p)a.p[r]=(a.p[r]||0)+(n.p[r]-(a.p[r]||0))*s;for(let r of new Set([...Object.keys(n.nv),...Object.keys(a.nv)]))a.nv[r]=(a.nv[r]||0)+((n.nv[r]||0)-(a.nv[r]||0))*s;for(let r in this.glow)a.pain[r]=(a.pain[r]||0)+((n.pain[r]??0)-(a.pain[r]||0))*s;if(n.pain.eyes!==void 0)for(let r of"LR")a.pain["eyes"+r]=Math.max(a.pain["eyes"+r]||0,n.pain.eyes*Math.min(1,s*8));for(let r in this.props)this.props[r].visible=this.clip===r;this.fill(s),this.pose(t),this.glows(t)}fill(e){let t=this.tex,n=this.opt,s=this.cur,a=Be.parts,r=n.act||{};for(let o=0;o<a.length;o++){let l=a[o],c=o*16,d=1,h=1,u=0,p=0,b=0,x=0,g=0;if(l.c==="M"){let _=l.s||"L",P=s.m[_][l.g];if(P!==void 0){let A=this.f?gx.has(l.g)?.88:.78:1;h=Math.max(.12,(1-(1-P)*1.3)*A),P>1&&(h=(1+(P-1)*2)*A),u=s.t[_][l.g],p=st((1-P)*1.55-.06)}d=n.mus?n.mus(l):1,b=n.sel&&n.sel===l.g&&(!n.selS||!l.s||n.selS===l.s)?1:0,x=r[_]?.[l.g]??0,n.train?.has(l.g+_)&&(x=Math.max(x,1))}else if(l.c==="B"){d=n.bone===!1?0:1;let _=l.n;p=st((1-(/^Vertebra|rib|Intervert/.test(_)?s.b[0]:/Radius|Ulna|carp|finger of hand/.test(_)?s.b[2]:s.b[1]))*1.5),b=n.selB===_&&(!n.selS||n.selS===l.s)?1:0,l.x===1&&(p=0)}else if(l.c==="N"||l.c==="A"){d=(l.c==="N"?n.nerve:n.art)?1:0;let _=l.s||"L";for(let P in iu)if(iu[P].test(l.n)){let A=Math.max(s.nv[P+_]||0,l.s?0:Math.max(s.nv[P+"L"]||0,s.nv[P+"R"]||0));A>.05&&(g=Math.max(g,A),d=1)}b=n.selB===l.n&&(!n.selS||n.selS===l.s)?1:0}else d=n.ghost?.6:n.skin?.33:0;t[c]=h,t[c+1]=u;let f=t[c+2],w=Math.min(1,e*1.4),v=f+(d-f)*w;(Math.abs(v-d)<.03||d>.9&&v>.9)&&(v=d),t[c+2]=v,t[c+3]=b,t[c+8]=p,t[c+9]+=(x-t[c+9])*e,t[c+11]=g}this.st.needsUpdate=!0}blendC(e){let t=(Xc[this.clip]||Xc.idle)(this.ct);if(this.prev&&this.mixv<1){let n=this.prev,s=$e(0,1,this.mixv),a=Tt(),r=(c,d)=>je(c||0,d||0,s);for(let c of["px","py","pz","rx","ry","rz","sF","sL","sT","head","drop","tuck","grip","armT","point","heel"])a[c]=r(n[c],t[c]);for(let c of["L","R"])for(let d in a[c])a[c][d]=r(n[c][d],t[c][d]);for(let c of["FL","FR"])a[c]=n[c].map((d,h)=>r(d,t[c][h]));let o=n.seat??null,l=t.seat??null;if((o!==null||l!==null)&&(a.seat=je(o??86,l??86,s)),s<1&&l===null&&s>.98&&delete a.seat,n.fk||t.fk){let c={L:[0,3],R:[0,3]},d=n.fk||c,h=t.fk||c;a.fk={L:d.L.map((u,p)=>r(u,h.L[p])),R:d.R.map((u,p)=>r(u,h.R[p]))},a.fkm=n.fk&&t.fk?1:n.fk?1-s:s,a.free=r(n.free,t.free)}t=a}else t.fk&&(t.fkm=1);return this.lastC=t,t}pose(e){let t=this.blendC(e),n=this.cur.p,s=Be.J,a=this.R,r=Be.joints,o=U=>n[U]||0,l=t.tuck||0,c={},d=(U,X,O,Q)=>{let Z=c[U]||(c[U]=[0,0,0]);Z[0]+=X,Z[1]+=O,Z[2]+=Q},h=o("kyph"),u=o("lat"),p=o("pobl"),b=o("ptilt"),x=["L5","L4","L3","L2","L1"],g=["T12","T11","T10","T9","T8","T7","T6","T5","T4","T3","T2","T1"];x.forEach((U,X)=>d(U,-(b+o("lord")*.35+h*.36)/5+t.sF*.45/5,t.sT*.15/5,-u/5+(X<2?-p/2:0)-t.sL*.4/5));let f=[.03,.04,.06,.08,.1,.12,.13,.13,.12,.09,.06,.04];g.forEach((U,X)=>d(U,h*1.3*f[X]+t.sF*.55*f[X]+o("lord")*.35*(X<5?.2:0)*-.4,t.sT*.85/12,(X<6?u*.13:u*.035)-t.sL*.6/12));let w=b-(b+o("lord")*.35+h*.36)+h*1.3+t.sF+t.rx,v=o("fhead")*(1-l*.8)-l*5,_=-w*(t.free?.75:1)*.92+t.head*.25;["C7","C6","C5","C4"].forEach(U=>d(U,v/4*1.25+_*.12,-t.sT*.1,-o("tiltn")*.12)),["C3","C2","C1","HD"].forEach((U,X)=>d(U,-v/4*1.25+_*.13,-t.sT*.1,-o("tiltn")*.13));let P=1,A=[],C=Vs(t.ry).multiply(co(p*P+t.rz)).multiply(Bn(b+t.rx)),k=t.px+o("shift")*.55,T=t.pz-h*.1,S=this.rest[0],L={},G=S.y+30;for(let U of["L","R"]){let X=U==="L"?1:-1,O=s["TH"+U],Q=s["SH"+U],Z=s["FT"+U],oe=$i.copy(this.rest[O]).sub(S).multiply(su.set(...this.os[O])).clone().applyQuaternion(C),me=t["F"+U],ze=o("drop"+U)*(t.drop&&me[1]>1?1:0),j=this.rest[Z].clone().add(new In(me[0]+X*(o("widen")+(this.f?.35:0)),me[1]*(1-ze/34),me[2])),te=this.rest[O].distanceTo(this.rest[Q]),fe=this.rest[Q].distanceTo(this.rest[Z]),ae=Math.max(3,o("knee"+U))*Ei,Me=Math.sqrt(te*te+fe*fe+2*te*fe*Math.cos(ae));if(L[U]={off:oe,A:j,l1:te,l2:fe,d:Me,F:me,drop:ze,sg:X,th:O,sh:Q,ft:Z},me[1]<14||t.seat===void 0){let Ee=S.x+k+oe.x-j.x,ke=S.z+T+oe.z-j.z,tt=j.y+Math.sqrt(Math.max(1,Me*Me-Ee*Ee-ke*ke))-oe.y;me[1]<6&&(G=Math.min(G,tt))}}let B=Math.min(S.y+(t.heel||0)*8,G)+t.py;t.seat!==void 0&&(B=t.seat);let W=t.fkm||0;W&&(B=je(B,72,W)),a[0].q.copy(C),a[0].p.set(k,B,S.z+T);for(let U=1;U<r.length;U++){let X=r[U].n;if(/^(TH|SH|FT|TO)/.test(X))continue;let O=a[r[U].q],Q=c[X]||[0,0,0];$i.copy(this.rest[U]).sub(this.rest[r[U].q]).multiply(su.set(...this.os[U])).applyQuaternion(O.q),a[U].p.copy(O.p).add($i);let Z=X.slice(-1),oe=Z==="L"?1:-1;if(/^CL/.test(X)){let me=t[Z],ze=Math.max(0,Math.max(me.abd,Math.min(180,Math.abs(me.flex)))-45)*.2+o("sh"+Z);a[U].q.copy(O.q).multiply(Vs(-oe*o("round"+Z)*.8)).multiply(co(oe*ze*.8))}else if(/^HU/.test(X)){let me=t[Z],ze=a[r[U].q].q;qc.identity().slerp(ze,t.armT?1:.22);let j=o("round"+Z);a[U].q.copy(qc).multiply(co(oe*(me.abd+o("widen")*.2))).multiply(Bn(-me.flex-j*.25+o("elb"+Z)*.12)).multiply(Vs(-oe*(me.rot+j*2)))}else if(/^FA/.test(X)){let me=t[Z];a[U].q.copy(O.q).multiply(Bn(-Math.max(0,me.elb+o("elb"+Z)))).multiply(Vs(-oe*(this.clip==="idle"?8:26)*this.mixv))}else/^HA/.test(X)?a[U].q.copy(O.q).multiply(Bn(-(t[Z].wr+o("wrist"+Z)))).multiply(Vs(-oe*(this.clip==="idle"?6:18))):/^FG/.test(X)?a[U].q.copy(O.q).multiply(Bn(-(o("curl"+Z)+(t.grip||0)*62+8))):a[U].q.copy(O.q).multiply(qc.setFromEuler(new fn(Q[0]*Ei,Q[1]*Ei,Q[2]*Ei)))}for(let U of["L","R"]){let X=L[U],{sg:O,th:Q,sh:Z,ft:oe}=X,me=a[0].p.clone().add(X.off);a[Q].p.copy(me);let ze=this.rest[Z].clone().sub(this.rest[Q]).normalize(),j=this.rest[oe].clone().sub(this.rest[Z]).normalize(),te=X.A.clone().sub(me),fe=Math.min(te.length(),(X.l1+X.l2)*.9995),ae=te.clone().normalize(),Me=st((X.l1*X.l1+fe*fe-X.l2*X.l2)/(2*X.l1*fe),-1,1),Ee=Math.acos(Me),ke=o("valg"+U),tt=new In(t.kneeOut?O*1.6:-O*(ke*.02)+O*.07*(t.py<-8?2.5:1),0,1).normalize();tt.addScaledVector(ae,-tt.dot(ae)).normalize();let Ve=ae.clone().multiplyScalar(Math.cos(Ee)).addScaledVector(tt,Math.sin(Ee)),ut=me.clone().addScaledVector(Ve,X.l1);ut.x-=O*Math.sin(ke*.55*Ei)*X.l1*.8,Ve.copy(ut).sub(me).normalize(),a[Q].q.setFromUnitVectors(ze,Ve);let Yt=me.clone().addScaledVector(ae,fe).clone().sub(ut).normalize();if(a[Z].q.setFromUnitVectors(j,Yt),W){let[ot,Te]=t.fk[U],E=C.clone().multiply(Bn(-ot)),y=E.clone().multiply(Bn(Te));a[Q].q.slerp(E,W),a[Z].q.slerp(y,W)}a[Z].p.copy(me).add($i.copy(this.rest[Z]).sub(this.rest[Q]).applyQuaternion(a[Q].q)),a[oe].p.copy(a[Z].p).add($i.copy(this.rest[oe]).sub(this.rest[Z]).applyQuaternion(a[Z].q));let He=X.F[3]+X.drop*1.5,Oe=Vs(O*(t.kneeOut?20:0)+O*o("arch"+U)*5).multiply(co(O*o("arch"+U)*7)).multiply(Bn(He));W&&Oe.slerp(a[Z].q.clone().multiply(Bn(t.point||0)),W),a[oe].q.copy(Oe);let we=s["TO"+U];a[we].p.copy(a[oe].p).add($i.copy(this.rest[we]).sub(this.rest[oe]).applyQuaternion(Oe)),a[we].q.copy(Oe).multiply(Bn(He>2&&!W?-Math.min(He,32)*.9:0))}let J=new lt;for(let U=0;U<r.length;U++){let X=this.sc[U];J.compose(a[U].p,a[U].q,$i.set(...X));let O=J.elements,Q=this.rest[U],Z=this.bv,oe=O[12]-(O[0]*Q.x+O[4]*Q.y+O[8]*Q.z),me=O[13]-(O[1]*Q.x+O[5]*Q.y+O[9]*Q.z),ze=O[14]-(O[2]*Q.x+O[6]*Q.y+O[10]*Q.z);Z[U*3].set(O[0],O[4],O[8],oe),Z[U*3+1].set(O[1],O[5],O[9],me),Z[U*3+2].set(O[2],O[6],O[10],ze)}this.root.scale.setScalar(this.H)}xf(e,t,n){let s=this.bv,a=t[0],r=t[1],o=t[2];return n.set(s[e*3].x*a+s[e*3].y*r+s[e*3].z*o+s[e*3].w,s[e*3+1].x*a+s[e*3+1].y*r+s[e*3+1].z*o+s[e*3+1].w,s[e*3+2].x*a+s[e*3+2].y*r+s[e*3+2].z*o+s[e*3+2].w)}skin(e,t,n){t.set(0,0,0),n?.set(0,0,0);let s=new In;for(let a=0;a<4;a++){let r=e.w[a];if(r&&(this.xf(e.j[a],e.p,s),t.addScaledVector(s,r),n)){let o=this.bv,l=e.j[a]*3,c=e.n;n.x+=r*(o[l].x*c[0]+o[l].y*c[1]+o[l].z*c[2]),n.y+=r*(o[l+1].x*c[0]+o[l+1].y*c[1]+o[l+1].z*c[2]),n.z+=r*(o[l+2].x*c[0]+o[l+2].y*c[1]+o[l+2].z*c[2])}}return t.multiplyScalar(this.H).add(this.root.position),t}sitePos(e,t){let n=e.match(/^(.*?)([LR]?)$/),s=ai[e]?ai[e]:ai[e.slice(0,-1)],a=ai[e]?"L":e.slice(-1);if(!s)return null;let r=a==="L"?1:-1,o=Be.J[s[0]]??Be.J[s[0]+a];return this.xf(o,[s[1]*r,s[2],s[3]],t),t.multiplyScalar(this.H).add(this.root.position)}glows(e){for(let t in this.glow){let n=this.glow[t],s=this.opt.showPain===!1?0:this.cur.pain[t]||0;if(s<.08){n.visible=!1;continue}n.visible=!0,this.sitePos(t,n.position),n.position.sub(this.root.position).divideScalar(this.H);let a=1+.16*Math.sin(e*3.6);n.scale.setScalar((5+8*s)*a),n.material.opacity=Math.min(.85,.15+s*.6)}}},gx=new Set(["quadrf","vasti","hams","glmax","glmed","gastroc","soleus","tibant","tibpost","fibul","adduct","sart","tfl","piri","foot"]);var Le=i=>document.querySelector(i),xn=Le("#pane"),ci=()=>innerWidth>=900,bx=(i,e)=>{try{localStorage.setItem("la_"+i,e)}catch{}},m={tab:"explore",sex:"m",labels:!0,peel:1,bone:!0,nerve:!1,art:!1,skin:!0,sel:null,selS:"L",selB:null,age:25,playing:!1,speed:1,acts:["walk"],sched:[{age:25,ids:["walk"]}],move:!0,cmp:null,chain:"multif",side:"L",q:0,cplay:!1,rplay:!1,wk:0,src:"chain",rel:new Set,trn:new Set,rmove:!1,auto:!0,lab:{},lsel:"multif",lside:"L",lplay:!1,lwalk:!1,outline:!0},Mt={},yt,Rt,dt,_t,Re,It,Na=1;var Pi=class{constructor(e,t){this.sex=e,this.set(t)}set(e){this.sched=e,this.c=[so(this.sex)]}from(e){this.c=this.c.filter(t=>t.age<=e+1e-6),this.c.length||(this.c=[so(this.sex)])}M(e){let t=this.sched[0];for(let n of this.sched)n.age<=e+1e-6&&(t=n);return t.m||(t.m=zc(t.ids))}at(e){let t=this.c.length-1;for(;t>0&&this.c[t].age>e;)t--;let n=ao(this.c[t]);for(;n.age<e-1e-4;){let s=Math.min(e,Math.floor(n.age+1e-4)+1);for(;n.age<s-1e-4;)Hc(n,this.M(n.age),Math.min(.125,s-n.age));n.age=s,Number.isInteger(s)&&!this.c.some(a=>a.age===s)&&(this.c.push(ao(n)),this.c.sort((a,r)=>a.age-r.age))}return n}},Wt,Zc,Dt,ts=null,Ia=()=>Wt.M(m.age),gu=()=>m.tab==="chain"||m.tab==="lab"||m.tab==="rebuild"&&m.src==="chain";function bu(){let i=gt[m.chain],e=new Set,t=m.tab==="rebuild"?i.steps.length:Math.max(1,Math.ceil(m.q+.001));for(let n=0;n<Math.min(t,i.steps.length);n++)for(let s in i.steps[n][5]){let a=s.slice(0,-1),r=s.slice(-1);r==="B"?(e.add(a+"L"),e.add(a+"R")):e.add(a+(r==="S"?m.side:m.side==="L"?"R":"L"))}if(m.tab==="rebuild")for(let n of m.trn)e.add(n);return e}function ln(){if(!Re)return;let i={skin:m.skin,bone:m.bone,nerve:m.nerve,art:m.art,sel:m.sel,selS:m.selS==="B"?null:m.selS,selB:m.selB,showPain:!0},e;if(m.tab==="chain"||m.tab==="rebuild"&&m.src==="chain"){let n=bu();if(i.mus=s=>s.g==="linea"?0:n.has(s.g+s.s)||!s.s&&n.has(s.g+"L")?1:.16,i.sel=null,i.skin=!1,i.bone=!0,m.tab==="chain")e=ro(m.chain,m.side,m.q);else{let s=gt[m.chain].fix;e=ro(m.chain,m.side,gt[m.chain].steps.length,m.wk/26,{rel:s.release.length?s.release.filter(a=>m.rel.has(a)).length/s.release.length:1,tr:bo().filter(a=>m.trn.has(a)).length/bo().length,set:m.trn}),(m.wk>0&&m.wk<26||m.rplay)&&(i.train=m.trn)}Object.keys(e.nv).some(s=>/sciatic|median|ulnar|brachial/.test(s)&&e.nv[s]>.05)&&(i.nerve=i.nerve)}else if(m.tab==="lab"){e=oo(m.lab);let n=e.inv.size,s=Mt[m.lsel].d,a=r=>r.g===m.lsel&&(m.lside==="B"||!r.s||r.s===m.lside);i.mus=r=>r.g==="linea"?n?0:1:n?e.inv.has(r.g+r.s)||!r.s&&e.inv.has(r.g+"L")||a(r)?1:.16:a(r)?1:(Mt[r.g]?.d||1)<s?.16:1,i.sel=m.lsel,i.selS=m.lside==="B"?null:m.lside,i.skin=!1,i.train=null,i.act={L:{},R:{}};for(let r in m.lab)m.lab[r].mode==="t"&&(i.act[r.slice(-1)][r.slice(0,-1)]=1)}else m.tab==="rebuild"?(e=Aa(ts||Dt,Ia()),i.mus=n=>1,i.skin=!1,i.train=m.trn):m.tab==="ageing"?(e=Aa(Dt,Ia()),i.mus=n=>1,i.skin=!1,m.move&&m.moving&&(i.act=Ia().u)):(e=zs(),i.mus=n=>{let s=Mt[n.g]?.d||1;return m.sel&&n.g===m.sel||s>=m.peel?1:(m.peel>4,0)});if(m.tab==="ageing"&&!m.moving&&(i.act=null),xx(i),e.b=e.b||[1,1,1],i.act&&m.tab!=="lab"){let n={L:{},R:{}},s=.2;for(let a in i.act.R)s=Math.max(s,i.act.R[a]);for(let a of"LR")for(let r in i.act[a])n[a][r]=m.acts.includes("sit")||!m.acts.length?0:$e(.5,.82,i.act[a][r]/s)*.75;i.act=n}if(Re.set(e,i),m.V=e,It&&(It.root.visible=!!m.cmp&&m.tab==="ageing",It.root.visible)){let n=Zc.at(m.age),s={...i,act:null,sel:null};m.move&&m.moving&&m.cmp==="sex"&&(s.act=i.act),It.set(Aa(n,Zc.M(m.age)),s),m.now2=n}let t=m.tab==="ageing"&&m.moving&&m.move?_x():m.tab==="rebuild"&&m.rmove&&m.rplay?m.src==="chain"?ru[m.chain]:"squat":m.tab==="lab"&&m.lwalk?"walk":"idle";Re.play(t),It&&It.play(m.cmp==="sex"?t:"idle"),Na=1,yx()}var bn=null,ou="";function xx(i){let e=m.outline&&(m.tab==="rebuild"&&m.wk>.05&&!(m.rmove&&m.rplay)||m.tab==="lab"&&m.base&&!m.lwalk);if(e&&!bn&&(bn=new Gs(Rt,0).ghostOnly()),!bn||(bn.root.visible=!!e,!e))return;let t=eh(),n=m.tab+m.sex+m.chain+m.side+m.src+Math.round(m.age*4)+(m.tab==="lab"?m.bid:"");n!==ou&&(ou=n,bn.setSex(m.sex==="f"?1:0),bn.cur={p:{...t.p},m:null,t:null}),bn.set({...t,pain:{},nv:{}},{ghost:1,showPain:!1,mus:()=>0,bone:!1})}var eh=()=>m.tab==="lab"?m.base:m.src==="chain"?ro(m.chain,m.side,gt[m.chain].steps.length):Aa(Dt,Ia()),vx=[["lat","Spine lean"],["kyph","Upper-back rounding"],["fhead","Head forward"],["ptilt","Pelvis tipped"],["lord","Lower-back arch"],["pobl","Pelvis uneven"],["tiltn","Head tilt"],["shL","Left shoulder raised"],["shR","Right shoulder raised"],["roundL","Left shoulder rounded"],["roundR","Right shoulder rounded"],["kneeL","Left knee bent"],["kneeR","Right knee bent"],["valgL","Left knee drifting in"],["valgR","Right knee drifting in"],["elbL","Left elbow bent"],["elbR","Right elbow bent"],["wristL","Left wrist bent"],["wristR","Right wrist bent"],["curlL","Left fingers curled"],["curlR","Right fingers curled"],["archL","Left arch",1],["archR","Right arch",1]];function lu(i,e){let t=vx.map(([s,a,r])=>[a,Math.abs(i.p[s]||0),Math.abs(e?.p[s]||0),r]).filter(s=>Math.max(s[1],s[2])>(s[3]?.15:1.5)).sort((s,a)=>Math.max(a[1],a[2])*(a[3]?20:1)-Math.max(s[1],s[2])*(s[3]?20:1)).slice(0,7);if(!t.length)return'<p class="mut">Standing straight. No posture change.</p>';let n=(s,a)=>a?Math.round(s*100)+"%":Math.round(s)+"\xB0";return`<div class="list">${t.map(s=>`<div><span>${s[0]}</span><em>${e?`${n(s[2],s[3])} \u2192 <b style="color:var(--teal)">${n(s[1],s[3])}</b>`:`<b style="color:var(--red)">${n(s[1],s[3])}</b>`}</em></div>`).join("")}</div>`}function xu(i,e,t){let n=Math.abs(i.kyph)+Math.abs(i.fhead)+Math.abs(i.ptilt)+Math.abs(i.lord)*.7+(i.kneeL+i.kneeR)*.8+(i.roundL+i.roundR)*.4+(i.elbL+i.elbR+i.wristL+i.wristR)*.4,s=2*Math.abs(i.lat)+2.2*Math.abs(i.pobl)+1.6*(i.valgL+i.valgR)+2*Math.abs(i.tiltn)+(i.shL+i.shR)*1.5+i.widen*3;return n>s?e*80:t?180:0}var _x=()=>{let i=m.acts;if(!i.length)return"sit";let e=Math.floor(performance.now()/6e3%i.length);return si[i[e]].clip};function yx(){let i={explore:"Tap any muscle or bone",ageing:`Age ${Math.floor(m.age)}, ${(m.acts.map(n=>si[n].n).join(" + ")||si.sit.n).toLowerCase()}`,chain:gt[m.chain].side?m.side==="L"?"Left side":"Right side":"Both sides",rebuild:`Week ${Math.round(m.wk)} of training`,lab:"Weaken or train any muscle",evidence:"Sources and limits"}[m.tab];Le("#status").textContent=i;let e=Le("#cap");if(m.tab==="chain"){let n=gt[m.chain],s=Math.min(n.steps.length-1,Math.max(0,Math.ceil(m.q-.001)-1));e.hidden=!1;let a=m.q<=0?"<small>Start</small>Healthy and balanced":`<small>Step ${s+1} of ${n.steps.length}</small>${n.steps[s][0]}`;e.dataset.h!==a&&(e.innerHTML=a,e.dataset.h=a)}else if(m.tab==="rebuild"){let n=vu(),s=`<small>${to[n][1]}</small>${to[n][0]}`;e.hidden=!1,e.dataset.h!==s&&(e.innerHTML=s,e.dataset.h=s)}else if(m.tab==="lab"){let n=Object.entries(m.lab),s=n.find(o=>o[1].mode==="t"),a=n.find(o=>o[1].mode==="w");e.hidden=!n.length&&!m.base;let r=n.length?s?`<small>Training week ${Math.round(s[1].r*26)}</small>Posture returning`:a?"<small>Muscle fading</small>Posture changing":"<small>Now</small>Weak link in place":"<small>After 26 weeks</small>Back in line";e.dataset.h!==r&&(e.innerHTML=r,e.dataset.h=r)}else e.hidden=!0;let t=Le("#split");t.hidden=!(m.cmp&&m.tab==="ageing"),t.hidden||(Le("#sp1").textContent=m.cmp==="sex"?m.sex==="m"?"Male":"Female":"Your choice",Le("#sp2").textContent=m.cmp==="sex"?m.sex==="m"?"Female":"Male":"Mostly sitting")}var vu=()=>m.wk<2?0:m.wk<4?1:m.wk<12?2:m.wk<20?3:4,xt=null,vo=()=>ci()?430:0,th=()=>ci()?0:Math.round(Le("#sheet").getBoundingClientRect().height);function cn(i,e=[0,84,0],t=null,n=4){let s=t||Ci();xt={a:{p:dt.position.clone(),t:_t.target.clone()},b:{t:new R(...e)},t:0,az:i,el:n,d:s};let a=dt.position.clone().sub(_t.target);xt.az0=Math.atan2(a.x,a.z)*57.296,xt.d0=a.length(),xt.el0=Math.asin(a.y/a.length())*57.296;let r=((i-xt.az0)%360+540)%360-180;xt.az1=xt.az0+r}var Ci=()=>{let i=innerWidth-vo(),e=innerHeight-th(),t=Math.tan(dt.fov/2*Math.PI/180),n=m.cmp&&m.tab==="ageing"?200:92;return Math.max(196/(2*t)*(innerHeight/(e-(ci()?40:96))),n/(2*t)*(innerHeight/i))};function Da(){dt.aspect=innerWidth/innerHeight,dt.setViewOffset(innerWidth,innerHeight,vo()/2,(th()-(ci()?0:30))/2,innerWidth,innerHeight),dt.updateProjectionMatrix(),Na=1}function oi(i){if(!m.auto)return;let e=gt[m.chain],t=m.side==="L"?1:-1,n=/multif|glmax|glmed|hams|gastroc|uptrap|erthor/.test(m.chain),s=nh(m.chain,m.side);if(i<=0){let c=s?s.p:[0,90,0];cn(n?180-t*22:t*24,[c[0]*.6,c[1],0],Math.min(150,Ci()*.62));return}if(i>=e.steps.length-1){cn(n?180-t*10:t*14,[0,84,0],Ci());return}let a=Object.keys(e.steps[i][7]),r=s?s.p[1]:90;if(a.length){let c=a.map(d=>ai[d.replace(/[SOLR]$/,"")]?.[2]||ai[d]?.[2]||90);r=(Math.min(...c)+Math.max(...c))/2}let o=a.some(c=>/eyes|temple|knee(?!in)|wrist|fingers|groin|bladder/.test(c))&&!/lowback|butt|headback/.test(a.join()),l=e.steps[i][6].kyph>12||e.steps[i][6].fhead>8||e.steps[i][6].ptilt;cn(l?t*78:o?t*20:n?180-t*16:t*20,[0,je(r,86,.25),0],Ci()*.74)}var Kc={};function nh(i,e){let t=i+e;if(Kc[t]!==void 0)return Kc[t];let n=null,s=-1;return Be.parts.forEach((a,r)=>{a.c==="M"&&a.g===i&&(a.s===e||!a.s)&&(!n||a.i[1]*a.m>n.i[1]*n.m)&&(n=a,s=r)}),Kc[t]=n?{...Be.vert("M",n.v),id:s}:null}var La=Le("#lb"),bt=La.getContext("2d"),uo,mo,Ua=0,go=0;var Ks=[],cu={Mandible:"Jaw (mandible)","Frontal bone":"Skull (frontal bone)","Parietal bone":"Skull (parietal bone)","Occipital bone":"Skull (occipital bone)",Clavicle:"Collarbone (clavicle)",Scapula:"Shoulder blade (scapula)",Humerus:"Upper arm (humerus)",Radius:"Radius",Ulna:"Ulna",Femur:"Thigh bone (femur)",Patella:"Kneecap (patella)",Tibia:"Shin bone (tibia)",Fibula:"Fibula","Hip bone":"Hip bone (pelvis)",Sacrum:"Sacrum","Body of sternum":"Breastbone (sternum)","Sixth rib":"Ribs","Vertebra L3":"Lower spine (L1\u2013L5)","Vertebra T7":"Upper spine (T1\u2013T12)","Vertebra C5":"Neck spine (C1\u2013C7)",Calcaneus:"Heel bone (calcaneus)",Talus:"Ankle bone (talus)","Third metacarpal bone":"Hand bones (metacarpals)","Second metatarsal bone":"Foot bones (metatarsals)","Scaphoid bone":"Wrist bones (carpals)"},$c={"Sciatic nerve":1,"Tibial nerve":1,"Common fibular nerve":1,"Femoral nerve":1,"Median nerve":1,"Ulnar nerve":1,"Radial nerve":1,"White matter of spinal cord":"Spinal cord","Cauda equina":1,"Axillary nerve":1,"Abdominal aorta":1,"Aortic arch":1,"Femoral artery":1,"Popliteal artery":1,"Brachial artery":1,"Vertebral artery":1,"Internal carotid artery":1,"Radial artery":1,"Left common carotid artery":"Common carotid artery"},Sx={lotrap:"Lower trapezius",scm:"Neck strap (SCM)",lats:"Latissimus dorsi",hand:"Hand muscles",erthor:"Upper-back erectors",erlum:"Lower-back erectors",multif:"Multifidus",glmed:"Gluteus medius",tfl:"Outer hip (TFL)",piri:"Piriformis",vasti:"Vastus (thigh)",sart:"Sartorius",biceps:"Biceps",tibant:"Tibialis anterior",tibpost:"Tibialis posterior",foot:"Foot muscles",hyoid:"Throat muscles",interc:"Rib muscles",tra:"Transversus abd.",ql:"Quadratus lumb.",cuff:"Rotator cuff",fibul:"Fibularis",serpost:"Serratus post."},Zi=null;function Mx(){Zi=[];let i={};Be.parts.forEach((e,t)=>{if(e.c==="M"){let n=e.g+e.s;if(!Mt[e.g])return;let s=e.i[1]*e.m;(!i[n]||i[n].w<s)&&(i[n]={w:s,i:t,p:e})}else e.c==="B"&&cu[e.n]?Zi.push({i:t,p:e,st:"B",t:cu[e.n],pr:3}):(e.c==="N"||e.c==="A")&&$c[e.n]&&Zi.push({i:t,p:e,st:"N",t:$c[e.n]===1?e.n:$c[e.n],pr:2})});for(let e in i){let{i:t,p:n,w:s}=i[e];n.g!=="face"&&Zi.push({i:t,p:n,st:"M",t:Sx[n.g]||Mt[n.g].label,g:n.g,pr:1+Math.min(1,s/6e4)})}for(let e of Zi)e.v=Be.vert(e.st,e.p.v)}function _u(i){let e;i&&(e=[],Be.parts.forEach((l,c)=>{if(l.c==="M"&&Mt[l.g]){let d=c*16+2;e.push([d,Re.tex[d]]),Re.tex[d]=1}}),Re.st.needsUpdate=!0);let t=Math.min(420,Math.round(innerWidth*.62)),n=Math.round(t*innerHeight/innerWidth);(t!==Ua||n!==go)&&(uo?.dispose(),uo=new An(t,n,{minFilter:Ht,magFilter:Ht}),Ua=t,go=n,mo=new Uint8Array(t*n*4));let s=[];for(let l of["M","B","N"])s.push(Re.ms[l].material),Re.ms[l].material=Re.idm;let a=[Re.ms.G,Re.ms.S,Re.ms.X,li,qs,...bn?[bn.root]:[],...It?[It.root]:[]].map(l=>[l,l.visible]);a.forEach(([l])=>l.visible=!1);let r=[];for(let l in Re.glow)r.push([Re.glow[l],Re.glow[l].visible]),Re.glow[l].visible=!1;let o=Rt.background;Rt.background=null,yt.setRenderTarget(uo),yt.setClearColor(0,0),yt.clear(),yt.render(Rt,dt),yt.readRenderTargetPixels(uo,0,0,t,n,mo),yt.setRenderTarget(null),Rt.background=o,a.forEach(([l,c])=>l.visible=c),r.forEach(([l,c])=>l.visible=c),["M","B","N"].forEach((l,c)=>Re.ms[l].material=s[c]),e&&(e.forEach(([l,c])=>Re.tex[l]=c),Re.st.needsUpdate=!0)}var yu=(i,e)=>{let t=Math.round(i/innerWidth*Ua),n=Math.round((1-e/innerHeight)*go);if(t<0||n<0||t>=Ua||n>=go)return-1;let s=(n*Ua+t)*4;return mo[s]+mo[s+1]*256-1},mn=new R,av=new R;function Su(){if(Ks=[],!m.labels||m.cmp&&m.tab==="ageing"||m.tab==="evidence")return;_u();let i=innerWidth-vo(),e=innerHeight-th(),t=i/2,n=ci()?80:112,s=e-(m.tab==="chain"||m.tab==="rebuild"||m.tab==="lab"?96:14),a=Re.opt,r=[],o=[],l=(h,u,p,b,x)=>{(u<t?r:o).push({t:h,x:u,y:p,pr:b,c:x})};if(gu()){for(let h of Zi){if(h.st!=="M"||Re.tex[h.i*16+2]<.9)continue;let p=h.p.s||"L",b=Re.cur.m[p][h.g],x=Re.cur.t[p][h.g];Re.skin(h.v,mn),mn.project(dt);let g=(mn.x+1)/2*innerWidth,f=(1-mn.y)/2*innerHeight;if(g<0||g>i||f<n||f>s||!hu(g,f,h)&&b>.8&&x<.4)continue;let v=(m.tab==="rebuild"&&m.trn.has(h.g+p)&&m.wk>0||m.tab==="lab"&&m.lab[h.g+p]?.mode==="t")&&b<.98?" +":x>.45?" \u2191":b<.9?" \u2193":"";l(h.t+v,g,f,3+x+(1-b)*2,x>.45?"#ff9a6b":b<.9?"#e8c4a4":"#fff")}for(let h in Re.glow)if((Re.cur.pain[h]||0)>.3){Re.sitePos(h,mn),mn.project(dt);let u=(mn.x+1)/2*innerWidth,p=(1-mn.y)/2*innerHeight;if(u<0||u>i||p<n||p>s)continue;let b=h==="eyesR"&&Re.cur.pain.eyesL?null:Yc[h]||Yc[h.slice(0,-1)];b&&l(b+(/^foramen/.test(h)?" squeezed":" strain"),u,p,5,"#ffcf5c")}}else for(let h of Zi){if(h.st==="M"&&m.tab==="explore"&&m.peel>4||Re.tex[h.i*16+2]<.9)continue;Re.skin(h.v,mn),mn.project(dt);let u=(mn.x+1)/2*innerWidth,p=(1-mn.y)/2*innerHeight;if(u<0||u>i||p<n||p>s||!hu(u,p,h))continue;let b=h.g&&h.g===m.sel&&(m.selS==="B"||!m.selS||h.p.s===m.selS)||m.selB&&h.p.n===m.selB,x=h.t,g=h.st==="B"?"#efe6cf":h.st==="N"?"#ffd877":"#fff",f=h.pr;if(m.tab!=="explore"&&h.st==="M"){let w=h.p.s||"L",v=Re.cur.m[w][h.g];Re.cur.t[w][h.g]>.45?(x+=" \u2191",g="#ff9a6b",f+=1):v<.75&&(x+=" "+Math.round(v*100)+"%",g="#e8c4a4",f+=1-v)}l(x,u,p,b?9:f,b?"#8fe6ff":g)}let c=ci()?25:23,d=Math.floor((s-n)/c);for(let[h,u]of[[r,0],[o,1]]){let p=new Set,b=h.sort((v,_)=>_.pr-v.pr).filter(v=>!p.has(v.t)&&p.add(v.t)).slice(0,u?Math.min(d,Math.floor((s-n-(m.tab==="explore",0))/c)):d).sort((v,_)=>v.y-_.y),x=u?Math.max(n,document.querySelector("#tools").getBoundingClientRect().bottom+14):n,g=Math.floor((s-x)/c);b.length>g&&(b=b.sort((v,_)=>_.pr-v.pr).slice(0,Math.max(0,g)).sort((v,_)=>v.y-_.y));let f=x;b.forEach((v,_)=>{v.ly=Math.max(f,v.y),f=v.ly+c});let w=s;for(let v=b.length-1;v>=0;v--)b[v].ly=Math.min(b[v].ly,w),w=b[v].ly-c;b.forEach(v=>{v.sd=u,Ks.push(v)})}}function hu(i,e,t){for(let[n,s]of[[0,0],[4,0],[-4,0],[0,4],[0,-4]]){let a=yu(i+n,e+s);if(a===t.i||a>=0&&t.st==="M"&&Be.parts[a].g===t.g&&Be.parts[a].s===t.p.s||a>=0&&t.st==="B"&&/Vertebra|rib|meta|bone$/.test(t.p.n)&&Be.parts[a].c==="B"&&Be.parts[a].n.split(" ")[0]===t.p.n.split(" ")[0])return!0}return!1}function Mu(){let i=Math.min(devicePixelRatio,2.5);if((La.width!==Math.round(innerWidth*i)||La.height!==Math.round(innerHeight*i))&&(La.width=Math.round(innerWidth*i),La.height=Math.round(innerHeight*i)),bt.setTransform(i,0,0,i,0,0),bt.clearRect(0,0,innerWidth,innerHeight),!Ks.length||es>0)return;let e=innerWidth-vo();bt.font=(ci()?"15px":"13px")+" 'Atkinson Hyperlegible',sans-serif",bt.textBaseline="middle";let t=ci()?230:e*.33;for(let n of Ks){let s=n.t,a=bt.measureText(s).width;if(a>t){let c=s.match(/^(.*?) \((.*)\)$/);for(c&&!/tense|shrink|rebuild/.test(c[2])&&(s=c[1],a=bt.measureText(s).width);a>t&&s.length>6&&(s=s.replace(/.…?$/,"\u2026").replace(/ …$/,"\u2026"),!(s.length<8));)a=bt.measureText(s).width}let r=n.sd?e-10-a:10,o=n.sd?r-5:r+a+5;bt.strokeStyle="rgba(255,255,255,.5)",bt.lineWidth=1,bt.beginPath(),bt.moveTo(o,n.ly);let l=n.sd?o-8:o+8;bt.lineTo(l,n.ly),bt.lineTo(n.x,n.y),bt.stroke(),bt.fillStyle=n.c,bt.beginPath(),bt.arc(n.x,n.y,2.6,0,7),bt.fill(),bt.lineWidth=3.5,bt.strokeStyle="rgba(8,20,21,.85)",bt.lineJoin="round",bt.strokeText(s,r,n.ly),bt.fillText(s,r,n.ly)}}var wx={lab:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9"/>',explore:'<path d="M12 3a2.6 2.6 0 1 1 0 5.2A2.6 2.6 0 0 1 12 3zM5 10l7 1 7-1M12 11v4M12 15l-3 6M12 15l3 6"/>',ageing:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',chain:'<path d="M9.5 14.5l5-5M8 11l-2.2 2.2a3.5 3.5 0 0 0 5 5L13 16M16 13l2.2-2.2a3.5 3.5 0 0 0-5-5L11 8"/>',rebuild:'<path d="M3 12h2M19 12h2M6 8v8M18 8v8M9 6v12M15 6v12M9 12h6"/>',evidence:'<path d="M5 4h9l5 5v11H5zM14 4v5h5M8.5 13h7M8.5 16.5h5"/>'},Tx=[["explore","Explore"],["ageing","Ageing"],["lab","Lab"],["chain","Chain"],["rebuild","Rebuild"],["evidence","Evidence"]];Le("#tabs").innerHTML=Tx.map(([i,e])=>`<button role="tab" data-t="${i}"><svg viewBox="0 0 24 24">${wx[i]}</svg>${e}</button>`).join("");var fo=i=>`<svg viewBox="0 0 24 24">${i?'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>':'<path d="M7 4.5v15l13-7.5z"/>'}</svg>`,vt=i=>`<a href="${Ta[i][2]}" target="_blank" rel="noopener">${Ta[i][0]}</a>`,Ai=(i,e,t)=>`<div class="seg" data-seg="${i}">${e.map(([n,s])=>`<button data-v="${n}" class="${String(t)===String(n)?"on":""}">${s}</button>`).join("")}</div>`,Ra=(i,e)=>`<button class="tog" data-tog="${i}" aria-pressed="${!!m[i]}">${e}<i></i></button>`,Ca=(i,e,t,n,s,a="")=>`<input type="range" id="${i}" min="${e}" max="${t}" step="${n}" value="${s}" style="--f:${(s-e)/(t-e)*100}%;${a}">`;var ih=i=>gt[i]?i:Object.keys(gt).find(e=>gt[e].alias.includes(i)),Qi=i=>i.flatMap(e=>[e+"L",e+"R"]),bo=()=>{let i=gt[m.chain];return i.side?i.fix.train.map(e=>e+m.side):Qi(i.fix.train)},Ex=()=>m.lside==="B"?["L","R"]:[m.lside],Xs=()=>Ex().map(i=>m.lsel+i),xo=i=>{let e=m.lab[i];return e?1-e.d*(1-$e(.08,.95,e.r||0)):1},Ax={lab(){let i=Mt[m.lsel],e=Hs[m.lsel],t=Xs(),n=1-t.reduce((a,r)=>a+xo(r),0)/t.length,s=t.some(a=>m.lab[a]);return`<div class="row nw sp"><div><h2>${i.label}</h2><p class="mut" style="margin:0">${i.lay}. ${e[0]==="t"?"Tends to overwork and bulge":e[0]==="b"?"Shrinks and also tightens":"Tends to shrink"}</p></div><button class="play ${Object.values(m.lab).some(a=>a.mode==="t")?"t":""}" data-do="lplay" aria-label="Play or pause">${fo(m.lplay)}</button></div>
<div class="row sp" style="margin:8px 0">${Ai("lside",[["L","Left"],["R","Right"],["B","Both"]],m.lside)}</div>
<div class="row nw"><button class="pri" style="flex:1" data-lab="w">${e[0]==="t"?"Overwork it":"Weaken it"}</button><button class="pri t" style="flex:1" data-lab="t" ${s?"":"disabled"}>Train it back</button></div>
<label class="mut" style="display:block;margin-top:10px">${e[0]==="t"?"Overworked":"Muscle size"}: <b id="lc" style="color:var(--ink)"></b></label>${Ca("lr",0,100,1,Math.round((1-n)*100),"--c:var(--teal)")}<div class="row sp mut" style="margin-top:-6px"><span>${e[0]==="t"?"Tense":"Weak"}</span><span>${e[0]==="t"?"Relaxed":"Strong"}</span></div>
<p style="margin-top:6px">${e[5]}</p>
<h3>Posture${m.base?": start \u2192 now":""}</h3><div id="lpost"></div><div class="met" id="lmet"></div>
<div id="lwork"></div>
<h3>Speed</h3>${Ai("speed",[[.4,"Slow"],[1,"Normal"],[3,"Fast"]],m.speed)}<div class="row" style="margin-top:12px"><button class="sec" data-do="ltrainall" ${Object.keys(m.lab).length?"":"disabled"}>Train all</button><button class="sec" data-do="lreset">Reset body</button><button class="chip" data-tog="lwalk" aria-pressed="${m.lwalk}">Walk</button><button class="chip" data-tog="outline" aria-pressed="${m.outline}">Start outline</button></div>
<h3>Pick any muscle</h3><p class="mut">Or tap it on the body. You can weaken several at once.</p>${nu.map(([a,r])=>`<p style="margin:10px 0 6px"><b>${a}</b></p><div class="wrap">${r.map(o=>`<button class="chip" data-lpick="${o}" aria-pressed="${o===m.lsel}">${Mt[o].label}</button>`).join("")}</div>`).join("")}
<div class="note" style="margin-top:14px">Most effects here are clinical reasoning about one muscle at a time, drawn larger than life. In real people several muscles change together, and many have no pain. For the studied links, open the Chain tab. Education only, not a diagnosis.</div>`},explore(){let i="";if(m.sel){let e=Mt[m.sel],t=io[m.sel],n=m.sex==="f"?1:0,s=Zd[m.sel];i+=`<div class="row sp"><div><h2>${e.label}</h2><p class="mut" style="margin:0">${e.lay}</p></div>${Ai("selS",[["L","Left"],["R","Right"],["B","Both"]],m.selS||"B")}</div><p>${s[0]} <b>When it fades:</b> ${s[1]}</p><p class="mut">${t[2]?`Measured loss: about ${(t[n]*10).toFixed(0)}% per 10 years from age 25 to 75 (${vt("naruse")}).`:"No direct ageing measurement found for this muscle. The simulator estimates it from neighbouring muscles."}</p>`;let a=ih(m.sel);a&&(i+=`<div class="row"><button class="pri" data-go="lab:${m.sel}">Weaken or train it</button><button class="sec" data-go="chain:${a}">See the chain story</button></div>`)}else m.selB?i+=`<h2>${m.selB}</h2><p>${Rx(m.selB)}</p>`:i+="<h2>Explore the body</h2><p>Tap a muscle or bone on the body. Drag to turn, pinch to zoom.</p>";return i+=`<h3>Peel through the layers</h3>${Ca("peel",1,5,1,m.peel)}<div class="row sp mut" style="margin-top:-6px"><span>Surface</span><span>Deep muscles</span><span>Skeleton</span></div>${Ra("labels","Names")}${Ra("skin","Skin outline")}${Ra("bone","Bones")}${Ra("nerve","Nerves")}${Ra("art","Main arteries")}<h3>Find a muscle</h3><div class="wrap">${Be.groups.filter(e=>e.id!=="face").map(e=>`<button class="chip" data-pick="${e.id}" aria-pressed="${m.sel===e.id}">${e.label}</button>`).join("")}</div>`,i},ageing(){return`<div class="row nw sp"><div class="age"><small>Age</small><span id="ag">${Math.floor(m.age)}</span></div><div class="row nw"><button class="sec" data-do="reset" style="padding:0 14px">Restart</button><button class="play" data-do="play" aria-label="Play or pause ageing">${fo(m.playing)}</button></div></div>${Ca("age",25,100,.25,m.age)}<div class="row sp">${Ai("speed",[[.4,"Slow"],[1,"Normal"],[3,"Fast"]],m.speed)}<button class="chip" data-tog="moving" aria-pressed="${!!m.moving}">Show movement</button></div>
<h3>What do they do each week?</h3><p class="mut">Pick one or combine up to three. You can change it at any age.</p><div class="scr">${Object.entries(si).map(([i,e])=>`<button class="act" data-act="${i}" aria-pressed="${m.acts.includes(i)}"><img src="img/${i}.webp" alt="" loading="lazy"><span>${e.n}</span></button>`).join("")}</div><div id="actd">${Cx()}</div>
<h3>Compared with age 25</h3><div class="met" id="met"></div><div id="chg"></div><h3>Strength over a lifetime</h3><div id="trend"></div>
<h3>Compare side by side</h3><div class="row">${Ai("cmp",[["","Off"],["sit","With sitting"],["sex","Male and female"]],m.cmp||"")}</div><div id="cmpt"></div>
<button class="pri t" style="width:100%;margin-top:14px" data-go="rebuildage">Start training this body</button><p class="mut" style="margin-top:10px">Curves follow typical group averages. Real people vary a lot. <a href="#" data-go="evidence">How the model works</a></p>`},chain(){let i=gt[m.chain];return`<div class="row nw sp"><div><h2>${i.name}</h2><p class="mut" style="margin:0">Starts at: ${Mt[m.chain].label.toLowerCase()}</p></div><button class="play" data-do="cplay" aria-label="Play or pause">${fo(m.cplay)}</button></div>${Ca("cq",0,i.steps.length,.01,m.q)}<div class="row sp">${i.side?Ai("side",[["L","Left"],["R","Right"]],m.side):'<span class="mut">Both sides</span>'}${Ai("speed",[[.4,"Slow"],[1,"Normal"],[3,"Fast"]],m.speed)}</div><div id="now" class="fig" style="margin-top:10px"></div><h3>All steps</h3><div id="steps">${i.steps.map((e,t)=>`<button class="st" data-step="${t}"><span class="n">${t+1}</span><div><b>${e[0]}</b><small>${e[4]}</small></div></button>`).join("")}</div><h3>Choose another weak link</h3><p class="mut">Or tap a muscle on the body.</p>
<div class="wrap">${Object.entries(gt).map(([e,t])=>`<button class="chip" data-chain="${e}" aria-pressed="${m.chain===e}">${t.name}</button>`).join("")}</div>
${m.chain==="uptrap"?`<div class="note r"><b>Stroke signs: F.A.S.T.</b> Face drooping, Arm weakness, Speech difficulty, Time to call 995. ${vt("fast")}</div>`:""}${/multif|glmax/.test(m.chain)?`<div class="note r"><b>See a doctor urgently</b> for back pain with loss of bladder or bowel control, numbness around the groin, growing leg weakness, fever or unexplained weight loss. ${vt("sgback")}</div>`:""}
<div class="note">This is one possible path, not a certainty. Many people have uneven muscles and no pain, and pain often settles.</div><button class="pri t" style="width:100%" data-go="rebuildchain">Rebuild this body</button>`},rebuild(){let i=m.src==="chain",e=gt[m.chain],t=i?e.fix.train:["vasti","glmax","glmed","hams","gastroc","tibant","erthor","lotrap","multif","tra","lats","deltmid","triceps","biceps","faflex","dnf"],n=[...new Set([...m.trn].map(s=>s.slice(0,-1)))].filter(s=>!t.includes(s));return`<div class="row nw sp"><div><h2>${i?e.name:"Body at age "+Math.floor(m.age)}</h2><p class="mut" style="margin:0">Week <b id="wk">${Math.round(m.wk)}</b> of 26</p></div><button class="play t" data-do="rplay" aria-label="Play or pause training">${fo(m.rplay)}</button></div>${Ca("rw",0,26,.1,m.wk,"--c:var(--teal)")}<div class="row sp">${Ai("src",[["chain","Chain problem"],["age","Aged body"]],m.src)}<button class="chip" data-tog="rmove" aria-pressed="${m.rmove}">Exercise</button><button class="chip" data-tog="outline" aria-pressed="${m.outline}">Start outline</button></div>
 ${i&&e.fix.release.length?`<h3>Loosen the tense muscles</h3><div class="wrap">${e.fix.release.map(s=>`<button class="chip a" data-rel="${s}" aria-pressed="${m.rel.has(s)}">${Mt[s].label}</button>`).join("")}</div>`:""}
 <h3>Strengthen the weak muscles</h3><p class="mut">Choose left, right or both. You can also tap a muscle on the body.</p><div class="list">${[...t,...n].map(s=>`<div style="align-items:center"><span>${Mt[s].label}</span><span class="row nw" style="gap:6px">${["L","R"].map(a=>`<button class="chip g" data-trn="${s+a}" aria-pressed="${m.trn.has(s+a)}" aria-label="${a==="L"?"Left":"Right"} ${Mt[s].label}">${a==="L"?"Left":"Right"}</button>`).join("")}</span></div>`).join("")}</div><div id="adv"></div>
 <h3>Posture: start \u2192 now</h3><div id="rpost"></div><div class="met" id="rmet"></div><h3>Step by step</h3><div id="stg">${to.map((s,a)=>`<div class="st t" data-stg="${a}"><span class="n">${a+1}</span><div><b>${s[0]}</b><small>${s[1]}</small><p>${s[2]}</p></div></div>`).join("")}</div>
 ${i?`<h3>Exercises a therapist may choose</h3><p>${e.fix.ex.join(", ")}.</p>`:`<p>${vt("hpb")} advises older adults to do strength and balance work at least 3 days a week. ${vt("hhub")}</p>`}
 <div class="note g">${i&&e.fix.keep>.2?"Some of this curve may stay, because worn discs and bone do not fully reverse. Comfort, strength and balance can still improve a lot.":"Muscle responds at any age. Worn cartilage does not grow back, but stronger muscles often mean less pain and better movement."}</div><p class="mut">Get cleared by a doctor or physiotherapist first if you have pain, osteoporosis, heart disease or a recent fall. Stop if pain is sharp, or if you feel chest pain or giddy.</p>`},evidence(){return kx()}},Rx=i=>/Vertebra|Atlas|Axis|Sacrum/.test(i)?"Part of the spine. Spine bone thins with age, faster in women after menopause, which can wedge the bones and add to a stoop.":/Femur|Hip/.test(i)?"Carries body weight. Hip bone responds to standing, stepping and lifting, and gets little signal from swimming or cycling.":/Radius|Ulna|carp|Scaphoid/.test(i)?"Part of the forearm and wrist. A common fracture site when people put a hand out in a fall.":/disc/i.test(i)?"A cushion between spine bones. Discs dry out and flatten with age.":/rib|stern|cartil/i.test(i)?"Part of the rib cage. Stiffer ribs make breaths shallower.":/Patella|Tibia|Fibula|menisc/.test(i)?"Part of the knee and lower leg. Strong thigh and hip muscles share the load here.":"Bone is living tissue. It keeps renewing itself and gets stronger when muscles pull on it.";function Cx(){let i=m.acts.map(n=>si[n]);if(!i.length)return`<p>${si.sit.d}</p>`;let e=zc(m.acts),t=i.length===1?`<p>${i[0].d}</p><p class="mut">Trains: ${i[0].good}. Misses: ${i[0].miss}.</p>`:"";if(i.length>1){let n=["deltmid","triceps","lats","vasti","glmed","erthor"].filter(s=>e.u.L[s]<.3).map(s=>Mt[s].label.toLowerCase());t+=`<p>Together: ${n.length?"still light on "+n.join(", "):"every major region gets a useful signal"}. Bone signal is ${e.bone[1]>.5?"strong":e.bone[1]>.25?"moderate":"low"}. Balance signal is ${e.bal>.6?"strong":e.bal>.35?"moderate":"low"}.</p>`}return m.acts.some(n=>n==="swim"||n==="cycle")&&(t+=`<p class="mut">Water and bicycles carry your weight, so bone gains little (${vt("swim")}).</p>`),m.acts.includes("walk")&&i.length===1&&(t+=`<p class="mut">Pooled trials in sarcopenia found aerobic exercise alone did not raise strength (${vt("nma2")}).</p>`),m.acts.includes("chores")&&(t+='<p class="mut">Tense areas here: forearm, neck-shoulder and one side of the lower back.</p>'),t}var on=(i,e,t)=>`<span>${i}</span><span class="b"><i style="width:${st(e)*100}%;background:${t||(e>.75?"var(--teal)":e>.55?"#c98a14":"var(--red)")}"></i></span><b>${Math.round(e*100)}%</b>`;function zn(){if(m.tab==="ageing"&&Le("#ag")){Le("#ag").textContent=Math.floor(m.age);let i=Le("#age");i.value=m.age,i.style.setProperty("--f",(m.age-25)/75*100+"%");let e=Ea(Dt);Le("#met").innerHTML=on("Muscle size",Math.min(1.1,e.mus))+on("Strength",e.str)+on("Hip bone",Dt.b[1])+on("Spine bone",Dt.b[0])+on("Balance",Dt.bal)+on("Heart fitness",Dt.heart);let t=m.V;if(t){let n=[];for(let o of Ln)if(o!=="face"){let l=(t.m.L[o]+t.m.R[o])/2;n.push([o,l,t.t.L[o],t.t.R[o]])}let s=n.filter(o=>o[1]<.93).sort((o,l)=>o[1]-l[1]).slice(0,5),a=n.filter(o=>Math.max(o[2],o[3])>.35).sort((o,l)=>Math.max(l[2],l[3])-Math.max(o[2],o[3])).slice(0,5),r=o=>Math.abs(o[2]-o[3])<.15?"both sides":o[2]>o[3]?"more on left":"more on right";Le("#chg").innerHTML=(s.length?`<h3>Shrinking most</h3><div class="list">${s.map(o=>`<div><span>${Mt[o[0]].label}</span><em>${Math.round((1-o[1])*100)}% smaller</em></div>`).join("")}</div>`:'<p class="mut">No clear muscle loss yet.</p>')+(a.length?`<h3>Tense and bulging</h3><div class="list">${a.map(o=>`<div><span>${Mt[o[0]].label}</span><em class="te">${r(o)}</em></div>`).join("")}</div>`:"")+Px(t)}if(m.cmp&&m.now2){let n=Ea(m.now2),s=e;Le("#cmpt").innerHTML=m.cmp==="sit"?`<p>At ${Math.floor(m.age)}: strength ${Math.round(s.str*100)}% with your choice, ${Math.round(n.str*100)}% with mostly sitting.</p>`:`<p>Each is shown against their own age-25 peak. Men start with more muscle, and the gap is widest in the upper body (${vt("jans")}). Women lose bone faster around menopause.</p>`}else Le("#cmpt")&&(Le("#cmpt").innerHTML="");Lx()}if(m.tab==="chain"&&Le("#cq")){let i=gt[m.chain],e=Le("#cq");e.value=m.q,e.style.setProperty("--f",m.q/i.steps.length*100+"%");let t=m.q<=0?-1:Math.ceil(m.q-.001)-1,n=Le("#now");if(n.dataset.i!==String(t)){n.dataset.i=t;let s=i.steps[t];n.innerHTML=s?`<div class="row nw sp" style="font-size:16px;align-items:flex-start"><strong>${t+1}. ${s[0]}</strong><span class="mut" style="white-space:nowrap">${s[4]}</span></div><p style="font-size:16px;margin:4px 0 6px">${s[1]}</p><span class="ev ${s[2]}">${Oc[s[2]][0]}</span><span style="font-size:14px">${s[3].map(vt).join(", ")}</span>`:'<p style="font-size:16px">Press play to see how one weak muscle spreads through the body, step by step.</p>'}document.querySelectorAll("#steps .st").forEach((s,a)=>{s.classList.toggle("done",a<=t)})}if(m.tab==="lab"&&Le("#lr")&&m.V){let i=Xs(),e=i.reduce((h,u)=>h+xo(u),0)/i.length;Le("#lc").textContent=Hs[m.lsel][0]==="t"?Math.round((1-e)*100)+"%":Math.round(45+55*e)+"% of normal";let t=Le("#lr");t.value=e*100,t.style.setProperty("--f",e*100+"%");let n=m.V;Le("#lpost").innerHTML=lu(n,m.base);let s=0,a=0;for(let h of"LR")for(let u of Ln)s=Math.max(s,n.t[h][u]);for(let h in n.pain)a=Math.max(a,n.pain[h]);Le("#lmet").innerHTML=on("Upright posture",du(n.p))+on("Tension",s,s>.5?"var(--amb)":"var(--teal)")+on("Strain signals",a,a>.5?"var(--red)":"var(--teal)");let r=Object.keys(m.lab),o=h=>`${Mt[h.slice(0,-1)].label}, ${h.endsWith("L")?"left":"right"}`,l=[];for(let h of"LR")for(let u of Ln)n.t[h][u]>.3&&!m.lab[u+h]&&l.push([o(u+h),n.t[h][u]]);let c=(r.length?`<h3>Muscles you changed</h3><div class="list">${r.map(h=>`<div style="align-items:center"><span>${o(h)}<br><span class="mut">${m.lab[h].mode==="t"?"Training, week "+Math.round(m.lab[h].r*26):Hs[h.slice(0,-1)][0]==="t"?"Overworked":Math.round(45+55*xo(h))+"% of normal size"}</span></span><button class="sec" style="min-height:42px;padding:0 14px" data-lone="${h}">${m.lab[h].mode==="t"?"Weaken":"Train"}</button></div>`).join("")}</div>`:"")+(l.length?`<h3>Tense because of it</h3><div class="list">${l.sort((h,u)=>u[1]-h[1]).map(h=>`<div><span>${h[0]}</span><em class="te">${h[1]>.65?"Bulging":"Tight"}</em></div>`).join("")}</div>`:""),d=Le("#lwork");d.dataset.h!==c&&(d.innerHTML=c,d.dataset.h=c)}if(m.tab==="rebuild"&&Le("#rw")){Le("#wk").textContent=Math.round(m.wk);let i=Le("#rw");i.value=m.wk,i.style.setProperty("--f",m.wk/26*100+"%");let e=vu();document.querySelectorAll("#stg .st").forEach((r,o)=>{r.classList.toggle("done",o<=e),r.classList.toggle("on",o===e)});let t=m.V;if(t){let r,o=0,l=m.src==="chain"?[...new Set([...bu()])]:[...m.trn],c=m.src==="chain"?l.map(u=>t.m[u.slice(-1)][u.slice(0,-1)]):l.map(u=>{let p=ts||Dt,b=u.slice(-1),x=u.slice(0,-1);return p.m[b][x]*p.n[b][x]});r=c.length?c.reduce((u,p)=>u+p,0)/c.length:0;for(let u of"LR")for(let p of Ln)o=Math.max(o,t.t[u][p]);let d=du(t.p),h=0;for(let u in t.pain)h=Math.max(h,t.pain[u]);Le("#rpost").innerHTML=lu(t,eh()),Le("#rmet").innerHTML=on(m.src==="chain"?"Muscle size":"Strength",Math.min(1,r))+on("Upright posture",d)+on("Tension",o,o>.5?"var(--amb)":"var(--teal)")+on("Strain signals",h,h>.5?"var(--red)":"var(--teal)")}let n=gt[m.chain].fix,s=!m.trn.size,a=m.src==="chain"&&n.release.length&&!m.rel.size;Le("#adv").innerHTML=s?'<div class="note r">Nothing is being strengthened. Loosening alone gives short relief, then the tension returns because the weak muscle is still weak.</div>':a?'<div class="note">The tight muscles are not being loosened, so posture improves more slowly.</div>':m.src==="chain"&&bo().some(r=>!m.trn.has(r))?`<div class="note">Not trained: ${bo().filter(r=>!m.trn.has(r)).map(r=>(r.endsWith("L")?"left ":"right ")+Mt[r.slice(0,-1)].label.toLowerCase()).join(", ")}. Watch how much posture is left uncorrected.</div>`:""}}var du=i=>st(1-(i.kyph/70+i.fhead/70+Math.abs(i.lat)/42+Math.abs(i.pobl)/36+(i.kneeL+i.kneeR)/110+(i.roundL+i.roundR)/90+(i.shL+i.shR)/80+(i.valgL+i.valgR)/60+Math.abs(i.ptilt)/60+(i.archL+i.archR)/8+(i.wristL+i.wristR+i.curlL+i.curlR)/260+Math.abs(i.lord)/90+(i.elbL+i.elbR)/200)),Px=i=>{let e=i.p,t=[];return e.kyph>8&&t.push(["Upper back rounding",e.kyph>28?"Marked":e.kyph>16?"Moderate":"Mild"]),e.fhead>7&&t.push(["Head forward",e.fhead>20?"Marked":"Mild to moderate"]),e.kneeL>6&&t.push(["Knees stay bent",e.kneeL>16?"Marked":"Mild"]),e.valgL>2.5&&t.push(["Knees drift inwards",e.valgL>6?"Moderate":"Mild"]),Math.abs(e.lat)>1&&t.push(["Trunk leans "+(e.lat>0?"left":"right"),Math.abs(e.lat)>3?"Moderate":"Slight"]),e.archL>.2&&t.push(["Foot arch flattens",e.archL>.6?"Moderate":"Mild"]),t.length?`<h3>Posture changes</h3><div class="list">${t.map(n=>`<div><span>${n[0]}</span><em>${n[1]}</em></div>`).join("")}</div>`:""},uu="";function Lx(){let i=m.sex+JSON.stringify(m.sched.map(c=>[c.age,c.ids]))+Math.round(m.age),e=Le("#trend");if(!e||i===uu&&e.innerHTML)return;uu=i;let t=c=>{let d=[];for(let h=25;h<=100;h+=5)d.push([h,Ea(c.at(h)).str]);return d},n=t(new Pi(m.sex,[{age:25,ids:["sit"]}])),s=t(Wt),a=c=>30+(c-25)/75*300,r=c=>128-c*108,o=c=>c.map((d,h)=>(h?"L":"M")+a(d[0]).toFixed(1)+" "+r(d[1]).toFixed(1)).join(""),l=Ea(Dt).str;e.innerHTML=`<svg class="tr" viewBox="0 0 345 150" role="img" aria-label="Strength by age for your choice and for mostly sitting">${[0,.5,1].map(c=>`<line x1="30" x2="330" y1="${r(c)}" y2="${r(c)}" stroke="#ddd5c5"/><text x="25" y="${r(c)+4}" text-anchor="end" font-size="11" fill="#54625f">${c*100}%</text>`).join("")}${[25,50,75,100].map(c=>`<text x="${a(c)}" y="145" text-anchor="middle" font-size="11" fill="#54625f">${c}</text>`).join("")}<path d="${o(n)}" fill="none" stroke="#a89c84" stroke-width="2.5" stroke-dasharray="5 4"/><path d="${o(s)}" fill="none" stroke="#0c6f62" stroke-width="3"/><circle cx="${a(m.age)}" cy="${r(l)}" r="5" fill="#b1301c" stroke="#fff" stroke-width="2"/></svg><p class="mut" style="margin-top:-2px"><b style="color:#0c6f62">Solid:</b> your choice. <b style="color:#7d7159">Dashed:</b> mostly sitting.</p>`}var fu=(i,e,t,n="%")=>{let s=a=>Math.max(0,Math.abs(a)/t*100);return`<div class="cmp"><span>Trained</span><span class="b"><i style="width:${s(i)*.72}%"></i>${i>0?"+":""}${i}${n}</span><span>Not trained</span><span class="b n"><i style="width:${s(e)*.72}%"></i>${e>0?"+":""}${e}${n}</span></div>`};function kx(){return`<h2>Can you still build muscle and bone after 80?</h2><p><b>Muscle: yes.</b> Trials in people in their late 80s and 90s show clear gains in strength and size. <b>Bone: a little.</b> Training mostly slows bone loss. Small rises have been measured, mainly around age 65, and there is much less research above 80.</p>
<div class="big"><div class="fig"><b>+174%</b><p>average strength gain after 8 weeks at age 90, with thigh muscle area up 9%. Only 9 people finished. ${vt("fia90")}</p></div><div class="fig"><b>+11%</b><p>thigh muscle size after 12 weeks in people over 85, about the same as those aged 65 to 75 (+10%). ${vt("marz")}</p></div></div>
<h3>Strength at mean age 87, 10 weeks</h3>${fu(113,3,113)}<p class="mut">100 nursing-home residents aged 72 to 98. Walking speed rose about 12% and stair power 28%. A supplement without exercise did not help. ${vt("fia94")}</p>
<h3>Spine bone density, 8 months</h3>${fu(2.9,-1.2,2.9)}<p class="mut">101 women, average age 65, with low bone mass. Heavy lifting twice a week, closely supervised. At the hip neck: +0.3% against \u22121.9%. ${vt("lift")} Do not copy this without a professional.</p>
<h3>Hip bone over 5 years</h3><p>Women who did weighted-vest and jumping exercise from about 64 to 70 kept their hip bone, while the comparison group lost 3 to 4%. ${vt("vest")}</p>
<h3>Can posture improve?</h3><p>Yes, modestly. Six months of spine strengthening reduced the upper-back curve by about 3 degrees in adults aged 60 to 88. ${vt("sheaf")} The simulator exaggerates movement so you can see it.</p>
<h3>Which exercise works best?</h3><p>For older adults with sarcopenia, resistance exercise, alone or with balance and aerobic work, ranked best for quality of life and function. ${vt("nma")}</p>
<h2 style="margin-top:24px">Singapore</h2><div class="big"><div class="fig w"><b>1 in 3</b><p>adults aged 60 and above in the Yishun Study had sarcopenia (32.2%; men 33.7%, women 30.9%). ${vt("yish")}</p></div><div class="fig w"><b>1 in 5</b><p>aged 65 and above had low muscle mass (20.6%; men 15.5%, women 24.9%). ${vt("shld")}</p></div></div>
<p><b>National advice for older adults:</b> strength and balance activities at least 3 days a week, plus 150 to 300 minutes of moderate aerobic activity a week. ${vt("hpb")} ${vt("hhub")}</p>
<h2 style="margin-top:24px">Men and women</h2><p>Loss of muscle size per 10 years, measured between about 25 and 75. ${vt("naruse")}</p><table><tr><th>Muscle</th><th>Men</th><th>Women</th></tr>${[["Front thigh",5.2,5.5],["Back thigh",3.7,3.2],["Inner thigh",1.6,2.6],["Calf",2.6,5.6],["Shin",.9,2.5],["Hip flexor (psoas)",5.8,5.8]].map(i=>`<tr><td>${i[0]}</td><td>${i[1]}%</td><td>${i[2]}%</td></tr>`).join("")}</table><p class="mut" style="margin-top:8px">Men lost strength at almost twice the rate of women, but started higher. Strength fell about 3 times faster than size in both. ${vt("good")} In women, bone loss speeds up around menopause.</p>
<h2 style="margin-top:24px">How sure are we?</h2>${Object.entries(Oc).map(([i,e])=>`<p><span class="ev ${i}">${e[0]}</span>${e[1]}.</p>`).join("")}
<h3>What this model cannot do</h3><p>It uses group averages and simple rules, checked against the trials above. Muscles without published ageing data (such as the buttocks and shoulder) are estimated. Chain effects show one plausible path. Shrinking, bulging and posture are drawn larger than life so they are visible. The female body is adapted from a male reference dataset and is not a scan of a woman.</p>
<div class="note r"><b>Disclaimer.</b> For education only. Not medical advice, diagnosis or treatment. See a doctor or physiotherapist about pain, numbness, weakness or falls, and before starting a new programme. In an emergency in Singapore, call 995.</div>
<h3>All sources</h3>${Object.keys(Ta).map(i=>`<p style="font-size:15px">${vt(i)}<br><span class="mut">${Ta[i][1]}</span></p>`).join("")}
<h3>3D anatomy credits</h3><p class="mut">BodyParts3D, The Database Center for Life Science, CC BY-SA 2.1 Japan. Z-Anatomy, the open source atlas of anatomy, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Meshes were simplified, rigged and recoloured for this app. The adapted 3D model files are shared under CC BY-SA 4.0.</p>`}function Ke(i){let e=xn.scrollTop,t=xn.querySelector(".scr")?.scrollLeft;if(xn.innerHTML=Ax[m.tab](),xn.scrollTop=i?e:0,i&&t){let n=xn.querySelector(".scr");n&&(n.scrollLeft=t)}document.querySelectorAll("#tabs button").forEach(n=>n.setAttribute("aria-selected",n.dataset.t===m.tab)),document.querySelectorAll("#sex button").forEach(n=>n.classList.toggle("on",n.dataset.v===m.sex)),Le("#tools [data-a=labels]").setAttribute("aria-pressed",m.labels),ln(),zn()}function ri(i){let e=m.tab;if(m.tab=i,m.playing=m.cplay=m.rplay=m.lplay=!1,i!=="rebuild"&&(m.wk=0,ts=null),m.auto=!0,Ke(),i==="chain")oi(m.q<=0?0:Math.ceil(m.q)-1);else if(i==="rebuild"){let t=/multif|glmax|glmed|hams|gastroc|uptrap|erthor/.test(m.chain),n=eh().p;cn(xu(n,m.side==="L"?1:-1,t))}else i==="lab"?$s():e!==i&&i!=="evidence"&&cn(i==="ageing"?28:0)}function $s(){if(Object.keys(m.lab).length){let i=nh(m.lsel,m.lside==="R"?"R":"L");cn(xu((m.base||oo(Object.fromEntries(Object.entries(m.lab).map(([e])=>[e,{d:1}])))).p,m.lside==="R"?-1:1,i&&i.n[2]<0))}else Qc(m.lsel,m.lside==="R"?"R":"L"),xt.d=Math.min(Ci(),260)}function ka(i,e){if(m.lwalk=!1,e==="w"){m.base=null;for(let t of i){let n=m.lab[t];m.lab[t]={d:n?Math.max(.02,1-xo(t)):.02,r:0,mode:"w"}}}else{if(i=i.filter(t=>m.lab[t]),!i.length)return;for(let t of i){let n=m.lab[t];n.mode!=="t"&&(m.lab[t]={d:Math.max(n.d,.05),r:0,mode:"t"})}m.base=oo(m.lab),m.bid=(m.bid||0)+1}m.lplay=!0,Ke(1),$s()}function Ix(i){let e=!1;for(let t in m.lab){let n=m.lab[t];n.mode==="w"?(n.d=Math.min(1,n.d+i*.2*m.speed),n.d>=1?n.mode=null:e=!0):n.mode==="t"&&(n.r+=i*.1*m.speed,n.r>=1?delete m.lab[t]:e=!0)}ln(),gn-Ri>.12&&(Ri=gn,zn()),e||(m.lplay=!1,Ke(1))}function js(i,e=0){m.chain=i,m.q=e,m.cplay=!1,m.auto=!0;let t=gt[i].fix;m.rel=new Set(t.release),m.trn=new Set(Qi(t.train)),m.wk=0}function wu(){let i=m.sched[m.sched.length-1];m.sched=m.sched.filter(e=>e.age<m.age-1e-6),m.sched.push({age:m.sched.length?m.age:25,ids:[...m.acts]}),Wt.sched=m.sched,Wt.from(m.age),m.sched.length===1&&(Wt.c=[so(m.sex)]),Ys(),Dt=Wt.at(m.age)}function Ys(){Zc=m.cmp==="sex"?new Pi(m.sex==="m"?"f":"m",m.sched):new Pi(m.sex,[{age:25,ids:["sit"]}]),m.cmp&&!It&&(It=new Gs(Rt,0)),It&&It.setSex(m.cmp==="sex"?m.sex==="m"?1:0:m.sex==="f"?1:0),Tu()}function Tu(){let i=m.cmp&&m.tab==="ageing";Re.tx=i?-46:0}function sh(i){let e=Ia(),t=JSON.parse(JSON.stringify(e));for(let r of m.trn)t.u[r.slice(-1)][r.slice(0,-1)]=.88;t.flex=Math.max(t.flex,.5);let n=Qi(["vasti","glmax","glmed"]).filter(r=>m.trn.has(r)).length/6;t.bal=Math.max(t.bal,.3+.5*n),t.bone=t.bone.map((r,o)=>Math.max(r,o===1?.7*n:.4*(m.trn.size>10?1:.4)));for(let r of"LR")for(let o in t.t[r])t.t[r][o]*=.4;let s=ao(Dt),a=s.age;for(let r=0;r<i-1e-6;r+=.5)Hc(s,t,Math.min(.5,i-r)/52);return s}document.addEventListener("click",i=>{let e=i.target.closest("button,a");if(!e)return;let t=e.dataset;if(t.t)return ri(t.t);if(e.closest("#sex"))return m.sex=t.v,bx("sex",m.sex),Re.setSex(m.sex==="f"?1:0),Wt=new Pi(m.sex,m.sched),Ys(),Dt=Wt.at(m.age),Ke(1);if(t.a){if(t.a==="labels")m.labels=!m.labels,Ke(1);else if(t.a==="key"){let s=Le("#key");s.hidden=!s.hidden,e.setAttribute("aria-pressed",!s.hidden)}else m.auto=!1,cn({front:0,side:90,back:180}[t.a]);return}if(t.seg)return;let n=e.closest("[data-seg]");if(n){let s=n.dataset.seg,a=t.v;if(s==="speed"&&(a=+a),s==="cmp")return m.cmp=a||null,Ys(),Ke(1),cn(m.cmp?0:28);if(s==="side")return m.side=a,m.auto=!0,Ke(1),oi(Math.max(0,Math.ceil(m.q)-1));if(s==="selS")return m.selS=a,Ke(1),Qc(m.sel,a==="R"?"R":"L");if(s==="lside")return m.lside=a,Ke(1),$s();if(s==="src"){if(m.src=a,m.wk=0,m.rplay=!1,ts=null,a==="age")m.age<60&&(m.age=78,Dt=Wt.at(78)),m.trn=new Set(Qi(["vasti","glmax","glmed","erthor","lotrap","multif"]));else{let r=gt[m.chain].fix;m.trn=new Set(Qi(r.train)),m.rel=new Set(r.release)}return ri("rebuild")}return m[s]=a,Ke(1)}if(t.tog)return m[t.tog]=!m[t.tog],t.tog==="moving"&&(m.move=!0),Ke(1);if(t.lpick)return m.lsel=t.lpick,Ke(1),xn.scrollTop=0,$s();if(t.lab)return ka(Xs(),t.lab);if(t.lone)return ka([t.lone],m.lab[t.lone].mode==="t"?"w":"t");if(t.act){let s=m.acts.indexOf(t.act);return s>=0?m.acts.splice(s,1):(t.act==="sit"?m.acts=[]:m.acts=m.acts.filter(a=>a!=="sit"),m.acts.push(t.act),m.acts.length>3&&m.acts.shift()),wu(),m.moving=!0,Ke(1)}if(t.pick)return m.sel=m.sel===t.pick?null:t.pick,m.selB=null,m.sel&&(m.peel=Math.min(5,Mt[m.sel].d),Qc(m.sel,m.selS==="R"?"R":"L")),xn.scrollTop=0,Ke();if(t.chain)return js(t.chain),m.cplay=!0,Ke(1),xn.scrollTop=0,oi(0);if(t.step)return m.q=+t.step+1,m.cplay=!1,m.auto=!0,Ke(1),xn.scrollTop=0,oi(+t.step);if(t.rel)return m.rel.has(t.rel)?m.rel.delete(t.rel):m.rel.add(t.rel),Ke(1);if(t.trn)return ah(t.trn);if(t.go){i.preventDefault();let[s,a]=t.go.split(":");if(s==="lab")m.lsel=a,m.lside=m.selS||"B",ri("lab");else if(s==="chain")js(a),ri("chain"),m.cplay=!0,Ke(1);else if(s==="train"){let r=ih(a);r&&js(r),m.src="chain",m.trn.add(a+"L"),m.trn.add(a+"R"),ri("rebuild")}else if(s==="rebuildage")m.src="age",m.trn=new Set(Qi(["vasti","glmax","glmed","erthor","lotrap","multif"])),ri("rebuild"),m.rplay=!0,Ke(1);else if(s==="rebuildchain"){m.src="chain";let r=gt[m.chain].fix;m.rel=new Set(r.release),m.trn=new Set(Qi(r.train)),ri("rebuild"),m.rplay=!0,Ke(1)}else ri(s);return}if(t.do){if(t.do==="play"&&(m.age>=100&&(m.age=25),m.playing=!m.playing),t.do==="reset"&&(m.age=25,m.playing=!1,m.sched=[{age:25,ids:[...m.acts]}],Wt=new Pi(m.sex,m.sched),Ys(),Dt=Wt.at(25)),t.do==="cplay"&&(m.q>=gt[m.chain].steps.length&&(m.q=0),m.cplay=!m.cplay,m.auto=!0,m.cplay&&oi(Math.floor(m.q))),t.do==="lplay"){if(!m.lplay&&!Object.values(m.lab).some(s=>s.mode))return ka(Xs(),Xs().some(s=>m.lab[s])?"t":"w");m.lplay=!m.lplay}return t.do==="ltrainall"?ka(Object.keys(m.lab),"t"):(t.do==="lreset"&&(m.lab={},m.base=null,m.lplay=!1),t.do==="rplay"&&(m.wk>=26&&(m.wk=0),m.rplay=!m.rplay),Ke(1))}if(e.id==="go"){let s=Le("#load");s.style.opacity=0,setTimeout(()=>s.remove(),500)}});function ah(i){m.trn.has(i)?m.trn.delete(i):m.trn.add(i),m.src==="age"&&(ts=sh(m.wk)),Ke(1)}function Qc(i,e){let t=nh(i,e);if(!t)return;m.auto=!1;let n=Math.atan2(t.n[0],t.n[2])*57.3;cn(n*.85,[t.p[0]*.6,t.p[1],0],Math.min(Ci(),135))}xn.addEventListener("input",i=>{let e=i.target,t=+e.value;if(e.style.setProperty("--f",(t-e.min)/(e.max-e.min)*100+"%"),e.id==="lr"){m.lplay=!1;for(let n of Xs()){let s=m.lab[n],a=t/100;if(s&&s.mode==="t"){let r=0,o=1;for(let l=0;l<18;l++){let c=(r+o)/2;1-s.d*(1-$e(.08,.95,c))<a?r=c:o=c}s.r=r}else a>=.995?delete m.lab[n]:m.lab[n]={d:1-a,r:0,mode:null}}ln(),zn()}if(e.id==="peel"&&(m.peel=t,ln()),e.id==="age"&&(m.playing=!1,m.age=t,Dt=Wt.at(t),ln(),zn()),e.id==="cq"){m.cplay=!1;let n=Math.ceil(m.q);m.q=t,Math.ceil(t)!==n&&oi(Math.max(0,Math.ceil(t)-1)),ln(),zn()}e.id==="rw"&&(m.rplay=!1,m.wk=t,m.src==="age"&&(ts=sh(t)),ln(),zn())});xn.addEventListener("change",i=>{i.target.type==="range"&&Ke(1)});{let i=Le("#grab"),e=null,t,n;i.addEventListener("pointerdown",s=>{e=s.clientY,t=Le("#sheet").offsetHeight,n=0,i.setPointerCapture(s.pointerId)}),i.addEventListener("pointermove",s=>{if(e===null)return;let a=st(t+e-s.clientY,110,innerHeight*.86);n=Math.max(n,Math.abs(e-s.clientY)),document.documentElement.style.setProperty("--sh",a+"px"),Da()}),i.addEventListener("pointerup",()=>{if(n<5){let s=Le("#sheet").offsetHeight;document.documentElement.style.setProperty("--sh",s<innerHeight*.35?"46vh":"110px")}e=null,Da(),cn(Math.atan2(dt.position.x-_t.target.x,dt.position.z-_t.target.z)*57.3)})}var Ws=null;function pu(i,e){_u(gu());let t=-1;for(let s of[0,5,10]){for(let a=0;a<(s?8:1)&&(t=yu(i+Math.cos(a*.785)*s,e+Math.sin(a*.785)*s),!(t>=0));a++);if(t>=0)break}if(t<0){m.tab==="explore"&&(m.sel=m.selB=null,Ke(1));return}let n=Be.parts[t];if(m.tab==="rebuild"&&n.c==="M"&&Mt[n.g]&&n.g!=="face")return ah(n.g+(n.s||"L"));if(m.tab==="lab"&&n.c==="M"&&Hs[n.g])return m.lsel=n.g,m.lside!=="B"&&n.s&&(m.lside=n.s),Ke(1),xn.scrollTop=0,$s();if(m.tab==="chain"&&n.c==="M"){let s=ih(n.g);s&&(m.side=n.s||"L",js(s),m.cplay=!0,Ke(),oi(0));return}(m.tab==="ageing"||m.tab==="evidence")&&(m.tab="explore"),n.c==="M"&&Mt[n.g]?(m.sel=n.g,m.selS=n.s||"B",m.side=n.s||"L",m.selB=null):(m.selB=n.n,m.selS=n.s,m.sel=null),Ke()}var li,qs,es=0,Pa=0,gn=0,mu=0;async function Dx(){yt=new Lr({canvas:Le("#gl"),antialias:!0,powerPreference:"high-performance"}),yt.setPixelRatio(Math.min(devicePixelRatio,ci()?1.75:2)),yt.setSize(innerWidth,innerHeight,!1),yt.toneMapping=wc,yt.toneMappingExposure=1.12,Rt=new Us;{let r=document.createElement("canvas");r.width=16,r.height=256;let o=r.getContext("2d"),l=o.createLinearGradient(0,0,0,256);l.addColorStop(0,"#16292b"),l.addColorStop(.45,"#294547"),l.addColorStop(1,"#0c1819"),o.fillStyle=l,o.fillRect(0,0,16,256);let c=new Wi(r);c.colorSpace=$t,Rt.background=c}dt=new Bt(26,innerWidth/innerHeight,10,3e3),dt.position.set(120,100,520);let i=new Ds(yt);Rt.environment=i.fromScene(new eo,.04).texture,Rt.environmentIntensity=.55;let e=new ji(16773602,2.5);e.position.set(120,240,200),Rt.add(e);let t=new ji(10473727,2.1);t.position.set(-180,160,-220),Rt.add(t);let n=new ji(16762539,.7);n.position.set(-200,40,160),Rt.add(n);let s=new ji(16777215,.55);dt.add(s),Rt.add(dt);{let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d"),l=o.createRadialGradient(128,128,4,128,128,128);l.addColorStop(0,"rgba(0,0,0,.62)"),l.addColorStop(.35,"rgba(0,0,0,.28)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,256,256),li=new et(new Is(150,150),new Mi({map:new Wi(r),transparent:!0,depthWrite:!1})),li.rotation.x=-Math.PI/2,li.renderOrder=-1,Rt.add(li)}{let r=[];for(let o=0;o<178;o+=5)r.push(new R(0,o,-3),new R(0,o+2.6,-3));qs=new Nr(new Gt().setFromPoints(r),new ya({color:13625572,transparent:!0,opacity:.55,depthTest:!1})),qs.renderOrder=7,qs.visible=!1,Rt.add(qs)}_t=new Qr(dt,yt.domElement),_t.target.set(0,84,0),_t.enableDamping=!0,_t.dampingFactor=.09,_t.minDistance=45,_t.maxDistance=1100,_t.maxPolarAngle=1.75,_t.addEventListener("start",()=>{xt=null,m.auto=!1}),_t.addEventListener("change",()=>{es=.25,Na=1}),yt.domElement.addEventListener("pointerdown",r=>Ws=[r.clientX,r.clientY,performance.now()]),yt.domElement.addEventListener("pointerup",r=>{Ws&&Math.hypot(r.clientX-Ws[0],r.clientY-Ws[1])<8&&performance.now()-Ws[2]<450&&pu(r.clientX,r.clientY),Ws=null});try{await au("data/",r=>Le("#lp").style.width=r*100+"%")}catch(r){throw Le("#lt").textContent="The 3D model could not load. Check your connection and reload.",r}Mt=Object.fromEntries(Be.groups.map(r=>[r.id,r])),Mx();try{m.sex=localStorage.getItem("la_sex")||"m"}catch{}Re=new Gs(Rt,m.sex==="f"?1:0),Wt=new Pi(m.sex,m.sched),Dt=Wt.at(25),Ys(),js("multif"),Da(),Ke();let a=Ci();_t.target.set(0,84,0),dt.position.set(a*.42,100,a*.9),cn(0),addEventListener("resize",()=>{yt.setSize(innerWidth,innerHeight,!1),Da(),cn(Math.atan2(dt.position.x-_t.target.x,dt.position.z-_t.target.z)*57.3)}),yt.compile(Rt,dt),window.__shot||requestAnimationFrame(Au),window.LA={labDo:ka,labCam:$s,S:m,step:Eu,go:ri,setChain:js,render:Ke,view:cn,chainCam:oi,get body(){return Re},get body2(){return It},cam:dt,ctl:_t,rn:yt,scene:Rt,refresh:ln,fit:Ci,togTrain:ah,acts:wu,mk2:Ys,setAge(r){m.age=r,Dt=Wt.at(r),ln(),zn()},labels(){es=0,Su(),Mu()},lab:()=>Ks,DATA:Be,offset:Da,pick:pu},Le("#lt").hidden=!0,document.querySelector("#load .bar").hidden=!0,Le("#agree").hidden=!1}var Ri=0;function Eu(i){gn+=i;let e=m.speed;if(m.tab==="ageing"&&m.playing&&(m.age=Math.min(100,m.age+i*2.6*e),m.age>=100&&(m.playing=!1),Dt=Wt.at(m.age),ln(),gn-Ri>.12&&(Ri=gn,zn()),m.playing||Ke(1)),m.tab==="chain"&&m.cplay){let t=gt[m.chain].steps.length,n=Math.floor(m.q+1e-6),s=m.q-Math.floor(m.q),a=s>.55||s===0?.16:.4;m.q=Math.min(t,m.q+i*a*e);let r=Math.floor(m.q+1e-6);r!==n&&r<t&&oi(r),ln(),gn-Ri>.12&&(Ri=gn,zn()),m.q>=t&&(m.cplay=!1,Ke(1))}if(m.tab==="lab"&&m.lplay&&Ix(i),m.tab==="rebuild"&&m.rplay&&(m.wk=Math.min(26,m.wk+i*1.25*e),m.src==="age"&&(ts=sh(m.wk)),ln(),gn-Ri>.12&&(Ri=gn,zn()),m.wk>=26&&(m.rplay=!1,Ke(1))),m.tab==="ageing"&&m.moving&&m.acts.length>1&&Math.random()<i*2&&ln(),xt){xt.t=Math.min(1,xt.t+i*1.15);let t=$e(0,1,xt.t),n=je(xt.az0,xt.az1,t)/57.296,s=je(xt.el0,xt.el,t)/57.296,a=je(xt.d0,xt.d,t);_t.target.lerpVectors(xt.a.t,xt.b.t,t),dt.position.set(_t.target.x+Math.sin(n)*Math.cos(s)*a,_t.target.y+Math.sin(s)*a,_t.target.z+Math.cos(n)*Math.cos(s)*a),dt.lookAt(_t.target),es=.2,xt.t>=1&&(xt=null)}else _t.update();Tu();{let t=dt.matrixWorld.elements,n=Math.hypot(t[0],t[2])||1,s=t[0]/n,a=t[2]/n,r=Re.tx?46:0;Re.ox=(Re.ox||0)+(r-(Re.ox||0))*Math.min(1,i*6),Re.root.position.set(-s*Re.ox,0,-a*Re.ox),It&&It.root.position.set(s*46,0,a*46),li.rotation.z=Math.atan2(-a,s)}Re.update(i,gn),bn?.root.visible&&(bn.root.position.copy(Re.root.position),bn.update(i,gn)),qs.visible=(m.tab==="rebuild"||m.tab==="lab")&&Re.clip==="idle",It?.root.visible&&It.update(i,gn),li.position.x=(It?.root.visible,0),li.scale.x=It?.root.visible?1.7:1,li.visible=Re.clip!=="swim"}var Jc=0,po=0;function Au(i){requestAnimationFrame(Au),Pa&&i-Pa<400&&!document.hidden&&(po++,Jc+=i-Pa,po===70&&(Jc/po>30&&yt.getPixelRatio()>1&&(yt.setPixelRatio(Math.max(1,yt.getPixelRatio()*.75)),yt.setSize(innerWidth,innerHeight,!1)),po=Jc=0));let e=Math.min(.05,(i-Pa)/1e3||.016);if(Pa=i,document.hidden)return;Eu(e),yt.render(Rt,dt),es=Math.max(0,es-e);let t=Re.clip!=="idle";m.labels&&!es&&!t&&i-mu>(m.cplay||m.playing||m.rplay?700:1100)&&(Na||m.cplay||m.playing)&&(mu=i,Su(),Na=0),(t||m.tab==="evidence")&&(Ks=[]),Mu()}window.__noBoot!==1&&Dx();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
