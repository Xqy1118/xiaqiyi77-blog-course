/* 77 · bundled from src/ by build.mjs — do not edit, run `npm run build` */
(()=>{var eu=0,nc=1,tu=2;var ji=1,nu=2,Gs=3,Vn=0,on=1,Ut=2,di=0,Vs=1,Rn=2,ic=3,sc=4,ma=5;var fi=100,iu=101,su=102,ru=103,ou=104,au=200,ga=201,lu=202,cu=203,Br=204,Ws=205,hu=206,uu=207,du=208,fu=209,pu=210,mu=211,gu=212,vu=213,xu=214,zo=0,bs=1,ko=2,Es=3,Go=4,Vo=5,Wo=6,Xo=7,rc=0,_u=1,yu=2,Zn=0,Hr=1,zr=2,kr=3,es=4,Gr=5,Vr=6,Wr=7;var oc=300,ts=301,Xs=302,va=303,xa=304,xn=1e3,Ln=1001,qo=1002,Ht=1003,Mu=1004;var Xr=1005;var xt=1006,_a=1007;var Gt=1008;var dn=1009,ac=1010,lc=1011,qs=1012,ya=1013,Cn=1014,Nn=1015,At=1016,Ma=1017,Sa=1018,ns=1020,cc=35902,hc=35899,uc=1021,dc=1022,Zt=1023,oi=1026,pi=1027,Jn=1028,wa=1029,Ii=1030,ba=1031;var Ea=1033,qr=33776,Yr=33777,Zr=33778,Jr=33779,Ta=35840,Aa=35841,Ra=35842,Ca=35843,Pa=36196,Ia=37492,La=37496,Da=37488,Fa=37489,$r=37490,Na=37491,Ua=37808,Oa=37809,Ba=37810,Ha=37811,za=37812,ka=37813,Ga=37814,Va=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,$a=36492,Ka=36494,Qa=36495,ja=36283,el=36284,Kr=36285,tl=36286;var pr=2300,Yo=2301,Bo=2302,Gl=2303,Vl=2400,Wl=2401,Xl=2402;var Su=3200;var nl=0,wu=1,mi="",Bt="srgb",mr="srgb-linear",gr="linear",yt="srgb";var Ho=7680;var bu=519,Eu=512,Tu=513,Au=514,fc=515,Ru=516,Cu=517,pc=518,mc=519,Pu=35044,is=35048;var gc="300 es",Dn=2e3,Ts=2001;function _f(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=vr("canvas");return i.style.display="block",i}var xh={},As=null;function vc(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function Lu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Lu(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=Lu(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wi(...i){let e=i.join(" ");e in xh||(xh[e]=!0,Qe(...i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fu={[zo]:zo,[ko]:Wo,[Go]:Go,[Es]:Vo,[bs]:bs,[Wo]:ko,[Xo]:Xo,[Vo]:Es},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=1234567,hr=Math.PI/180,Xi=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function xc(i,e){return(i%e+e)%e}function Mf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sf(i,e,t){return i!==e?(t-i)/(e-i):0}function ur(i,e,t){return(1-t)*i+t*e}function wf(i,e,t,n){return ur(i,e,1-Math.exp(-t*n))}function bf(i,e=1){return e-Math.abs(xc(i,e*2)-e)}function Ef(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Af(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rf(i,e){return i+Math.random()*(e-i)}function Cf(i){return i*(.5-Math.random())}function Pf(i){i!==void 0&&(_h=i);let e=_h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function If(i){return i*hr}function Lf(i){return i*Xi}function Df(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ff(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _c(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*u,a*h,a*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(i,e){if(e.constructor===Float32Array)return i;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Uu(i,e){if(e.constructor===Float32Array)return i;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ye={DEG2RAD:hr,RAD2DEG:Xi,generateUUID:ss,clamp:lt,euclideanModulo:xc,mapLinear:Mf,inverseLerp:Sf,lerp:ur,damp:wf,pingpong:bf,smoothstep:Ef,smootherstep:Tf,randInt:Af,randFloat:Rf,randFloatSpread:Cf,seededRandom:Pf,degToRad:If,radToDeg:Lf,isPowerOfTwo:Df,ceilPowerOfTwo:Ff,floorPowerOfTwo:_c,setQuaternionFromProperEuler:Nf,normalize:Uu,denormalize:Nu},Tc=class Tc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tc.prototype.isVector2=!0;var oe=Tc,Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let S=Math.acos(m),w=Math.sin(S);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w,l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return e[t]=a*p+h*f+l*u-c*d,e[t+1]=l*p+h*d+c*f-a*u,e[t+2]=c*p+h*u+a*d-l*f,e[t+3]=h*p-a*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ac=class Ac{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ac.prototype.isVector3=!0;var L=Ac,_l=new L,yh=new Ot,Rc=class Rc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],x=s[0],m=s[3],g=s[6],S=s[1],w=s[4],_=s[7],M=s[2],b=s[5],y=s[8];return r[0]=o*x+a*S+l*M,r[3]=o*m+a*w+l*b,r[6]=o*g+a*_+l*y,r[1]=c*x+h*S+f*M,r[4]=c*m+h*w+f*b,r[7]=c*g+h*_+f*y,r[2]=d*x+u*S+p*M,r[5]=d*m+u*w+p*b,r[8]=d*g+u*_+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,p=t*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(e,t)),this}rotate(e){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rc.prototype.isMatrix3=!0;var it=Rc,yl=new it,Mh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var ht=Uf();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,Zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cs===void 0&&(cs=vr("canvas")),cs.width=e.width,cs.height=e.height;let s=cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Of=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ml(s[o].image)):r.push(Ml(s[o]))}else r=Ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var Bf=0,Sl=new L,mn=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=xt,o=Gt,a=Zt,l=dn,c=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=ss(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=oc;mn.DEFAULT_ANISOTROPY=1;var Cc=class Cc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,_=(u+1)/2,M=(g+1)/2,b=(h+d)/4,y=(f+x)/4,v=(p+m)/4;return w>_&&w>M?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=y/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=v/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=y/r,s=v/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(f-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cc.prototype.isVector4=!0;var Pt=Cc,Jo=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wt=class extends Jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cs=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pa=class pa{constructor(e,t,n,s,r,o,a,l,c,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,d,u,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,f,d,u,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),o=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,u=o*f,p=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+u*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;t[0]=d+x*a,t[4]=p*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,u=o*f,p=a*h,x=a*f;t[0]=l*h,t[4]=p*c-u,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=u*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,u=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*f,t[8]=p*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*f+p,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*l,u=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+x,t[5]=o*h,t[9]=u*f-p,t[2]=p*f-u,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hf,e,zf)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),yi.crossVectors(n,Sn),yi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),yi.crossVectors(n,Sn)),yi.normalize(),fo.crossVectors(Sn,yi),s[0]=yi.x,s[4]=fo.x,s[8]=Sn.x,s[1]=yi.y,s[5]=fo.y,s[9]=Sn.y,s[2]=yi.z,s[6]=fo.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],S=n[3],w=n[7],_=n[11],M=n[15],b=s[0],y=s[4],v=s[8],R=s[12],A=s[1],E=s[5],D=s[9],B=s[13],P=s[2],F=s[6],G=s[10],O=s[14],J=s[3],W=s[7],j=s[11],K=s[15];return r[0]=o*b+a*A+l*P+c*J,r[4]=o*y+a*E+l*F+c*W,r[8]=o*v+a*D+l*G+c*j,r[12]=o*R+a*B+l*O+c*K,r[1]=h*b+f*A+d*P+u*J,r[5]=h*y+f*E+d*F+u*W,r[9]=h*v+f*D+d*G+u*j,r[13]=h*R+f*B+d*O+u*K,r[2]=p*b+x*A+m*P+g*J,r[6]=p*y+x*E+m*F+g*W,r[10]=p*v+x*D+m*G+g*j,r[14]=p*R+x*B+m*O+g*K,r[3]=S*b+w*A+_*P+M*J,r[7]=S*y+w*E+_*F+M*W,r[11]=S*v+w*D+_*G+M*j,r[15]=S*R+w*B+_*O+M*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],p=e[3],x=e[7],m=e[11],g=e[15],S=l*u-c*d,w=a*u-c*f,_=a*d-l*f,M=o*u-c*h,b=o*d-l*h,y=o*f-a*h;return t*(x*S-m*w+g*_)-n*(p*S-m*M+g*b)+s*(p*w-x*M+g*y)-r*(p*_-x*b+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],p=e[12],x=e[13],m=e[14],g=e[15],S=t*a-n*o,w=t*l-s*o,_=t*c-r*o,M=n*l-s*a,b=n*c-r*a,y=s*c-r*l,v=h*x-f*p,R=h*m-d*p,A=h*g-u*p,E=f*m-d*x,D=f*g-u*x,B=d*g-u*m,P=S*B-w*D+_*E+M*A-b*R+y*v;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=(a*B-l*D+c*E)*F,e[1]=(s*D-n*B-r*E)*F,e[2]=(x*y-m*b+g*M)*F,e[3]=(d*b-f*y-u*M)*F,e[4]=(l*A-o*B-c*R)*F,e[5]=(t*B-s*A+r*R)*F,e[6]=(m*_-p*y-g*w)*F,e[7]=(h*y-d*_+u*w)*F,e[8]=(o*D-a*A+c*v)*F,e[9]=(n*A-t*D-r*v)*F,e[10]=(p*b-x*_+g*S)*F,e[11]=(f*_-h*b-u*S)*F,e[12]=(a*R-o*E-l*v)*F,e[13]=(t*E-n*R+s*v)*F,e[14]=(x*w-p*M-m*S)*F,e[15]=(h*M-f*w+d*S)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,p=r*f,x=o*h,m=o*f,g=a*f,S=l*c,w=l*h,_=l*f,M=n.x,b=n.y,y=n.z;return s[0]=(1-(x+g))*M,s[1]=(u+_)*M,s[2]=(p-w)*M,s[3]=0,s[4]=(u-_)*b,s[5]=(1-(d+g))*b,s[6]=(m+S)*b,s[7]=0,s[8]=(p+w)*y,s[9]=(m-S)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=hs.set(s[0],s[1],s[2]).length(),a=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let c=1/o,h=1/a,f=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Dn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ts)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Dn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ts)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pa.prototype.isMatrix4=!0;var ct=pa,hs=new L,Bn=new ct,Hf=new L(0,0,0),zf=new L(1,1,1),yi=new L,fo=new L,Sn=new L,wh=new ct,bh=new Ot,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kf=0,Eh=new L,us=new Ot,ei=new ct,po=new L,ir=new L,Gf=new L,Vf=new Ot,Th=new L(1,0,0),Ah=new L(0,1,0),Rh=new L(0,0,1),Ch={type:"added"},Wf={type:"removed"},ds={type:"childadded",child:null},wl={type:"childremoved",child:null},mt=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new ai,n=new Ot,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new it}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ir,po,this.up):ei.lookAt(po,ir,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ei),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),ds.child=e,this.dispatchEvent(ds),ds.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wf),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mt.DEFAULT_UP=new L(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xf={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},mo={h:0,s:0,l:0};function bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=xc(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bl(o,r,e+1/3),this.g=bl(o,r,e),this.b=bl(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=Ou[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return ht.workingToColorSpace(un.copy(this),e),Math.round(lt(un.r*255,0,255))*65536+Math.round(lt(un.g*255,0,255))*256+Math.round(lt(un.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Bt){ht.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(mo);let n=ur(Mi.h,mo.h,t),s=ur(Mi.s,mo.s,t),r=ur(Mi.l,mo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new we;we.NAMES=Ou;var li=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new L,ti=new L,El=new L,ni=new L,fs=new L,ps=new L,Ph=new L,Tl=new L,Al=new L,Rl=new L,Cl=new Pt,Pl=new Pt,Il=new Pt,Ei=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),ti.subVectors(n,t),El.subVectors(e,t);let o=Hn.dot(Hn),a=Hn.dot(ti),l=Hn.dot(El),c=ti.dot(ti),h=ti.dot(El),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Il.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Cl,r.x),o.addScaledVector(Pl,r.y),o.addScaledVector(Il,r.z),o}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),ti.subVectors(e,t),Hn.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Hn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;fs.subVectors(s,n),ps.subVectors(r,n),Tl.subVectors(e,n);let l=fs.dot(Tl),c=ps.dot(Tl);if(l<=0&&c<=0)return t.copy(n);Al.subVectors(e,s);let h=fs.dot(Al),f=ps.dot(Al);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(fs,o);Rl.subVectors(e,r);let u=fs.dot(Rl),p=ps.dot(Rl);if(p>=0&&u<=p)return t.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ps,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return Ph.subVectors(r,s),a=(f-h)/(f-h+(u-p)),t.copy(s).addScaledVector(Ph,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(fs,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),vo.subVectors(this.max,sr),ms.subVectors(e.a,sr),gs.subVectors(e.b,sr),vs.subVectors(e.c,sr),Si.subVectors(gs,ms),wi.subVectors(vs,gs),Hi.subVectors(ms,vs);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return!Ll(t,ms,gs,vs,vo)||(t=[1,0,0,0,1,0,0,0,1],!Ll(t,ms,gs,vs,vo))?!1:(xo.crossVectors(Si,wi),t=[xo.x,xo.y,xo.z],Ll(t,ms,gs,vs,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new L,new L,new L,new L,new L,new L,new L,new L],zn=new L,go=new qn,ms=new L,gs=new L,vs=new L,Si=new L,wi=new L,Hi=new L,sr=new L,vo=new L,xo=new L,zi=new L;function Ll(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zi.fromArray(i,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xt=new L,_o=new oe,qf=0,pt=class extends Xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uu(e,this.array)}};var _r=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ee=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yf=new qn,rr=new L,Dl=new L,bn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(Dl)),this.expandByPoint(rr.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zf=0,In=new ct,Fl=new mt,xs=new L,wn=new qn,or=new qn,jt=new L,Ye=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_f(e)?yr:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(wn.min,or.min),wn.expandByPoint(jt),jt.addVectors(wn.max,or.max),wn.expandByPoint(jt)):(wn.expandByPoint(or.min),wn.expandByPoint(or.max))}wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(e,c),jt.add(xs)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let h=new L,f=new L,d=new L,u=new oe,p=new oe,x=new oe,m=new L,g=new L;function S(R,A,E){c[R]=c[A]=c[E]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,E),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,E),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(D),a[R].add(m),a[A].add(m),a[E].add(m),l[R].add(g),l[A].add(g),l[E].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,A=w.length;R<A;++R){let E=w[R],D=E.start,B=E.count;for(let P=D,F=D+B;P<F;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new L,M=new L,b=new L,y=new L;function v(R){b.fromBufferAttribute(s,R),y.copy(b);let A=a[R];_.copy(A),_.sub(b.multiplyScalar(b.dot(A))).normalize(),M.crossVectors(y,A);let D=M.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,A=n.count;R<A;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,f=new L;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new pt(d,h,f)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nl=new L,Jf=new L,$f=new it,kn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nl.subVectors(n,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$f.getNormalMatrix(e),s=this.coplanarPoint(Nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kf=0,ci=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Vs,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Br,this.blendDst=Ws,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var si=new L,Ul=new L,yo=new L,Mo=new L,Ls=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ul.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Mo.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yo),a=Mo.dot(this.direction),l=-Mo.dot(yo),c=Mo.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ul).addScaledVector(yo,d),u}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,d=e.y-o.y,u=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,S=n.y-o.y,w=n.z-o.z,_=Math.abs(l),M=Math.abs(c),b=Math.abs(h),y,v,R,A,E,D,B,P,F,G,O,J;if(_>=M&&_>=b?(R=l,D=f,F=p,J=g,l>=0?(y=c,v=h,A=d,E=u,B=x,P=m,G=S,O=w):(y=h,v=c,A=u,E=d,B=m,P=x,G=w,O=S)):M>=b?(R=c,D=d,F=x,J=S,c>=0?(y=h,v=l,A=u,E=f,B=m,P=p,G=w,O=g):(y=l,v=h,A=f,E=u,B=p,P=m,G=g,O=w)):(R=h,D=u,F=m,J=w,h>=0?(y=l,v=c,A=f,E=d,B=p,P=x,G=g,O=S):(y=c,v=l,A=d,E=f,B=x,P=p,G=S,O=g)),R===0)return null;let W=y/R,j=v/R,K=1/R,he=A-W*D,Pe=E-j*D,V=B-W*F,ae=P-j*F,ge=G-W*J,Y=O-j*J,q=ge*ae-Y*V,ee=he*Y-Pe*ge,fe=V*Pe-ae*he;if(s){if(q<0||ee<0||fe<0)return null}else if((q<0||ee<0||fe<0)&&(q>0||ee>0||fe>0))return null;let H=q+ee+fe;if(H===0)return null;let k=K*(q*D+ee*F+fe*J);return(H>0?k<0:k>0)?null:this.at(k/H,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ih=new ct,ki=new Ls,So=new bn,Lh=new L,wo=new L,bo=new L,Eo=new L,Ol=new L,To=new L,Dh=new L,Ao=new L,Fe=class extends mt{constructor(e=new Ye,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ol.fromBufferAttribute(f,e),o?To.addScaledVector(Ol,h):To.addScaledVector(Ol.sub(t),h))}t.add(To)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(So.containsPoint(ki.origin)===!1&&(ki.intersectSphere(So,Lh)===null||ki.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(Ih.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=S,M=w;_<M;_+=3){let b=a.getX(_),y=a.getX(_+1),v=a.getX(_+2);s=Ro(this,g,e,n,c,h,f,b,y,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let S=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=Ro(this,o,e,n,c,h,f,S,w,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=S,M=w;_<M;_+=3){let b=_,y=_+1,v=_+2;s=Ro(this,g,e,n,c,h,f,b,y,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let S=m,w=m+1,_=m+2;s=Ro(this,o,e,n,c,h,f,S,w,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qf(i,e,t,n,s,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vn,a),l===null)return null;Ao.copy(a),Ao.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ao);return c<t.near||c>t.far?null:{distance:c,point:Ao.clone(),object:i}}function Ro(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,wo),i.getVertexPosition(l,bo),i.getVertexPosition(c,Eo);let h=Qf(i,e,t,n,wo,bo,Eo,Dh);if(h){let f=new L;Ei.getBarycoord(Dh,wo,bo,Eo,f),s&&(h.uv=Ei.getInterpolatedAttribute(s,a,l,c,f,new oe)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,a,l,c,f,new oe)),o&&(h.normal=Ei.getInterpolatedAttribute(o,a,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Ei.getNormal(wo,bo,Eo,d.normal),h.face=d,h.barycoord=f}return h}var Yt=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ht,h=Ht,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class extends pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new ct,Fh=new ct,Co=[],Nh=new qn,jf=new ct,ar=new Fe,lr=new bn,zt=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Nh.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(Nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),lr.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Fh.multiplyMatrices(n,_s),ar.matrixWorld=Fh,ar.raycast(e,Co);for(let o=0,a=Co.length;o<a;o++){let l=Co[o];l.instanceId=r,l.object=this,t.push(l)}Co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yt(new Float32Array(s*this.count),s,this.count,Jn,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new bn,ep=new oe(.5,.5),Po=new L,Ai=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],S=r[12],w=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,u-h,g-p,M-S).normalize(),s[1].setComponents(c+o,u+h,g+p,M+S).normalize(),s[2].setComponents(c+a,u+f,g+x,M+w).normalize(),s[3].setComponents(c-a,u-f,g-x,M-w).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,u-d,g-m,M-_).normalize();else if(s[4].setComponents(c-l,u-d,g-m,M-_).normalize(),t===Dn)s[5].setComponents(c+l,u+d,g+m,M+_).normalize();else if(t===Ts)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=ep.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uh=new ct,$o=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ai),n[s].setFromProjectionMatrix(Uh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ai),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ds=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oh=new ct,ql=new Ls,Io=new bn,Lo=new L,gn=class extends mt{constructor(e=new Ye,t=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Oh.copy(s).invert(),ql.copy(e.ray).applyMatrix4(Oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=d,x=u;p<x;p++){let m=c.getX(p);Lo.fromBufferAttribute(f,m),Bh(Lo,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=d,x=u;p<x;p++)Lo.fromBufferAttribute(f,p),Bh(Lo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bh(i,e,t,n,s,r,o){let a=ql.distanceSqToPoint(i);if(a<t){let l=new L;ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Mr=class extends mn{constructor(e=[],t=ts,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fs=class extends mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gn=class extends mn{constructor(e,t,n=Cn,s,r,o,a=Ht,l=Ht,c,h=oi,f=1){if(h!==oi&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sr=class extends Gn{constructor(e,t=Cn,n=ts,s,r,o=Ht,a=Ht,l,c=oi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wr=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_n=class i extends Ye{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2));function p(x,m,g,S,w,_,M,b,y,v,R){let A=_/y,E=M/v,D=_/2,B=M/2,P=b/2,F=y+1,G=v+1,O=0,J=0,W=new L;for(let j=0;j<G;j++){let K=j*E-B;for(let he=0;he<F;he++){let Pe=he*A-D;W[x]=Pe*S,W[m]=K*w,W[g]=P,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=b>0?1:-1,h.push(W.x,W.y,W.z),f.push(he/y),f.push(1-j/v),O+=1}}for(let j=0;j<v;j++)for(let K=0;K<y;K++){let he=d+K+F*j,Pe=d+K+F*(j+1),V=d+(K+1)+F*(j+1),ae=d+(K+1)+F*j;l.push(he,Pe,ae),l.push(Pe,V,ae),J+=6}a.addGroup(u,J,R),u+=J,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var kt=class i extends Ye{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],m=n/2,g=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(u,2));function S(){let _=new L,M=new L,b=0,y=(t-e)/n;for(let v=0;v<=r;v++){let R=[],A=v/r,E=A*(t-e)+e;for(let D=0;D<=s;D++){let B=D/s,P=B*l+a,F=Math.sin(P),G=Math.cos(P);M.x=E*F,M.y=-A*n+m,M.z=E*G,f.push(M.x,M.y,M.z),_.set(F,y,G).normalize(),d.push(_.x,_.y,_.z),u.push(B,1-A),R.push(p++)}x.push(R)}for(let v=0;v<s;v++)for(let R=0;R<r;R++){let A=x[R][v],E=x[R+1][v],D=x[R+1][v+1],B=x[R][v+1];(e>0||R!==0)&&(h.push(A,E,B),b+=3),(t>0||R!==r-1)&&(h.push(E,D,B),b+=3)}c.addGroup(g,b,0),g+=b}function w(_){let M=p,b=new oe,y=new L,v=0,R=_===!0?e:t,A=_===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*A,0),d.push(0,A,0),u.push(.5,.5),p++;let E=p;for(let D=0;D<=s;D++){let P=D/s*l+a,F=Math.cos(P),G=Math.sin(P);y.x=R*G,y.y=m*A,y.z=R*F,f.push(y.x,y.y,y.z),d.push(0,A,0),b.x=F*.5+.5,b.y=G*.5*A+.5,u.push(b.x,b.y),p++}for(let D=0;D<s;D++){let B=M+D,P=E+D;_===!0?h.push(P,P+1,B):h.push(P+1,P,B),v+=3}c.addGroup(g,v,_===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qi=class i extends kt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ko=class i extends Ye{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let w=new L,_=new L,M=new L;for(let b=0;b<t.length;b+=3)u(t[b+0],w),u(t[b+1],_),u(t[b+2],M),l(w,_,M,S)}function l(S,w,_,M){let b=M+1,y=[];for(let v=0;v<=b;v++){y[v]=[];let R=S.clone().lerp(_,v/b),A=w.clone().lerp(_,v/b),E=b-v;for(let D=0;D<=E;D++)D===0&&v===b?y[v][D]=R:y[v][D]=R.clone().lerp(A,D/E)}for(let v=0;v<b;v++)for(let R=0;R<2*(b-v)-1;R++){let A=Math.floor(R/2);R%2===0?(d(y[v][A+1]),d(y[v+1][A]),d(y[v][A])):(d(y[v][A+1]),d(y[v+1][A+1]),d(y[v+1][A]))}}function c(S){let w=new L;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(S),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let S=new L;for(let w=0;w<r.length;w+=3){S.x=r[w+0],S.y=r[w+1],S.z=r[w+2];let _=m(S)/2/Math.PI+.5,M=g(S)/Math.PI+.5;o.push(_,1-M)}p(),f()}function f(){for(let S=0;S<o.length;S+=6){let w=o[S+0],_=o[S+2],M=o[S+4],b=Math.max(w,_,M),y=Math.min(w,_,M);b>.9&&y<.1&&(w<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),M<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function u(S,w){let _=S*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function p(){let S=new L,w=new L,_=new L,M=new L,b=new oe,y=new oe,v=new oe;for(let R=0,A=0;R<r.length;R+=9,A+=6){S.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),b.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),v.set(o[A+4],o[A+5]),M.copy(S).add(w).add(_).divideScalar(3);let E=m(M);x(b,A+0,S,E),x(y,A+2,w,E),x(v,A+4,_,E)}}function x(S,w,_,M){M<0&&S.x===1&&(o[w]=S.x-1),_.x===0&&_.z===0&&(o[w]=M/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new ct;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(lt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(lt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends En{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends Ns{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Hh=new L,zh=new L,Bl=new Mc,Hl=new Mc,zl=new Mc,It=class extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zh.subVectors(s[0],s[1]).add(s[0]),c=zh);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Bl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,m),Hl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,m),zl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Hl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),zl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Bl.calc(l),Hl.calc(l),zl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function tp(i,e){let t=1-i;return t*t*e}function np(i,e){return 2*(1-i)*i*e}function ip(i,e){return i*i*e}function dr(i,e,t,n){return tp(i,e)+np(i,t)+ip(i,n)}function sp(i,e){let t=1-i;return t*t*t*e}function rp(i,e){let t=1-i;return 3*t*t*i*e}function op(i,e){return 3*(1-i)*i*i*e}function ap(i,e){return i*i*i*e}function fr(i,e,t,n,s){return sp(i,e)+rp(i,t)+op(i,n)+ap(i,s)}var br=class extends En{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends En{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y),fr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Er=class extends En{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends En{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends En{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends En{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y),dr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(kh(a,l.x,c.x,h.x,f.x),kh(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},ea=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:It,CubicBezierCurve:br,CubicBezierCurve3:jo,EllipseCurve:Ns,LineCurve:Er,LineCurve3:Us,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:Ar,SplineCurve:Rr}),ta=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ea[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hi=class extends ta{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Er(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Tr(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new br(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ns(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nn=class extends hi{constructor(e){super(e),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new hi().fromJSON(s))}return this}};function lp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Bu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=fp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let d=t;d<s;d+=t){let u=i[d],p=i[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Cr(r,o,t,a,l,c,0),o}function Bu(i,e,t,n,s){let r;if(s===bp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Gh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Gh(o/n|0,i[o],i[o+1],r);return r&&Os(r,r.next)&&(Ir(r),r=r.next),r}function Yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ir(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&xp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hp(i,n,s,r):cp(i)){e.push(l.i,i.i,c.i),Ir(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=up(Yi(i),e),Cr(i,e,t,n,s,r,2)):o===2&&dp(i,e,t,n,s,r):Cr(Yi(i),e,t,n,s,r,1);break}}}function cp(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&cr(s,a,r,l,o,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(h,f,d),x=Math.max(a,l,c),m=Math.max(h,f,d),g=Yl(u,p,e,t,n),S=Yl(x,m,e,t,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=g&&_&&_.z<=S;){if(w.x>=u&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&cr(a,h,l,f,c,d,w.x,w.y)&&Nt(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=u&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&cr(a,h,l,f,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=g;){if(w.x>=u&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&cr(a,h,l,f,c,d,w.x,w.y)&&Nt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=S;){if(_.x>=u&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&cr(a,h,l,f,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function up(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Os(n,s)&&zu(n,t,t.next,s)&&Pr(n,s)&&Pr(s,n)&&(e.push(n.i,t.i,s.i),Ir(t),Ir(t.next),t=i=s),t=t.next}while(t!==i);return Yi(t)}function dp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mp(o,a)){let l=ku(o,a);o=Yi(o,o.next),l=Yi(l,l.next),Cr(o,e,t,n,s,r,0),Cr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function fp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Bu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yp(c))}s.sort(pp);for(let r=0;r<s.length;r++)t=mp(s[r],t);return t}function pp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function mp(i,e){let t=gp(i,e);if(!t)return e;let n=ku(t,i);return Yi(n,n.next),Yi(t,t.next)}function gp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Os(i,t))return t;do{if(Os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Pr(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&vp(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function vp(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function xp(i,e,t,n){let s=i;do s.z===0&&(s.z=Yl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_p(s)}function _p(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Yl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function cr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hu(i,e,t,n,s,r,o,a)}function Mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sp(i,e)&&(Pr(i,e)&&Pr(e,i)&&wp(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Os(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Os(i,e){return i.x===e.x&&i.y===e.y}function zu(i,e,t,n){let s=Fo(Nt(i,e,t)),r=Fo(Nt(i,e,n)),o=Fo(Nt(t,n,i)),a=Fo(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&Do(i,t,e)||r===0&&Do(i,n,e)||o===0&&Do(t,i,n)||a===0&&Do(t,e,n))}function Do(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fo(i){return i>0?1:i<0?-1:0}function Sp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pr(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ku(i,e){let t=Zl(i.i,i.x,i.y),n=Zl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gh(i,e,t,n){let s=Zl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jl=class{static triangulate(e,t,n=2){return lp(e,t,n)}},Vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Vh(e),Wh(n,e);let o=e.length;t.forEach(Vh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Wh(n,t[l]);let a=Jl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fn=class i extends Ye{constructor(e=new nn([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Ep,w,_=!1,M,b,y,v;if(g){w=g.getSpacedPoints(h),_=!0,d=!1;let X=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,X),b=new L,y=new L,v=new L}d||(m=0,u=0,p=0,x=0);let R=a.extractPoints(c),A=R.shape,E=R.holes;if(!Vi.isClockWise(A)){A=A.reverse();for(let X=0,te=E.length;X<te;X++){let ie=E[X];Vi.isClockWise(ie)&&(E[X]=ie.reverse())}}function B(X){let ie=10000000000000001e-36,pe=X[0];for(let le=1;le<=X.length;le++){let Me=le%X.length,ve=X[Me],We=ve.x-pe.x,He=ve.y-pe.y,Xe=We*We+He*He,N=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(pe.x),Math.abs(pe.y)),_t=ie*N*N;if(Xe<=_t){X.splice(Me,1),le--;continue}pe=ve}}B(A),E.forEach(B);let P=E.length,F=A;for(let X=0;X<P;X++){let te=E[X];A=A.concat(te)}function G(X,te,ie){return te||et("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(te,ie)}let O=A.length;function J(X,te,ie){let pe,le,Me,ve=X.x-te.x,We=X.y-te.y,He=ie.x-X.x,Xe=ie.y-X.y,N=ve*ve+We*We,_t=ve*Xe-We*He;if(Math.abs(_t)>Number.EPSILON){let nt=Math.sqrt(N),Ze=Math.sqrt(He*He+Xe*Xe),_e=te.x-We/nt,ut=te.y+ve/nt,ze=ie.x-Xe/Ze,$e=ie.y+He/Ze,I=((ze-_e)*Xe-($e-ut)*He)/(ve*Xe-We*He);pe=_e+ve*I-X.x,le=ut+We*I-X.y;let T=pe*pe+le*le;if(T<=2)return new oe(pe,le);Me=Math.sqrt(T/2)}else{let nt=!1;ve>Number.EPSILON?He>Number.EPSILON&&(nt=!0):ve<-Number.EPSILON?He<-Number.EPSILON&&(nt=!0):Math.sign(We)===Math.sign(Xe)&&(nt=!0),nt?(pe=-We,le=ve,Me=Math.sqrt(N)):(pe=ve,le=We,Me=Math.sqrt(N/2))}return new oe(pe/Me,le/Me)}let W=[];for(let X=0,te=F.length,ie=te-1,pe=X+1;X<te;X++,ie++,pe++)ie===te&&(ie=0),pe===te&&(pe=0),W[X]=J(F[X],F[ie],F[pe]);let j=[],K,he=W.concat();for(let X=0,te=P;X<te;X++){let ie=E[X];K=[];for(let pe=0,le=ie.length,Me=le-1,ve=pe+1;pe<le;pe++,Me++,ve++)Me===le&&(Me=0),ve===le&&(ve=0),K[pe]=J(ie[pe],ie[Me],ie[ve]);j.push(K),he=he.concat(K)}let Pe;if(m===0)Pe=Vi.triangulateShape(F,E);else{let X=[],te=[];for(let ie=0;ie<m;ie++){let pe=ie/m,le=u*Math.cos(pe*Math.PI/2),Me=p*Math.sin(pe*Math.PI/2)+x;for(let ve=0,We=F.length;ve<We;ve++){let He=G(F[ve],W[ve],Me);ee(He.x,He.y,-le),pe===0&&X.push(He)}for(let ve=0,We=P;ve<We;ve++){let He=E[ve];K=j[ve];let Xe=[];for(let N=0,_t=He.length;N<_t;N++){let nt=G(He[N],K[N],Me);ee(nt.x,nt.y,-le),pe===0&&Xe.push(nt)}pe===0&&te.push(Xe)}}Pe=Vi.triangulateShape(X,te)}let V=Pe.length,ae=p+x;for(let X=0;X<O;X++){let te=d?G(A[X],he[X],ae):A[X];_?(y.copy(M.normals[0]).multiplyScalar(te.x),b.copy(M.binormals[0]).multiplyScalar(te.y),v.copy(w[0]).add(y).add(b),ee(v.x,v.y,v.z)):ee(te.x,te.y,0)}for(let X=1;X<=h;X++)for(let te=0;te<O;te++){let ie=d?G(A[te],he[te],ae):A[te];_?(y.copy(M.normals[X]).multiplyScalar(ie.x),b.copy(M.binormals[X]).multiplyScalar(ie.y),v.copy(w[X]).add(y).add(b),ee(v.x,v.y,v.z)):ee(ie.x,ie.y,f/h*X)}for(let X=m-1;X>=0;X--){let te=X/m,ie=u*Math.cos(te*Math.PI/2),pe=p*Math.sin(te*Math.PI/2)+x;for(let le=0,Me=F.length;le<Me;le++){let ve=G(F[le],W[le],pe);ee(ve.x,ve.y,f+ie)}for(let le=0,Me=E.length;le<Me;le++){let ve=E[le];K=j[le];for(let We=0,He=ve.length;We<He;We++){let Xe=G(ve[We],K[We],pe);_?ee(Xe.x,Xe.y+w[h-1].y,w[h-1].x+ie):ee(Xe.x,Xe.y,f+ie)}}}ge(),Y();function ge(){let X=s.length/3;if(d){let te=0,ie=O*te;for(let pe=0;pe<V;pe++){let le=Pe[pe];fe(le[2]+ie,le[1]+ie,le[0]+ie)}te=h+m*2,ie=O*te;for(let pe=0;pe<V;pe++){let le=Pe[pe];fe(le[0]+ie,le[1]+ie,le[2]+ie)}}else{for(let te=0;te<V;te++){let ie=Pe[te];fe(ie[2],ie[1],ie[0])}for(let te=0;te<V;te++){let ie=Pe[te];fe(ie[0]+O*h,ie[1]+O*h,ie[2]+O*h)}}n.addGroup(X,s.length/3-X,0)}function Y(){let X=s.length/3,te=0;q(F,te),te+=F.length;for(let ie=0,pe=E.length;ie<pe;ie++){let le=E[ie];q(le,te),te+=le.length}n.addGroup(X,s.length/3-X,1)}function q(X,te){let ie=X.length;for(;--ie>=0;){let pe=ie,le=ie-1;le<0&&(le=X.length-1);for(let Me=0,ve=h+m*2;Me<ve;Me++){let We=O*Me,He=O*(Me+1),Xe=te+pe+We,N=te+le+We,_t=te+le+He,nt=te+pe+He;H(Xe,N,_t,nt)}}}function ee(X,te,ie){l.push(X),l.push(te),l.push(ie)}function fe(X,te,ie){k(X),k(te),k(ie);let pe=s.length/3,le=S.generateTopUV(n,s,pe-3,pe-2,pe-1);se(le[0]),se(le[1]),se(le[2])}function H(X,te,ie,pe){k(X),k(te),k(pe),k(te),k(ie),k(pe);let le=s.length/3,Me=S.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);se(Me[0]),se(Me[1]),se(Me[3]),se(Me[1]),se(Me[2]),se(Me[3])}function k(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function se(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Tp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ea[s.type]().fromJSON(s)),new i(n,e.options)}},Ep={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,o),new oe(a,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-f),new oe(d,1-p),new oe(x,1-g)]:[new oe(a,1-l),new oe(h,1-f),new oe(u,1-p),new oe(m,1-g)]}};function Tp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zi=class i extends Ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ji=class i extends Ye{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new L,d=new oe,u=new L,p=new L,x=new L,m=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let S=0;S<=t;S++){let w=n+S*h*s,_=Math.sin(w),M=Math.cos(w);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*_,f.y=e[b].y,f.z=e[b].x*M,o.push(f.x,f.y,f.z),d.x=S/t,d.y=b/(e.length-1),a.push(d.x,d.y);let y=l[3*b+0]*_,v=l[3*b+1],R=l[3*b+0]*M;c.push(y,v,R)}}for(let S=0;S<t;S++)for(let w=0;w<e.length-1;w++){let _=w+S*e.length,M=_,b=_+e.length,y=_+e.length+1,v=_+1;r.push(M,b,v),r.push(y,v,b)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Tn=class i extends Ye{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,d=t/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let S=g*d-o;for(let w=0;w<c;w++){let _=w*f-r;p.push(_,-S,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let w=S+c*g,_=S+c*(g+1),M=S+1+c*(g+1),b=S+1+c*g;u.push(w,_,b),u.push(_,M,b)}this.setIndex(u),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Lt=class i extends Ye{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new L,d=new L,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let S=[],w=g/n,_=o+w*a,M=e*Math.cos(_),b=Math.sqrt(e*e-M*M),y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let R=v/t,A=s+R*r;f.x=-b*Math.cos(A),f.y=M,f.z=b*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(R+y,1-w),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let w=h[g][S+1],_=h[g][S],M=h[g+1][S],b=h[g+1][S+1];(g!==0||o>0)&&u.push(w,_,b),(g!==n-1||l<Math.PI)&&u.push(_,M,b)}this.setIndex(u),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sn=class i extends Ye{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new L,u=new L,p=new L;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let S=g/s*r;u.x=(e+t*Math.cos(m))*Math.cos(S),u.y=(e+t*Math.cos(m))*Math.sin(S),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,S=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(g,S,_),l.push(S,w,_)}this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var en=class i extends Ye{constructor(e=new Ar(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new oe,h=new L,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(u,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),S(),g()}function m(w){h=e.getPointAt(w/t,h);let _=o.normals[w],M=o.binormals[w];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,v=Math.sin(y),R=-Math.cos(y);l.x=R*_.x+v*M.x,l.y=R*_.y+v*M.y,l.z=R*_.z+v*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=t;w++)for(let _=1;_<=s;_++){let M=(s+1)*(w-1)+(_-1),b=(s+1)*w+(_-1),y=(s+1)*w+_,v=(s+1)*(w-1)+_;p.push(M,b,v),p.push(b,y,v)}}function S(){for(let w=0;w<=t;w++)for(let _=0;_<=s;_++)c.x=w/t,c.y=_/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Xh(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Xh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Xh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ap(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var gi={clone:rs,merge:fn},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tt=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Ap(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bs=class extends tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Be=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends Be{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Hs=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},na=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function No(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ia=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wl:r=e,a=2*t-n;break;case Xl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:o=e,l=2*n-t;break;case Xl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-u)*m+(1.5+u)*x+.5*p,_=u*m-u*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+S*o[c+M]+w*o[l+M]+_*o[f+M];return r}},sa=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},ra=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oa=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,u=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=u*d+p*2,S=f[g],w=f[g+1],_=e*d+p*2,M=h[_],b=h[_+1],y=Ip(n,t,S,M,s);r[p]=Gu(y,x,w,b,m)}return r}};function Gu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Pp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ip(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Gu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Pp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),No(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case Yo:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break;case Gl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;No(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;No(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&yf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[d+p]||x!==t[u+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,No(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Yo;var Ci=class extends An{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=pr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="color";var la=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="number";var ca=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ot.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lr=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends An{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=pr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="vector";var ua=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new ua,da=class{constructor(e){this.manager=e!==void 0?e:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=class extends mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Dr=class extends $i{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kl=new ct,Zh=new L,Jh=new L,zs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uo=new L,Oo=new Ot,Wn=new L,Fr=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Oo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uo,Oo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new L,$h=new oe,Kh=new oe,qt=class extends Fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,$h,Kh),t.subVectors(Kh,$h)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$l=class extends zs{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Nr=class extends $i{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $l}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Kl=class extends zs{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},ui=class extends $i{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ki=class extends Fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ql=class extends zs{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends $i{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Ql}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ms=-90,Ss=1,ks=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Ms,Ss,e,t);s.layers=this.layers,this.add(s);let r=new qt(Ms,Ss,e,t);r.layers=this.layers,this.add(r);let o=new qt(Ms,Ss,e,t);o.layers=this.layers,this.add(o);let a=new qt(Ms,Ss,e,t);a.layers=this.layers,this.add(a);let l=new qt(Ms,Ss,e,t);l.layers=this.layers,this.add(l);let c=new qt(Ms,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fa=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ur=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Lp(){this._document.hidden===!1&&this.reset()}var wc="\\[\\]\\.:\\/",Dp=new RegExp("["+wc+"]","g"),bc="[^"+wc+"]",Fp="[^"+wc.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",bc),Up=/(WCOD+)?/.source.replace("WCOD",Fp),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),Bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Hp=new RegExp("^"+Np+Up+Op+Bp+"$"),zp=["material","materials","bones","map"],jl=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(e){let t=Hp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=jl;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var Qh=new ct,Or=class{constructor(e,t,n=0,s=1/0){this.ray=new Ls(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qh),this}intersectObject(e,t=!0,n=[]){return ec(e,this,n,t),n.sort(jh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ec(e[s],this,n,t);return n.sort(jh),n}};function jh(i,e){return i.distance-e.distance}function ec(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ec(r[o],e,t,!0)}}var Pc=class Pc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Pc.prototype.isMatrix2=!0;var tc=Pc;function Ec(i,e,t,n){let s=kp(n);switch(t){case uc:return i*e;case Jn:return i*e/s.components*s.byteLength;case wa:return i*e/s.components*s.byteLength;case Ii:return i*e*2/s.components*s.byteLength;case ba:return i*e*2/s.components*s.byteLength;case dc:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case Ea:return i*e*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Ta:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case Ia:case Da:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case $r:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $a:case Ka:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kr:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kp(i){switch(i){case dn:case ac:return{byteLength:1,components:1};case qs:case lc:case At:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case Cn:case ya:case Nn:return{byteLength:4,components:1};case cc:case hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ud(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,qm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ym=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,D0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,tg=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ng=`#define DISTANCE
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
}`,ig=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,dg=`#define MATCAP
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
}`,fg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gg=`#define PHONG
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
}`,vg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,xg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,yg=`#define TOON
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
}`,Mg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Eg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Tg=`uniform float rotation;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Jp,alphahash_pars_fragment:$p,alphamap_fragment:Kp,alphamap_pars_fragment:Qp,alphatest_fragment:jp,alphatest_pars_fragment:em,aomap_fragment:tm,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:om,bsdfs:am,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:vm,common:xm,defaultnormal_vertex:_m,displacementmap_pars_vertex:ym,displacementmap_vertex:Mm,emissivemap_fragment:Sm,emissivemap_pars_fragment:wm,colorspace_fragment:bm,colorspace_pars_fragment:Em,envmap_fragment:Tm,envmap_common_pars_fragment:Am,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:zm,envmap_vertex:Pm,fog_vertex:Im,fog_pars_vertex:Lm,fog_fragment:Dm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Um,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:Hm,lights_toon_fragment:km,lights_toon_pars_fragment:Gm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:Zm,lights_fragment_end:Jm,lightprobes_pars_fragment:$m,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:e0,map_fragment:t0,map_pars_fragment:n0,map_particle_fragment:i0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:o0,morphinstance_vertex:a0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:d0,normal_fragment_maps:f0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:M0,opaque_fragment:S0,packing:w0,premultiplied_alpha_fragment:b0,project_vertex:E0,dithering_fragment:T0,dithering_pars_fragment:A0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:I0,shadowmap_vertex:L0,shadowmask_pars_fragment:D0,skinbase_vertex:F0,skinning_pars_vertex:N0,skinning_vertex:U0,skinnormal_vertex:O0,specularmap_fragment:B0,specularmap_pars_fragment:H0,tonemapping_fragment:z0,tonemapping_pars_fragment:k0,transmission_fragment:G0,transmission_pars_fragment:V0,uv_pars_fragment:W0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:Y0,background_vert:Z0,background_frag:J0,backgroundCube_vert:$0,backgroundCube_frag:K0,cube_vert:Q0,cube_frag:j0,depth_vert:eg,depth_frag:tg,distance_vert:ng,distance_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:og,linedashed_frag:ag,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:hg,meshlambert_frag:ug,meshmatcap_vert:dg,meshmatcap_frag:fg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:vg,meshphysical_vert:xg,meshphysical_frag:_g,meshtoon_vert:yg,meshtoon_frag:Mg,points_vert:Sg,points_frag:wg,shadow_vert:bg,shadow_frag:Eg,sprite_vert:Tg,sprite_frag:Ag},Ue={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Kn={basic:{uniforms:fn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:fn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:fn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:fn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:fn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new we(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:fn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:fn([Ue.points,Ue.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:fn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:fn([Ue.common,Ue.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:fn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:fn([Ue.sprite,Ue.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:fn([Ue.common,Ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:fn([Ue.lights,Ue.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Kn.physical={uniforms:fn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var il={r:0,b:0,g:0},Rg=new ct,dd=new it;dd.set(-1,0,0,0,1,0,0,0,1);function Cg(i,e,t,n,s,r){let o=new we(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function u(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let _=S.backgroundBlurriness>0;w=e.get(w,_)}return w}function p(S){let w=!1,_=u(S);_===null?m(o,a):_&&_.isColor&&(m(_,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,w){let _=u(w);_&&_.isCubeTexture?(c===void 0&&(c=new Fe(new _n(1,1,1),new tt({name:"BackgroundCubeMaterial",uniforms:rs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dd),c.material.toneMapped=ht.getTransfer(_.colorSpace)!==yt,(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Fe(new Tn(2,2),new tt({name:"BackgroundMaterial",uniforms:rs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ht.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,w){S.getRGB(il,Sc(i)),t.buffers.color.setClear(il.r,il.g,il.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(E,D,B,P,F){let G=!1,O=f(E,P,B,D);r!==O&&(r=O,c(r.object)),G=u(E,P,B,F),G&&p(E,P,B,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(E,D,B,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function f(E,D,B,P){let F=P.wireframe===!0,G=n[D.id];G===void 0&&(G={},n[D.id]=G);let O=E.isInstancedMesh===!0?E.id:0,J=G[O];J===void 0&&(J={},G[O]=J);let W=J[B.id];W===void 0&&(W={},J[B.id]=W);let j=W[F];return j===void 0&&(j=d(l()),W[F]=j),j}function d(E){let D=[],B=[],P=[];for(let F=0;F<t;F++)D[F]=0,B[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:P,object:E,attributes:{},index:null}}function u(E,D,B,P){let F=r.attributes,G=D.attributes,O=0,J=B.getAttributes();for(let W in J)if(J[W].location>=0){let K=F[W],he=G[W];if(he===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(he=E.instanceColor)),K===void 0||K.attribute!==he||he&&K.data!==he.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function p(E,D,B,P){let F={},G=D.attributes,O=0,J=B.getAttributes();for(let W in J)if(J[W].location>=0){let K=G[W];K===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(K=E.instanceColor));let he={};he.attribute=K,K&&K.data&&(he.data=K.data),F[W]=he,O++}r.attributes=F,r.attributesNum=O,r.index=P}function x(){let E=r.newAttributes;for(let D=0,B=E.length;D<B;D++)E[D]=0}function m(E){g(E,0)}function g(E,D){let B=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;B[E]=1,P[E]===0&&(i.enableVertexAttribArray(E),P[E]=1),F[E]!==D&&(i.vertexAttribDivisor(E,D),F[E]=D)}function S(){let E=r.newAttributes,D=r.enabledAttributes;for(let B=0,P=D.length;B<P;B++)D[B]!==E[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function w(E,D,B,P,F,G,O){O===!0?i.vertexAttribIPointer(E,D,B,F,G):i.vertexAttribPointer(E,D,B,P,F,G)}function _(E,D,B,P){x();let F=P.attributes,G=B.getAttributes(),O=D.defaultAttributeValues;for(let J in G){let W=G[J];if(W.location>=0){let j=F[J];if(j===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),j!==void 0){let K=j.normalized,he=j.itemSize,Pe=e.get(j);if(Pe===void 0)continue;let V=Pe.buffer,ae=Pe.type,ge=Pe.bytesPerElement,Y=ae===i.INT||ae===i.UNSIGNED_INT||j.gpuType===ya;if(j.isInterleavedBufferAttribute){let q=j.data,ee=q.isInterleavedBuffer===!0?q.stride:q.itemSize,fe=j.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let H=0;H<W.locationSize;H++)g(W.location+H,q.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let H=0;H<W.locationSize;H++)m(W.location+H);i.bindBuffer(i.ARRAY_BUFFER,V);for(let H=0;H<W.locationSize;H++)w(W.location+H,he/W.locationSize,ae,K,ee*ge,(fe+he/W.locationSize*H)*ge,Y)}else{if(j.isInstancedBufferAttribute){for(let q=0;q<W.locationSize;q++)g(W.location+q,j.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let q=0;q<W.locationSize;q++)m(W.location+q);i.bindBuffer(i.ARRAY_BUFFER,V);for(let q=0;q<W.locationSize;q++)w(W.location+q,he/W.locationSize,ae,K,he*ge,he/W.locationSize*q*ge,Y)}}else if(O!==void 0){let K=O[J];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(W.location,K);break;case 3:i.vertexAttrib3fv(W.location,K);break;case 4:i.vertexAttrib4fv(W.location,K);break;default:i.vertexAttrib1fv(W.location,K)}}}}S()}function M(){R();for(let E in n){let D=n[E];for(let B in D){let P=D[B];for(let F in P){let G=P[F];for(let O in G)h(G[O].object),delete G[O];delete P[F]}}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let D=n[E.id];for(let B in D){let P=D[B];for(let F in P){let G=P[F];for(let O in G)h(G[O].object),delete G[O];delete P[F]}}delete n[E.id]}function y(E){for(let D in n){let B=n[D];for(let P in B){let F=B[P];if(F[E.id]===void 0)continue;let G=F[E.id];for(let O in G)h(G[O].object),delete G[O];delete F[E.id]}}}function v(E){for(let D in n){let B=n[D],P=E.isInstancedMesh===!0?E.id:0,F=B[P];if(F!==void 0){for(let G in F){let O=F[G];for(let J in O)h(O[J].object),delete O[J];delete F[G]}delete B[P],Object.keys(B).length===0&&delete n[D]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Ig(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Lg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Zt&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let v=y===At&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==dn&&y!==Nn&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:_,maxSamples:M,samples:b}}function Dg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new kn,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,w=S*4,_=g.clippingState||null;l.value=_,_=h(p,d,w,u);for(let M=0;M!==w;++M)_[M]=t[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,_=u;w!==x;++w,_+=4)o.copy(f[w]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var eo=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new tt({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:di});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===Gt&&(t.minFilter=xt),new ks(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Wu=256,Fg=3,Ng=20,fd=256,pd=16,Ug=3,Og=new L,Bg=new we,Zs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new Fe(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Og}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Bg));let m=new ks(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wu,_c(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Xs?this._setSize(e.image.length===0?Wu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xu(e,!1,!1),n=Math.log2(e)-Fg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ts||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hg(),this._integrationMaterial=zg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ug)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(fd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Xu(i,e,t){return new eo(i,{minFilter:Gt,generateMipmaps:e,type:At,colorSpace:mr,depthBuffer:t})}function to(i,e,t){return new tt({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:on,blending:di,depthTest:!1,depthWrite:!1})}function Hg(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zg(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kg(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ng}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function qu(){return to("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yu(){return to("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===va||u===xa)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new eo(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===va||u===xa,x=u===ts||u===Xs;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Zs(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return p&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new Zs(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===va?d.mapping=ts:u===xa&&(d.mapping=Xs),d}function l(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Vg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wi("WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?yr:_r,_=new w(Math.ceil(S/3)*6,1),M=_.array;if(x!==null){let y=x.array;g=x.version;for(let v=0,R=0;v<S;v+=3){let A=y[v+0],E=y[v+1],D=y[v+2];M[R++]=A,M[R++]=E,M[R++]=E,M[R++]=D,M[R++]=D,M[R++]=A}}else{g=m.version;for(let y=0,v=0;y<S;y+=3){let R=y+0,A=y+1,E=y+2;M[v++]=R,M[v++]=A,M[v++]=A,M[v++]=E,M[v++]=E,M[v++]=R}}_.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Xg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*o,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,e,t){let n=new WeakMap,s=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let R=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let _=a.attributes.position.count*w,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*M*4*f),y=new xr(b,_,M,f);y.type=Nn,y.needsUpdate=!0;let v=w*4;for(let A=0;A<f;A++){let E=m[A],D=g[A],B=S[A],P=_*M*4*A;for(let F=0;F<E.count;F++){let G=F*v;u===!0&&(s.fromBufferAttribute(E,F),b[P+G+0]=s.x,b[P+G+1]=s.y,b[P+G+2]=s.z,b[P+G+3]=0),p===!0&&(s.fromBufferAttribute(D,F),b[P+G+4]=s.x,b[P+G+5]=s.y,b[P+G+6]=s.z,b[P+G+7]=0),x===!0&&(s.fromBufferAttribute(B,F),b[P+G+8]=s.x,b[P+G+9]=s.y,b[P+G+10]=s.z,b[P+G+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new oe(_,M)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Jg={[Hr]:"LINEAR_TONE_MAPPING",[zr]:"REINHARD_TONE_MAPPING",[kr]:"CINEON_TONE_MAPPING",[es]:"ACES_FILMIC_TONE_MAPPING",[Vr]:"AGX_TONE_MAPPING",[Wr]:"NEUTRAL_TONE_MAPPING",[Gr]:"CUSTOM_TONE_MAPPING"};function $g(i,e,t,n,s,r){let o=new wt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ye;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let f=new Bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Fe(h,f),u=new Ki(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,S=null,w=[],_=!1;this.setSize=function(M,b){o.setSize(M,b),a!==null&&a.setSize(M,b),l!==null&&l.setSize(M,b);for(let y=0;y<w.length;y++){let v=w[y];v.setSize&&v.setSize(M,b)}},this.setEffects=function(M){w=M,_=w.length>0&&w[0].isRenderPass===!0;let b=o.width,y=o.height;w.length>0&&a===null&&(a=new wt(b,y,{type:At,depthBuffer:!1,stencilBuffer:!1}),l=new wt(b,y,{type:At,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&w.some(R=>R.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new Gn(b,y),r===!0&&(c.format=pi,c.type=ns)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let R=0;R<w.length;R++){let A=w[R];A.setSize&&A.setSize(b,y),v&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,b){if(m||M.toneMapping===Zn&&w.length===0)return!1;if(S=b,b!==null){let y=b.width,v=b.height;(o.width!==y||o.height!==v)&&this.setSize(y,v)}return _===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Zn,!0},this.hasRenderPass=function(){return _},this.end=function(M,b){M.toneMapping=g,m=!0;let y=o,v=a;for(let R=0;R<w.length;R++){let A=w[R];A.enabled!==!1&&(A.render(M,v,y,b),A.needsSwap!==!1&&(y=v,v=v===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,f.defines={},ht.getTransfer(p)===yt&&(f.defines.SRGB_TRANSFER="");let R=Jg[x];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(S),M.render(d,u),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var md=new mn,gd=new Gn(1,1),vd=new Sr(1),xd=new xr,_d=new Cs,yd=new Mr,Zu=[],Ju=[],$u=new Float32Array(16),Ku=new Float32Array(9),Qu=new Float32Array(4);function Js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zu[s];if(r===void 0&&(r=new Float32Array(s),Zu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ol(i,e){let t=Ju[e];t===void 0&&(t=new Int32Array(e),Ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Qu.set(n),i.uniformMatrix2fv(this.addr,!1,Qu),$t(t,n)}}function nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Ku.set(n),i.uniformMatrix3fv(this.addr,!1,Ku),$t(t,n)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;$u.set(n),i.uniformMatrix4fv(this.addr,!1,$u),$t(t,n)}}function sv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function al(i){return i.version===0&&(i.compareFunction=mc,i.needsUpdate=!0),i}function dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(gd):r=md,t.setTexture2D(e||r,s)}function fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_d,s)}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(vd):r=yd,t.setTextureCube(e||r,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xd,s)}function gv(i){switch(i){case 5126:return Kg;case 35664:return Qg;case 35665:return jg;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function vv(i,e){i.uniform1fv(this.addr,e)}function xv(i,e){let t=Js(e,this.size,2);i.uniform2fv(this.addr,t)}function _v(i,e){let t=Js(e,this.size,3);i.uniform3fv(this.addr,t)}function yv(i,e){let t=Js(e,this.size,4);i.uniform4fv(this.addr,t)}function Mv(i,e){let t=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sv(i,e){let t=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wv(i,e){let t=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bv(i,e){i.uniform1iv(this.addr,e)}function Ev(i,e){i.uniform2iv(this.addr,e)}function Tv(i,e){i.uniform3iv(this.addr,e)}function Av(i,e){i.uniform4iv(this.addr,e)}function Rv(i,e){i.uniform1uiv(this.addr,e)}function Cv(i,e){i.uniform2uiv(this.addr,e)}function Pv(i,e){i.uniform3uiv(this.addr,e)}function Iv(i,e){i.uniform4uiv(this.addr,e)}function Lv(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=al(gd):o=md;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Dv(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_d,r[o])}function Fv(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=al(vd):o=yd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Nv(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xd,r[o])}function Uv(i){switch(i){case 5126:return vv;case 35664:return xv;case 35665:return _v;case 35666:return yv;case 35674:return Mv;case 35675:return Sv;case 35676:return wv;case 5124:case 35670:return bv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Nv}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uv(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function ju(i,e){i.seq.push(e),i.map[e.id]=e}function Ov(i,e,t){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),o=Ic.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ju(t,c===void 0?new Dc(a,i,e):new Fc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Nc(a),ju(t,f)),t=f}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ov(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ed(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bv=37297,Hv=0;function zv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var td=new it;function kv(i){ht._getMatrix(td,ht.workingColorSpace,i);let e=`mat3( ${td.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zv(i.getShaderSource(e),a)}else return r}function Gv(i,e){let t=kv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[Hr]:"Linear",[zr]:"Reinhard",[kr]:"Cineon",[es]:"ACESFilmic",[Vr]:"AgX",[Wr]:"Neutral",[Gr]:"Custom"};function Wv(i,e){let t=Vv[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new L;function Xv(){ht.getLuminanceCoefficients(sl);let i=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jr(i){return i!==""}function id(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(Jv,$v)}function $v(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uc(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(i){return i.replace(Kv,Qv)}function Qv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var jv={[ji]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function ex(i){return jv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tx={[Xs]:"ENVMAP_MODE_REFRACTION"};function nx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ix={[rc]:"ENVMAP_BLENDING_MULTIPLY",[_u]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ix[i.combine]||"ENVMAP_BLENDING_NONE"}function rx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ex(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nx(t),f=sx(t),d=qv(t),u=Yv(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(jr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(x=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Zn?Wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Gv("linearToOutputTexel",t.outputColorSpace),Xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),o=Uc(o),o=id(o,t),o=sd(o,t),a=Uc(a),a=id(a,t),a=sd(a,t),o=rd(o),a=rd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+x+o,w=g+m+a,_=ed(s,s.VERTEX_SHADER,S),M=ed(s,s.FRAGMENT_SHADER,w);s.attachShader(p,_),s.attachShader(p,M),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(M)||"",P=E.trim(),F=D.trim(),G=B.trim(),O=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,M);else{let W=nd(s,_,"vertex"),j=nd(s,M,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+W+`
`+j)}else P!==""?Qe("WebGLProgram: Program Info Log:",P):(F===""||G==="")&&(J=!1);J&&(A.diagnostics={runnable:O,programLog:P,vertexShader:{log:F,prefix:x},fragmentShader:{log:G,prefix:m}})}s.deleteShader(_),s.deleteShader(M),y=new Ys(s,p),v=Zv(s,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Bv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=M,this}var ox=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bc(e),t.set(e,n)),n}},Bc=class{constructor(e){this.id=ox++,this.code=e,this.usedTimes=0}};function ax(i){return i===Ii||i===$r||i===Kr}function lx(i,e,t,n,s,r){let o=new Ps,a=new Oc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,v,R,A,E,D){let B=A.fog,P=E.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||F,G),J=d[y.type],W=n.precision;y.precision!==null&&(W=n.getMaxPrecision(y.precision),W!==y.precision&&Qe("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=j!==void 0?j.length:0,he=0;P.morphAttributes.position!==void 0&&(he=1),P.morphAttributes.normal!==void 0&&(he=2),P.morphAttributes.color!==void 0&&(he=3);let Pe,V,ae,ge;if(J){let Ne=Kn[J];Pe=Ne.vertexShader,V=Ne.fragmentShader}else{Pe=y.vertexShader,V=y.fragmentShader;let Ne=a.getVertexShaderStage(y),Et=a.getFragmentShaderStage(y);a.update(y,Ne,Et),ae=Ne.id,ge=Et.id}let Y=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),ee=E.isInstancedMesh===!0,fe=E.isBatchedMesh===!0,H=!!y.map,k=!!y.matcap,se=!!O,X=se&&O.isPMREMTexture===!0,te=!!y.aoMap,ie=!!y.lightMap,pe=!!y.bumpMap&&y.wireframe===!1,le=!!y.normalMap,Me=!!y.displacementMap,ve=!!y.emissiveMap,We=!!y.metalnessMap,He=!!y.roughnessMap,Xe=y.anisotropy>0,N=y.clearcoat>0,_t=y.diffuseRoughness>0,nt=y.dispersion>0,Ze=y.retroreflectivity>0,_e=y.iridescence>0,ut=y.sheen>0,ze=y.transmission>0,$e=Xe&&!!y.anisotropyMap,I=N&&!!y.clearcoatMap,T=N&&!!y.clearcoatNormalMap,Z=N&&!!y.clearcoatRoughnessMap,xe=_t&&!!y.diffuseRoughnessMap,me=_e&&!!y.iridescenceMap,Te=_e&&!!y.iridescenceThicknessMap,Le=ut&&!!y.sheenColorMap,ce=ut&&!!y.sheenRoughnessMap,ue=!!y.specularMap,Re=!!y.specularColorMap,U=!!y.specularIntensityMap,de=ze&&!!y.transmissionMap,re=ze&&!!y.thicknessMap,Ce=!!y.gradientMap,be=!!y.alphaMap,Ae=y.alphaTest>0,Je=!!y.alphaHash,at=!!y.extensions,Se=Zn;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Ke=X?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ot={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:Pe,fragmentShader:V,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:ge,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:fe,batchingColor:fe&&E._colorsTexture!==null,instancing:ee,instancingColor:ee&&E.instanceColor!==null,instancingMorph:ee&&E.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:H,matcap:k,envMap:se,envMapMode:se&&O.mapping,envMapPMREM:X,envMapMaxLod:X?Ke.length-1:null,envMapSize:X?Ke[0].width:null,aoMap:te,lightMap:ie,bumpMap:pe,normalMap:le,displacementMap:Me,emissiveMap:ve,normalMapObjectSpace:le&&y.normalMapType===wu,normalMapTangentSpace:le&&y.normalMapType===nl,packedNormalMap:le&&y.normalMapType===nl&&ax(y.normalMap.format),metalnessMap:We,roughnessMap:He,anisotropy:Xe,anisotropyMap:$e,clearcoat:N,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:_t,diffuseRoughnessMap:xe,dispersion:nt,retroreflection:Ze,iridescence:_e,iridescenceMap:me,iridescenceThicknessMap:Te,sheen:ut,sheenColorMap:Le,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:Re,specularIntensityMap:U,transmission:ze,transmissionMap:de,thicknessMap:re,gradientMap:Ce,opaque:y.transparent===!1&&y.blending===Vs&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:Ae,alphaHash:Je,combine:y.combine,mapUv:H&&u(y.map.channel),aoMapUv:te&&u(y.aoMap.channel),lightMapUv:ie&&u(y.lightMap.channel),bumpMapUv:pe&&u(y.bumpMap.channel),normalMapUv:le&&u(y.normalMap.channel),displacementMapUv:Me&&u(y.displacementMap.channel),emissiveMapUv:ve&&u(y.emissiveMap.channel),metalnessMapUv:We&&u(y.metalnessMap.channel),roughnessMapUv:He&&u(y.roughnessMap.channel),anisotropyMapUv:$e&&u(y.anisotropyMap.channel),clearcoatMapUv:I&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:me&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:ce&&u(y.sheenRoughnessMap.channel),specularMapUv:ue&&u(y.specularMap.channel),specularColorMapUv:Re&&u(y.specularColorMap.channel),specularIntensityMapUv:U&&u(y.specularIntensityMap.channel),transmissionMapUv:de&&u(y.transmissionMap.channel),thicknessMapUv:re&&u(y.thicknessMap.channel),alphaMapUv:be&&u(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(le||Xe),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!P.attributes.uv&&(H||be),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&le===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:he,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:D.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:H&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ut,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:at&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&y.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)v.push(R),v.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(v,y),g(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function m(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function g(y,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let v=d[y.type],R;if(v){let A=Kn[v];R=gi.clone(A.uniforms)}else R=y.uniforms;return R}function w(y,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new rx(i,v,y,s),c.push(R),h.set(v,R)),R}function _(y){if(--y.usedTimes===0){let v=c.indexOf(y);c[v]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){a.remove(y)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:w,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:b}}function cx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ld(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,x,m,g){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=S):(S.id=d.id,S.object=d,S.geometry=u,S.material=p,S.materialVariant=o(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=m,S.group=g),e++,S}function l(d,u,p,x,m,g,S){S.reversedDepth===!0&&(m=-m);let w=a(d,u,p,x,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,u,p,x,m,g){let S=a(d,u,p,x,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,u){t.length>1&&t.sort(d||hx),n.length>1&&n.sort(u||ad),s.length>1&&s.sort(u||ad)}function f(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ux(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ld,i.set(n,[o])):s>=r.length?(o=new ld,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new we};break;case"SpotLight":t={position:new L,direction:new L,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var px=0;function mx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gx(i){let e=new dx,t=fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ct,o=new ct;function a(c){let h=0,f=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,S=0,w=0,_=0,M=0,b=0,y=0,v=0,R=0,A=0;c.sort(mx);for(let D=0,B=c.length;D<B;D++){let P=c[D],F=P.color,G=P.intensity,O=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ii?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*G,f+=F.g*G,d+=F.b*G;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],G);A++}else if(P.isSunLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,K=t.get(P);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=J;let he=j.getViewportCount();for(let Pe=0;Pe<he;Pe++)n.sunShadowMatrix[x+Pe]=j.getMatrix(Pe),n.sunShadowCascade[x+Pe]=j._cascadeData[Pe];x+=he,p++}n.sun[u]=W,u++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,K=t.get(P);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=P.shadow.matrix,M++}n.directional[m]=W,m++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(F).multiplyScalar(G),W.distance=O,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[S]=W;let j=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,j.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[S]=j.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=J,y++}S++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(F).multiplyScalar(G),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=W,w++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let j=P.shadow,K=t.get(P);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=W,g++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(G),W.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[_]=W,_++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==S||E.rectAreaLength!==w||E.hemiLength!==_||E.numSunShadows!==p||E.numDirectionalShadows!==M||E.numPointShadows!==b||E.numSpotShadows!==y||E.numSpotMaps!==v||E.numLightProbes!==A)&&(n.sun.length=u,n.directional.length=m,n.spot.length=S,n.rectArea.length=w,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-R,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,E.sunLength=u,E.directionalLength=m,E.pointLength=g,E.spotLength=S,E.rectAreaLength=w,E.hemiLength=_,E.numSunShadows=p,E.numDirectionalShadows=M,E.numPointShadows=b,E.numSpotShadows=y,E.numSpotMaps=v,E.numLightProbes=A,n.version=px++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let _=c[S];if(_.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(_.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function cd(i){let e=new gx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cd(i),e.set(s,[a])):r>=o.length?(a=new cd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Mx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],hd=new ct,Qr=new L,Lc=new L;function Sx(i,e,t){let n=new Ai,s=new oe,r=new oe,o=new Pt,a=new Hs,l=new na,c={},h=t.maxTextureSize,f={[Vn]:on,[on]:Vn,[Ut]:Ut},d=new tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:xx,fragmentShader:_x}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ye;p.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let g=this.type;this.render=function(b,y,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===nu&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ji);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(di),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=g!==this.type;B&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=b.length;P<F;P++){let G=b[P],O=G.shadow;if(O===void 0){Qe("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();s.multiply(J),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Gs){if(G.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new wt(s.x,s.y,{format:Ii,type:At,minFilter:xt,magFilter:xt,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new Gn(s.x,s.y,Nn),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=oi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ht,O.map.depthTexture.magFilter=Ht}else G.isPointLight?(O.map=new eo(s.x),O.map.depthTexture=new Sr(s.x,Cn)):(O.map=new wt(s.x,s.y),O.map.depthTexture=new Gn(s.x,s.y,Cn)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=oi,this.type===ji?(O.map.depthTexture.compareFunction=W?pc:fc,O.map.depthTexture.minFilter=xt,O.map.depthTexture.magFilter=xt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ht,O.map.depthTexture.magFilter=Ht);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,v);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let he=0;he<j;he++){let Pe=O.getCamera(he);if(G.isPointLight){let V=O.camera,ae=O.matrix,ge=G.distance||V.far;ge!==V.far&&(V.far=ge,V.updateProjectionMatrix()),Qr.setFromMatrixPosition(G.matrixWorld),V.position.copy(Qr),Lc.copy(V.position),Lc.add(yx[he]),V.up.copy(Mx[he]),V.lookAt(Lc),V.updateMatrixWorld(),ae.makeTranslation(-Qr.x,-Qr.y,-Qr.z),hd.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),O._frustum.setFromProjectionMatrix(hd,V.coordinateSystem,V.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,he),i.clear();else{he===0&&(i.setRenderTarget(O.map),i.clear());let V=O.getViewport(he);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),D.viewport(o)}n=O.getFrustum(he),_(y,v,Pe,G,K,this.type)}O.isPointLightShadow!==!0&&this.type===Gs&&S(O,v),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,E)};function S(b,y){let v=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new wt(s.x,s.y,{format:Ii,type:At}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,v,d,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,v,u,x,null)}function w(b,y,v,R){let A=null,E=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)A=E;else if(A=v.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=A.uuid,B=y.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let F=P[B];F===void 0&&(F=A.clone(),P[B]=F,y.addEventListener("dispose",M)),A=F}if(A.visible=y.visible,A.wireframe=y.wireframe,R===Gs?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:f[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=v}return A}function _(b,y,v,R,A,E){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Gs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let P=e.update(b),F=b.material;if(Array.isArray(F)){let G=P.groups;for(let O=0,J=G.length;O<J;O++){let W=G[O],j=F[W.materialIndex];if(j&&j.visible){let K=w(b,j,R,E);b.onBeforeShadow(i,b,y,v,P,K,W),i.renderBufferDirect(v,null,P,K,b,W),b.onAfterShadow(i,b,y,v,P,K,W)}}}else if(F.visible){let G=w(b,F,R,E);b.onBeforeShadow(i,b,y,v,P,G,null),i.renderBufferDirect(v,null,P,G,b,null),b.onAfterShadow(i,b,y,v,P,G,null)}}let B=b.children;for(let P=0,F=B.length;P<F;P++)_(B[P],y,v,R,A,E)}function M(b){b.target.removeEventListener("dispose",M);for(let v in c){let R=c[v],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function wx(i,e){function t(){let U=!1,de=new Pt,re=null,Ce=new Pt(0,0,0,0);return{setMask:function(be){re!==be&&!U&&(i.colorMask(be,be,be,be),re=be)},setLocked:function(be){U=be},setClear:function(be,Ae,Je,at,Se){Se===!0&&(be*=at,Ae*=at,Je*=at),de.set(be,Ae,Je,at),Ce.equals(de)===!1&&(i.clearColor(be,Ae,Je,at),Ce.copy(de))},reset:function(){U=!1,re=null,Ce.set(-1,0,0,0)}}}function n(){let U=!1,de=!1,re=null,Ce=null,be=null;return{setReversed:function(Ae){if(de!==Ae){let Je=e.get("EXT_clip_control");Ae?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),de=Ae;let at=be;be=null,this.setClear(at)}},getReversed:function(){return de},setTest:function(Ae){Ae?q(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Ae){re!==Ae&&!U&&(i.depthMask(Ae),re=Ae)},setFunc:function(Ae){if(de&&(Ae=Fu[Ae]),Ce!==Ae){switch(Ae){case zo:i.depthFunc(i.NEVER);break;case bs:i.depthFunc(i.ALWAYS);break;case ko:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Ae}},setLocked:function(Ae){U=Ae},setClear:function(Ae){be!==Ae&&(be=Ae,de&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){U=!1,re=null,Ce=null,be=null,de=!1}}}function s(){let U=!1,de=null,re=null,Ce=null,be=null,Ae=null,Je=null,at=null,Se=null;return{setTest:function(Ke){U||(Ke?q(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Ke){de!==Ke&&!U&&(i.stencilMask(Ke),de=Ke)},setFunc:function(Ke,ot,Ne){(re!==Ke||Ce!==ot||be!==Ne)&&(i.stencilFunc(Ke,ot,Ne),re=Ke,Ce=ot,be=Ne)},setOp:function(Ke,ot,Ne){(Ae!==Ke||Je!==ot||at!==Ne)&&(i.stencilOp(Ke,ot,Ne),Ae=Ke,Je=ot,at=Ne)},setLocked:function(Ke){U=Ke},setClear:function(Ke){Se!==Ke&&(i.clearStencil(Ke),Se=Ke)},reset:function(){U=!1,de=null,re=null,Ce=null,be=null,Ae=null,Je=null,at=null,Se=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,S=null,w=null,_=null,M=null,b=null,y=null,v=new we(0,0,0),R=0,A=!1,E=null,D=null,B=null,P=null,F=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=J>=2);let j=null,K={},he=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),V=new Pt().fromArray(he),ae=new Pt().fromArray(Pe);function ge(U,de,re,Ce){let be=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(U,Ae),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<re;Je++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(de+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Ae}let Y={};Y[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Es),pe(!1),le(nc),q(i.CULL_FACE),te(di);function q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ee(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function fe(U,de){return d[U]!==de?(i.bindFramebuffer(U,de),d[U]=de,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=de),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=de),!0):!1}function H(U,de){let re=p,Ce=!1;if(U){re=u.get(de),re===void 0&&(re=[],u.set(de,re));let be=U.textures;if(re.length!==be.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Je=be.length;Ae<Je;Ae++)re[Ae]=i.COLOR_ATTACHMENT0+Ae;re.length=be.length,Ce=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(re)}function k(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let se={[fi]:i.FUNC_ADD,[iu]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};se[ru]=i.MIN,se[ou]=i.MAX;let X={[au]:i.ZERO,[ga]:i.ONE,[lu]:i.SRC_COLOR,[Br]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[Ws]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[vu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function te(U,de,re,Ce,be,Ae,Je,at,Se,Ke){if(U===di){m===!0&&(ee(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),U!==ma){if(U!==g||Ke!==A){if((S!==fi||M!==fi)&&(i.blendEquation(i.FUNC_ADD),S=fi,M=fi),Ke)switch(U){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",U);break}else switch(U){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",U);break}w=null,_=null,b=null,y=null,v.set(0,0,0),R=0,g=U,A=Ke}return}be=be||de,Ae=Ae||re,Je=Je||Ce,(de!==S||be!==M)&&(i.blendEquationSeparate(se[de],se[be]),S=de,M=be),(re!==w||Ce!==_||Ae!==b||Je!==y)&&(i.blendFuncSeparate(X[re],X[Ce],X[Ae],X[Je]),w=re,_=Ce,b=Ae,y=Je),(at.equals(v)===!1||Se!==R)&&(i.blendColor(at.r,at.g,at.b,Se),v.copy(at),R=Se),g=U,A=!1}function ie(U,de){U.side===Ut?ee(i.CULL_FACE):q(i.CULL_FACE);let re=U.side===on;de&&(re=!re),pe(re),U.blending===Vs&&U.transparent===!1?te(di):te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ce=U.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(U){E!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),E=U)}function le(U){U!==eu?(q(i.CULL_FACE),U!==D&&(U===nc?i.cullFace(i.BACK):U===tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),D=U}function Me(U){U!==B&&(O&&i.lineWidth(U),B=U)}function ve(U,de,re){U?(q(i.POLYGON_OFFSET_FILL),(P!==de||F!==re)&&(P=de,F=re,o.getReversed()&&(de=-de,re=-re),i.polygonOffset(de,re))):ee(i.POLYGON_OFFSET_FILL)}function We(U){U?q(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function He(U){U===void 0&&(U=i.TEXTURE0+G-1),j!==U&&(i.activeTexture(U),j=U)}function Xe(U,de,re){re===void 0&&(j===null?re=i.TEXTURE0+G-1:re=j);let Ce=K[re];Ce===void 0&&(Ce={type:void 0,texture:void 0},K[re]=Ce),(Ce.type!==U||Ce.texture!==de)&&(j!==re&&(i.activeTexture(re),j=re),i.bindTexture(U,de||Y[U]),Ce.type=U,Ce.texture=de)}function N(){let U=K[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function Ze(){try{i.texSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function _e(){try{i.texSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function $e(){try{i.texStorage2D(...arguments)}catch(U){et("WebGLState:",U)}}function I(){try{i.texStorage3D(...arguments)}catch(U){et("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function Z(){try{i.texImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function xe(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function me(U,de){f[U]!==de&&(i.pixelStorei(U,de),f[U]=de)}function Te(U){V.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function Le(U){ae.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ae.copy(U))}function ce(U,de){let re=c.get(de);re===void 0&&(re=new WeakMap,c.set(de,re));let Ce=re.get(U);Ce===void 0&&(Ce=i.getUniformBlockIndex(de,U.name),i.uniformBlockBinding(de,Ce,Ce),re.set(U,Ce))}function ue(U,de,re){let be=c.get(de).get(U);l[be]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,re),l[be]=re)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,K={},d={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,S=null,w=null,_=null,M=null,b=null,y=null,v=new we(0,0,0),R=0,A=!1,E=null,D=null,B=null,P=null,F=null,V.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ee,bindFramebuffer:fe,drawBuffers:H,useProgram:k,setBlending:te,setMaterial:ie,setFlipSided:pe,setCullFace:le,setLineWidth:Me,setPolygonOffset:ve,setScissorTest:We,activeTexture:He,bindTexture:Xe,unbindTexture:N,compressedTexImage2D:_t,compressedTexImage3D:nt,texImage2D:T,texImage3D:Z,pixelStorei:me,getParameter:xe,updateUBOMapping:ce,uniformBlockBinding:ue,texStorage2D:$e,texStorage3D:I,texSubImage2D:Ze,texSubImage3D:_e,compressedTexSubImage2D:ut,compressedTexSubImage3D:ze,scissor:Te,viewport:Le,reset:Re}}function bx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):vr("canvas")}function S(I,T,Z){let xe=1,me=$e(I);if((me.width>Z||me.height>Z)&&(xe=Z/Math.max(me.width,me.height)),xe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Te=Math.floor(xe*me.width),Le=Math.floor(xe*me.height);d===void 0&&(d=g(Te,Le));let ce=T?g(Te,Le):d;return ce.width=Te,ce.height=Le,ce.getContext("2d").drawImage(I,0,0,Te,Le),Qe("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Te+"x"+Le+")."),ce}else return"data"in I&&Qe("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),I;return I}function w(I){return I.generateMipmaps}function _(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,T,Z,xe,me,Te=!1){if(I!==null){if(i[I]!==void 0)return i[I];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Le;xe&&(Le=e.get("EXT_texture_norm16"),Le||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=T;if(T===i.RED&&(Z===i.FLOAT&&(ce=i.R32F),Z===i.HALF_FLOAT&&(ce=i.R16F),Z===i.UNSIGNED_BYTE&&(ce=i.R8),Z===i.UNSIGNED_SHORT&&Le&&(ce=Le.R16_EXT),Z===i.SHORT&&Le&&(ce=Le.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.R8UI),Z===i.UNSIGNED_SHORT&&(ce=i.R16UI),Z===i.UNSIGNED_INT&&(ce=i.R32UI),Z===i.BYTE&&(ce=i.R8I),Z===i.SHORT&&(ce=i.R16I),Z===i.INT&&(ce=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(ce=i.RG32F),Z===i.HALF_FLOAT&&(ce=i.RG16F),Z===i.UNSIGNED_BYTE&&(ce=i.RG8),Z===i.UNSIGNED_SHORT&&Le&&(ce=Le.RG16_EXT),Z===i.SHORT&&Le&&(ce=Le.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Z===i.UNSIGNED_INT&&(ce=i.RG32UI),Z===i.BYTE&&(ce=i.RG8I),Z===i.SHORT&&(ce=i.RG16I),Z===i.INT&&(ce=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Z===i.UNSIGNED_INT&&(ce=i.RGB32UI),Z===i.BYTE&&(ce=i.RGB8I),Z===i.SHORT&&(ce=i.RGB16I),Z===i.INT&&(ce=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Z===i.BYTE&&(ce=i.RGBA8I),Z===i.SHORT&&(ce=i.RGBA16I),Z===i.INT&&(ce=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&Le&&(ce=Le.RGB16_EXT),Z===i.SHORT&&Le&&(ce=Le.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),T===i.RGBA){let ue=Te?gr:ht.getTransfer(me);Z===i.FLOAT&&(ce=i.RGBA32F),Z===i.HALF_FLOAT&&(ce=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ce=ue===yt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Le&&(ce=Le.RGBA16_EXT),Z===i.SHORT&&Le&&(ce=Le.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(I,T){let Z;return I?T===null||T===Cn||T===ns?Z=i.DEPTH24_STENCIL8:T===Nn?Z=i.DEPTH32F_STENCIL8:T===qs&&(Z=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Cn||T===ns?Z=i.DEPTH_COMPONENT24:T===Nn?Z=i.DEPTH_COMPONENT32F:T===qs&&(Z=i.DEPTH_COMPONENT16),Z}function v(I,T){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==xt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),x.register(I,T,T)}function A(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function E(I){B(I.target)}function D(I){P(I.target)}function B(I){I.removeEventListener("dispose",E),A(I),G(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function P(I){I.removeEventListener("dispose",D),A(I),J(I)}function F(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):B(T))}p.clear(),f.clear()}function G(I){let T=n.get(I);if(T.__webglInit===void 0)return;let Z=I.source,xe=u.get(Z);if(xe){let me=xe[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&O(I),Object.keys(xe).length===0&&u.delete(Z)}n.remove(I)}function O(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let Z=I.source,xe=u.get(Z);delete xe[T.__cacheKey],o.memory.textures--}function J(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&B(Z),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let Te=0;Te<T.__webglFramebuffer[me].length;Te++)i.deleteFramebuffer(T.__webglFramebuffer[me][Te]);else i.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)i.deleteFramebuffer(T.__webglFramebuffer[me]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xe=I.textures;for(let me=0,Te=xe.length;me<Te;me++){let Le=n.get(xe[me]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(xe[me])}n.remove(I)}let W=0;function j(){W=0}function K(){return W}function he(I){W=I}function Pe(){let I=W;return I>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function V(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ae(I,T){let Z=n.get(I);if(I.isVideoTexture&&ut(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let xe=I.image;if(xe===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(Z,I,T);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function ge(I,T){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){ie(Z,I,T);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function Y(I,T){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){ie(Z,I,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function q(I,T){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){pe(Z,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let ee={[xn]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},fe={[Ht]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[xt]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[Gt]:i.LINEAR_MIPMAP_LINEAR},H={[Eu]:i.NEVER,[mc]:i.ALWAYS,[Tu]:i.LESS,[fc]:i.LEQUAL,[Au]:i.EQUAL,[pc]:i.GEQUAL,[Ru]:i.GREATER,[Cu]:i.NOTEQUAL};function k(I,T){if(T.type===Nn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===xt||T.magFilter===_a||T.magFilter===Xr||T.magFilter===Gt||T.minFilter===xt||T.minFilter===_a||T.minFilter===Xr||T.minFilter===Gt)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ee[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ee[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ee[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,fe[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,H[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ht||T.minFilter!==Xr&&T.minFilter!==Gt||T.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function se(I,T){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",E),R(T));let xe=T.source,me=u.get(xe);me===void 0&&(me={},u.set(xe,me));let Te=V(T);if(Te!==I.__cacheKey){me[Te]===void 0&&(me[Te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),me[Te].usedTimes++;let Le=me[I.__cacheKey];Le!==void 0&&(me[I.__cacheKey].usedTimes--,Le.usedTimes===0&&O(T)),I.__cacheKey=Te,I.__webglTexture=me[Te].texture}return Z}function X(I,T,Z){return Math.floor(Math.floor(I/Z)/T)}function te(I,T,Z,xe){let Te=I.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,xe,T.data);else{Te.sort((U,de)=>U.start-de.start);let Le=0;for(let U=1;U<Te.length;U++){let de=Te[Le],re=Te[U],Ce=de.start+de.count,be=X(re.start,T.width,4),Ae=X(de.start,T.width,4);re.start<=Ce+1&&be===Ae&&X(re.start+re.count-1,T.width,4)===be?de.count=Math.max(de.count,re.start+re.count-de.start):(++Le,Te[Le]=re)}Te.length=Le+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,de=Te.length;U<de;U++){let re=Te[U],Ce=Math.floor(re.start/4),be=Math.ceil(re.count/4),Ae=Ce%T.width,Je=Math.floor(Ce/T.width),at=be,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Je,at,Se,Z,xe,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function ie(I,T,Z){let xe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=i.TEXTURE_3D);let me=se(I,T),Te=T.source;t.bindTexture(xe,I.__webglTexture,i.TEXTURE0+Z);let Le=n.get(Te);if(Te.version!==Le.__version||me===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Se=ht.getPrimaries(ht.workingColorSpace),Ke=T.colorSpace===mi?null:ht.getPrimaries(T.colorSpace),ot=T.colorSpace===mi||Se===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ue=S(T.image,!1,s.maxTextureSize);ue=ze(T,ue);let Re=r.convert(T.format,T.colorSpace),U=r.convert(T.type),de=b(T.internalFormat,Re,U,T.normalized,T.colorSpace,T.isVideoTexture);k(xe,T);let re,Ce=T.mipmaps,be=T.isVideoTexture!==!0,Ae=Le.__version===void 0||me===!0,Je=Te.dataReady,at=v(T,ue);if(T.isDepthTexture)de=y(T.format===pi,T.type),Ae&&(be?t.texStorage2D(i.TEXTURE_2D,1,de,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,de,ue.width,ue.height,0,Re,U,null));else if(T.isDataTexture)if(Ce.length>0){be&&Ae&&t.texStorage2D(i.TEXTURE_2D,at,de,Ce[0].width,Ce[0].height);for(let Se=0,Ke=Ce.length;Se<Ke;Se++)re=Ce[Se],be?Je&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,re.width,re.height,Re,U,re.data):t.texImage2D(i.TEXTURE_2D,Se,de,re.width,re.height,0,Re,U,re.data);T.generateMipmaps=!1}else be?(Ae&&t.texStorage2D(i.TEXTURE_2D,at,de,ue.width,ue.height),Je&&te(T,ue,Re,U)):t.texImage2D(i.TEXTURE_2D,0,de,ue.width,ue.height,0,Re,U,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,de,Ce[0].width,Ce[0].height,ue.depth);for(let Se=0,Ke=Ce.length;Se<Ke;Se++)if(re=Ce[Se],T.format!==Zt)if(Re!==null)if(be){if(Je)if(T.layerUpdates.size>0){let ot=Ec(re.width,re.height,T.format,T.type);for(let Ne of T.layerUpdates){let Et=re.data.subarray(Ne*ot/re.data.BYTES_PER_ELEMENT,(Ne+1)*ot/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Ne,re.width,re.height,1,Re,Et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,re.width,re.height,ue.depth,Re,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,de,re.width,re.height,ue.depth,0,re.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,re.width,re.height,ue.depth,Re,U,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,de,re.width,re.height,ue.depth,0,Re,U,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{be&&Ae&&t.texStorage2D(i.TEXTURE_2D,at,de,Ce[0].width,Ce[0].height);for(let Se=0,Ke=Ce.length;Se<Ke;Se++)re=Ce[Se],T.format!==Zt?Re!==null?be?Je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,re.width,re.height,Re,re.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,de,re.width,re.height,0,re.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Je&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,re.width,re.height,Re,U,re.data):t.texImage2D(i.TEXTURE_2D,Se,de,re.width,re.height,0,Re,U,re.data)}else if(T.isDataArrayTexture)if(be){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,de,ue.width,ue.height,ue.depth),Je)if(T.layerUpdates.size>0){let Se=Ec(ue.width,ue.height,T.format,T.type);for(let Ke of T.layerUpdates){let ot=ue.data.subarray(Ke*Se/ue.data.BYTES_PER_ELEMENT,(Ke+1)*Se/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,ue.width,ue.height,1,Re,U,ot)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Re,U,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,ue.width,ue.height,ue.depth,0,Re,U,ue.data);else if(T.isData3DTexture)be?(Ae&&t.texStorage3D(i.TEXTURE_3D,at,de,ue.width,ue.height,ue.depth),Je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Re,U,ue.data)):t.texImage3D(i.TEXTURE_3D,0,de,ue.width,ue.height,ue.depth,0,Re,U,ue.data);else if(T.isFramebufferTexture){if(Ae)if(be)t.texStorage2D(i.TEXTURE_2D,at,de,ue.width,ue.height);else{let Se=ue.width,Ke=ue.height;for(let ot=0;ot<at;ot++)t.texImage2D(i.TEXTURE_2D,ot,de,Se,Ke,0,Re,U,null),Se>>=1,Ke>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Se=i.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),ue.parentNode!==Se){Se.appendChild(ue),f.add(T),Se.onpaint=Ke=>{let ot=Ke.changedElements;for(let Ne of f)ot.includes(Ne.image)&&(Ne.needsUpdate=!0)},Se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ue);else{let ot=i.RGBA,Ne=i.RGBA,Et=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,Ne,Et,ue)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(be&&Ae){let Se=$e(Ce[0]);t.texStorage2D(i.TEXTURE_2D,at,de,Se.width,Se.height)}for(let Se=0,Ke=Ce.length;Se<Ke;Se++)re=Ce[Se],be?Je&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Re,U,re):t.texImage2D(i.TEXTURE_2D,Se,de,Re,U,re);T.generateMipmaps=!1}else if(be){if(Ae){let Se=$e(ue);t.texStorage2D(i.TEXTURE_2D,at,de,Se.width,Se.height)}Je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,U,ue)}else t.texImage2D(i.TEXTURE_2D,0,de,Re,U,ue);w(T)&&T.mipmapsAutoUpdate===!0&&_(xe),Le.__version=Te.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function pe(I,T,Z){if(T.image.length!==6)return;let xe=se(I,T),me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let Te=n.get(me);if(me.version!==Te.__version||xe===!0){t.activeTexture(i.TEXTURE0+Z);let Le=ht.getPrimaries(ht.workingColorSpace),ce=T.colorSpace===mi?null:ht.getPrimaries(T.colorSpace),ue=T.colorSpace===mi||Le===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Re=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,de=[];for(let Ne=0;Ne<6;Ne++)!Re&&!U?de[Ne]=S(T.image[Ne],!0,s.maxCubemapSize):de[Ne]=U?T.image[Ne].image:T.image[Ne],de[Ne]=ze(T,de[Ne]);let re=de[0],Ce=r.convert(T.format,T.colorSpace),be=r.convert(T.type),Ae=b(T.internalFormat,Ce,be,T.normalized,T.colorSpace),Je=T.isVideoTexture!==!0,at=Te.__version===void 0||xe===!0,Se=me.dataReady,Ke=v(T,re);k(i.TEXTURE_CUBE_MAP,T);let ot;if(T.isDepthTexture){if(Ae=y(T.format===pi,T.type),at)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,re.width,re.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ae,re.width,re.height,0,Ce,be,null)}else if(Re){Je&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ae,re.width,re.height);for(let Ne=0;Ne<6;Ne++){ot=de[Ne].mipmaps;for(let Et=0;Et<ot.length;Et++){let Kt=ot[Et];T.format!==Zt?Ce!==null?Je?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Et,0,0,Kt.width,Kt.height,Ce,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Et,Ae,Kt.width,Kt.height,0,Kt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Et,0,0,Kt.width,Kt.height,Ce,be,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Et,Ae,Kt.width,Kt.height,0,Ce,be,Kt.data)}}}else{if(ot=T.mipmaps,Je&&at){ot.length>0&&Ke++;let Ne=$e(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ae,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(U){Je?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,de[Ne].width,de[Ne].height,Ce,be,de[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ae,de[Ne].width,de[Ne].height,0,Ce,be,de[Ne].data);for(let Et=0;Et<ot.length;Et++){let xi=ot[Et].image[Ne].image;Je?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Et+1,0,0,xi.width,xi.height,Ce,be,xi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Et+1,Ae,xi.width,xi.height,0,Ce,be,xi.data)}}else{Je?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ce,be,de[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ae,Ce,be,de[Ne]);for(let Et=0;Et<ot.length;Et++){let Kt=ot[Et];Je?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Et+1,0,0,Ce,be,Kt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Et+1,Ae,Ce,be,Kt.image[Ne])}}}w(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Te.__version=me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function le(I,T,Z,xe,me,Te){let Le=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),ue=b(Z.internalFormat,Le,ce,Z.normalized,Z.colorSpace),Re=n.get(T),U=n.get(Z);if(U.__renderTarget=T,!Re.__hasExternalTextures){let de=Math.max(1,T.width>>Te),re=Math.max(1,T.height>>Te);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Te,ue,de,re,T.depth,0,Le,ce,null):t.texImage2D(me,Te,ue,de,re,0,Le,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,me,U.__webglTexture,0,Ze(T)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,me,U.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(I,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let xe=T.depthTexture,me=xe&&xe.isDepthTexture?xe.type:null,Te=y(T.stencilBuffer,me),Le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(T),Te,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(T),Te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Te,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,I)}else{let xe=T.textures;for(let me=0;me<xe.length;me++){let Te=xe[me],Le=r.convert(Te.format,Te.colorSpace),ce=r.convert(Te.type),ue=b(Te.internalFormat,Le,ce,Te.normalized,Te.colorSpace);_e(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(T),ue,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(T),ue,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ue,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(I,T,Z){let xe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(T.depthTexture);me.__renderTarget=T;let Te=xe?T.depthTexture.image[0]:T.depthTexture.image;(!me.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),xe?q(T.depthTexture,0):ae(T.depthTexture,0);let Le=me.__webglTexture,ce=Ze(T),ue=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Re=T.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===oi)_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ue,Le,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ue,Le,0);else if(T.depthTexture.format===pi)_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ue,Le,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ue,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(I){let T=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let xe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",me)};xe.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=xe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let xe=0;xe<6;xe++)ve(T.__webglFramebuffer[xe],I,xe);else I.texture.mipmaps.length>0?ve(T.__webglFramebuffer[0],I,0):ve(T.__webglFramebuffer,I,0);else if(Z){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=i.createRenderbuffer(),Me(T.__webglDepthbuffer[xe],I,!1);else{let me=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Te)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Me(T.__webglDepthbuffer,I,!1);else{let me=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(I,T,Z){let xe=n.get(I);T!==void 0&&le(xe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&We(I)}function Xe(I){let T=I.texture,Z=n.get(I),xe=n.get(T);I.addEventListener("dispose",D),R(I);let me=I.textures,Te=I.isWebGLCubeRenderTarget===!0,Le=me.length>1;if(Le||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=T.version,o.memory.textures++),Te){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let ue=0;ue<T.mipmaps.length;ue++)Z.__webglFramebuffer[ce][ue]=i.createFramebuffer()}else Z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<T.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ce=0,ue=me.length;ce<ue;ce++){let Re=n.get(me[ce]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&_e(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ce=0;ce<me.length;ce++){let ue=me[ce];Z.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ce]);let Re=r.convert(ue.format,ue.colorSpace),U=r.convert(ue.type),de=b(ue.internalFormat,Re,U,ue.normalized,ue.colorSpace,I.isXRRenderTarget===!0),re=Ze(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,de,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),k(i.TEXTURE_CUBE_MAP,T);for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)le(Z.__webglFramebuffer[ce][ue],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else le(Z.__webglFramebuffer[ce],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);w(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ce=0,ue=me.length;ce<ue;ce++){let Re=me[ce],U=n.get(Re),de=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,U.__webglTexture),k(de,Re),le(Z.__webglFramebuffer,I,Re,i.COLOR_ATTACHMENT0+ce,de,0),w(Re)&&_(de)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,xe.__webglTexture),k(ce,T),T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)le(Z.__webglFramebuffer[ue],I,T,i.COLOR_ATTACHMENT0,ce,ue);else le(Z.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,ce,0);w(T)?_(ce):T.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&We(I)}function N(I){let T=I.textures;for(let Z=0,xe=T.length;Z<xe;Z++){let me=T[Z];if(w(me)&&me.mipmapsAutoUpdate===!0){let Te=M(I),Le=n.get(me).__webglTexture;t.bindTexture(Te,Le),_(Te),t.unbindTexture()}}}let _t=[];function nt(I){if(I.samples>0){if(_e(I)===!1){let T=I.textures,Z=I.width,xe=I.height,me=i.COLOR_BUFFER_BIT,Te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(I),ce=T.length>1;if(ce)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let U=n.get(T[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,Z,xe,0,0,Z,xe,me,i.NEAREST),l===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_t.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let U=n.get(T[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ze(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function ze(I,T){let Z=I.colorSpace,xe=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==mr&&Z!==mi&&(ht.getTransfer(Z)===yt?(xe!==Zt||me!==dn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",Z)),T}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=j,this.getTextureUnits=K,this.setTextureUnits=he,this.setTexture2D=ae,this.setTexture2DArray=ge,this.setTexture3D=Y,this.setTextureCube=q,this.rebindTextures=He,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=le,this.useMultisampledRTT=_e,this.dispose=F}function Ex(i,e){function t(n,s=mi){let r,o=ht.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ac)return i.BYTE;if(n===lc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===At)return i.HALF_FLOAT;if(n===uc)return i.ALPHA;if(n===dc)return i.RGB;if(n===Zt)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===Jn)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Ea)return i.RGBA_INTEGER;if(n===qr||n===Yr||n===Zr||n===Jr)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Fa||n===$r||n===Na)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===Ia)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ua||n===Oa||n===Ba||n===Ha||n===za||n===ka||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ua)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===Ka||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===el||n===Kr||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tt({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Hc,g={},S=t.getContextAttributes(),w=null,_=null,M=[],b=[],y=new oe,v=null,R=null,A=new qt;A.viewport=new Pt;let E=new qt;E.viewport=new Pt;let D=[A,E],B=new fa,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ae=M[V];return ae===void 0&&(ae=new Is,M[V]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(V){let ae=M[V];return ae===void 0&&(ae=new Is,M[V]=ae),ae.getGripSpace()},this.getHand=function(V){let ae=M[V];return ae===void 0&&(ae=new Is,M[V]=ae),ae.getHandSpace()};function G(V){let ae=b.indexOf(V.inputSource);if(ae===-1)return;let ge=M[ae];ge!==void 0&&(ge.update(V.inputSource,V.frame,c||o),ge.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let V=0;V<M.length;V++){let ae=b[V];ae!==null&&(b[V]=null,M[V].disconnect(ae))}P=null,F=null,m.reset();for(let V in g)delete g[V];if(e.setRenderTarget(w),u=null,d=null,f=null,s=null,_=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),R!==null){let V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Y=null,q=null;S.depth&&(q=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=S.stencil?pi:oi,Y=S.stencil?ns:Cn);let ee={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new wt(d.textureWidth,d.textureHeight,{format:Zt,type:dn,depthTexture:new Gn(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new wt(u.framebufferWidth,u.framebufferHeight,{format:Zt,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(V){for(let ae=0;ae<V.removed.length;ae++){let ge=V.removed[ae],Y=b.indexOf(ge);Y>=0&&(b[Y]=null,M[Y].disconnect(ge))}for(let ae=0;ae<V.added.length;ae++){let ge=V.added[ae],Y=b.indexOf(ge);if(Y===-1){for(let ee=0;ee<M.length;ee++)if(ee>=b.length){b.push(ge),Y=ee;break}else if(b[ee]===null){b[ee]=ge,Y=ee;break}if(Y===-1)break}let q=M[Y];q&&q.connect(ge)}}function W(V,ae){ae===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ae.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ae=V.near,ge=V.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),B.near=E.near=A.near=ae,B.far=E.far=A.far=ge,(P!==B.near||F!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,F=B.far),B.layers.mask=V.layers.mask|6,A.layers.mask=B.layers.mask&-5,E.layers.mask=B.layers.mask&-3;let Y=V.parent,q=B.cameras;W(B,Y);for(let ee=0;ee<q.length;ee++)W(q[ee],Y);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),j(V,B,Y)};function j(V,ae,ge){ge===null?V.matrix.copy(ae.matrixWorld):(V.matrix.copy(ge.matrixWorld),V.matrix.invert(),V.matrix.multiply(ae.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ae.projectionMatrix),V.projectionMatrixInverse.copy(ae.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Xi*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(V){return g[V]};let K=null;function he(V,ae){if(h=ae.getViewerPose(c||o),p=ae,h!==null){let ge=h.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let Y=!1;ge.length!==B.cameras.length&&(B.cameras.length=0,Y=!0);for(let H=0;H<ge.length;H++){let k=ge[H],se=null;if(u!==null)se=u.getViewport(k);else{let te=f.getViewSubImage(d,k);se=te.viewport,H===0&&(e.setRenderTargetTextures(_,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(_))}let X=D[H];X===void 0&&(X=new qt,X.layers.enable(H),X.viewport=new Pt,D[H]=X),X.matrix.fromArray(k.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(k.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(se.x,se.y,se.width,se.height),H===0&&(B.matrix.copy(X.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Y===!0&&B.cameras.push(X)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let H=f.getDepthInformation(ge[0]);H&&H.isValid&&H.texture&&m.init(H,s.renderState)}if(q&&q.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let H=0;H<ge.length;H++){let k=ge[H].camera;if(k){let se=g[k];se||(se=new wr,g[k]=se);let X=f.getCameraImage(k);se.sourceTexture=X}}}}for(let ge=0;ge<M.length;ge++){let Y=b[ge],q=M[ge];Y!==null&&q!==void 0&&q.update(Y,ae,c||o)}K&&K(V,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}let Pe=new ud;Pe.setAnimationLoop(he),this.setAnimationLoop=function(V){K=V},this.dispose=function(){}}},Rx=new ct,Md=new it;Md.set(-1,0,0,0,1,0,0,0,1);function Cx(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Sc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,w,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,S,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),w=S.envMap,_=S.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Md),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Px(i,e,t,n){let s={},r={};function o(S,w){let _=w.program;n.uniformBlockBinding(S,_,s[S.id])}function a(S,w){let _=s[S.id];_===void 0&&(p(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",m));let M=w.program;n.updateUBOMapping(S,M);let b=e.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){let w=i.createBuffer(),_=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],_=S.uniforms,M=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,y=_.length;b<y;b++){let v=_[b];if(Array.isArray(v))for(let R=0,A=v.length;R<A;R++)h(v[R],b,R,M);else h(v,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,w,_,M){if(d(S,w,_,M)===!0){let b=S.__offset,y=S.value;if(Array.isArray(y)){let v=0;for(let R=0;R<y.length;R++){let A=y[R],E=x(A,!0);f(A,S.__data,v),v+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,S.__data)}}function f(S,w,_){typeof S=="number"||typeof S=="boolean"?w[_]=S:S.isMatrix3?(w[_]=S.elements[0],w[_+1]=S.elements[1],w[_+2]=S.elements[2],w[_+3]=0,w[_+4]=S.elements[3],w[_+5]=S.elements[4],w[_+6]=S.elements[5],w[_+7]=0,w[_+8]=S.elements[6],w[_+9]=S.elements[7],w[_+10]=S.elements[8],w[_+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-_),_):S.toArray(w,_)}function d(S,w,_,M){let b=S.value,y=w+"_"+_;if(Array.isArray(b)){M[y]===void 0&&(M[y]=[]);let v=M[y],R=!1;for(let A=0;A<b.length;A++)u(b[A],v,A)===!0&&(R=!0);return R}return u(b,M,y)}function u(S,w,_){if(w[_]===void 0)return typeof S=="number"||typeof S=="boolean"?w[_]=S:ArrayBuffer.isView(S)?w[_]=S.slice():w[_]=S.clone(),!0;{let M=w[_];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return w[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function p(S){let w=S.uniforms,_=0,M=16;for(let y=0,v=w.length;y<v;y++){let R=Array.isArray(w[y])?w[y]:[w[y]];for(let A=0,E=R.length;A<E;A++){let D=R[A],B=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(w[y])||Array.isArray(D.value),F=_;for(let O=0,J=B.length;O<J;O++){let W=B[O],j=x(W,P),K=_%M,he=K%j.boundary,Pe=K+he;_+=he,Pe!==0&&M-Pe<j.storage&&(_+=M-Pe),O===0&&(F=_),_+=j.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((_-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}let b=_%M;return b>0&&(_+=M-b),S.__size=_,S.__cache={},this}function x(S,w){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(S){let w=S.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Lx(){return $n===null&&($n=new Yt(Ix,16,16,Ii,At),$n.name="DFG_LUT",$n.minFilter=xt,$n.magFilter=xt,$n.wrapS=Ln,$n.wrapT=Ln,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var rl=class{constructor(e={}){let{canvas:t=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=dn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=u,m=new Set([Ea,ba,wa]),g=new Set([dn,Cn,qs,ns,Ma,Sa]),S=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,b=null,y=[],v=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,D=null,B=null,P=null,F=null;this._outputColorSpace=Bt;let G=0,O=0,J=null,W=-1,j=null,K=new Pt,he=new Pt,Pe=null,V=new we(0),ae=0,ge=t.width,Y=t.height,q=1,ee=null,fe=null,H=new Pt(0,0,ge,Y),k=new Pt(0,0,ge,Y),se=!1,X=new Ai,te=new $o,ie=!1,pe=!1,le=new ct,Me=new L,ve=new Pt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Xe(){return J===null?q:1}let N=n;function _t(C,z){return t.getContext(C,z)}let nt,Ze,_e,ut,ze,$e,I,T,Z,xe,me,Te,Le,ce,ue,Re,U,de,re,Ce,be,Ae,Je;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),N===null){let z="webgl2";if(N=_t(z,C),N===null)throw _t(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(C){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),et("WebGLRenderer: "+C.message),C}function at(){nt=new Vg(N),nt.init(),be=new Ex(N,nt),Ze=new Lg(N,nt,e,be),_e=new wx(N,nt),Ze.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),B=N.createFramebuffer(),P=N.createFramebuffer(),F=N.createFramebuffer(),ut=new qg(N),ze=new cx,$e=new bx(N,nt,_e,ze,Ze,be,ut),I=new Gg(A),T=new Zp(N),Ae=new Pg(N,T),Z=new Wg(N,T,ut,Ae),xe=new Zg(N,Z,T,Ae,ut),de=new Yg(N,Ze,$e),ue=new Dg(ze),me=new lx(A,I,nt,Ze,Ae,ue),Te=new Cx(A,ze),Le=new ux,ce=new vx(nt),U=new Cg(A,I,_e,xe,p,l),Re=new Sx(A,xe,Ze),Je=new Px(N,ut,Ze,_e),re=new Ig(N,nt,ut),Ce=new Xg(N,nt,ut),ut.programs=me.programs,A.capabilities=Ze,A.extensions=nt,A.properties=ze,A.renderLists=Le,A.shadowMap=Re,A.state=_e,A.info=ut}x!==dn&&(R=new $g(x,t.width,t.height,a,s,r));let Se=new zc(A,N);this.xr=Se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(ge,Y,!1))},this.getSize=function(C){return C.set(ge,Y)},this.setSize=function(C,z,ne=!0){if(Se.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=C,Y=z,t.width=Math.floor(C*q),t.height=Math.floor(z*q),ne===!0&&(t.style.width=C+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(ge*q,Y*q).floor()},this.setDrawingBufferSize=function(C,z,ne){ge=C,Y=z,q=ne,t.width=Math.floor(C*ne),t.height=Math.floor(z*ne),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(x===dn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(K)},this.getViewport=function(C){return C.copy(H)},this.setViewport=function(C,z,ne,$){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,z,ne,$),_e.viewport(K.copy(H).multiplyScalar(Xe()).round())},this.getScissor=function(C){return C.copy(k)},this.setScissor=function(C,z,ne,$){C.isVector4?k.set(C.x,C.y,C.z,C.w):k.set(C,z,ne,$),_e.scissor(he.copy(k).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){_e.setScissorTest(se=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){fe=C},this.getClearColor=function(C){return C.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,ne=!0){let $=0;if(C){let Q=!1;if(J!==null){let De=J.texture.format;Q=m.has(De)}if(Q){let De=J.texture.type,ke=g.has(De),Ie=U.getClearColor(),Oe=U.getClearAlpha(),qe=Ie.r,st=Ie.g,dt=Ie.b;ke?(S[0]=qe,S[1]=st,S[2]=dt,S[3]=Oe,N.clearBufferuiv(N.COLOR,0,S)):(w[0]=qe,w[1]=st,w[2]=dt,w[3]=Oe,N.clearBufferiv(N.COLOR,0,w))}else $|=N.COLOR_BUFFER_BIT}z&&($|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),U.dispose(),Le.dispose(),ce.dispose(),$e.dispose(),ze.dispose(),I.dispose(),xe.dispose(),Z.dispose(),Ae.dispose(),Je.dispose(),me.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",lh),Se.removeEventListener("sessionend",ch),Ui.stop()};function Ke(C){C.preventDefault(),vc("WebGLRenderer: Context Lost."),E=!0}function ot(){vc("WebGLRenderer: Context Restored."),E=!1;let C=ut.autoReset,z=Re.enabled,ne=Re.autoUpdate,$=Re.needsUpdate,Q=Re.type;at(),ut.autoReset=C,Re.enabled=z,Re.autoUpdate=ne,Re.needsUpdate=$,Re.type=Q}function Ne(C){et("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Et(C){let z=C.target;z.removeEventListener("dispose",Et),Kt(z)}function Kt(C){xi(C),ze.remove(C)}function xi(C){let z=ze.get(C).programs;z!==void 0&&(z.forEach(function(ne){me.releaseProgram(ne)}),C.isShaderMaterial&&me.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,ne,$,Q,De){z===null&&(z=We);let ke=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ie=gf(C,z,ne,$,Q);_e.setMaterial($,ke);let Oe=ne.index,qe=1;if($.wireframe===!0){if(Oe=Z.getWireframeAttribute(ne),Oe===void 0)return;qe=2}let st=ne.drawRange,dt=ne.attributes.position,Ge=st.start*qe,ft=(st.start+st.count)*qe;De!==null&&(Ge=Math.max(Ge,De.start*qe),ft=Math.min(ft,(De.start+De.count)*qe)),Oe!==null?(Ge=Math.max(Ge,0),ft=Math.min(ft,Oe.count)):dt!=null&&(Ge=Math.max(Ge,0),ft=Math.min(ft,dt.count));let Wt=ft-Ge;if(Wt<0||Wt===1/0)return;Ae.setup(Q,$,Ie,ne,Oe);let Ct,Tt=re;if(Oe!==null&&(Ct=T.get(Oe),Tt=Ce,Tt.setIndex(Ct)),Q.isMesh)$.wireframe===!0?(_e.setLineWidth($.wireframeLinewidth*Xe()),Tt.setMode(N.LINES)):Tt.setMode(N.TRIANGLES);else if(Q.isLine){let ln=$.linewidth;ln===void 0&&(ln=1),_e.setLineWidth(ln*Xe()),Q.isLineSegments?Tt.setMode(N.LINES):Q.isLineLoop?Tt.setMode(N.LINE_LOOP):Tt.setMode(N.LINE_STRIP)}else Q.isPoints?Tt.setMode(N.POINTS):Q.isSprite&&Tt.setMode(N.TRIANGLES);if(Q.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ln=Q._multiDrawStarts,Ve=Q._multiDrawCounts,pn=Q._multiDrawCount,Mt=Oe?T.get(Oe).bytesPerElement:1,Oi=ze.get($).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)Oi.setValue(N,"_gl_DrawID",cn),Tt.render(ln[cn]/Mt,Ve[cn])}else if(Q.isInstancedMesh)Tt.renderInstances(Ge,Wt,Q.count);else if(ne.isInstancedBufferGeometry){let ln=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ve=Math.min(ne.instanceCount,ln);Tt.renderInstances(Ge,Wt,Ve)}else Tt.render(Ge,Wt)};function ah(C,z,ne,$){D!==null&&C.isNodeMaterial&&D.setObject($,C),ie===!0&&ue.setState(C,ne,!1),C.transparent===!0&&C.side===Ut&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,nr(C,z,$),C.side=Vn,C.needsUpdate=!0,nr(C,z,$),C.side=Ut):nr(C,z,$)}this.compile=function(C,z,ne=null){ne===null&&(ne=C),D!==null&&D.renderStart(C,z,ne),b=ce.get(ne),b.init(z),v.push(b),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),C!==ne&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),pe=this.localClippingEnabled,ie=ue.init(this.clippingPlanes,pe),ie===!0&&ue.setGlobalState(this.clippingPlanes,z),D!==null&&Re.render(b.state.shadowsArray,ne,z);let $=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let De=Q.material;if(De)if(Array.isArray(De))for(let ke=0;ke<De.length;ke++){let Ie=De[ke];ah(Ie,ne,z,Q),$.add(Ie)}else ah(De,ne,z,Q),$.add(De)}),b=v.pop(),D!==null&&D.renderEnd(),$},this.compileAsync=function(C,z,ne=null){let $=this.compile(C,z,ne);return new Promise(Q=>{function De(){if($.forEach(function(ke){let Oe=ze.get(ke).currentProgram;(Oe===void 0||Oe.isReady())&&$.delete(ke)}),$.size===0){Q(C);return}setTimeout(De,10)}nt.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let vl=null;function pf(C){vl&&vl(C)}function lh(){Ui.stop()}function ch(){Ui.start()}let Ui=new ud;Ui.setAnimationLoop(pf),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(C){vl=C,Se.setAnimationLoop(C),C===null?Ui.stop():Ui.start()},Se.addEventListener("sessionstart",lh),Se.addEventListener("sessionend",ch),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;D!==null&&D.renderStart(C,z);let ne=Se.enabled===!0&&Se.isPresenting===!0,$=R!==null&&(J===null||ne)&&R.begin(A,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(z),z=Se.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,z,J),b=ce.get(C,v.length),b.init(z),b.state.textureUnits=$e.getTextureUnits(),v.push(b),le.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?te.setFromArrayCamera(z):X.setFromProjectionMatrix(le,Dn,z.reversedDepth),pe=this.localClippingEnabled,ie=ue.init(this.clippingPlanes,pe),M=Le.get(C,y.length),M.init(),y.push(M),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let ke=A.xr.getDepthSensingMesh();ke!==null&&xl(ke,z,-1/0,A.sortObjects)}xl(C,z,0,A.sortObjects),M.finish(),D!==null&&D.updateLights(b.state.lightsArray),A.sortObjects===!0&&M.sort(ee,fe),He=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,He&&U.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),ie===!0&&ue.beginShadows();let Q=b.state.shadowsArray;if(Re.render(Q,C,z),ie===!0&&ue.endShadows(),($&&R.hasRenderPass())===!1){let ke=M.opaque,Ie=M.transmissive;if(b.setupLights(),z.isArrayCamera){let Oe=z.cameras;if(Ie.length>0)for(let qe=0,st=Oe.length;qe<st;qe++){let dt=Oe[qe];uh(ke,Ie,C,dt)}He&&U.render(C);for(let qe=0,st=Oe.length;qe<st;qe++){let dt=Oe[qe];hh(M,C,dt,dt.viewport)}}else Ie.length>0&&uh(ke,Ie,C,z),He&&U.render(C),hh(M,C,z)}J!==null&&O===0&&($e.updateMultisampleRenderTarget(J),$e.updateRenderTargetMipmap(J)),$&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,z),Ae.resetDefaultState(),W=-1,j=null,v.pop(),v.length>0?(b=v[v.length-1],$e.setTextureUnits(b.state.textureUnits),ie===!0&&ue.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,D!==null&&D.renderEnd()};function xl(C,z,ne,$){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let ke=z.isArrayCamera?te:X;if(!C.frustumCulled||C.intersectsFrustum(ke)){$&&ve.setFromMatrixPosition(C.matrixWorld).applyMatrix4(le);let Ie=xe.update(C),Oe=C.material;Oe.visible&&M.push(C,Ie,Oe,ne,ve.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let ke=z.isArrayCamera?te:X;if(!C.frustumCulled||C.intersectsFrustum(ke)){let Ie=xe.update(C),Oe=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ve.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ve.copy(Ie.boundingSphere.center)),ve.applyMatrix4(C.matrixWorld).applyMatrix4(le)),Array.isArray(Oe)){let qe=Ie.groups;for(let st=0,dt=qe.length;st<dt;st++){let Ge=qe[st],ft=Oe[Ge.materialIndex];ft&&ft.visible&&M.push(C,Ie,ft,ne,ve.z,Ge,z)}}else Oe.visible&&M.push(C,Ie,Oe,ne,ve.z,null,z)}}}let De=C.children;for(let ke=0,Ie=De.length;ke<Ie;ke++)xl(De[ke],z,ne,$)}function hh(C,z,ne,$){let{opaque:Q,transmissive:De,transparent:ke}=C;b.setupLightsView(ne),ie===!0&&ue.setGlobalState(A.clippingPlanes,ne),$&&_e.viewport(K.copy($)),Q.length>0&&ho(Q,z,ne),De.length>0&&ho(De,z,ne),ke.length>0&&ho(ke,z,ne),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function uh(C,z,ne,$){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let Ge=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new wt(1,1,{generateMipmaps:!0,type:Ge?At:dn,minFilter:Gt,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let De=b.state.transmissionRenderTarget[$.id],ke=$.viewport||K;De.setSize(ke.z*A.transmissionResolutionScale,ke.w*A.transmissionResolutionScale);let Ie=A.getRenderTarget(),Oe=A.getActiveCubeFace(),qe=A.getActiveMipmapLevel();A.setRenderTarget(De),A.getClearColor(V),ae=A.getClearAlpha(),ae<1&&A.setClearColor(16777215,.5),A.clear(),He&&U.render(ne);let st=A.toneMapping;A.toneMapping=Zn;let dt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),ie===!0&&ue.setGlobalState(A.clippingPlanes,$),ho(C,ne,$),$e.updateMultisampleRenderTarget(De),$e.updateRenderTargetMipmap(De),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ft=0,Wt=z.length;ft<Wt;ft++){let Ct=z[ft],{object:Tt,geometry:ln,material:Ve,group:pn}=Ct;if(Ve.side===Ut&&Tt.layers.test($.layers)){let Mt=Ve.side;Ve.side=on,Ve.needsUpdate=!0,dh(Tt,ne,$,ln,Ve,pn),Ve.side=Mt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&($e.updateMultisampleRenderTarget(De),$e.updateRenderTargetMipmap(De))}A.setRenderTarget(Ie,Oe,qe),A.setClearColor(V,ae),dt!==void 0&&($.viewport=dt),A.toneMapping=st}function ho(C,z,ne){let $=z.isScene===!0?z.overrideMaterial:null;for(let Q=0,De=C.length;Q<De;Q++){let ke=C[Q],{object:Ie,geometry:Oe,group:qe}=ke,st=ke.material;st.allowOverride===!0&&$!==null&&(st=$),Ie.layers.test(ne.layers)&&dh(Ie,z,ne,Oe,st,qe)}}function dh(C,z,ne,$,Q,De){D!==null&&Q.isNodeMaterial&&D.setObject(C,Q),C.onBeforeRender(A,z,ne,$,Q,De),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(A,z,ne,$,C,De),Q.transparent===!0&&Q.side===Ut&&Q.forceSinglePass===!1?(Q.side=on,Q.needsUpdate=!0,A.renderBufferDirect(ne,z,$,Q,C,De),Q.side=Vn,Q.needsUpdate=!0,A.renderBufferDirect(ne,z,$,Q,C,De),Q.side=Ut):A.renderBufferDirect(ne,z,$,Q,C,De),C.onAfterRender(A,z,ne,$,Q,De)}function fh(C){let z=0;for(let ne of C)ne.texture!==null&&z++;return z}function nr(C,z,ne){z.isScene!==!0&&(z=We);let $=ze.get(C),Q=b.state.lights,De=b.state.shadowsArray,ke=Q.state.version,Ie=me.getParameters(C,Q.state,De,z,ne,b.state.lightProbeGridArray),Oe=me.getProgramCacheKey(Ie),qe=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,$.fog=z.fog;let st=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=I.get(C.envMap||$.environment,st),$.envMapRotation=$.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,qe===void 0&&(C.addEventListener("dispose",Et),qe=new Map,$.programs=qe,$.programVariants=new Map);let dt=qe.get(Oe);if(dt!==void 0){if($.currentProgram===dt&&$.lightsStateVersion===ke)return mh(C,Ie),dt}else Ie.uniforms=me.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,ne,Ie),C.onBeforeCompile(Ie,A),dt=me.acquireProgram(Ie,Oe),qe.set(Oe,dt),$.uniforms=Ie.uniforms;let Ge=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=ue.uniform),mh(C,Ie),$.needsLights=xf(C),$.lightsStateVersion=ke,$.needsLights&&(Ge.ambientLightColor.value=Q.state.ambient,Ge.lightProbe.value=Q.state.probe,Ge.sunLights.value=Q.state.sun,Ge.sunLightShadows.value=Q.state.sunShadow,Ge.directionalLights.value=Q.state.directional,Ge.directionalLightShadows.value=Q.state.directionalShadow,Ge.spotLights.value=Q.state.spot,Ge.spotLightShadows.value=Q.state.spotShadow,Ge.rectAreaLights.value=Q.state.rectArea,Ge.ltc_1.value=Q.state.rectAreaLTC1,Ge.ltc_2.value=Q.state.rectAreaLTC2,Ge.pointLights.value=Q.state.point,Ge.pointLightShadows.value=Q.state.pointShadow,Ge.hemisphereLights.value=Q.state.hemi,Ge.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ge.sunShadowCascade.value=Q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Q.state.spotLightMatrix,Ge.spotLightMap.value=Q.state.spotLightMap,Ge.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=fh(b.state.lightProbeGridArray),$.currentProgram=dt,$.uniformsList=null,dt}function mf(C,z,ne,$,Q){let De=ze.get(C),ke=De.currentProgram.id+","+$+","+Q,Ie=De.programVariants.get(ke);return Ie===void 0?(Ie=nr(C,z,ne),De.programVariants.set(ke,Ie)):(De.currentProgram=Ie,De.uniformsList=null,De.outputColorSpace=$,De.toneMapping=Q),Ie}function ph(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Ys.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function mh(C,z){let ne=ze.get(C);ne.outputColorSpace=z.outputColorSpace,ne.batching=z.batching,ne.batchingColor=z.batchingColor,ne.instancing=z.instancing,ne.instancingColor=z.instancingColor,ne.instancingMorph=z.instancingMorph,ne.skinning=z.skinning,ne.morphTargets=z.morphTargets,ne.morphNormals=z.morphNormals,ne.morphColors=z.morphColors,ne.morphTargetsCount=z.morphTargetsCount,ne.numClippingPlanes=z.numClippingPlanes,ne.numIntersection=z.numClipIntersection,ne.vertexAlphas=z.vertexAlphas,ne.vertexTangents=z.vertexTangents,ne.toneMapping=z.toneMapping}function gf(C,z,ne,$,Q){z.isScene!==!0&&(z=We),$e.resetTextureUnits();let De=z.fog,ke=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?z.environment:null,Ie=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ht.workingColorSpace,Oe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,qe=I.get($.envMap||ke,Oe),st=$.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,dt=!!ne.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!ne.morphAttributes.position,ft=!!ne.morphAttributes.normal,Wt=!!ne.morphAttributes.color,Ct=Zn;$.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ct=A.toneMapping);let Tt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ln=Tt!==void 0?Tt.length:0,Ve=ze.get($),pn=b.state.lights;if(ie===!0&&(pe===!0||C!==j)){let Ft=C===j&&$.id===W;ue.setState($,C,Ft)}let Mt=!1,Oi=!1;$.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==pn.state.version||Q.isBatchedMesh&&Ve.batching===!1||!Q.isBatchedMesh&&Ve.batching===!0||Q.isBatchedMesh&&Ve.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ve.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ve.instancing===!1||!Q.isInstancedMesh&&Ve.instancing===!0||Q.isSkinnedMesh&&Ve.skinning===!1||!Q.isSkinnedMesh&&Ve.skinning===!0||Q.isInstancedMesh&&Ve.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ve.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ve.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ve.instancingMorph===!1&&Q.morphTexture!==null||Ve.envMap!==qe||$.fog===!0&&Ve.fog!==De||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ue.numPlanes||Ve.numIntersection!==ue.numIntersection)||Ve.vertexAlphas!==st||Ve.vertexTangents!==dt||Ve.morphTargets!==Ge||Ve.morphNormals!==ft||Ve.morphColors!==Wt||Ve.morphTargetsCount!==ln||Ve.numLightProbeGrids!==fh(b.state.lightProbeGridArray)?Mt=!0:(Ve.outputColorSpace!==Ie||Ve.toneMapping!==Ct)&&(Oi=!0):(Mt=!0,Ve.__version=$.version);let cn=Ve.currentProgram;(Mt===!0||Oi===!0)&&(cn=Oi===!0?mf($,z,Q,Ie,Ct):nr($,z,Q),D&&$.isNodeMaterial&&D.onUpdateProgram($,cn,Ve));let uo=!1,_i=!1,Bi=!1,vt=cn.getUniforms(),tn=Ve.uniforms;if(_e.useProgram(cn.program)&&(uo=!0,_i=!0,Bi=!0),$.id!==W&&(W=$.id,_i=!0),uo||j!==C){_e.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(N,"projectionMatrix",C.projectionMatrix),vt.setValue(N,"viewMatrix",C.matrixWorldInverse);let Qt=vt.map.cameraPosition;Qt!==void 0&&Qt.setValue(N,Me.setFromMatrixPosition(C.matrixWorld)),Ze.logarithmicDepthBuffer&&vt.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),j!==C&&(j=C,_i=!0,Bi=!0)}if(Ve.needsLights&&(pn.state.sunShadowMap.length>0&&vt.setValue(N,"sunShadowMap",pn.state.sunShadowMap,$e),pn.state.directionalShadowMap.length>0&&vt.setValue(N,"directionalShadowMap",pn.state.directionalShadowMap,$e),pn.state.spotShadowMap.length>0&&vt.setValue(N,"spotShadowMap",pn.state.spotShadowMap,$e),pn.state.pointShadowMap.length>0&&vt.setValue(N,"pointShadowMap",pn.state.pointShadowMap,$e)),Q.isSkinnedMesh){vt.setOptional(N,Q,"bindMatrix"),vt.setOptional(N,Q,"bindMatrixInverse");let Ft=Q.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),vt.setValue(N,"boneTexture",Ft.boneTexture,$e))}Q.isBatchedMesh&&(vt.setOptional(N,Q,"batchingTexture"),vt.setValue(N,"batchingTexture",Q._matricesTexture,$e),vt.setOptional(N,Q,"batchingIdTexture"),vt.setValue(N,"batchingIdTexture",Q._indirectTexture,$e),vt.setOptional(N,Q,"batchingColorTexture"),Q._colorsTexture!==null&&vt.setValue(N,"batchingColorTexture",Q._colorsTexture,$e));let On=ne.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&de.update(Q,ne,cn),(_i||Ve.receiveShadow!==Q.receiveShadow)&&(Ve.receiveShadow=Q.receiveShadow,vt.setValue(N,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&z.environment!==null&&(tn.envMapIntensity.value=z.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Lx()),_i){if(vt.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ve.needsLights&&vf(tn,Bi),De&&$.fog===!0&&Te.refreshFogUniforms(tn,De),Te.refreshMaterialUniforms(tn,$,q,Y,b.state.transmissionRenderTarget[C.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Ft=_,Qt=0;for(let jn of b.state.lightProbeGridArray)jn.texture!==null&&(Ft.textures[Qt]=jn.texture,Ft.min[Qt]=jn.boundingBox.min,Ft.max[Qt]=jn.boundingBox.max,Ft.resolution[Qt]=jn.resolution,Qt++);for(let jn in Ft)Ft[jn].length=Qt;tn.probesSH.value=Ft.textures,tn.probesMin.value=Ft.min,tn.probesMax.value=Ft.max,tn.probesResolution.value=Ft.resolution}Ys.upload(N,ph(Ve),tn,$e)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ys.upload(N,ph(Ve),tn,$e),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(N,"center",Q.center),vt.setValue(N,"modelViewMatrix",Q.modelViewMatrix),vt.setValue(N,"normalMatrix",Q.normalMatrix),vt.setValue(N,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Ft=$.uniformsGroups;for(let Qt=0,jn=Ft.length;Qt<jn;Qt++){let vh=Ft[Qt];Je.update(vh,cn),Je.bind(vh,cn)}}return cn}function vf(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function xf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,z,ne){let $=ze.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ze.get(C.texture).__webglTexture=z,ze.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ne,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let ne=ze.get(C);ne.__webglFramebuffer=z,ne.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,ne=0){J=C,G=z,O=ne;let $=null,Q=!1,De=!1;if(C){let Ie=ze.get(C);if(Ie.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(N.FRAMEBUFFER,Ie.__webglFramebuffer),K.copy(C.viewport),he.copy(C.scissor),Pe=C.scissorTest,_e.viewport(K),_e.scissor(he),_e.setScissorTest(Pe),W=-1;return}else if(Ie.__webglFramebuffer===void 0)$e.setupRenderTarget(C);else if(Ie.__hasExternalTextures)$e.rebindTextures(C,ze.get(C.texture).__webglTexture,ze.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let st=C.depthTexture;if(Ie.__boundDepthTexture!==st){if(st!==null&&ze.has(st)&&(C.width!==st.image.width||C.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(C)}}let Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(De=!0);let qe=ze.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[z])?$=qe[z][ne]:$=qe[z],Q=!0):C.samples>0&&$e.useMultisampledRTT(C)===!1?$=ze.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?$=qe[ne]:$=qe,K.copy(C.viewport),he.copy(C.scissor),Pe=C.scissorTest}else K.copy(H).multiplyScalar(q).floor(),he.copy(k).multiplyScalar(q).floor(),Pe=se;if(ne!==0&&($=B),_e.bindFramebuffer(N.FRAMEBUFFER,$)&&_e.drawBuffers(C,$),_e.viewport(K),_e.scissor(he),_e.setScissorTest(Pe),Q){let Ie=ze.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ie.__webglTexture,ne)}else if(De){let Ie=z;for(let Oe=0;Oe<C.textures.length;Oe++){let qe=ze.get(C.textures[Oe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Oe,qe.__webglTexture,ne,Ie)}}else if(C!==null&&ne!==0){let Ie=ze.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ie.__webglTexture,ne)}W=-1};function gh(C){let z=ze.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=Ze.textureFormatReadable(C.format),z.__typeReadable=Ze.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,ne,$,Q,De,ke,Ie=0){if(!(C&&C.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){_e.bindFramebuffer(N.FRAMEBUFFER,Oe);try{let qe=C.textures[Ie],st=qe.format,dt=qe.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ie);let Ge=gh(qe);if(Ge.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-$&&ne>=0&&ne<=C.height-Q&&N.readPixels(z,ne,$,Q,be.convert(st),be.convert(dt),De)}finally{let qe=J!==null?ze.get(J).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(C,z,ne,$,Q,De,ke,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(z>=0&&z<=C.width-$&&ne>=0&&ne<=C.height-Q){_e.bindFramebuffer(N.FRAMEBUFFER,Oe);let qe=C.textures[Ie],st=qe.format,dt=qe.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ie);let Ge=gh(qe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ft),N.bufferData(N.PIXEL_PACK_BUFFER,De.byteLength,N.STREAM_READ),N.readPixels(z,ne,$,Q,be.convert(st),be.convert(dt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Wt=J!==null?ze.get(J).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,Wt);let Ct=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Du(N,Ct,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ft),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,De),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ft),N.deleteSync(Ct),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,ne=0){let $=Math.pow(2,-ne),Q=Math.floor(C.image.width*$),De=Math.floor(C.image.height*$),ke=z!==null?z.x:0,Ie=z!==null?z.y:0;$e.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,ne,0,0,ke,Ie,Q,De),_e.unbindTexture()},this.copyTextureToTexture=function(C,z,ne=null,$=null,Q=0,De=0){let ke,Ie,Oe,qe,st,dt,Ge,ft,Wt,Ct=C.isCompressedTexture?C.mipmaps[De]:C.image;if(ne!==null)ke=ne.max.x-ne.min.x,Ie=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,qe=ne.min.x,st=ne.min.y,dt=ne.isBox3?ne.min.z:0;else{let vt=Math.pow(2,-Q);ke=Math.floor(Ct.width*vt),Ie=Math.floor(Ct.height*vt),C.isDataArrayTexture?Oe=Ct.depth:C.isData3DTexture?Oe=Math.floor(Ct.depth*vt):Oe=1,qe=0,st=0,dt=0}$!==null?(Ge=$.x,ft=$.y,Wt=$.z):(Ge=0,ft=0,Wt=0);let Tt=be.convert(z.format),ln=be.convert(z.type),Ve;z.isData3DTexture?($e.setTexture3D(z,0),Ve=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($e.setTexture2DArray(z,0),Ve=N.TEXTURE_2D_ARRAY):($e.setTexture2D(z,0),Ve=N.TEXTURE_2D),_e.activeTexture(N.TEXTURE0),_e.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),_e.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_e.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let pn=_e.getParameter(N.UNPACK_ROW_LENGTH),Mt=_e.getParameter(N.UNPACK_IMAGE_HEIGHT),Oi=_e.getParameter(N.UNPACK_SKIP_PIXELS),cn=_e.getParameter(N.UNPACK_SKIP_ROWS),uo=_e.getParameter(N.UNPACK_SKIP_IMAGES);_e.pixelStorei(N.UNPACK_ROW_LENGTH,Ct.width),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ct.height),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),_e.pixelStorei(N.UNPACK_SKIP_ROWS,st),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,dt);let _i=C.isDataArrayTexture||C.isData3DTexture,Bi=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let vt=ze.get(C),tn=ze.get(z),On=ze.get(vt.__renderTarget),Ft=ze.get(tn.__renderTarget);_e.bindFramebuffer(N.READ_FRAMEBUFFER,On.__webglFramebuffer),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Qt=0;Qt<Oe;Qt++)_i&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(C).__webglTexture,Q,dt+Qt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(z).__webglTexture,De,Wt+Qt)),N.blitFramebuffer(qe,st,qe+ke,st+Ie,Ge,ft,Ge+ke,ft+Ie,N.DEPTH_BUFFER_BIT,N.NEAREST);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||ze.has(C)){let vt=ze.get(C),tn=ze.get(z);_e.bindFramebuffer(N.READ_FRAMEBUFFER,P),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let On=0;On<Oe;On++)_i?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,Q,dt+On):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,Q),Bi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tn.__webglTexture,De,Wt+On):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,tn.__webglTexture,De),Q!==0?N.blitFramebuffer(qe,st,qe+ke,st+Ie,Ge,ft,Ge+ke,ft+Ie,N.COLOR_BUFFER_BIT,N.NEAREST):Bi?N.copyTexSubImage3D(Ve,De,Ge,ft,Wt+On,qe,st,ke,Ie):N.copyTexSubImage2D(Ve,De,Ge,ft,qe,st,ke,Ie);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Bi?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Ve,De,Ge,ft,Wt,ke,Ie,Oe,Tt,ln,Ct.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(Ve,De,Ge,ft,Wt,ke,Ie,Oe,Tt,Ct.data):N.texSubImage3D(Ve,De,Ge,ft,Wt,ke,Ie,Oe,Tt,ln,Ct):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,De,Ge,ft,ke,Ie,Tt,ln,Ct.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,De,Ge,ft,Ct.width,Ct.height,Tt,Ct.data):N.texSubImage2D(N.TEXTURE_2D,De,Ge,ft,ke,Ie,Tt,ln,Ct);_e.pixelStorei(N.UNPACK_ROW_LENGTH,pn),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,Oi),_e.pixelStorei(N.UNPACK_SKIP_ROWS,cn),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,uo),De===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&N.generateMipmap(Ve),_e.unbindTexture()},this.initRenderTarget=function(C){ze.get(C).__webglFramebuffer===void 0&&$e.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$e.setTextureCube(C,0):C.isData3DTexture?$e.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$e.setTexture2DArray(C,0):$e.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){G=0,O=0,J=null,_e.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var $s={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Dx=new Ki(-1,1,1,-1,0,1),kc=class extends Ye{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},Fx=new kc,yn=class{constructor(e){this._mesh=new Fe(Fx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Li=class extends vn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gi.clone(e.uniforms),this.material=new tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new yn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var no=class extends vn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ll=class extends vn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var cl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new oe);this._width=n.width,this._height=n.height,t=new wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:At}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Li($s),this.copyPass.material.blending=di,this.timer=new Ur}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}no!==void 0&&(o instanceof no?n=!0:o instanceof ll&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};function gt(i=42){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function os(){let i=new Be({color:15331057,roughness:.89,metalness:0,envMapIntensity:.32});return i.name="Soft settled powder snow",i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec3 vPowderPosition;
    `).replace("#include <project_vertex>",`
      #include <project_vertex>
      // Include the instance's actual size and position. Model scale sets the
      // grain size while omitting world rotation keeps it attached to the snow.
      vec4 powderPosition = vec4(transformed, 1.0);
      #ifdef USE_BATCHING
        powderPosition = batchingMatrix * powderPosition;
      #endif
      #ifdef USE_INSTANCING
        powderPosition = instanceMatrix * powderPosition;
      #endif
      vec3 powderScale = vec3(length(modelMatrix[0].xyz),
        length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
      vPowderPosition = powderPosition.xyz * powderScale;
    `),e.fragmentShader=e.fragmentShader.replace("#include <common>",`
      #include <common>
      varying vec3 vPowderPosition;
      float powderHash(vec3 p) {
        p = fract(p * .1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float powderNoise(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        // Quintic interpolation has no hard cell edges or derivative seams.
        f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
        return mix(mix(mix(powderHash(i), powderHash(i + vec3(1,0,0)), f.x),
          mix(powderHash(i + vec3(0,1,0)), powderHash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(powderHash(i + vec3(0,0,1)), powderHash(i + vec3(1,0,1)), f.x),
          mix(powderHash(i + vec3(0,1,1)), powderHash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
      float filteredPowder(vec3 p, float frequency, float footprint) {
        float resolved = 1.0 - smoothstep(.22, .72, footprint * frequency);
        return mix(.5, powderNoise(p * frequency), resolved);
      }
    `).replace("#include <color_fragment>",`
      #include <color_fragment>
      float powderFootprint = max(length(dFdx(vPowderPosition)),
        length(dFdy(vPowderPosition)));
      float powderSoft = filteredPowder(vPowderPosition, 22.0, powderFootprint);
      float powderFine = filteredPowder(vPowderPosition + vec3(1.7,2.9,.4),
        95.0, powderFootprint);
      float powderHollow = 1.0 - smoothstep(.22, .64, powderSoft);
      float powderCrystal = smoothstep(.72,.91,powderFine)
        * (1.0-smoothstep(.004,.014,powderFootprint));
      // A near-white surface, with a trace of cool colour in small depressions.
      // Light and geometry provide the broad shading instead of painted flecks.
      diffuseColor.rgb *= .984 + powderSoft * .028 + (powderFine - .5) * .012;
      diffuseColor.rgb *= vec3(1.0) - vec3(.023,.012,.002) * powderHollow;
      float powderHeight = (powderSoft - .5) * .00075
        + (powderFine - .5) * .00020;
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor + (powderSoft - .5) * .035
        + (powderFine - .5) * .018, .84, 1.0);
      roughnessFactor = mix(roughnessFactor,.35,powderCrystal*.72);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      // A filtered submillimetre height field gives powder a soft physical
      // response under grazing light, without glitter or a wet clearcoat.
      vec3 powderQ0 = dFdx(-vViewPosition), powderQ1 = dFdy(-vViewPosition);
      vec3 powderR1 = cross(powderQ1, normal), powderR2 = cross(normal, powderQ0);
      float powderDet = dot(powderQ0, powderR1);
      vec3 powderGradient = sign(powderDet) / max(abs(powderDet), .00000001)
        * (dFdx(powderHeight) * powderR1 + dFdy(powderHeight) * powderR2);
      powderGradient *= min(1.0, .08 / max(length(powderGradient), .00001));
      normal = normalize(normal - powderGradient);
    `).replace("#include <opaque_fragment>",`
      // Tiny ice faces respond to the viewing angle and the scene's key light.
      // A broad powder substrate retains its diffuse, dry appearance.
      vec3 powderNormal=inverseTransformDirection(normal,viewMatrix);
      vec3 powderView=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
      vec3 powderHalf=normalize(powderView+normalize(vec3(-3.7,4.8,-4.3)));
      float crystalFlash=pow(max(dot(powderNormal,powderHalf),0.),16.);
      outgoingLight+=vec3(.12,.14,.16)*powderCrystal*crystalFlash;
      #include <opaque_fragment>
    `)},i.customProgramCacheKey=()=>"soft-filtered-powder-snow-v3",i}function hl(i){let e=new Set,t=new Set,n=new Set;i.traverse(s=>{s.isInstancedMesh&&s.dispose(),s.isLight&&s.shadow?.dispose(),s.geometry&&e.add(s.geometry);for(let r of s.material?Array.isArray(s.material)?s.material:[s.material]:[]){t.add(r);for(let o of Object.values(r))o?.isTexture&&n.add(o);for(let o of Object.values(r.uniforms||{}))o.value?.isTexture&&n.add(o.value)}}),e.forEach(s=>s.dispose()),t.forEach(s=>s.dispose()),n.forEach(s=>s.dispose())}function Gc(i=32){let e=new Uint8Array(i**3),t=gt(4901);for(let s=0;s<e.length;s++)e[s]=Math.floor(t()*256);let n=new Cs(e,i,i,i);return n.format=Jn,n.minFilter=n.magFilter=xt,n.wrapS=n.wrapT=n.wrapR=xn,n.unpackAlignment=1,n.needsUpdate=!0,n}function Sd({mobile:i=!1}={}){let e=new tt({transparent:!1,depthWrite:!1,depthTest:!0,blending:ma,blendSrc:Br,blendDst:Ws,blendSrcAlpha:ga,blendDstAlpha:Ws,blendEquation:fi,defines:{AIR_STEPS:i?10:16},uniforms:{uTime:{value:0},uNoise:{value:Gc()}},vertexShader:`
      varying vec3 vEntry;
      void main() {
        vEntry=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vEntry,1.);
      }`,fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D uNoise;
      uniform float uTime;
      varying vec3 vEntry;

      float airNoise(vec3 p) {
        vec3 uv=p/32.;
        return .59*texture(uNoise,uv).r
          + .28*texture(uNoise,uv*2.03+vec3(.19,.43,.11)).r
          + .13*texture(uNoise,uv*4.11+vec3(.57,.13,.37)).r;
      }
      void main() {
        vec3 ray=normalize(vEntry-cameraPosition);
        vec3 centre=vec3(0.,3.975,-9.7), radius=vec3(13.,4.525,7.3);
        vec3 exits=(radius-sign(ray)*(vEntry-centre))/max(abs(ray),vec3(.00001));
        float lengthToExit=min(exits.x,min(exits.y,exits.z));
        float stepSize=lengthToExit/float(AIR_STEPS);
        float jitter=.20+.60*fract(dot(floor(gl_FragCoord.xy),vec2(.754877666,.569840296)));
        vec3 p=vEntry+ray*stepSize*jitter;
        vec3 radiance=vec3(0.);
        float transmission=1.;
        for(int i=0;i<AIR_STEPS;i++) {
          // Below this elevation the solid snow takes over. The shallow,
          // terrain-following component is integrated separately.
          if(p.y<-.08) break;
          vec3 boundary=abs((p-centre)/radius);
          float edge=(1.-smoothstep(.66,1.,boundary.x))
            *(1.-smoothstep(.74,1.,boundary.y))
            *(1.-smoothstep(.77,1.,boundary.z));
          // Veils stay coherent through the depth of the volume. Stretching
          // them along the wind keeps the integration from becoming uniform.
          vec3 q=p*vec3(.54,.94,.17)+vec3(-uTime*.018,0.,uTime*.005);
          float broad=airNoise(q+vec3(11.7,7.3,21.));
          q.x+=broad*.9+.43*sin(p.y*.72+p.z*.23);
          q.y+=.46*sin(p.x*.39+p.z*.11)+broad*.9;
          float veils=airNoise(q*1.9+vec3(8.2,19.1,3.7));
          vec3 lightDelta=(p-vec3(-.65,1.10,-6.4))/vec3(7.1,3.45,9.5);
          float pool=exp(-dot(lightDelta,lightDelta));
          float textureDensity=smoothstep(.23,.77,broad*.52+veils*.48);
          float air=.108*pool*edge*(.14+2.65*textureDensity*textureDensity);
          float extinction=1.-exp(-air*stepSize);
          // A slightly greyer, brighter lower layer catches snow-bounced
          // light. The slow-moving density is visible in that illumination.
          float low=exp(-max(p.y-.35,0.)*.37);
          vec3 scatter=mix(vec3(.062,.106,.170),vec3(.145,.213,.300),low);
          scatter*=.62+.51*pool;
          radiance+=transmission*extinction*scatter;
          transmission*=1.-extinction;
          p+=ray*stepSize;
        }
        float alpha=1.-transmission;
        if(alpha<.001) discard;
        gl_FragColor=vec4(radiance/max(alpha,.001),alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new Fe(new _n(26,9.05,14.6),e);return t.position.set(0,3.975,-9.7),t.name="Backlit winter air",t.renderOrder=-900,{mesh:t,update(n){e.uniforms.uTime.value=n}}}var Nx=`
  varying vec3 vSnowWorld;
  vec2 snowViewPlane(vec2 point) {
    vec2 towardsEye=cameraPosition.xz/max(length(cameraPosition.xz),.0001);
    return vec2(dot(point,vec2(towardsEye.y,-towardsEye.x)),dot(point,towardsEye));
  }
  float overheadView() {
    return smoothstep(.20,.80,normalize(cameraPosition-vec3(0.,2.1,0.)).y);
  }
  float snowCoverage(float radius,float apron,float overhead) {
    float shoulder=smoothstep(3.7+overhead*5.,8.8+overhead*10.,radius);
    float treeline=1.-smoothstep(7.4+overhead*4.,17.0+overhead*5.,radius);
    return mix(mix(1.,.39*treeline,shoulder),1.,apron);
  }
`;function Ux(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSnowWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vSnowWorld=(modelMatrix*vec4(transformed,1.)).xyz;`)}function bd({mobile:i=!1,contacts:e=[],forest:t}={}){let n=new je;n.name="Soft continuous winter snowfield";let s=i?160:256,r=new Tn(2,2,s,s);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=r.attributes.uv;for(let M=0;M<o.count;M++){let b=wd(o.getX(M)),y=wd(o.getZ(M));o.setXYZ(M,b,an(b,y),y),a.setXY(M,b/3.2,y/3.2)}r.computeVertexNormals(),Hx(r,s,e),Bx(r),r.computeBoundingBox(),r.computeBoundingSphere();let l=kx(),c=new Be({color:14871022,vertexColors:!0,roughness:.96,roughnessMap:l,metalness:0,envMapIntensity:.19,bumpMap:l,bumpScale:.0065,transparent:!1,depthWrite:!0,alphaTest:.01}),h=t?.warmPools.length??0;h&&(c.defines={...c.defines,FOREST_LIGHTS:h}),c.onBeforeCompile=function(M){M.uniforms.uDistantSnow={value:new we().setRGB(.033,.054,.081)},h&&(M.uniforms.uForestPools={value:t.warmPools},M.uniforms.uForestCover=t.cloudCover),Ux(M),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
        ${Nx}
        uniform vec3 uDistantSnow;
        #ifdef FOREST_LIGHTS
          uniform vec2 uForestPools[FOREST_LIGHTS];
          uniform float uForestCover;
        #endif
      `).replace("#include <color_fragment>",`#include <color_fragment>
        float snowRadius=length(vSnowWorld.xz);
        vec2 plane=snowViewPlane(vSnowWorld.xz);
        float apron=smoothstep(.7,3.8,plane.y);
        float overhead=overheadView();
        float coverage=snowCoverage(snowRadius,apron,overhead);
        ${this.transparent?"if(coverage>=.999) discard;":"if(coverage<.999) discard;"}
        float airDepth=max(0.,-plane.y-.25)+max(0.,abs(plane.x)-2.1)*.36;
        float airVisibility=exp(-airDepth*.38);
        float foreground=max(1.-smoothstep(3.2,5.25,snowRadius),apron*.38)*airVisibility;
        diffuseColor.a*=coverage;
        // R stores relief, G is grain roughness, B is filtered frost coverage.
        vec3 crust=texture2D(bumpMap,vBumpMapUv).rgb;
        diffuseColor.rgb*=mix(vec3(.99),mix(vec3(.94,.963,.987),vec3(1.045,1.037,1.025),crust.b),foreground);
        float powderFootprint=max(length(dFdx(vSnowWorld.xz)),length(dFdy(vSnowWorld.xz)));
        float resolvedPowder=1.-smoothstep(.008,.035,powderFootprint);
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        // Fine frost is dry even where a few resolved crystal faces glint.
        roughnessFactor=clamp(roughnessFactor,.83,.98);
      `).replace("#include <normal_fragment_maps>",`
        vec3 smoothSnowNormal=normal;
        vec3 snowSlopeNormal=inverseTransformDirection(normal,viewMatrix);
        #include <normal_fragment_maps>
        normal=normalize(mix(smoothSnowNormal,normal,foreground*resolvedPowder*.72));
      `).replace("#include <opaque_fragment>",`
        // The snowbank has no finite visible edge or harsh horizon line.
        float distanceFade=smoothstep(3.8+overhead*2.,mix(7.1,12.,apron)+overhead*6.,snowRadius);
        vec2 poolPosition=(vSnowWorld.xz-vec2(-.35,-.26))/vec2(3.65,3.15);
        float lightPool=exp(-dot(poolPosition,poolPosition));
        // Reveal the wind-carved folds under cold, grazing light. Use the
        // smooth geometric normal, so the powder bump never turns into grit.
        vec3 sideLight=normalize(vec3(-.55,.50,-.67));
        float exposure=dot(normalize(snowSlopeNormal),sideLight)-sideLight.y;
        float litSlope=smoothstep(-.43,.46,exposure);
        vec3 slopeTint=mix(vec3(.69,.79,.93),vec3(1.14,1.15,1.16),litSlope);
        outgoingLight*=mix(vec3(1.),slopeTint,airVisibility);
        vec3 frostNormal=inverseTransformDirection(normal,viewMatrix);
        float facets=smoothstep(.19,.77,dot(frostNormal,sideLight))*crust.b;
        outgoingLight+=vec3(.035,.043,.050)*facets*litSlope*foreground;
        // Sparse, filtered crystal faces glint in the same cold key as the
        // bank. They have no time-driven twinkle and disappear below a pixel.
        vec3 halfRay=normalize(inverseTransformDirection(normalize(vViewPosition),viewMatrix)+sideLight);
        float crystalLight=pow(max(dot(frostNormal,halfRay),0.),12.);
        float crystalCoverage=smoothstep(.73,.91,crust.b);
        float crystalResolved=1.-smoothstep(.007,.022,max(length(dFdx(vSnowWorld)),length(dFdy(vSnowWorld))));
        outgoingLight+=vec3(.16,.19,.22)*crystalCoverage*crystalLight*crystalResolved*foreground;
        // A tall viewport sees much farther into the snow in front of the
        // camera. Carry the shaded surface to the bottom of that composition.
        // Carry a little sky fill through the entire foreground. Previously
        // the key fell to black before the outer apron caught the sky again.
        vec3 snowFill=mix(vec3(.018),vec3(.14,.17,.22),apron);
        vec3 litSnow=outgoingLight*(snowFill+lightPool*1.25);
        // Leave faint wind-shaped relief below the trees to connect their
        // feet to the clearing as the snow disappears into the blue distance.
        vec3 distantSnow=uDistantSnow*(.90+.24*litSlope);
        outgoingLight=mix(litSnow,distantSnow,distanceFade*(1.-apron));
        #ifdef FOREST_LIGHTS
          float warmBounce=0.;
          for(int i=0;i<FOREST_LIGHTS;i++) {
            vec2 d=(vSnowWorld.xz-uForestPools[i])/vec2(1.54,1.27);
            warmBounce+=exp(-dot(d,d));
          }
          outgoingLight+=vec3(.060,.024,.007)*warmBounce*(1.-.66*uForestCover);
        #endif
        // Ice crystals suspended over the distant field reduce both shadow
        // contrast and bright ridges before the surface meets the night air.
        // Air extinction is integrated by VolumetricSnowPass from scene depth.
        // Keep distance-dependent texture contrast here, not a second fog veil.
        #include <opaque_fragment>
      `)},c.customProgramCacheKey=function(){return"winter-snow-360-"+this.transparent};let f=c.clone();f.transparent=!0,f.depthWrite=!1,f.onBeforeCompile=c.onBeforeCompile,f.customProgramCacheKey=c.customProgramCacheKey;let d=new Fe(r,[c,f]);d.name="Flowing wind-sculpted snow",d.receiveShadow=!0,d.renderOrder=-10,d.castShadow=!1,n.add(d);let u=i?380:1e3,p=new Be({color:14871022,roughness:.95,metalness:0,envMapIntensity:.16,transparent:!0,depthWrite:!1,alphaTest:.01});p.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGroundPowder;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 granulePosition=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          granulePosition=instanceMatrix*granulePosition;
        #endif
        vGroundPowder=(modelMatrix*granulePosition).xyz;
      `),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGroundPowder;`).replace("#include <color_fragment>",`#include <color_fragment>
        float granuleRadius=length(vGroundPowder.xz);
        diffuseColor.a*=1.-smoothstep(3.6,6.3,granuleRadius);
        diffuseColor.rgb*=.58+.42*exp(-dot(vGroundPowder.xz,vGroundPowder.xz)/16.);
      `)},p.customProgramCacheKey=()=>"soft-ground-powder-without-bump-v1";let x=new zt(new Lt(1,6,4),p,u);x.name="Fine frost granules resting on the snow";let m=gt(5619),g=new mt,S=new we,w=new L,_=new L(0,1,0);for(let M=0;M<u;M++){let b=m()*Math.PI*2,y=M<u*.68?1.68+Math.pow(m(),1.8)*1.35:2.2+Math.pow(m(),1.6)*3.5,v=Math.cos(b)*y,R=Math.sin(b)*y,A=.004+Math.pow(m(),2.8)*.014,E=Ox(r,s,v,R,w);g.position.set(v,E,R).addScaledVector(w,A*.12),g.quaternion.setFromUnitVectors(_,w),g.rotateY(m()*Math.PI*2),g.scale.set(A*(.8+m()*.7),A*.45,A),g.updateMatrix(),x.setMatrixAt(M,g.matrix),x.setColorAt(M,S.setScalar(.88+m()*.12))}return x.instanceMatrix.needsUpdate=!0,x.computeBoundingBox(),x.computeBoundingSphere(),n.add(x),n}function Ox(i,e,t,n,s){let r=i.attributes.position,o=i.attributes.normal,a=e+1;function l(_,M){let b=0,y=e;for(;y-b>1;){let v=Math.floor((b+y)/2);(M===0?r.getX(v):r.getZ(v*a))>_?y=v:b=v}return b}let c=l(t,0),f=l(n,1)*a+c,d=f+1,u=f+a,p=u+1,x=(t-r.getX(f))/(r.getX(d)-r.getX(f)),m=(n-r.getZ(f))/(r.getZ(u)-r.getZ(f)),g=x+m<=1?[f,d,u]:[p,u,d],S=x+m<=1?[1-x-m,x,m]:[x+m-1,1-x,1-m],w=0;s.set(0,0,0);for(let _=0;_<3;_++){let M=g[_],b=S[_];w+=r.getY(M)*b,s.x+=o.getX(M)*b,s.y+=o.getY(M)*b,s.z+=o.getZ(M)*b}return s.normalize(),w}function Bx(i){let e=i.attributes.position,t=i.index.array,n=[],s=[];for(let r=0;r<t.length;r+=3){let o=t[r],a=t[r+1],l=t[r+2],c=(e.getX(o)+e.getX(a)+e.getX(l))/3,h=(e.getZ(o)+e.getZ(a)+e.getZ(l))/3;(c*c+h*h<3.45*3.45?n:s).push(o,a,l)}i.setIndex(n.concat(s)),i.addGroup(0,n.length+s.length,0),i.addGroup(n.length,s.length,1)}function wd(i){let e=Math.abs(i),t=.77,n=3.6/t,s=e<=t?e*n:3.6+(e-t)*n+(18.4-n*(1-t))*Math.pow((e-t)/(1-t),3);return Math.sign(i)*s}function Hx(i,e,t){let n=i.attributes.position,s=e+1,r=new Float32Array(n.count*3),o=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]],a=t.map(({point:l,radius:c})=>{let h=Math.max(0,l.y-an(l.x,l.z));return{x:l.x,z:l.z,invRadius2:1/(c*1.75+h*.8)**2,strength:.52*c/(c+h)}});for(let l=0;l<=e;l++)for(let c=0;c<=e;c++){let h=l*s+c,f=n.getX(h),d=n.getY(h),u=n.getZ(h),p=0;for(let[w,_]of o){let M=0;for(let b of[2,7]){let y=ye.clamp(c+w*b,0,e),R=ye.clamp(l+_*b,0,e)*s+y,A=n.getY(R)-d;A>0&&(M=Math.max(M,A/Math.hypot(n.getX(R)-f,n.getZ(R)-u,A)))}p+=M/o.length}let x=Math.max(0,Math.hypot(f,u)-1.73),m=1-x/Math.hypot(x,.23),g=0;for(let w of a){let _=f-w.x,M=u-w.z,b=1-(_*_+M*M)*w.invRadius2;b>0&&(g=Math.max(g,b*b*w.strength))}let S=Math.min(.78,p*.66+m*.51+g);r.set([1-S*.74,1-S*.61,1-S*.42],h*3)}i.setAttribute("color",new pt(r,3))}var zx=[[-1.28,1.53,.65,.48,.3,-.34],[.35,1.94,.76,.48,.28,.15],[1.65,.95,.64,.43,.23,-.48],[-1.88,-.62,.66,.48,.195,.21],[.87,-1.89,.77,.46,.195,-.18],[-2.69,.62,.99,.56,.175,-.27],[2.62,-.04,1.03,.59,.17,.32],[-2.06,-2.14,1.17,.63,.155,-.2],[1.97,-2.04,1.19,.66,.15,.24],[-1.49,2.35,.88,.49,.17,-.24],[.96,2.67,1.1,.54,.165,.12],[-3.74,1.25,1.18,.58,.135,-.1],[3.76,1.34,1.39,.62,.14,.26]].map(([i,e,t,n,s,r])=>({cx:i,cz:e,inverseX:1/t,inverseZ:1/n,amplitude:s,cosine:Math.cos(r),sine:Math.sin(r)}));function an(i,e){let t=i*i+e*e,n=ye.smoothstep(t,2.7*2.7,5.3*5.3),s=n>0?n*((as(i*.65+e*.21,e*.71-.32*i)-.5)*.48+(as(i*1.36+.13*e,e*1.67+7)-.5)*.095):0;if(t>=100)return-.105+s;let r=Math.sqrt(t),o=Math.atan2(e,i),a=ye.smoothstep(r,1.3,1.66),l=1-ye.smoothstep(r,3.45,5.4),c=0;for(let y of zx){let v=i-y.cx,R=e-y.cz,A=(v*y.cosine+R*y.sine)*y.inverseX,E=(-v*y.sine+R*y.cosine)*y.inverseZ;c+=Math.exp(-A*A-E*E)*y.amplitude}let h=1.85+Math.sin(o*3+.2)*.047+Math.cos(o*5-.7)*.024,f=.345+Math.sin(o*2+.4)*.032,d=.165+Math.sin(o*3+.5)*.024+Math.cos(o*5-.3)*.014,u=Math.exp(-Math.pow((r-h)/f,2))*d,p=as(i*.94+8.6,e*1.51-2.1),x=i*1.52+e*.57+p*1.7,m=e*2.33-i*.7-p*2.4,g=as(x,m),S=as(i*4.3+g*2.1,e*5.6-6.2),w=(g-.47)*.146+(S-.48)*.047,_=(as(i*10.4+S,e*11.8-7)-.47)*.019,M=(as(i*23.1+9,e*22.7-4)-.5)*.003,b=(1-ye.smoothstep(r,1.35,1.91))*.16;return-.105+s+b+(u+c+w+_+M)*a*l}function as(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=(c,h)=>{let f=Math.imul(c,374761393)+Math.imul(h,668265263);return f=Math.imul(f^f>>>13,1274126177),((f^f>>>16)>>>0)/4294967296};return ye.lerp(ye.lerp(l(t,n),l(t+1,n),o),ye.lerp(l(t,n+1),l(t+1,n+1),o),a)}function kx(){let e=gt(921),t=new Uint8Array(512*512*4),n=new Float32Array(512*512);for(let r=0;r<27e3;r++){let o=Math.floor(e()*512),a=Math.floor(e()*512),l=1.1+e()**3*5.2,c=Math.ceil(l),h=.19+.72*e();for(let f=-c;f<=c;f++)for(let d=-c;d<=c;d++){let u=1-(d*d+f*f)/(l*l);if(u<=0)continue;let p=(a+f+512)%512*512+(o+d+512)%512;n[p]=Math.max(n[p],h*u)}}for(let r=0;r<512;r++)for(let o=0;o<512;o++){let a=(r*512+o)*4,l=n[a/4],c=e();t[a]=255*(.16+l*.74+c*.035),t[a+1]=255*(.98-l*.15-c*.02),t[a+2]=255*(.28+l*.6+c*.09),t[a+3]=255}let s=new Yt(t,512,512,Zt);return s.wrapS=s.wrapT=xn,s.minFilter=Gt,s.magFilter=xt,s.anisotropy=4,s.generateMipmaps=!0,s.needsUpdate=!0,s}var Ed=`
  float groundMistDensity(float altitude,float cloud,float body,
    float localPocket,float surface){
    // No displaced height sheet: these are 3D density pockets whose vertical
    // support follows the actual snow. Lower hollows hold slightly more mist.
    float hollow=1.-smoothstep(-.06,.27,surface);
    float thickness=max(.08,uGroundHeight)*(.65+.80*localPocket+.24*hollow);
    float h=max(altitude,0.)/thickness;
    float contact=exp(-h*h)*(.055+.69*body);
    float shoulder=exp(-h*h*.46)*body*localPocket*.31;
    return (contact+shoulder)*(.74+.26*hollow);
  }
`;function Td(){let t=new Uint8Array(22780);for(let s=0;s<134;s++)for(let r=0;r<170;r++){let o=(r+.5)/170*17-8.5,a=(s+.5)/134*13.4-8;t[s*170+r]=Math.round(255*ye.clamp((an(o,a)+.7)/1.4,0,1))}let n=new Yt(t,170,134,Jn);return n.magFilter=n.minFilter=xt,n.needsUpdate=!0,n}var io=Object.freeze({high:{scale:.5,maxEdge:900,steps:56,lightSteps:3},medium:{scale:.4,maxEdge:640,steps:40,lightSteps:2},low:{scale:.25,maxEdge:400,steps:40,lightSteps:0}}),Vc=Object.freeze({density:.72,groundDensity:.55,scattering:1,anisotropy:.34,windSpeed:1,warp:.85,groundHeight:.42,maxDistance:38,boundsMin:[-10,-.7,-13],boundsMax:[10,7,5],temporalDither:!1});var ul=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Ad=`
  precision highp sampler3D;
  uniform sampler2D uDepth, uHeight;
  uniform sampler3D uNoise;
  uniform mat4 uInvProjection, uCameraWorld;
  uniform vec3 uCameraPosition, uGlobeCenter, uBoundsMin, uBoundsMax;
  uniform float uGlobeRadius, uTime, uFrame, uDensity, uGroundDensity;
  uniform float uScattering, uAnisotropy, uWindSpeed, uMaxDistance;
  uniform float uGroundHeight, uWarp, uWeatherDisplacement;
  uniform vec2 uResolution, uIntroAir, uWeatherDensity;
  uniform int uSteps, uLightSteps;
  varying vec2 vUv;

  ${Ed}

  float n3(vec3 p) {
    // Quintic interpolation removes the lattice's derivative creases without
    // smoothing the entire cloud. One hardware fetch interpolates eight cells.
    vec3 f=fract(p);
    f=f*f*f*(f*(f*6.-15.)+10.);
    return texture(uNoise, (floor(p)+f+.5)/64.).r;
  }
  const mat3 octaveRotation=mat3(.00,.80,.60, -.80,.36,-.48, -.60,-.48,.64);
  float fbm(vec3 p) {
    vec3 q=octaveRotation*p*2.07+vec3(11.7,7.1,21.4);
    return .50*n3(p)+.33*n3(q)
      +.17*n3(octaveRotation*q*2.03+vec3(29.3,3.8,13.1));
  }
  float gaussian(vec3 p, vec3 centre, vec3 scale) {
    vec3 d=(p-centre)/scale;
    return exp(-dot(d,d));
  }
  float snowHeight(vec3 p) {
    vec2 uv=(p.xz+vec2(8.5,8.))/vec2(17.,13.4);
    // The height atlas covers the visible banks; outside it the field is
    // already nearly flat. Do not repeat the last edge into the far volume.
    vec2 inside=step(vec2(0.),uv)*step(uv,vec2(1.));
    return mix(-.105,texture2D(uHeight,clamp(uv,0.,1.)).r*1.4-.7,
      inside.x*inside.y);
  }
  float domainEdge(vec3 p) {
    vec3 d=min(p-uBoundsMin,uBoundsMax-p);
    return smoothstep(0.,1.35,d.x)*smoothstep(0.,.48,d.y)
      *smoothstep(0.,1.6,d.z);
  }
  // Broad shape and ground layers have independent envelopes and density
  // controls. They share wind/noise and merge in 3D, without planar fog cards.
  vec2 envelopes(vec3 p, float altitude) {
    // Unequal, overlapping world-space lobes, not a full-width height slab.
    // Shorter depth support preserves round billows instead of averaging a
    // long, stretched noise field into horizontal light/dark ribbons.
    float left=gaussian(p,vec3(-2.65,.32,.05),vec3(1.45,.54,1.20));
    float leftRear=gaussian(p,vec3(-3.46,.72,-1.85),vec3(1.36,.80,1.23));
    float right=gaussian(p,vec3(2.62,.40,-.12),vec3(1.40,.59,1.30));
    float rightRear=gaussian(p,vec3(3.85,.55,-2.03),vec3(1.62,.73,1.44));
    float rear=gaussian(p,vec3(-.40,.65,-5.60),vec3(3.30,1.02,1.75));
    // A broken lower veil threads between the front boughs and the far stand.
    // It stays low enough to leave visible gaps in the upper treeline.
    float groveLeft=gaussian(p,vec3(-6.0,.72,-7.05),vec3(2.38,.71,2.38));
    float groveRight=gaussian(p,vec3(6.2,.61,-7.72),vec3(2.62,.61,2.94));
    // Lower pockets on the far side of the reverse view pick up indirect
    // light. Leave the central foreground apron clear in the front portrait.
    float nearLeft=gaussian(p,vec3(-3.82,.24,2.58),vec3(1.65,.37,1.18));
    float nearRight=gaussian(p,vec3(3.25,.29,2.97),vec3(1.40,.45,1.22));
    float banks=(left+leftRear*.72+right*.88+rightRear*.65+rear*.19
                +groveLeft*.29+groveRight*.36
                +nearLeft*.40+nearRight*.34)*uWeatherDensity.x;
    float blowingSnow=smoothstep(1.12,2.42,uWeatherDensity.x);
    if(blowingSnow>.001){
      // Low, wide pockets of airborne powder build on the existing banks.
      // Leave a clear lane through the centre so the glass keeps its shape.
      float driftLeft=gaussian(p,vec3(-3.3,.78,-1.15),vec3(2.75,.79,1.8));
      float driftRight=gaussian(p,vec3(3.7,.90,-1.85),vec3(2.86,.91,2.04));
      banks+=blowingSnow*(.84*driftLeft+.74*driftRight);
    }
    if(uIntroAir.x>.001){
      float sweep=uIntroAir.y;
      float driftLeft=gaussian(p,vec3(-1.65-1.8*sweep,1.55-.67*sweep,-2.1),
        vec3(1.85,1.14,1.48));
      float driftRight=gaussian(p,vec3(1.45+2.0*sweep,1.24-.53*sweep,-2.60),
        vec3(1.54,.94,1.63));
      banks+=uIntroAir.x*(driftLeft+.83*driftRight);
    }
    float clearGlobe=smoothstep(uGlobeRadius+.015,uGlobeRadius+.30,
      length(p-uGlobeCenter));
    float clearBase=smoothstep(1.76,2.24,length(p.xz));
    float baseHeight=smoothstep(.94,1.32,p.y);
    float clearSolid=mix(clearBase,1.,baseHeight)*clearGlobe;
    float horizon=exp(-pow(max(altitude-.65,0.)*.62,2.));
    vec2 lowLeft=(p.xz-vec2(-3.15,-1.8))/vec2(3.5,3.8);
    vec2 lowRight=(p.xz-vec2(3.55,-1.1))/vec2(3.3,3.6);
    float ground=max(exp(-dot(lowLeft,lowLeft)),exp(-dot(lowRight,lowRight))*.83);
    float apron=1.-smoothstep(.8,4.7,p.z)*.82;
    float edge=domainEdge(p)*clearSolid;
    return vec2(banks*horizon,ground*apron*uWeatherDensity.y)*edge;
  }
  vec3 windDomain(vec3 p) {
    float t=uTime*uWindSpeed;
    // Horizontal advection plus a weak curled shear; no rising smoke motion.
    // Equal world-unit frequency in all axes; depth coherence comes from the
    // localized envelopes, never by stretching noise into horizontal sheets.
    return p*1.25+vec3(-t*.022-uWeatherDisplacement,0.,t*.014);
  }
  // Main and shadow rays use exactly the same warped field. Independent warp
  // channels and rotated octaves prevent axis-aligned or diagonal repetition.
  vec3 cloudDomain(vec3 p,out float pocket) {
    vec3 q=windDomain(p);
    vec3 w=vec3(n3(q*.49+vec3(13.8,6.1,24.4)),
      n3(octaveRotation*q*.49+vec3(31.2,17.7,8.1)),
      n3(q.zxy*.49+vec3(4.3,37.1,19.6)));
    pocket=w.z;
    vec3 warped=q+(w-.5)*uWarp*2.9;
    // Fold the mist around local eddies. The angle follows the slow wind
    // field so neighbouring curls have different axes and strengths.
    float angle=(w.x-w.y)*uWarp*1.65;
    vec2 curl=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*(w.yz-.5);
    warped.xy+=curl*1.45;
    return warped+vec3(7.3,14.9,20.2);
  }
  float densityAt(vec3 p, float footprint) {
    float surface=snowHeight(p), altitude=p.y-surface;
    float surfaceMask=smoothstep(-footprint,.055+footprint,altitude);
    if(surfaceMask<.001) return 0.;
    vec2 shape=envelopes(p,altitude);
    if(max(shape.x*uDensity,shape.y*uGroundDensity)<.001) return 0.;
    float pocket;
    vec3 q=cloudDomain(p,pocket);
    float cloud=fbm(q);
    // Broad connected billows retain dark openings; erosion frays only the
    // lower-density edges, not the bright centres into grainy white smoke.
    float body=pow(smoothstep(.40,.71,cloud),1.48);
    float erosion=n3(octaveRotation*q*4.13+vec3(9.1,28.4,2.7));
    body=max(0.,body-(1.-erosion)*.21*(1.-body));
    float air=shape.x*uDensity*body*.95;
    float mist=shape.y*uGroundDensity*groundMistDensity(altitude,cloud,body,pocket,surface);
    return (air+mist)*surfaceMask;
  }
  // Evaluate the same density, including terrain clearance. Previously the
  // light march sampled unwarped noise and cast unrelated diagonal shadows.
  float shadowDensity(vec3 p) {
    return densityAt(p,.025);
  }
  float phaseHG(float mu) {
    float g=clamp(uAnisotropy,-.25,.70);
    // Relative to isotropic scattering (the constant 1/4pi is absorbed into
    // the calibrated wide-source radiance), with bounded forward anisotropy.
    return (1.-g*g)/pow(max(.04,1.+g*g-2.*g*mu),1.5);
  }
  vec3 scatteredLight(vec3 p, vec3 ray, float localDensity) {
    vec3 lightDelta=vec3(-1.20,1.55,-2.8)-p;
    vec3 toLight=normalize(lightDelta);
    float opticalDepth=0.;
    float lightStep=min(3.6,length(lightDelta))/float(max(uLightSteps,1));
    for(int j=0;j<3;j++) {
      if(j>=uLightSteps) break;
      float distance=(float(j)+.5)*lightStep;
      opticalDepth+=shadowDensity(p+toLight*distance)*lightStep;
    }
    // Low uses a local mean-path estimate instead of extra shadow samples;
    // turning self-extinction off entirely makes a quality drop flash white.
    if(uLightSteps==0)opticalDepth=localDensity*1.35;
    float lightTransmission=exp(-opticalDepth*1.15);
    float sourceFalloff=1./(1.+dot(lightDelta,lightDelta)*.034);
    // A broad source integrates an isotropic and a forward lobe, preventing
    // a sharp shaft or point-light hotspot. Both lobes retain self-shadowing.
    float phase=.62+.38*phaseHG(dot(ray,toLight));
    float snowBounce=exp(-max(p.y,0.)*.95);
    vec3 ambient=vec3(.014,.026,.047)+vec3(.040,.054,.071)*snowBounce;
    vec3 beam=vec3(.63,.83,1.13)*sourceFalloff*phase*lightTransmission;
    return (ambient+beam)*max(uScattering,0.);
  }
  vec3 worldPoint(vec2 uv,float depth) {
    vec4 view=uInvProjection*vec4(uv*2.-1.,depth*2.-1.,1.);
    view/=view.w;
    return (uCameraWorld*view).xyz;
  }
  void main() {
    vec3 ray=normalize(worldPoint(vUv,.5)-uCameraPosition);
    vec3 safeRay=sign(ray)*max(abs(ray),vec3(.000001));
    // sign(0) must not produce a division by zero for a central camera ray.
    safeRay+=vec3(equal(safeRay,vec3(0.)))*.000001;
    vec3 a=(uBoundsMin-uCameraPosition)/safeRay;
    vec3 b=(uBoundsMax-uCameraPosition)/safeRay;
    vec3 lo=min(a,b), hi=max(a,b);
    float entry=max(0.,max(lo.x,max(lo.y,lo.z)));
    float exitDistance=min(hi.x,min(hi.y,hi.z));
    float rawDepth=texture2D(uDepth,vUv).r;
    float surfaceDistance=length(worldPoint(vUv,rawDepth)-uCameraPosition);
    float end=min(min(exitDistance,uMaxDistance),surfaceDistance);
    if(end<=entry){gl_FragColor=vec4(0.,0.,0.,1.);return;}
    float stepSize=(end-entry)/float(max(uSteps,1));
    float pattern=fract(52.9829189*fract(dot(floor(vUv*uResolution),vec2(.06711056,.00583715))));
    // Frame zero is stable. Optional low-amplitude temporal movement is
    // intentionally not a history accumulation, so camera motion cannot trail.
    float temporal=uFrame>0. ? (fract(uFrame*.61803398875)-.5)*.14 : 0.;
    float amplitude=mix(.30,.84,smoothstep(32.,56.,float(uSteps)));
    float jitter=clamp(.5+(pattern-.5)*amplitude+temporal,.04,.96);
    float distance=entry+stepSize*jitter;
    float footprint=max(.012,abs(ray.y)*stepSize*.45);
    vec3 radiance=vec3(0.);
    float transmission=1.;
    for(int i=0;i<64;i++) {
      if(i>=uSteps || transmission<.012) break;
      // Coarse rays need independent stratification along the ray too;
      // one shared offset leaves coherent bands at grazing terrain angles.
      if(uSteps<56){
        float stratified=clamp(.08+.84*fract(pattern+float(i)*.61803398875)+temporal,.04,.96);
        distance=entry+stepSize*(float(i)+stratified);
      }
      vec3 p=uCameraPosition+ray*distance;
      float density=densityAt(p,footprint);
      // Fractional coverage where opaque depth cuts the final interval
      // prevents a hard fog/snow contact line on grazing camera rays.
      float covered=clamp((surfaceDistance-distance)/max(stepSize,.0001),0.,1.);
      density*=smoothstep(0.,.72,covered);
      if(density>.0001) {
        float segmentDepth=density*stepSize;
        float segmentTransmission=exp(-segmentDepth);
        radiance+=transmission*(1.-segmentTransmission)*scatteredLight(p,ray,density);
        transmission*=segmentTransmission;
      }
      distance+=stepSize;
    }
    gl_FragColor=vec4(radiance,transmission);
  }
`;var Gx=`
  varying vec2 vUv;
  uniform sampler2D uColour,uDepth,uFog;
  uniform vec2 uFogSize,uNearFar;
  uniform int uDebug;
  float linearDepth(float d){return uNearFar.x*uNearFar.y/
    (uNearFar.y-d*(uNearFar.y-uNearFar.x));}
  void main(){
    float centreDepth=linearDepth(texture2D(uDepth,vUv).r);
    vec2 pixel=vUv*uFogSize-.5;
    vec2 origin=floor(pixel);
    vec4 sum=vec4(0.);float weights=0.;
    // Joint bilateral upsampling rejects samples on the opposite side of a
    // depth edge. All nine taps remain within one low-res texel of the ray.
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec2 offset=vec2(float(x),float(y));
      vec2 uv=(origin+offset+.5)/uFogSize;
      float sampleDepth=linearDepth(texture2D(uDepth,uv).r);
      float relative=abs(sampleDepth-centreDepth)/max(1.,centreDepth);
      vec2 delta=origin+offset-pixel;
      float weight=exp(-dot(delta,delta)*.85-relative*90.);
      sum+=texture2D(uFog,uv)*weight;weights+=weight;
    }
    // No matching neighbour means an unresolved thin depth edge. Preserve the
    // original surface rather than dividing tiny weights into a black fringe.
    vec4 fog=weights>.00001?sum/weights:vec4(0.,0.,0.,1.);
    vec3 colour=texture2D(uColour,vUv).rgb*fog.a+fog.rgb;
    if(uDebug==1)colour=fog.rgb;
    if(uDebug==2)colour=vec3(1.-fog.a);
    if(uDebug==3)colour=vec3(exp(-centreDepth*.07));
    gl_FragColor=vec4(colour,1.);
  }`,dl=class extends vn{constructor(e,t,{atmosphere:n,globe:s,mobile:r=!1,quality:o,config:a={}}){super(),this.needsSwap=!1,this.isRenderPass=!0,this.scene=e,this.camera=t,this.globe=s,this.config={...Vc,...a},this.fixedQuality=!!o,this.quality=o in io?o:r?"low":"high",this.width=1,this.height=1,this.frame=0,this.elapsed=0,this.slowSeconds=0,this.warmup=0,this.environmentTarget=new wt(1,1,{type:At,samples:r?0:2}),this.environmentTarget.depthTexture=new Gn(1,1,Cn),this.fogTarget=new wt(1,1,{type:At,depthBuffer:!1,minFilter:Ht,magFilter:Ht}),this.compositeTarget=new wt(1,1,{type:At,depthBuffer:!1}),this.shadowTarget=new wt(1,1),this.shadowMaterial=new Hs,this.noise=Gc(64),this.surface=Td();let l={uDepth:{value:this.environmentTarget.depthTexture},uHeight:{value:this.surface},uNoise:{value:this.noise},uInvProjection:{value:new ct},uCameraWorld:{value:new ct},uCameraPosition:{value:new L},uGlobeCenter:{value:new L},uGlobeRadius:{value:2.15},uTime:{value:0},uFrame:{value:0},uResolution:{value:new oe},uIntroAir:{value:new oe},uWeatherDensity:{value:new oe(1,1)},uWeatherDisplacement:{value:0},uDensity:{value:0},uGroundDensity:{value:0},uScattering:{value:0},uAnisotropy:{value:0},uWindSpeed:{value:0},uMaxDistance:{value:0},uGroundHeight:{value:0},uWarp:{value:0},uBoundsMin:{value:new L},uBoundsMax:{value:new L},uSteps:{value:0},uLightSteps:{value:0}};this.fogMaterial=new tt({uniforms:l,vertexShader:ul,fragmentShader:Ad,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.compositeMaterial=new tt({vertexShader:ul,fragmentShader:Gx,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uColour:{value:this.environmentTarget.texture},uDepth:{value:this.environmentTarget.depthTexture},uFog:{value:this.fogTarget.texture},uFogSize:{value:new oe},uNearFar:{value:new oe(t.near,t.far)},uDebug:{value:0}}}),this.quad=new yn(this.fogMaterial),this.displayMaterial=new tt({vertexShader:ul,fragmentShader:`varying vec2 vUv;
        uniform sampler2D uComposite, uEnvironmentDepth;
        void main(){
          gl_FragColor=texture2D(uComposite,vUv);
          gl_FragDepth=texture2D(uEnvironmentDepth,vUv).r;
        }`,uniforms:{uComposite:{value:this.compositeTarget.texture},uEnvironmentDepth:{value:this.environmentTarget.depthTexture}},depthWrite:!0,depthTest:!0,depthFunc:bs,toneMapped:!1}),this.display=new Fe(new Tn(2,2),this.displayMaterial),this.display.frustumCulled=!1,this.display.renderOrder=-1e3,this.display.name="Depth-composited winter environment",e.add(this.display),n.environment.traverse(c=>c.layers.set(1)),e.traverse(c=>{c.isLight&&c.layers.enable(1)}),n.bindAtmosphere({depthTexture:this.environmentTarget.depthTexture,fogTexture:this.fogTarget.texture,camera:t,fogUniforms:l}),this.configure(this.config),this.setQuality(this.quality)}configure(e={}){Object.assign(this.config,e);let t=this.config,n=this.fogMaterial.uniforms;for(let[s,r,o,a]of[["uDensity","density",0,3],["uGroundDensity","groundDensity",0,3],["uScattering","scattering",0,3],["uAnisotropy","anisotropy",-.2,.75],["uWindSpeed","windSpeed",0,4],["uWarp","warp",0,2],["uGroundHeight","groundHeight",.08,1.5],["uMaxDistance","maxDistance",8,65]]){let l=Number(t[r]);t[r]=Number.isFinite(l)?ye.clamp(l,o,a):Vc[r],n[s].value=t[r]}n.uBoundsMin.value.fromArray(t.boundsMin),n.uBoundsMax.value.fromArray(t.boundsMax)}setQuality(e){if(!io[e])return;this.quality=e;let t=io[e],n=this.fogMaterial.uniforms;n.uSteps.value=t.steps,n.uLightSteps.value=t.lightSteps,this.setSize(this.width,this.height)}setDebug(e=0){this.debugMode=[0,1,2,3,4].includes(e)?e:0,this.compositeMaterial.uniforms.uDebug.value=this.debugMode}setIntroAir(e,t){this.fogMaterial.uniforms.uIntroAir.value.set(e,t)}setWeather({fogDensity:e=1,groundDensity:t=1,wind:n=0,gust:s=0}={},r=0,o=this.elapsed){let a=this.fogMaterial.uniforms;a.uWeatherDensity.value.set(e,t);let l=Math.sin(o*.86)*.64+Math.sin(o*1.87+.7)*.36;a.uWeatherDisplacement.value+=r*.32*(n+s*l)}setSize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t);let n=io[this.quality],s=Math.min(n.scale,n.maxEdge/Math.max(e,t)),r=Math.max(1,Math.round(e*s)),o=Math.max(1,Math.round(t*s));this.environmentTarget.setSize(e,t),this.compositeTarget.setSize(e,t),this.fogTarget.setSize(r,o),this.fogMaterial.uniforms.uResolution.value.set(r,o),this.compositeMaterial.uniforms.uFogSize.value.set(r,o)}update(e,t){this.elapsed=e,this.warmup+=t,!this.fixedQuality&&this.quality!=="low"&&this.warmup>4&&(this.slowSeconds=Math.max(0,this.slowSeconds+(t>1/43?t:-t*.5)),this.slowSeconds>3&&(this.setQuality(this.quality==="high"?"medium":"low"),this.slowSeconds=0,this.warmup=0))}render(e,t,n){let s=this.camera,r=this.scene,o=s.layers.mask,a=e.getRenderTarget(),l=e.autoClear,c=r.overrideMaterial;try{e.autoClear=!0,s.updateMatrixWorld(),r.updateMatrixWorld(),e.shadowMap.needsUpdate&&(s.layers.enableAll(),r.overrideMaterial=this.shadowMaterial,e.setRenderTarget(this.shadowTarget),e.render(r,s),r.overrideMaterial=c),s.layers.set(1),e.setRenderTarget(this.environmentTarget),e.render(r,s);let h=this.fogMaterial.uniforms;if(h.uInvProjection.value.copy(s.projectionMatrixInverse),h.uCameraWorld.value.copy(s.matrixWorld),s.getWorldPosition(h.uCameraPosition.value),h.uGlobeCenter.value.set(0,2.62,0),this.globe.localToWorld(h.uGlobeCenter.value),h.uTime.value=this.elapsed,h.uFrame.value=this.config.temporalDither?this.frame++%64:0,e.setRenderTarget(this.fogTarget),this.quad.material=this.fogMaterial,this.quad.render(e),this.quad.material=this.compositeMaterial,this.debugMode){e.setRenderTarget(this.renderToScreen?null:n),this.quad.render(e);return}e.setRenderTarget(this.compositeTarget),this.quad.render(e),s.layers.set(0),e.setRenderTarget(this.renderToScreen?null:n),e.render(r,s)}finally{s.layers.mask=o,r.overrideMaterial=c,e.autoClear=l,e.setRenderTarget(a)}}dispose(){this.scene.remove(this.display),this.display.geometry.dispose(),this.displayMaterial.dispose(),this.environmentTarget.dispose(),this.fogTarget.dispose(),this.compositeTarget.dispose(),this.shadowTarget.dispose(),this.fogMaterial.dispose(),this.compositeMaterial.dispose(),this.shadowMaterial.dispose(),this.noise.dispose(),this.surface.dispose(),this.quad.dispose()}};var Rd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ks=class i extends vn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new we(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wt(r,o,{type:At,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new wt(r,o,{type:At,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new wt(r,o,{type:At,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Rd;this.highPassUniforms=gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gi.clone($s.uniforms),this.blendMaterial=new tt({uniforms:this.copyUniforms,vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader,premultipliedAlpha:!0,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new we,this._oldClearAlpha=1,this._basic=new Yn,this._fsQuad=new yn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new tt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ks.BlurDirectionX=new oe(1,0);Ks.BlurDirectionY=new oe(0,1);var so={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var fl=class extends vn{constructor(){super(),this.isOutputPass=!0,this.uniforms=gi.clone(so.uniforms),this.material=new Bs({name:so.name,uniforms:this.uniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader}),this._fsQuad=new yn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===es?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Cd(){return new Li({uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;varying vec2 vUv;
      void main(){
        vec4 source=texture2D(tDiffuse,vUv);
        float luminance=dot(source.rgb,vec3(.2126,.7152,.0722));
        vec3 colour=mix(vec3(luminance),source.rgb,.985);
        vec2 lens=(vUv-.5)*vec2(1.14,1.);
        float falloff=smoothstep(.27,.73,length(lens));
        colour*=1.-.10*falloff;
        gl_FragColor=vec4(colour,source.a);
      }`})}var Qs=2*Math.PI;function Vx(i,e,t,n,s,r){let o,a=1/0;for(let l of i){let{tip:c,hasBauble:h}=l,f=c.clone();f.y-=t;let d=0,u=(x,m)=>{if(x.z<f.z-n*.35)return;let g=Math.hypot(x.x-f.x,x.y-f.y);d=Math.max(d,Math.max(0,n+m-g)/n)};for(let x of s)u(x.p,x.s.x);for(let x of r)u(x,n*.12);let p=c.distanceToSquared(e)/(n*n)+12*d+(h?16:0);p<a&&(o=l,a=p)}return o}function Wx(){let e=new Uint8Array(65536),t=[0,.61,1.32,1.94,2.7,3.31,4.04,4.7,5.55,Qs];for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=2*(r+.5)/128-1,a=2*(s+.5)/128-1,l=Math.hypot(o,a),c=(Math.atan2(a,o)+Qs+.035*Math.sin(6*l))%Qs,h=t.findIndex((w,_)=>_>0&&c<=w)-1,f=l*Math.min(c-t[h],t[h+1]-c),d=Math.max(1-ye.smoothstep(f,.015,.045),1-ye.smoothstep(l,.07,.125),ye.smoothstep(l,.8,.86)),u=ye.smoothstep(l,.89,.92),p=.5+.5*Math.sin(c*93+4*l+Math.sin(l*22+c*7)),x=.5+.5*Math.sin(87*o+119*a+5*Math.sin(37*a)),m=.84+.055*Math.sin(h*4.3)+.12*p+.055*x,g=(w,_,M)=>ye.lerp(ye.lerp(w*m,_,d),M*(.91+.09*x),u),S=4*(s*128+r);e[S]=g(224,241,166),e[S+1]=g(111,211,81),e[S+2]=g(39,153,34),e[S+3]=255*ye.lerp(.8+.13*p,1,d)}let n=new Yt(e,128,128,Zt);return n.colorSpace=Bt,n.magFilter=xt,n.minFilter=Gt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Xx(){let i=[[0,-.055],[.83,-.065],[.94,-.11],[1,-.071],[1,.067],[.94,.11],[.83,.065],[0,.055]],e=64,t=[],n=[],s=[];for(let[c,h]of i)for(let f=0;f<e;f++){let d=Qs*f/e,u=c*Math.cos(d),p=c*Math.sin(d),x=1+c*(.024*Math.sin(d*3+.6)+.014*Math.sin(d*7));t.push(u*x,p*x*.98,h+c*c*.068*Math.sin(3*d+.4)),n.push(.5+.5*u,.5+.5*p)}for(let c=0;c<i.length-1;c++)for(let h=0;h<e;h++){let f=c*e+h,d=c*e+(h+1)%e;c>0&&s.push(f,d,f+e),c<i.length-2&&s.push(d,d+e,f+e)}let r=new Ye;r.setAttribute("position",new Ee(t,3)),r.setAttribute("uv",new Ee(n,2)),r.setIndex(s),r.computeVertexNormals();let o=Wx(),a=new Be({map:o,alphaHash:!0,roughness:.67,emissive:"#78451e",emissiveIntensity:.27,emissiveMap:o}),l=new Fe(r,a);return l.name="Dried orange slice",l}function qx(){let i=new nn,e=[[-.11,.2],[-.095,.39],[-.262,.55],[-.224,.624],[-.081,.517],[-.07,.675],[-.2,.794],[-.156,.853],[-.061,.78],[-.059,.938]],t=[...e,[0,1],...e.slice().reverse().map(([d,u])=>[-d,u])];for(let d=0;d<6;d++){let u=d*Qs/6;for(let[p,[x,m]]of t.entries()){let g=x*Math.cos(u)+m*Math.sin(u),S=m*Math.cos(u)-x*Math.sin(u);d===0&&p===0?i.moveTo(g,S):i.lineTo(g,S)}}i.closePath();let n=new hi;for(let d=0;d<6;d++){let u=Qs*d/6,p=.102*Math.cos(u),x=.102*Math.sin(u);d===0?n.moveTo(p,x):n.lineTo(p,x)}n.closePath(),i.holes.push(n);let s=new Fn(i,{depth:.13,steps:1,bevelSize:.012,bevelThickness:.017,bevelSegments:2});s.translate(0,0,-.065);let r=s.getAttribute("position"),o=s.getAttribute("normal"),a=[],l=new we("#d7b082"),c=new we("#9d6e44"),h=new we;for(let d=0;d<r.count;d++){let u=Math.sin(r.getY(d)*29+Math.sin(r.getX(d)*3.7));h.copy(c).lerp(l,Math.abs(o.getZ(d))).multiplyScalar(.97+.036*u),a.push(h.r,h.g,h.b)}s.setAttribute("color",new Ee(a,3));let f=new Fe(s,new Be({vertexColors:!0,roughness:.76}));return f.name="Pierced maple snowflake",f}function Pd(i,e,t,n,s){let r=new je;r.name="Handmade tree keepsakes";let o=new Be({color:"#b9a078",roughness:.91}),a=i.slice(),l=(c,h,f,d,u)=>{let p=1.5*f,x=Vx(a,h,p,f,n,s);a.splice(a.indexOf(x),1);let m=new je;m.position.copy(x.tip),m.rotation.y=d,c.scale.setScalar(f),c.position.y=-p,c.rotation.z=u,c.castShadow=c.receiveShadow=!0,m.add(c);let g=-Math.sin(u)*.9,S=-1.5+Math.cos(u)*.9,w=[[-.043,.038,0],[.018,0,.044],[g,S,.113],[g,S,-.11],[-.066,-.034,-.043]].map(([M,b,y])=>new L(M,b,y).multiplyScalar(f)),_=new It(w,!0);m.add(new Fe(new en(_,25,f*.022,5,!0),o)),r.add(m)};return l(Xx(),new L(-.39*t,e*.34,.65*t),e*.039,-.15,-.12),l(qx(),new L(.31*t,e*.4,.61*t),e*.037,.23,.09),r}function Xc({height:i=2.65,radius:e=.9,decorated:t=!0,seed:n=417}={}){let s=new je;s.name=t?"Christmas tree":"Snow-covered spruce",t&&(s.userData.interactive="tree");let r=n>>>0,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296),a=(ee,fe)=>ee+o()*(fe-ee),l=(ee=0,fe=0,H=0)=>new L(ee,fe,H),c=l(0,1,0),h=new Ot,f=!t&&i<.8,d=t?{levels:11,branches:10,sprays:8,nodes:5,around:4,leader:22,branchSegments:5,woodSides:4,twigRows:5,twigSides:4,snowRows:17,snowColumns:9,coreRows:45,coreSides:53}:f?{levels:5,branches:5,sprays:3,nodes:2,around:3,leader:8,branchSegments:3,woodSides:3,twigRows:4,twigSides:3,snowRows:7,snowColumns:5,coreRows:13,coreSides:17}:{levels:7,branches:7,sprays:4,nodes:3,around:3,leader:12,branchSegments:4,woodSides:4,twigRows:5,twigSides:3,snowRows:9,snowColumns:5,coreRows:23,coreSides:25},u=i*(t?.887:.994),p=new Be({color:t?"#3a5134":"#31462c",roughness:.86}),x=new Be({color:t?"#30432b":"#293c35",roughness:.95}),m=new Be({color:t?"#58724d":"#496047",roughness:t?.64:.77,metalness:0,envMapIntensity:.7}),g=os(),S=new Be({color:"#493323",roughness:.95}),w=new Be({color:"#c39844",metalness:.82,roughness:.26}),_=[],M=[],b=[],y=[],v=[],R=[],A=[],E=[],D=[],B=new Fe(Jx(i,e*(t?.86:1),u,d.coreRows,d.coreSides,d.levels),x);B.castShadow=B.receiveShadow=!0,s.add(B);let P=new Fe(new kt(e*.026,e*.063,u*.93,10),S);P.position.y=u*.465,P.castShadow=!0,s.add(P);let F=(ee,fe,H,k=_)=>{let se=fe.clone().sub(ee);k.push({p:ee.clone().add(fe).multiplyScalar(.5),q:new Ot().setFromUnitVectors(c,se.clone().normalize()),s:l(H,se.length(),H)})},G=(ee,fe,H,k,se)=>{let X=new ct().lookAt(fe,ee,c),te=new Ot().setFromRotationMatrix(X);return se.push({p:ee.clone(),q:te,s:l(H,k,ee.distanceTo(fe)),c:a(.72,1.03)}),te},O=(ee,fe,H,k)=>{b.push({p:ee,q:new Ot().setFromUnitVectors(c,fe.normalize()),s:l(k,H,k),c:new we().setRGB(a(.65,.94),a(.7,1.03),a(.57,.85))})},J=(ee,fe,H,k=1)=>{let se=fe.clone().sub(ee).normalize(),X=l(-se.z,0,se.x).normalize(),te=new L().crossVectors(se,X).normalize(),ie=ee.distanceTo(fe);F(ee,fe,H),G(ee,fe,i*(t?.0074:.011)*k,i*.0055*k,M);let{nodes:le,around:Me}=d;for(let ve=0;ve<le;ve++){let We=(ve+a(.12,.78))/le,He=ee.clone().lerp(fe,We);for(let Xe=0;Xe<Me;Xe++){let N=Xe/Me*Math.PI*2+ve*2.12,_t=X.clone().multiplyScalar(Math.cos(N)).addScaledVector(te,Math.sin(N));_t.addScaledVector(se,a(.4,1.1));let nt=i*a(.009,.016)*(.85+.25*Math.sin(We*Math.PI));O(He.clone(),_t,Math.min(nt,ie*.32),i*a(7e-4,.00125))}}O(fe.clone().addScaledVector(se,-i*.008),se,i*.023,i*.001)},W=(ee,fe,H,k)=>{let se=new ct().lookAt(fe,ee,c);y.push({p:ee,q:new Ot().setFromRotationMatrix(se),s:l(H,k,ee.distanceTo(fe)),c:a(.91,1)})},{levels:j}=d;for(let ee=0;ee<j;ee++){let fe=ee/(j-1),H=u*(.15+fe*.77),k=e*Math.pow(1-fe*.92,.83),se=Math.round(d.branches-fe*(f?2:3)),X=ee*2.39996;for(let te=0;te<se;te++){let ie=X+te/se*Math.PI*2+a(-.18,.18),pe=l(Math.cos(ie),0,Math.sin(ie)),le=l(-pe.z,0,pe.x),Me=H+i*a(-.034,.034),ve=k*a(.81,1.03),We=i*(.021+(1-fe)*a(.023,.055)),He=i*a(.012,.027),Xe=i*a(-.015,.015),N=Ze=>{let _e=pe.clone().multiplyScalar(ve*Ze).addScaledVector(le,Math.sin(Ze*Math.PI)*Xe);return _e.y=Me-We*Math.sin(Ze*Math.PI*.56)+He*Math.pow(Ze,4),_e};for(let Ze=0;Ze<d.branchSegments;Ze++)F(N(Ze/d.branchSegments),N((Ze+1)/d.branchSegments),i*(.0045-Ze/d.branchSegments*.00325)*(1-fe*.5));let{sprays:_t}=d;for(let Ze=0;Ze<_t;Ze++){let _e=.13+Ze/_t*.82;for(let ut of[-1,1]){let ze=N(_e+a(-.022,.022)),$e=ve*(.35-_e*.2)*a(.86,1.19),I=ze.clone().addScaledVector(pe,$e*a(.38,.62)).addScaledVector(le,ut*$e*.82);if(I.y+=i*a(-.025,.023)+Ze/_t*i*.01,t){let T=ze.clone().lerp(I,.55);T.y-=i*.005,J(ze,T,i*.0016),J(T,I,i*.001,.78)}else J(ze,I,i*.0013,.9);if(Ze>2&&(te+Ze)%2===0){let T=ze.clone().lerp(I,.64),Z=T.clone().addScaledVector(le,ut*$e*.2).addScaledVector(pe,$e*.3);Z.y+=i*.007,J(T,Z,i*8e-4,.66)}if(Ze>1&&Ze<_t-1&&o()<(t?.15:.075)){let T=ze.clone().lerp(I,.16).add(l(0,i*.006,0)),Z=ze.clone().lerp(I,.91).add(l(0,i*.006,0));W(T,Z,i*a(.009,.015),i*a(.0035,.006))}}}if(J(N(.76),N(1.03),i*.0017,.85),o()<(t?.75:.94)){let Ze=a(.15,.36),_e=a(.85,1.02),ut=N(Ze).add(l(0,i*.009,0)),ze=N(_e).add(l(0,i*.007,0)),$e=ve*(t?a(.078,.125):a(.105,.165)),I=i*(t?a(.013,.02):a(.015,.025));W(ut,ze,$e,I);for(let T of[-1,1]){let Z=(ee+te)%3*.032,xe=N(.43+T*Z);xe.y+=i*.008;let me=N(.67+T*Z).addScaledVector(le,T*ve*.2);me.y-=I*.24,W(xe,me,$e*(t?.58:.72),I*.68)}}let nt=t&&ee>0&&ee<j-2&&o()<.46;if(nt){let Ze=a(.68,.91),_e=N(Ze),ut=i*a(.018,.025)*(1-fe*.23);_e.y-=ut*.92+i*.009;let ze={p:_e,q:h,s:l(ut,ut,ut),c:new we().setRGB(a(.82,1),a(.83,.98),a(.83,.98))};(o()<.83?v:R).push(ze),A.push({p:_e.clone().add(l(0,ut*.98,0)),q:h,s:l(ut*.25,ut*.22,ut*.25)}),F(_e.clone().add(l(0,ut*1.08,0)),N(Ze),i*75e-5,E)}t&&ee>=2&&ee<=5&&pe.z>0&&D.push({tip:N(.76).lerp(N(1.03),.96),hasBauble:nt})}}for(let ee=0;ee<d.leader;ee++){let fe=ee*2.39996,H=u*(.87+ee/d.leader*.095),k=e*(.105-ee/d.leader*.084),se=l(0,H,0),X=l(Math.cos(fe)*k,H+i*.03,Math.sin(fe)*k);J(se,X,i*.0013,.8)}vi(s,new kt(.55,1,1,d.woodSides),S,_,!0),vi(s,$x(d.twigRows,d.twigSides),p,M,!1),vi(s,Kx(),m,b,!1);let K=Qx(d.snowRows,d.snowColumns);vi(s,K,g,y,!0);let he,Pe,V,ae,ge={value:1},Y=.68,q=.68;if(t){let ee=new rn({color:"#bd1527",metalness:.32,roughness:.19,clearcoat:1,clearcoatRoughness:.055,envMapIntensity:1.18}),fe=new Be({color:"#bd9956",metalness:.87,roughness:.26});vi(s,new Lt(1,24,16),ee,v,!0),vi(s,new Lt(1,14,10),fe,R,!0),vi(s,Zx(),w,A,!1),vi(s,new kt(1,1,1,4),w,E,!1);let H=[],k=[],se=5.35;for(let He=0;He<=330;He++){let Xe=He/330,N=Xe*Math.PI*2*se+.6,_t=Xe*se*3.3+.18*Math.sin(N*.53),nt=-i*(.021-.012*Xe)*Math.sin(Math.PI*_t)**2,Ze=e*Math.pow(1-Xe*.95,.83)*(1.025+Math.sin(N*1.7)*.034);H.push(l(Math.cos(N)*Ze,u*(.11+Xe*.835)+nt,Math.sin(N)*Ze))}let X=new It(H);X.arcLengthDivisions=H.length*2;let te=new Be({color:"#cb9b47",metalness:.64,roughness:.31,emissive:"#a36519",emissiveIntensity:.3}),ie=new Fe(new en(X,330,i*.00135,5,!1),te);ie.name="Draped gilt garland",s.add(ie);for(let He of X.getSpacedPoints(106)){let Xe=i*a(.0026,.00365);k.push({p:He,q:h,s:l(Xe,Xe*1.35,Xe),c:new we().setRGB(1,a(.7,1),a(.37,.83))})}Yx(K,g,y,k,i,ge),s.add(Pd(D,i,e,[...v,...R],H)),he=new Be({color:"#87551f",emissive:"#ffac53",emissiveIntensity:3,roughness:.24}),he.onBeforeCompile=He=>{He.fragmentShader=He.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= vColor.rgb;`)},vi(s,new Lt(1,7,5),he,k,!1);let pe=i*.057;s.add(jx(k,i,pe,ge));let le=new je;le.position.y=i-pe,le.rotation.y=.1,s.add(le),V=new Be({color:"#d9b86b",emissive:"#ad782e",emissiveIntensity:.42,metalness:.86,roughness:.23});let Me=new Fe(t_(pe),V);le.add(Me),Pe=new Be({color:"#ffe7ae",emissive:"#ffc779",emissiveIntensity:1.6,roughness:.23,metalness:.34,vertexColors:!0}),Pe.onBeforeCompile=He=>{He.fragmentShader=He.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= vColor.rgb;`)};let ve=new Fe(e_(pe*.87),Pe);ve.name="Faceted amber star",le.add(ve);let We=new Fe(new kt(i*.0025,i*.0025,i*.073,6),w);We.position.y=i*.901,s.add(We),ae=new ui("#ffc16b",1.4,i*1.6,2),ae.position.set(-e*.35,u*.52,e*1.5),s.add(ae)}return{group:s,light:ae,activate(){t&&(q=q>.8?.68:1)},update(ee,fe=1/60){if(!t)return;Y+=(q-Y)*(1-Math.exp(-fe*2.2));let H=1+.026*Math.sin(ee*2.1)*Math.sin(ee*5.7+1.8);ge.value=(.75+Y*.75)*H,he.emissiveIntensity=(2.25+Y*1.55)*H,V.emissiveIntensity=.3+Y*.25,Pe.emissiveIntensity=(.94+Y*.82)*(1+Math.sin(ee*1.3)*.012),ae.intensity=(.55+Y*.8)*H}}}function Yx(i,e,t,n,s,r){let o=new Float32Array(t.length*3),a=new L;t.forEach(({p:c,q:h,s:f},d)=>{a.set(0,0,f.z*.55).applyQuaternion(h).add(c);let u=n[0].p,p=1/0;for(let x of n){let m=x.p.distanceToSquared(a);m<p&&(p=m,u=x.p)}u.toArray(o,d*3)}),i.setAttribute("nearBulb",new Ti(o,3));let l=e.onBeforeCompile;e.onBeforeCompile=c=>{l(c),c.uniforms.uLampStrength=r,c.uniforms.uLampReach={value:s*.066},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 nearBulb;
varying vec3 vLampOffset;`).replace("#include <project_vertex>",`#include <project_vertex>
vLampOffset = (instanceMatrix * vec4(transformed, 1.)).xyz - nearBulb;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLampOffset;
uniform float uLampStrength;
uniform float uLampReach;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float lampFalloff = dot(vLampOffset, vLampOffset) / (uLampReach * uLampReach);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.58, .65, .16)
          * uLampStrength / ((1. + lampFalloff) * (1. + lampFalloff));
      `)},e.customProgramCacheKey=()=>"branch-powder-near-bulb"}function vi(i,e,t,n,s){if(!n.length){e.dispose();return}let r=new zt(e,t,n.length),o=new ct,a=new we;for(let l=0;l<n.length;l++){let{p:c,q:h,s:f,c:d}=n[l];o.compose(c,h,f),r.setMatrixAt(l,o),d!==void 0&&r.setColorAt(l,d instanceof we?d:a.setRGB(d,d,d))}r.castShadow=s,r.receiveShadow=!0,r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),i.add(r)}function Zx(){let i=new kt(.86,1,1,32,2),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getZ(t),r=Math.atan2(s,n),o=1+.075*Math.cos(r*16);e.setXYZ(t,n*o,e.getY(t),s*o)}return i.computeVertexNormals(),i}function Jx(i,e,t,n,s,r){let o=[],a=[];for(let c=0;c<n;c++){let h=c/(n-1),f=i*.09+h*(t*.98-i*.09),d=e*Math.pow(1-h,.89)*(.58+Math.sin(Math.min(1,h*5)*Math.PI/2)*.15);for(let u=0;u<=s;u++){let p=u/s*Math.PI*2,x=.86+Math.sin(p*7+c*1.7)*.11+Math.sin(p*13-c*2.9)*.06,m=r?.64+.22*Math.cos(h*r*Math.PI*2+.48*Math.sin(p*3)):1,g=Math.max(i*3e-4,d*x*(c%3===0?1.06:.93)*m),S=Math.sin(p*11+c*6.1)*i*.008*(1-h);if(o.push(Math.cos(p)*g,f+S,Math.sin(p)*g),c<n-1&&u<s){let w=c*(s+1)+u;a.push(w,w+s+2,w+1,w,w+s+1,w+s+2)}}}let l=new Ye;return l.setAttribute("position",new Ee(o,3)),l.setIndex(a),l.computeVertexNormals(),l}function $x(i,e){let t=[],n=[];for(let r=0;r<i;r++){let o=r/(i-1),a=(r%2?.72:1)*Math.pow(1-o,.65)+.012;for(let l=0;l<=e;l++){let c=l/e*Math.PI*2;if(t.push(Math.cos(c)*a,Math.sin(c)*a,o),r<i-1&&l<e){let h=r*(e+1)+l;n.push(h,h+1,h+e+2,h,h+e+2,h+e+1)}}}let s=new Ye;return s.setAttribute("position",new Ee(t,3)),s.setIndex(n),s.computeVertexNormals(),s}function Kx(){let i=[],e=[];for(let n=0;n<3;n++){let s=n/3*Math.PI*2;e.push([Math.cos(s),0,Math.sin(s)])}for(let n=0;n<3;n++)i.push(...e[n],0,1,0,...e[(n+1)%3]);i.push(...e[0],...e[1],...e[2]);let t=new Ye;return t.setAttribute("position",new Ee(i,3)),t.computeVertexNormals(),t}function Qx(i,e){let t=[],n=[],s=i*e;for(let a=0;a<2;a++)for(let l=0;l<i;l++){let c=l/(i-1),h=Math.pow(Math.max(.003,Math.sin(c*Math.PI)),.42),f=.86+Math.sin(c*21)*.09+Math.sin(c*43+1)*.05;for(let d=0;d<e;d++){let u=d/(e-1)*2-1,p=1+u*Math.sin(c*12+.7)*.19,x=u*h*f*p,m=c+Math.sin(u*4+c*19)*.008,g=-Math.sin(c*Math.PI)*.46-Math.pow(c,4)*.32,S=Math.pow(Math.max(0,1-u*u),.72),w=Math.pow(Math.abs(u),4)*(.24+.18*Math.sin(c*18+u)),_=.73+Math.sin(c*11)*.13+Math.sin(c*25+u*2)*.035,M=a===0?g+S*_-w:g-.22-w;t.push(x,M*h,m)}}for(let a=0;a<2;a++)for(let l=0;l<i-1;l++)for(let c=0;c<e-1;c++){let h=a*s+l*e+c;a===0?n.push(h,h+e,h+e+1,h,h+e+1,h+1):n.push(h,h+e+1,h+e,h,h+1,h+e+1)}let r=[];for(let a=0;a<e;a++)r.push(a);for(let a=1;a<i;a++)r.push(a*e+e-1);for(let a=e-2;a>=0;a--)r.push((i-1)*e+a);for(let a=i-2;a>0;a--)r.push(a*e);for(let a=0;a<r.length;a++){let l=r[a],c=r[(a+1)%r.length];n.push(l,c+s,l+s,l,c,c+s)}let o=new Ye;return o.setAttribute("position",new Ee(t,3)),o.setIndex(n),o.computeVertexNormals(),o}function jx(i,e,t,n){let s=[],r=[],o=[];i.forEach((f,d)=>{let u=d%13===3||d%13===9;s.push(...f.p.toArray()),r.push(e*(u?.068:.031)),o.push(u?.42:.035)}),s.push(0,e-t,0),r.push(t*3.3),o.push(.54);let a=new Ye;a.setAttribute("position",new Ee(s,3)),a.setAttribute("aDiameter",new Ee(r,1)),a.setAttribute("aRays",new Ee(o,1));let l=new tt({transparent:!0,depthWrite:!1,blending:Rn,uniforms:{uHeight:{value:810},uLamp:n},vertexShader:`
      attribute float aDiameter, aRays;
      uniform float uHeight;
      varying float vRays;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * p;
        gl_PointSize = clamp(aDiameter * uHeight * projectionMatrix[1][1] * .5 / -p.z, 3., 115.);
        vRays = aRays;
      }`,fragmentShader:`
      uniform float uLamp;
      varying float vRays;
      void main() {
        vec2 p = gl_PointCoord*2.-1.;
        float d2 = dot(p,p);
        if (d2 >= 1.) discard;
        vec2 axis = abs(mat2(.951,-.309,.309,.951)*p);
        float crossLight = exp(-axis.x*68.-axis.y*4.8) + exp(-axis.y*82.-axis.x*5.7);
        float core = exp(-d2*107.);
          float halo = exp(-d2*8.5)*.16;
        float alpha = (halo + core*.38 + crossLight*vRays)*(1.-smoothstep(.68,1.,d2));
          gl_FragColor = vec4(mix(vec3(1.35,.48,.095),vec3(1.75,1.08,.40),core), alpha*uLamp);
      }`}),c=new gn(a,l);c.name="Warm garland glints",c.renderOrder=7;let h=new oe;return c.onBeforeRender=f=>{f.getDrawingBufferSize(h),l.uniforms.uHeight.value=h.y},c}function Wc(i){return Array.from({length:10},(e,t)=>{let n=Math.PI/2+t/10*Math.PI*2,s=i*(t%2?.405:1);return new oe(Math.cos(n)*s,Math.sin(n)*s)})}function e_(i){let e=Wc(i),t=[],n=[],s=new we("#ffdb87"),r=new we("#dc7b24"),o=new we("#ffefb0"),a=new we("#bc6422"),l=(d,u,p)=>{t.push(d.x,d.y,u),n.push(p.r,p.g,p.b)},c=new oe,h=i*.115;for(let d=0;d<10;d++){let u=e[d],p=e[(d+1)%10],x=d%2?r:s;l(c,i*.47,o),l(u,h,x),l(p,h,x),l(c,-i*.47,o),l(p,-h,x),l(u,-h,x),l(u,h,a),l(u,-h,a),l(p,-h,a),l(u,h,a),l(p,-h,a),l(p,h,a)}let f=new Ye;return f.setAttribute("position",new Ee(t,3)),f.setAttribute("color",new Ee(n,3)),f.computeVertexNormals(),f}function t_(i){let e=Wc(i),t=new nn(e);t.closePath();let n=new hi(Wc(i*.71).reverse());n.closePath(),t.holes.push(n);let s=new Fn(t,{depth:i*.17,bevelEnabled:!0,bevelThickness:i*.018,bevelSize:i*.022,bevelSegments:2,steps:1,curveSegments:1});return s.translate(0,0,-i*.085),s}var ro=new L;function Un(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ro.copy(e),ro[n]=0,ro.normalize();let c=.5*o/(o+a),h=1-ro.angleTo(i)/l;return Math.sign(ro[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ls=class i extends _n{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,x=new L,m=.5/o;for(let g=0,S=0;g<f.length;g+=3,S+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),u[S+0]=Un(x,c,"z","y",r,n),u[S+1]=1-Un(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),u[S+0]=1-Un(x,c,"z","y",r,n),u[S+1]=1-Un(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),u[S+0]=1-Un(x,c,"x","z",r,e),u[S+1]=Un(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),u[S+0]=1-Un(x,c,"x","z",r,e),u[S+1]=1-Un(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),u[S+0]=1-Un(x,c,"x","y",r,e),u[S+1]=1-Un(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),u[S+0]=Un(x,c,"x","y",r,e),u[S+1]=1-Un(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Pn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ye;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Id(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let p=Id(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Id(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new pt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);a.setComponent(d+f,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Ld(i,e,t){let n=new Ye;return n.setAttribute("position",new Ee(i,3)),n.setAttribute("color",new Ee(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function n_(){let i=[],e=[],t=[],n=new we(5124648),s=new we(11370582),r=new we(6899249),o=new we(12687216),a=(h,f,d,u)=>(i.push(f*Math.cos(d),h,f*Math.sin(d)),e.push(u.r,u.g,u.b),e.length/3-1),l=h=>.48*Math.pow(Math.sin(Math.PI*h),.68)*(1.12-.36*h),c=10;for(let h=0;h<=7;h++){let f=.01+h/7*.98;for(let d=0;d<c;d++)a(f,l(f)*.64,d*2*Math.PI/c,n)}for(let h=0;h<7;h++)for(let f=0;f<c;f++){let d=h*c+f,u=h*c+(f+1)%c;t.push(d,d+c,u,u,d+c,u+c)}for(let h=0;h<6;h++){let f=.018+h*.13,d=f+.245-h*.006,u=l(d),p=h>3?6:8;for(let x=0;x<p;x++){let m=h*2.4+x*Math.PI*2/p,g=Math.PI/p*.91,S=a(f,l(f)*.55,m,r),w=a(d-.04,u*.96,m-g,s),_=a(d,u,m,o),M=a(d-.04,u*.96,m+g,s),b=a(d-.075,u*1.075,m,s),y=a(d-.017,u*.83,m,r);t.push(S,w,b,w,_,b,_,M,b,M,S,b,w,y,_,_,y,M)}}return Ld(i,e,t)}function i_(){let i=gt(811),e=[],t=[],n=[],s=new we(2111789),r=new we(5534298),o=(a,l,c,h)=>(e.push(a,l,c),t.push(h.r,h.g,h.b),e.length/3-1);for(let a=0;a<16;a++){let l=a/16,c=l*(.14-.12*l);for(let h=0;h<5;h++){let f=h/5*2*Math.PI+a*2.4,d=Math.sin(f),u=Math.cos(f),p=(.18+i()*.15)*(1-l*.67),x=o(l,c,0,s),m=l+p*.38,g=c+d*p*.53,S=u*p*.53,w=o(m,g+u*.022,S-d*.022,s),_=o(m,g-u*.022,S+d*.022,s),M=o(m-.009,g+d*.013,S+u*.013,r),b=o(l+p*.98,c+d*p,u*p,r);n.push(x,w,M,x,M,_,w,b,M,M,b,_)}}return Ld(e,t,n)}function Dd({add:i,roundBox:e,sphere:t,timber:n,trim:s,shadow:r,snow:o,red:a,brass:l}){i(e,n,[-.355,.129,.573],[.329,.089,.129]);for(let p of[.108,.147])i(e,s,[-.355,p,.573+.064],[.327,.036,.012]);i(e,s,[-.355,.173,.573+.067],[.337,.013,.023]),i(e,r,[-.355,.174,.573],[.301,.008,.103]);for(let p of[-1,1]){i(e,s,[-.355+p*.158,.137,.573],[.016,.08,.135]),i(e,n,[-.355+p*.095,.084,.525],[.02,.024,.115]);for(let x of[.11,.15])i(t,l,[-.355+p*.146,x,.573+.071],[.003,.003,.0015])}let f=new Be({vertexColors:!0,side:Ut,roughness:.83,envMapIntensity:.34}),d=i_();for(let[p,x,m,g,S,w]of[[-.05,.188,-.011,.14,2.94,.07],[.046,.189,-.016,.13,-.2,.16],[-.018,.18,.017,.12,2.5,.05],[.005,.185,.016,.096,-.45,.21],[-.07,.18,.028,.093,2.81,-.05],[.071,.183,.02,.095,-.35,.09]])i(d,f,[-.355+p,x,.573+m],[g,g,g],[0,S,w]);d.dispose();for(let[p,x,m,g]of[[-.139,.199,.002,.037],[-.117,.201,.01,.033],[-.012,.201,-.006,.025],[.107,.207,-.005,.042],[.137,.212,-.001,.024]])i(t,o,[-.355+p,x,.573+m],[g,.009,g*.47],[.06,.24,-.09]);let u=n_();i(u,f,[-.355-.072,.174,.573+.041],[.09,.099,.09],[.17,.28,.34]),i(u,f,[-.355+.049,.174,.573+.039],[.075,.082,.075],[.25,-.64,-.48]),u.dispose();for(let[p,x,m]of[[.014,.207,.048],[-.006,.213,.04],[.008,.223,.035]])i(t,a,[-.355+p,x,.573+m],[.009,.01,.009])}function Fd({seed:i=73}={}){let e=new je;e.name="Snow-covered stone cottage",e.userData.interactive="house";let t=i>>>0,n=()=>(t=1664525*t+1013904223>>>0)/4294967296,s=new Be({color:"#ffffff",roughness:.94}),r=new Be({color:"#524f49",roughness:1}),o=new Be({color:"#3e2c22",roughness:.73}),a=new Be({color:"#78583f",roughness:.66}),l=new Be({color:"#211b19",roughness:.95}),c=os(),h=new Be({color:"#d4e3e8",roughness:.38,metalness:.04}),f=new Be({color:"#b8904c",roughness:.39,metalness:.72}),d=new Be({color:"#223b26",roughness:.94}),u=new rn({color:"#9b1c28",roughness:.43,sheen:.35,sheenColor:"#b84b40",sheenRoughness:.66}),p=new Be({color:"#865525",emissive:"#ffae53",emissiveIntensity:2.05,roughness:.35}),x=new Be({color:"#75451c",emissive:"#ff963e",emissiveIntensity:1.6,roughness:.37});for(let Y of[p,x])Y.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWindow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWindow = uv;`),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWindow;`).replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          vec2 lampDelta = (vWindow - vec2(.42, .39)) * vec2(1.0, 1.35);
          float lampCore = exp(-dot(lampDelta, lampDelta) * 11.0);
          totalEmissiveRadiance *= mix(vec3(.81,.63,.38),vec3(1.30,1.20,.90),lampCore);
        `)},Y.customProgramCacheKey=()=>"cottage-amber-panes";let m=p.emissiveIntensity,g=x.emissiveIntensity;s.onBeforeCompile=Y=>{Y.vertexShader=Y.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec3 vRubblePosition;
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        vRubblePosition = (instanceMatrix * vec4(position, 1.0)).xyz;
      #else
        vRubblePosition = position;
      #endif
    `),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`
      #include <common>
      varying vec3 vRubblePosition;
      float rubbleHash(vec3 p) {
        p = fract(p * .3183099 + vec3(.1, .2, .3));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float rubbleNoise(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(rubbleHash(i), rubbleHash(i+vec3(1,0,0)), f.x),
          mix(rubbleHash(i+vec3(0,1,0)), rubbleHash(i+vec3(1,1,0)), f.x), f.y),
          mix(mix(rubbleHash(i+vec3(0,0,1)), rubbleHash(i+vec3(1,0,1)), f.x),
          mix(rubbleHash(i+vec3(0,1,1)), rubbleHash(i+vec3(1,1,1)), f.x), f.y), f.z);
      }
    `).replace("#include <color_fragment>",`
      #include <color_fragment>
      float rubbleFootprint = max(length(dFdx(vRubblePosition)), length(dFdy(vRubblePosition)));
      float rubbleGrain = mix(rubbleNoise(vRubblePosition * 116.0), .5,
        smoothstep(.003, .014, rubbleFootprint));
      float rubbleLayer = rubbleNoise(vRubblePosition * vec3(19., 58., 19.));
      float rubbleWeather = rubbleNoise(vRubblePosition * 17.0);
      diffuseColor.rgb *= .87 + rubbleGrain * .14 + rubbleLayer * .10;
      diffuseColor.rgb *= mix(vec3(.91, .96, 1.01), vec3(1.045, 1.015, .965), rubbleWeather);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor *= .89 + .11 * rubbleGrain;
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec3 rubbleQ0 = dFdx(-vViewPosition);
      vec3 rubbleQ1 = dFdy(-vViewPosition);
      vec3 rubbleR1 = cross(rubbleQ1, normal);
      vec3 rubbleR2 = cross(normal, rubbleQ0);
      float rubbleDet = dot(rubbleQ0, rubbleR1);
      float rubbleHeight = rubbleGrain + rubbleLayer * .27;
      vec3 rubbleGradient = sign(rubbleDet) / max(abs(rubbleDet), .000001)
        * (dFdx(rubbleHeight) * rubbleR1 + dFdy(rubbleHeight) * rubbleR2);
      normal = normalize(normal - rubbleGradient * .0011);
    `)},s.customProgramCacheKey=()=>"cottage-rubble-v3";for(let Y of[o,a])Y.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vJoineryPosition;
      `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vJoineryPosition = position;
      `),q.fragmentShader=q.fragmentShader.replace("#include <common>",`
        #include <common>
        varying vec3 vJoineryPosition;
      `).replace("#include <color_fragment>",`
        #include <color_fragment>
        float joineryCoord = vJoineryPosition.x * 690. + vJoineryPosition.z * 357.
          + sin(vJoineryPosition.y * 13.) * 3.;
        float joineryFilter = 1. - smoothstep(.7, 3., fwidth(joineryCoord));
        float joineryGrain = sin(joineryCoord) * joineryFilter;
        diffuseColor.rgb *= .96 + .045 * joineryGrain;
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor += .035 * joineryGrain;
      `)},Y.customProgramCacheKey=()=>"cottage-satin-joinery-v1";let S=new Map,w=new mt,_=new _n(1,1,1),M=new ls(1,1,1,1,.11),b=new Lt(1,10,7),y=new qi(1,1,7);function v(Y,q,ee,fe=[1,1,1],H=[0,0,0]){w.position.set(...ee),w.scale.set(...fe),w.rotation.set(...H),w.updateMatrix();let k=Y.clone();if(k.index){let se=k;k=k.toNonIndexed(),se.dispose()}return k.applyMatrix4(w.matrix),S.has(q)||S.set(q,[]),S.get(q).push(k),k}v(_,r,[0,.382,0],[1.06,.67,.86]);let R=new nn;R.moveTo(-.53,.7),R.lineTo(0,1.16),R.lineTo(.53,.7),R.closePath();let A=new Fn(R,{depth:.86,bevelEnabled:!1});v(A,r,[0,0,-.43]),A.dispose();let E=[];function D(Y,q,ee,fe,H,k,se=!1){E.push({x:Y,y:q,z:ee,w:fe,h:H,d:k,side:se,angle:(n()-.5)*.18,tint:n(),variant:Math.floor(n()*5)})}function B(Y,q,ee){return ee&&Math.abs(Y)<.153&&q<.59||q>.235&&q<.565&&Math.abs(Math.abs(Y)-(ee?.355:.28))<.12?!0:q>.81&&q<1.05&&Math.abs(Y)<.105}for(let Y of[!0,!1]){let q=Y?.443:-.443,ee=.073;for(;ee<1.12;){let fe=.065+n()*.045,H=ee<=.69?.55:Math.max(0,(1.16-ee)/.87),k=-H-n()*.025;for(;k<H-.025;){let se=Math.min(.1+n()*.115,H-k),X=k+se/2;se>.027&&!B(X,ee,Y)&&D(X,ee+(n()-.5)*.012,q+(n()-.5)*.013,se-.004,fe*(.89+n()*.18),.068+n()*.034),k+=se+.002}ee+=fe*.96}}for(let Y of[-1,1]){let q=.07;for(;q<.7;){let ee=.073+n()*.035,fe=-.45;for(;fe<.425;){let H=Math.min(.1+n()*.1,.46-fe),k=fe+H/2;Math.abs(k)<.16&&q>.235&&q<.565||D(Y*(.541+n()*.008),q+(n()-.5)*.008,k,.07+n()*.021,ee*(.92+n()*.15),H-.003,!0),fe+=H+.002}q+=ee*.96}}v(_,r,[.305,1.172,-.21],[.19,.365,.2]);for(let Y=0;Y<6;Y++){let q=1.009+Y*.062;for(let ee of[-1,1])for(let fe=0;fe<2;fe++){let H=(fe-.5)*.093+(n()-.5)*.008;D(.305+H,q,-.21+ee*.105,.094,.058,.043),D(.305+ee*.101,q,-.21+H,.043,.058,.091,!0)}}let P=new we,F=new we("#807c75"),G=new we("#baac97"),O=new we("#777d80");for(let Y=0;Y<5;Y++){let q=new ls(1,1,1,2,.14+Y*.012),ee=q.attributes.position;for(let k=0;k<ee.count;k++){let se=ee.getX(k),X=ee.getY(k),te=ee.getZ(k),ie=Math.sin(se*9+X*7+Y*3.1)*Math.cos(te*8-X*6+Y),pe=Math.sin(se*5.7+X*8.1+Y*1.7);ee.setXYZ(k,se*(1+ie*.1)+Math.sin(X*7+Y)*.029,X*(1+ie*.11)+Math.cos(se*8+Y*2)*.026,te*(1+ie*.14)+pe*.026)}q.computeVertexNormals();let fe=E.filter(k=>k.variant===Y),H=new zt(q,s,fe.length);H.name="Irregular weathered rubble stones",fe.forEach((k,se)=>{w.position.set(k.x,k.y,k.z),w.scale.set(k.w,k.h,k.d),w.rotation.set(k.side?k.angle:k.angle*.3,k.angle*.25,k.side?k.angle*.2:k.angle),w.updateMatrix(),H.setMatrixAt(se,w.matrix),P.lerpColors(F,G,k.tint).lerp(O,Y===1?.34:.04),H.setColorAt(se,P)}),H.castShadow=!0,H.receiveShadow=!0,e.add(H)}function J(Y,q,ee,fe=0,H=.186,k=.257){let se=(te,ie,pe)=>[Y+te*Math.cos(fe)+pe*Math.sin(fe),q+ie,ee-te*Math.sin(fe)+pe*Math.cos(fe)],X=(te,ie,pe)=>v(te===a?M:_,te,se(...ie),pe,[0,fe,0]);X(l,[0,0,0],[H+.058,k+.056,.034]);for(let te=0;te<3;te++)for(let ie of[-1,1]){let le=X(te===2&&ie<0||te===0?x:p,[ie*H*.232,(te-1)*k*.3,.022],[H*.43,k*.28,.015]).getAttribute("uv");for(let Me=0;Me<le.count;Me++)le.setXY(Me,.5+ie*.232+(le.getX(Me)-.5)*.43,.5+(te-1)*.3+(le.getY(Me)-.5)*.28)}for(let te of[-1,1])X(a,[te*H/2,0,.038],[.019,k+.025,.038]),X(a,[0,te*k/2,.038],[H+.026,.02,.038]),X(o,[te*(H/2+.013),0,.023],[.01,k+.044,.024]),X(a,[te*(H/2+.019),0,.034],[.006,k+.043,.017]);X(a,[0,0,.043],[.009,k-.012,.018]);for(let te of[-1,1])X(a,[0,te*k*.15,.043],[H-.01,.009,.018]);X(a,[0,-k/2-.021,.053],[H+.071,.027,.1]),v(b,c,se(0,-k/2+.002,.068),[H*.67,.021,.055],[0,fe,0]),X(a,[0,k/2+.017,.014],[H+.065,.025,.033]);for(let te of[-1,1])v(b,f,se(te*H*.5,k*.42,.059),[.0028,.0028,.0018],[0,fe,0])}J(-.355,.397,.472),J(.355,.397,.472),J(0,.918,.472,0,.135,.192),J(.28,.397,-.472,Math.PI),J(-.28,.397,-.472,Math.PI),J(0,.918,-.472,Math.PI,.135,.192),J(.572,.397,0,Math.PI/2,.235,.257),J(-.572,.397,0,-Math.PI/2,.235,.257),Dd({add:v,roundBox:M,sphere:b,timber:o,trim:a,shadow:l,snow:c,red:u,brass:f}),v(_,l,[0,.305,.473],[.284,.52,.034]);let W=new nn;W.moveTo(-.118,0),W.lineTo(-.118,.375),W.quadraticCurveTo(-.118,.49,0,.49),W.quadraticCurveTo(.118,.49,.118,.375),W.lineTo(.118,0),W.closePath();let j=new Fn(W,{depth:.026,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.006,bevelThickness:.004});v(j,o,[0,.065,.498]),j.dispose();for(let Y=-2;Y<=2;Y++)v(_,l,[Y*.041,.258,.529],[.003,.37,.004]);for(let Y of[.16,.4])v(_,f,[-.083,Y,.536],[.054,.012,.007]);v(b,f,[.078,.29,.548],[.012,.012,.015]),v(M,r,[0,.055,.58],[.36,.1,.23]),v(M,r,[0,.014,.69],[.44,.048,.24]),v(b,c,[-.132,.107,.62],[.1,.018,.1]),v(b,c,[.135,.062,.73],[.12,.025,.11]);let K=Math.atan2(.51,.66);for(let Y of[-1,1])v(_,o,[Y*.33,.925,0],[.845,.061,1.12],[0,0,-Y*K]);function he(Y){let fe=[],H=[];for(let ie=0;ie<2;ie++)for(let pe=0;pe<=22;pe++){let le=pe/22;for(let Me=0;Me<=34;Me++){let ve=(Me/34-.5)*1.155,We=.701+Math.sin(ve*19.2+.7)*.01+Math.sin(ve*37.7-1.3)*.006,He=le*We,Xe=ve+Math.sign(ve)*Math.pow(Math.abs(ve)/.578,9)*(.011+Math.sin(He*26.3)*.011+Math.sin(He*48.1+1)*.006),N=Math.sin(Xe*12.1+He*11.3)*.011+Math.sin(Xe*23.7-He*19.1)*.006+Math.cos(Xe*6.1+He*27.2)*.007,_t=Math.pow(le,16)*(.027+Math.sin(Xe*24.6+1.2)*.011),nt=Math.pow(Math.abs(ve)/.578,16)*.013,Ze=ie?.021:.101+N-_t-nt,_e=1.184-He*.774+Ze;fe.push(Y*He,_e,Xe)}}let k=35,se=23*k,X=(ie,pe,le,Me,ve=!1)=>H.push(...ve?[ie,le,pe,ie,Me,le]:[ie,pe,le,ie,le,Me]);for(let ie=0;ie<22;ie++)for(let pe=0;pe<34;pe++){let le=ie*k+pe;X(le,le+1,le+k+1,le+k,Y<0),X(le+se,le+k+se,le+k+1+se,le+1+se,Y<0)}for(let ie=0;ie<22;ie++){let pe=ie*k;X(pe,pe+k,pe+k+se,pe+se,Y<0);let le=pe+34;X(le,le+se,le+k+se,le+k,Y<0)}for(let ie=0;ie<34;ie++){X(ie,ie+se,ie+se+1,ie+1,Y<0);let pe=22*k+ie;X(pe,pe+1,pe+1+se,pe+se,Y<0)}let te=new Ye;te.setAttribute("position",new Ee(fe,3)),te.setAttribute("uv",new Ee(new Float32Array(fe.length/3*2),2)),te.setIndex(H),te.computeVertexNormals(),v(te,c,[0,0,0]),te.dispose()}he(-1),he(1);for(let Y of[-1,1]){for(let q=0;q<11;q++){let ee=-.54+n()*1.08,fe=.023+Math.pow(n(),1.4)*.066;v(y,h,[Y*(.696+n()*.008),.664-fe/2,ee],[.004+n()*.004,fe,.004+n()*.003],[0,0,Math.PI])}for(let q=0;q<5;q++){let ee=-.45+q*.225;v(_,o,[Y*.59,.698,ee],[.16,.044,.033],[0,0,-Y*K])}}for(let Y of[-.577,.577])for(let q of[-1,1])v(_,a,[q*.333,.93,Y-Math.sign(Y)*.027],[.86,.032,.025],[0,0,-q*K]),v(_,o,[q*.333,.912,Y-Math.sign(Y)*.016],[.85,.012,.023],[0,0,-q*K]);v(_,l,[.305,1.365,-.21],[.17,.018,.16]),v(M,r,[.305,1.35,-.21],[.245,.055,.249]),v(b,c,[.299,1.399,-.215],[.145,.051,.143]);for(let Y=0;Y<5;Y++){let q=n()*Math.PI*2;v(b,c,[.305+Math.cos(q)*.103,1.383+n()*.013,-.21+Math.sin(q)*.105],[.032+n()*.015,.022+n()*.017,.031+n()*.015])}let Pe=new sn(.086,.02,5,22);v(Pe,d,[0,.611,.542]),Pe.dispose();for(let Y=0;Y<23;Y++){let q=Y/23*Math.PI*2;v(b,d,[Math.cos(q)*.086,.611+Math.sin(q)*.086,.548],[.02,.027,.019],[0,0,-q]),Y%4===0&&v(b,u,[Math.cos(q)*.085,.611+Math.sin(q)*.085,.57],[.008,.008,.008])}for(let Y of[-1,1]){let q=new sn(.022,.008,5,12);v(q,u,[Y*.024,.687,.58],[1.18,.69,.55],[0,0,Y*.4]),q.dispose(),v(_,u,[Y*.016,.652,.58],[.014,.048,.008],[0,0,Y*.35])}v(b,u,[0,.683,.584],[.013,.012,.009]),v(_,f,[-.178,.542,.525],[.014,.079,.019]),v(_,f,[-.178,.577,.562],[.014,.012,.085]),v(_,p,[-.178,.52,.589],[.04,.06,.037]),v(y,f,[-.178,.566,.589],[.037,.026,.032],[0,Math.PI/4,0]);for(let Y of[-.202,-.154])for(let q of[.567,.611])v(_,f,[Y,.521,q],[.005,.072,.005]);v(_,f,[-.178,.484,.589],[.057,.011,.054]);for(let Y=0;Y<23;Y++){let q=Y/23*Math.PI*2,ee=Math.cos(q)*.565,fe=Math.sin(q)*.48;fe>.25&&Math.abs(ee)<.26||v(b,c,[ee,.055,fe],[.065+n()*.045,.05+n()*.032,.07+n()*.025])}for(let[Y,q]of S){let ee=Pn(q,!1),fe=new Fe(ee,Y);fe.castShadow=Y!==p,fe.receiveShadow=!0,fe.name=Y===p?"Cottage warm windows":"Cottage details",e.add(fe),q.forEach(H=>H.dispose())}M.dispose(),_.dispose(),b.dispose(),y.dispose();let V=new ui("#ffae5a",.65,1.58,2);V.name="Cottage window glow",V.position.set(-.255,.425,.85),e.add(V);let ae=0,ge=0;return{group:e,light:V,activate(){ge=ge>.5?0:1},update(Y,q=1/60){ae=ye.damp(ae,ge,2.4,q),p.emissiveIntensity=m+ae*1.15+Math.sin(Y*2.1)*.025,x.emissiveIntensity=g+ae*.95,V.intensity=.65+ae*.6}}}function Ud(){let i=new je;i.name="Carved walnut pedestal";let e=l_(),t=new rn({color:6439213,map:e.colour,bumpMap:e.finish,bumpScale:.006,roughness:.62,roughnessMap:e.finish,metalness:0,clearcoat:.28,clearcoatRoughness:.26,envMapIntensity:.78}),n=new Be({color:7885368,roughness:.56,metalness:.32,envMapIntensity:.67,vertexColors:!0}),s=new Be({color:8545352,roughness:.46,metalness:.69,envMapIntensity:.65}),r=new Be({color:12687979,roughness:.38,metalness:.69,envMapIntensity:.91,vertexColors:!0});for(let _ of[n,r])_.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`
        #include <common>
        attribute float reliefWear;
        varying float vReliefWear;
      `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vReliefWear = reliefWear;
      `),M.fragmentShader=M.fragmentShader.replace("#include <common>",`
        #include <common>
        varying float vReliefWear;
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor = mix(.69, .25, vReliefWear);
      `)},_.customProgramCacheKey=()=>"rubbed-antique-relief-v1";let o=new Be({color:2496527,roughness:.7}),a=new Be({color:14872058,roughness:.91}),l=[[0,.042],[1.47,.042],[1.61,.05],[1.7,.073],[1.765,.11],[1.78,.14],[1.773,.168],[1.742,.19],[1.69,.205],[1.67,.224],[1.64,.235],[1.615,.253],[1.575,.3],[1.555,.355],[1.555,.405],[1.57,.456],[1.6,.494],[1.64,.514],[1.67,.535],[1.68,.558],[1.677,.58],[1.657,.6],[1.625,.616],[1.602,.627],[1.604,.642],[1.59,.66],[1.54,.672],[0,.672]].map(([_,M])=>new oe(_,M)),c=new Fe(new Ji(l,144),t);c.name="Turned solid walnut",c.castShadow=!0,c.receiveShadow=!0,i.add(c);for(let[_,M,b]of[[1.77,.145,.009],[1.686,.218,.009],[1.61,.276,.008],[1.625,.5,.008],[1.676,.559,.011],[1.602,.645,.008]]){let y=new Fe(new sn(_,b,8,144),s);y.rotation.x=Math.PI/2,y.position.y=M,i.add(y)}for(let[_,M]of[[1.635,.247],[1.612,.506]]){let b=new Fe(new sn(_,.012,8,128),o);b.rotation.x=Math.PI/2,b.position.y=M,i.add(b)}let h=[],f=[],d=13;for(let _=0;_<d;_++){let M=Math.sin(_*2.17+.7),b=_/d*Math.PI*2+M*.003,y=s_(M),v=1.53+Math.cos(_*1.87)*.035,R=.97+Math.sin(_*1.61)*.025;for(let A of y.raised)h.push(Nd(A,b,v,R,M,!1));for(let A of y.ridges)f.push(Nd(A,b,v,R,M,!0))}let u=new Fe(Pn(h,!1),n),p=new Fe(Pn(f,!1),r);u.name="Thirteen curved acanthus and volute relief panels",p.name="Softly worn edges of the carved scrollwork",u.castShadow=!0,u.receiveShadow=!0,i.add(u,p),[...h,...f].forEach(_=>_.dispose());let x=new kt(.11,.12,.035,20);for(let _=0;_<4;_++){let M=Math.PI/4+_*Math.PI/2,b=new Fe(x,o);b.position.set(Math.cos(M)*1.12,.026,Math.sin(M)*1.12),i.add(b)}let m=781,g=()=>(m=Math.imul(m,1664525)+1013904223>>>0,m/4294967296),S=new zt(new Lt(1,8,5),a,240),w=new mt;for(let _=0;_<S.count;_++){let M=g()*Math.PI*2,b=1.57+g()*.058,y=.004+Math.pow(g(),1.8)*.017;w.position.set(Math.sin(M)*b,.658+g()*.016,Math.cos(M)*b),w.scale.set(y*(1+g()),y*.38,y),w.updateMatrix(),S.setMatrixAt(_,w.matrix)}return S.instanceMatrix.needsUpdate=!0,S.name="Snow caught in upper moulding",i.add(S),i}function s_(i=0){let e=[],t=[],n=(r,o,a)=>{let l=new It(r.map(([c,h,f=.022])=>new L(c,h,f)));a.push(new en(l,20,o,5,!1))},s=(r,o,a,l)=>{e.push(a_(r,o,a,l));let c=(r[0]+o[0])/2+l,h=(r[1]+o[1])/2;n([[r[0]*.78+o[0]*.22,r[1]*.78+o[1]*.22,.045],[c,h,.065],[r[0]*.19+o[0]*.81,r[1]*.19+o[1]*.81,.047]],.0017,t)};for(let r of[-1,1]){let o=1+r*(.035+i*.025),a=[[0,-.091,.022],[r*.065,-.089,.028],[r*.153,-.061,.035],[r*.211,-.003,.043],[r*.21,.065,.047],[r*.167,.099,.052],[r*.125,.08,.057],[r*.12,.037,.063],[r*.149,.017,.069],[r*.176,.035,.073],[r*.165,.059,.073],[r*.15,.05,.069]].map(([l,c,h])=>[l*o,c,h]);e.push(r_(a)),n([[r*.07*o,-.09,.039],[r*.18*o,-.038,.051],[r*.218*o,.03,.064],[r*.187*o,.087,.068],[r*.142*o,.085,.072]],.0022,t),s([r*.012,-.082],[r*(.077+i*.006),.102],.036,r*.026),s([r*.058,-.076],[r*.12,.031],.031,-r*.014),s([r*.157,-.049],[r*.235,.038],.03,r*.018),s([r*.07,-.075],[r*.204,-.098],.024,r*.012),s([r*.197,.025],[r*.233,.104],.022,-r*.014)}return s([0,-.092],[.008+i*.006,.116],.031,-.012),{raised:e,ridges:t}}function r_(i){let e=new It(i.map(l=>new L(...l))),t=[],n=[],s=[],r=48,o=12;for(let l=0;l<=r;l++){let c=l/r,h=e.getPoint(c),f=e.getTangent(c),d=new oe(-f.y,f.x).normalize(),u=(.009+Math.sin(c*Math.PI*.94)*.007)*(1-Math.pow(c,6)*.72);for(let p=0;p<=o;p++){let x=p/o*Math.PI*2,m=1+.1*Math.cos(x*3)*Math.sin(c*Math.PI);if(t.push(h.x+d.x*Math.cos(x)*u,h.y+d.y*Math.cos(x)*u,h.z+Math.sin(x)*u*.83*m),n.push(p/o,c),l<r&&p<o){let g=l*(o+1)+p,S=g+o+1;s.push(g,g+1,S,g+1,S+1,S)}}}let a=new Ye;return a.setAttribute("position",new Ee(t,3)),a.setAttribute("uv",new Ee(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function Nd(i,e,t,n,s,r){let o=i.attributes.position,a=new Float32Array(o.count*3),l=new Float32Array(o.count);for(let c=0;c<o.count;c++){let h=o.getX(c),f=o.getZ(c),d=.375+o.getY(c)*n,u=e+h*t/1.565,p=o_(d)+f*1.14+.002;o.setXYZ(c,Math.sin(u)*p,d,Math.cos(u)*p);let x=ye.smoothstep(f,.018,.073),m=.74+s*.032+Math.sin(h*58+d*71)*.025,g=r?.86+s*.04:m+x*.33;a.set([g,g*(.955+.035*x),g*(.91+.055*x)],c*3),l[c]=ye.clamp(.1+x*.8+s*.035,0,1)}return i.setAttribute("color",new pt(a,3)),i.setAttribute("reliefWear",new pt(l,1)),i.computeVertexNormals(),i}function o_(i){let e=[[.235,1.64],[.253,1.615],[.3,1.575],[.355,1.555],[.405,1.555],[.456,1.57],[.494,1.6],[.514,1.64]];if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<=e[t][0]){let n=e[t-1],s=e[t];return ye.lerp(n[1],s[1],(i-n[0])/(s[0]-n[0]))}return e.at(-1)[1]}function a_(i,e,t,n){let s=[],r=[],o=[],c=e[0]-i[0],h=e[1]-i[1],f=Math.hypot(c,h),d=-h/f,u=c/f;for(let g=0;g<2;g++)for(let S=0;S<=18;S++){let w=S/18,_=Math.pow(Math.sin(Math.PI*w),.72);for(let M=0;M<=10;M++){let b=M/10*2-1,y=1+.16*Math.sin(w*Math.PI*9)-.045*Math.cos(w*Math.PI*15),v=i[0]+c*w+Math.sin(Math.PI*w)*n+d*b*t*_*y,R=i[1]+h*w+u*b*t*_*y,A=.032*Math.pow(1-Math.abs(b),.78),E=.0032*Math.sin(w*Math.PI*10-Math.abs(b)*2.7)*Math.sin(Math.abs(b)*Math.PI)*_,D=.014+(g===0?_*(.022+A)+E+Math.pow(w,6)*.013:0);s.push(v,R,D),r.push(M/10,w)}}let p=11,x=19*p;for(let g=0;g<18;g++){for(let S=0;S<10;S++){let w=g*p+S,_=w+p;o.push(w,_,w+1,_,_+1,w+1),o.push(w+x,w+1+x,_+x,_+x,w+1+x,_+1+x)}for(let S of[0,10]){let w=g*p+S,_=w+p;o.push(w,w+x,_,_,w+x,_+x)}}let m=new Ye;return m.setAttribute("position",new Ee(s,3)),m.setAttribute("uv",new Ee(r,2)),m.setIndex(o),m.computeVertexNormals(),m}function l_(){let t=new Uint8Array(1048576),n=new Uint8Array(t.length);for(let o=0;o<256;o++)for(let a=0;a<1024;a++){let l=a/1024*Math.PI*2,c=o/256,h=Math.sin(l*3+c*5)*1.7+Math.sin(l*7-c*3)*.4,f=Math.sin(l*2+Math.sin(c*7))*.035,d=Math.sin(c*132+h)*.045,u=Math.sin(c*510+h*5+Math.sin(l*2)*3)*.02,p=Math.pow(Math.max(0,Math.sin(c*710+h*6)),16)*Math.pow(Math.max(0,Math.sin(l*37+Math.sin(c*16))),5),x=Math.sin(a*127.1+o*311.7)*43758.5453,m=x-Math.floor(x),g=.81+f+d+u-p*.08+m*.024,S=(o*1024+a)*4;t[S]=Math.min(255,225*g),t[S+1]=Math.min(255,191*g),t[S+2]=Math.min(255,156*g),t[S+3]=255,n[S]=255*(.53+u*1.2-p*.2+m*.025),n[S+1]=255*(.8+f+d*1.3+p*.11),n[S+2]=255,n[S+3]=255}let s=o=>{let a=new Yt(o,1024,256,Zt);return a.wrapS=a.wrapT=xn,a.needsUpdate=!0,a.minFilter=Gt,a.magFilter=xt,a.generateMipmaps=!0,a.anisotropy=4,a},r=s(t);return r.colorSpace=Bt,{colour:r,finish:s(n)}}function Od(i,e){let t=new je;t.name="Spruce swag on the last fence bay";let n=gt(2983),s=_=>{let M=i.clone().lerp(e,_),b=4*_*(1-_);return M.y+=.181-.111*b,M.z+=.045+.022*b,M},r=[],o=[],a=[],l=new we(1984822),c=new we(6521953),h=new Be({color:7426361,roughness:.9}),f=new It(Array.from({length:12},(_,M)=>s(M/11)));a.push(new en(f,20,.006,6,!1));for(let _=0;_<25;_++){let M=.035+_/26,b=s(M),y=_*2.4+.3*Math.sin(M*11),v=(.031+n()*.022)*(.65+.35*Math.sin(M*Math.PI)),R=new L(-.028-.01*n(),Math.sin(y)*v-.008,Math.cos(y)*v),A=b.clone().add(R);a.push(new en(new Us(b,A),1,.0017,4,!1));let E=R.clone().normalize(),D=E.clone().cross(new L(0,1,0)).normalize(),B=D.clone().cross(E);for(let P=0;P<19;P++){let F=(P+.4)/20,G=P*2.4+y,O=b.clone().lerp(A,F),J=D.clone().multiplyScalar(Math.cos(G)).addScaledVector(B,Math.sin(G)),W=(.016+.013*n())*(1-.48*F),j=O.clone().addScaledVector(E,W*.3).addScaledVector(J,W*.45),K=O.clone().addScaledVector(E,W*.8).addScaledVector(J,W),he=J.clone().cross(E).normalize().multiplyScalar(.0039),Pe=j.clone().sub(he),V=j.clone().add(he),ae=l.clone().lerp(c,.24+.43*n());for(let[ge,Y]of[[O,l],[Pe,ae],[K,c],[O,l],[K,c],[V,ae]])r.push(ge.x,ge.y,ge.z),o.push(Y.r,Y.g,Y.b)}}let d=new Ye;d.setAttribute("position",new Ee(r,3)),d.setAttribute("color",new Ee(o,3)),d.computeVertexNormals();let u=new Fe(d,new Be({vertexColors:!0,side:Ut,roughness:.74})),p=new Fe(Pn(a),h);a.forEach(_=>_.dispose()),t.add(u,p);let x=new zt(new Lt(1,12,9),new Be({color:10167860,roughness:.42}),5),m=new mt;[[.25,.014,.01],[.31,-.001,.013],[.6,.005,.011],[.69,.014,.013],[.73,-.006,.01]].forEach(([_,M,b],y)=>{m.position.copy(s(_)),m.position.y+=M,m.position.z+=.023+y%2*.009,m.scale.set(b,b*1.06,b),m.updateMatrix(),x.setMatrixAt(y,m.matrix)}),t.add(x);let g=new rn({color:8593720,roughness:.67,sheen:.64,sheenColor:11097441,sheenRoughness:.71,side:Ut}),S=s(.025),w=new Fe(new sn(.043,.0045,6,28),g);w.rotation.x=Math.PI/2-.12,w.position.copy(i),w.position.y+=.18,t.add(w);for(let[_,M,b]of[[-.027,.124,.88],[.032,.081,-.78]]){let y=[],v=[];for(let A=0;A<=14;A++){let E=A/14,D=S.x+_*Math.sin(E*2.24),B=S.y-M*E,P=S.z+.012+.014*Math.sin(E*2.8),F=.12+b*E,G=.0084+.002*E;if(y.push(D-G*Math.cos(F),B,P-G*Math.sin(F),D+G*Math.cos(F),B-(A===14?.009:0),P+G*Math.sin(F)),A<14){let O=A*2;v.push(O,O+2,O+1,O+1,O+2,O+3)}}let R=new Ye;R.setAttribute("position",new Ee(y,3)),R.setIndex(v),R.computeVertexNormals(),t.add(new Fe(R,g))}return t.children.forEach(_=>{_.castShadow=_.receiveShadow=!0}),t}var c_=[[-.33,-.23,.52,.43,.073,-.35],[-1.01,-.49,.31,.43,.052,-.48],[.22,-1.02,.73,.22,.078,.1],[1.1,-.47,.28,.48,.06,-.32],[-.88,.7,.26,.48,.057,.25],[-.65,1.17,.77,.13,.079,-.1],[.04,1.37,.6,.12,.052,-.14],[1.05,.84,.19,.36,.06,.26]],Di=i=>(i=ye.clamp(i,0,1),i*i*(3-2*i)),Mn=i=>Math.exp(-i*i),qc=i=>{let e=i*i;return Math.exp(-e*e*e)},Jc=i=>.74+Math.sin(i*.6)*.12;function Yc(i,e){let t=Math.floor(i),n=Math.floor(e),s=Di(i-t),r=Di(e-n);function o(a,l){let c=Math.imul(a,374761393)+Math.imul(l,668265263);return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/4294967296}return ye.lerp(ye.lerp(o(t,n),o(t+1,n),s),ye.lerp(o(t,n+1),o(t+1,n+1),s),r)}function h_(i,e){let t=4.2*i+1.5*e,n=8.7*e-2.2*i,s=Yc(t+Math.sin(n*.51)*.56,n+Math.sin(t*.85)*.42),r=Yc(2.2*t+17.4,2.1*n-5.2);return(s-.48)*.078+(r-.48)*.023}function Zc(i){let e=ye.clamp((i-.84)/.61,0,1);return .66-.19*e+Math.sin(e*Math.PI)*.026}function u_(i){return Di((i-.77)/.16)*(1-Di((i-1.42)/.13))}function Vt(i,e){let t=Math.hypot(i,e),n=Math.atan2(e,i),s=.9+.045*Math.sin(i*3.7+e*2.2)+.029*Math.cos(e*4.4-i*1.8)+.0022*Math.sin(i*17+e*8)*Math.cos(e*14-i*5);for(let[p,x,m,g,S,w]of c_){let _=i-p,M=e-x,b=Math.cos(w),y=Math.sin(w),v=(_*b+M*y)/m,R=(-_*y+M*b)/g;s+=S*Math.exp(-v*v-R*R)}let r=i-.83,o=e-.3,a=(r*.955336+o*.29552)/.91,l=(-r*.29552+o*.955336)/.91;s+=.064*Mn((Math.abs(a)-.57)/.13)*qc((l+.02)/.63),s+=.047*Mn((l+.49)/.15)*qc(a/.63),s+=.038*Mn((l-.53)/.13)*qc(a/.6)*(1-Mn(a/.19));let c=Di((i+1.28)/.18)*(1-Di((i-.09)/.18)),h=Jc((i+1.16)/.31);s+=.043*Mn((e-h)/.115)*c;let f=i-Zc(e),d=u_(e);s+=d*(.034*Mn((Math.abs(f)-.148)/.062)-.024*Mn(f/.105));for(let p=0;p<5;p++){let x=.94+p*.099,m=Zc(x)+(p%2?-.037:.033);s-=.0075*Mn((i-m)/.029)*Mn((e-x)/.047)}let u=.865+.024*Math.sin(n*3+.7)+.012*Math.cos(n*7-.5)+.006*Math.sin(n*13+.8);return s=ye.lerp(s,u,Di((t-1.27)/.3)),s+=h_(i,e)*(1-.58*d*Mn(f/.103)),s-Math.max(0,t-1.6)**2*1.5}function Bd(i){return 1.53+.016*Math.sin(i*3+.3)+.01*Math.cos(i*7-.8)+.005*Math.sin(i*11+.6)+.003*Math.sin(i*17-1.1)+.017*(Yc(Math.cos(i)*15,Math.sin(i)*15)-.5)}function d_(i,e,t,n){let s=ye.clamp(Math.round((i+1.16)/.31),0,4),r=-1.16+s*.31,o=Jc(s),a=Mn((i-r)/.103)*Mn((e-o)/.115),l=i-.83,c=e-.3,h=Math.abs(l*.955336+c*.29552),f=Math.abs(-l*.29552+c*.955336),d=Mn(Math.max(0,h-.49)/.15)*Mn(Math.max(0,f-.42)/.135),u=.086,p=(Vt(i-u,e)+Vt(i+u,e)+Vt(i,e-u)+Vt(i,e+u))*.25,x=ye.clamp((p-t)*16,0,1),m=1-Di((n+.08)/.83);return Math.min(.9,.54*a+.42*d+.76*x+.33*m)}function f_(){let t=[0,Vt(0,0),0],n=[.5,.5],s=[],r=(u,p,x)=>{t.push(u,p,x),n.push(u/3.2+.5,x/3.2+.5)};for(let u=1;u<=64;u++)for(let p=0;p<160;p++){let x=p/160*Math.PI*2,m=u/64*Bd(x),g=Math.cos(x)*m,S=Math.sin(x)*m;r(g,Vt(g,S),S)}for(let u=0;u<160;u++)s.push(0,1+(u+1)%160,1+u);let o=(u,p)=>{for(let x=0;x<160;x++){let m=u+x,g=u+(x+1)%160,S=p+x,w=p+(x+1)%160;s.push(m,g,S,g,w,S)}};for(let u=1;u<64;u++)o(1+(u-1)*160,1+u*160);let a=[[.014,.02],[.028,.1],[.029,.25],[.018,.48],[-.004,.72],[-.037,.92],[-.064,1]],l=10081;for(let[u,p]of a){let x=t.length/3;for(let m=0;m<160;m++){let g=m/160*Math.PI*2,S=Bd(g),w=Math.cos(g)*S,_=Math.sin(g)*S,M=ye.lerp(Vt(w,_),.674,p),b=Math.sqrt(2.112**2-(M-2.15)**2),y=Math.min(S+u,b);r(Math.cos(g)*y,M,Math.sin(g)*y)}o(l,x),l=x}let c=t.length/3;r(0,.674,0);for(let u=0;u<160;u++)s.push(c,l+u,l+(u+1)%160);let h=new Ye;h.setAttribute("position",new Ee(t,3)),h.setAttribute("uv",new Ee(n,2)),h.setIndex(s),h.computeVertexNormals();let f=[],d=h.attributes.normal;for(let u=0;u<d.count;u++){let p=t[u*3],x=t[u*3+1],m=t[u*3+2],g=d_(p,m,x,d.getY(u));f.push(1-.59*g,1-.44*g,1-.23*g)}return h.setAttribute("color",new Ee(f,3)),h}function p_(){let i=new Lt(1,20,12),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),o=Math.sin(n*5+r*7)*.045+Math.cos(r*5-n*4)*.025;e.setXYZ(t,n*(1+o),Math.max(-.16,s*(.91+o)+n*.09),r*(1-o))}return i.computeVertexNormals(),i}function m_(i,e,t){let n=[],s=[],r=[],l=e.clone().sub(i).normalize(),c=new L().crossVectors(l,new L(0,1,0)).normalize(),h=new L().crossVectors(c,l).normalize(),f=new L,d=new L;for(let p=0;p<=24;p++){let x=p/24,m=Math.pow(Math.max(0,Math.sin(x*Math.PI)),.24);f.lerpVectors(i,e,x),f.y+=.027;let g=(.031+Math.sin(x*17+t)*.002)*m;for(let S=0;S<14;S++){let w=S/14*Math.PI*2,_=Math.max(-.002,Math.sin(w)*.015+.006)*m;d.copy(f).addScaledVector(c,Math.cos(w)*g).addScaledVector(h,_),n.push(d.x,d.y,d.z),s.push(x,S/14)}}for(let p=0;p<24;p++)for(let x=0;x<14;x++){let m=p*14+x,g=p*14+(x+1)%14,S=m+14,w=g+14;r.push(m,S,g,g,S,w)}let u=new Ye;return u.setAttribute("position",new Ee(n,3)),u.setAttribute("uv",new Ee(s,2)),u.setIndex(r),u.computeVertexNormals(),u}function g_(){let i=os(),e=i.onBeforeCompile;return i.vertexColors=!0,i.onBeforeCompile=t=>{e(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float meadowT = clamp((vPowderPosition.z - .84) / .61, 0., 1.);
      float meadowPathX = .66 - .19 * meadowT + sin(meadowT * PI) * .026;
      float meadowPathDistance = (vPowderPosition.x - meadowPathX) / .107;
      float meadowPathMask = exp(-meadowPathDistance * meadowPathDistance)
        * smoothstep(.77,.93,vPowderPosition.z)
        * (1.-smoothstep(1.42,1.55,vPowderPosition.z));
      // Foot traffic compresses powder into a slightly cooler, smoother path.
      // Actual relief comes from the height field, not a painted trail texture.
      diffuseColor.rgb *= mix(vec3(1.),vec3(.931,.951,.968),meadowPathMask*.70);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor,.865,meadowPathMask*.55);
    `)},i.customProgramCacheKey=()=>"meadow-wind-drifts-and-compressed-path-v3",i}function Hd(){let i=new je;i.name="Snow meadow";let e=g_(),t=gt(472),n=new Fe(f_(),e);n.name="Continuous rolling snow with rounded lip",n.receiveShadow=!0,i.add(n);let s=new Ye,r=[];for(let M=0;M<1050;M++){let b=t()*Math.PI*2,y=Math.sqrt(t())*1.48,v=Math.cos(b)*y,R=Math.sin(b)*y;r.push(v,Vt(v,R)+.0025,R)}s.setAttribute("position",new Ee(r,3));let o=new gn(s,new Ds({color:15068657,size:.0028,transparent:!0,opacity:.16,depthWrite:!1}));o.name="Fine powder resting on snow",i.add(o);let a=new Be({color:6441785,roughness:.92}),l=new kt(.024,.029,1,12),c=new kt(.041,.048,.46,14),h=p_(),f=[],d=[],u=[],p=new mt,x=new L(0,1,0),m=new Ot;function g(M,b,y=[1,1,1],v=m){return p.position.copy(b),p.scale.set(...y),p.quaternion.copy(v),p.updateMatrix(),M.clone().applyMatrix4(p.matrix)}for(let M=0;M<5;M++){let b=-1.16+M*.31,y=Jc(M),v=Vt(b,y),R=new L(b,v+.17,y);u.push(R),f.push(g(c,R));let A=new L(b+(t()-.5)*.007,v+.401,y+(t()-.5)*.008);d.push(g(h,A,[.063,.028,.059],new Ot().setFromAxisAngle(x,t()*Math.PI*2)))}for(let M=0;M<4;M++)for(let b of[-.08,.1]){let y=u[M].clone(),v=u[M+1].clone();y.y+=b,v.y+=b;let R=v.clone().sub(y),A=y.clone().add(v).multiplyScalar(.5);f.push(g(l,A,[1,R.length(),1],new Ot().setFromUnitVectors(x,R.normalize()))),d.push(m_(y,v,t()*Math.PI*2))}function S(M,b,y,v){let R=new Fe(Pn(M,!1),b);R.name=y,R.castShadow=v,R.receiveShadow=!0,i.add(R),M.forEach(A=>A.dispose())}S(f,a,"Weathered log fence",!0),S(d,os(),"Soft snow draped over fence",!0),i.add(Od(u[3],u[4])),c.dispose(),l.dispose(),h.dispose();let w=new Be({color:9212303,roughness:1}),_=new zt(new Lt(1,14,9),w,6);for(let M=0;M<6;M++){let b=.92+M*.087+t()*.013,y=Zc(b)+(t()-.5)*.033;p.position.set(y,Vt(y,b)-.01,b),p.rotation.set(0,t()*.9-.45,0),p.scale.set(.052+t()*.014,.014,.034+t()*.009),p.updateMatrix(),_.setMatrixAt(M,p.matrix)}return _.name="Partly buried stepping stones",_.receiveShadow=!0,i.add(_),i}var v_=(i,e,t)=>new L(i,e,t);function ml(i,e,t,n,s=!1){let r=new It(t.map(o=>v_(...o)),s);i.add(new Fe(new en(r,t.length*5,n,7,s),e))}function pl(i,e,t,n,s,r,o,a,l){let c=new Fe(new ls(t,n,s,2,l),e);return c.position.set(r,o,a),i.add(c),c}function zd(i,e,t,n,s,r,o,a){let l=(o?t:s)/2+r*.7,c=.012,h=n+r*.55,f=-5e-4,d=[[-l+c,h],[l-c,h],[l,h-c],[l,f+c],[l-c,f],[-l+c,f],[-l,f+c],[-l,h-c]];ml(i,e,d.map(([u,p])=>o?[u,p,a]:[a,p,u]),r,!0)}function x_(i,e,t,n,s,r){let o=-t*.13,a=s*.045;zd(i,e,t,n,s,r,!0,a),zd(i,e,t,n,s,r,!1,o);let l=new je;l.position.set(o,n+r*1.8,a),l.rotation.y=-.25,i.add(l);for(let c of[-1,1]){let h=t*(c>0?.25:.19);ml(l,e,[[0,.001,0],[c*h*.46,h*.32,-h*.27],[c*h,h*.32,-h*.17],[c*h*.87,h*.12,h*.11],[c*h*.36,h*.08,h*.14],[0,.004,0]],r*.85)}ml(l,e,[[0,.005,0],[t*.1,.003,s*.13],[t*.19,.002,s*.27]],r*.8),ml(l,e,[[0,.006,0],[-t*.05,.004,s*.17],[-t*.14,.002,s*.36]],r*.8)}function $c({w:i,h:e,d:t,x:n,z:s,yaw:r,paper:o,binding:a,flat:l=!1}){let c=new je;c.position.set(n,Vt(n,s)-.013,s),c.rotation.y=r,pl(c,o,i-.007,e-.007,t-.007,0,e*.49,0,.009);let h=e*.19;return pl(c,o,i,h,t,0,e-h*.5,0,.0055),l?(pl(c,a,i+.002,e+.004,.025,0,e*.5,t*.05,.003),pl(c,a,.033,e+.007,t+.003,-i*.2,e*.5,0,.0035)):x_(c,a,i,e,t,i>.2?.0055:.0036),c}function __(){let i=new Be({color:14660994,roughness:.63,metalness:0});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vToyWood;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vToyWood = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vToyWood;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p = vToyWood;
        float phase = p.y*390. + p.z*74. + 2.*sin(p.x*27.+p.y*11.);
        float grain = .5+.5*cos(phase) * (1.-smoothstep(.55,2.4,fwidth(phase)));
        diffuseColor.rgb *= mix(vec3(.93,.90,.86), vec3(1.04,1.035,1.02), grain);
      `)},i}function oo(i,e,t,n,s,r=0){let o=new Fn(e,{depth:t,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:2,curveSegments:8});o.translate(0,0,r-t/2),i.add(new Fe(o,s))}function y_(i,e,t){let n=new je,s=new nn;s.moveTo(-.099,.2),s.bezierCurveTo(-.107,.243,-.109,.278,-.13,.301),s.quadraticCurveTo(-.172,.282,-.192,.292),s.quadraticCurveTo(-.216,.302,-.204,.319),s.quadraticCurveTo(-.173,.341,-.152,.365),s.lineTo(-.158,.404),s.quadraticCurveTo(-.152,.419,-.137,.4),s.lineTo(-.123,.379),s.lineTo(-.111,.413),s.quadraticCurveTo(-.101,.418,-.101,.387),s.bezierCurveTo(-.066,.369,-.051,.329,-.038,.289),s.quadraticCurveTo(-.017,.256,.02,.266),s.bezierCurveTo(.067,.28,.117,.278,.127,.248),s.quadraticCurveTo(.143,.208,.109,.189),s.bezierCurveTo(.051,.175,-.046,.167,-.099,.2),oo(n,s,.063,.009,i);let r=new nn;r.moveTo(.112,.266),r.bezierCurveTo(.165,.288,.171,.233,.169,.199),r.quadraticCurveTo(.167,.172,.189,.168),r.bezierCurveTo(.154,.146,.136,.172,.141,.204),r.quadraticCurveTo(.144,.239,.115,.243),oo(n,r,.03,.005,e);let o=new nn;o.moveTo(-.111,.373),o.bezierCurveTo(-.058,.369,-.049,.309,-.023,.281),o.lineTo(-.036,.283),o.lineTo(-.034,.272),o.quadraticCurveTo(-.068,.281,-.072,.319),o.quadraticCurveTo(-.085,.35,-.111,.373),oo(n,o,.055,.0035,e);for(let a of[-1,1]){for(let h of[-1,1]){let f=h*.075,d=h*.111,u=new nn;u.moveTo(f-.015,.204),u.lineTo(f+.018,.204),u.lineTo(d+.013,.044),u.lineTo(d-.013,.044),u.closePath(),oo(n,u,.02,.004,i,a*.038)}let l=new nn;l.moveTo(-.222,.073),l.quadraticCurveTo(0,-.005,.222,.073),l.quadraticCurveTo(.231,.075,.225,.056),l.quadraticCurveTo(.005,-.044,-.225,.055),l.quadraticCurveTo(-.233,.065,-.222,.073),oo(n,l,.02,.0035,e,a*.049);let c=new Fe(new Lt(.006,9,6),t);c.scale.z=.5,c.position.set(-.143,.343,a*.041),n.add(c)}for(let a of[-.108,.108]){let l=new Fe(new kt(.007,.007,.116,9),i);l.rotation.x=Math.PI*.5,l.position.set(a,.04,0),n.add(l)}return n}function kd(){let i=new je,e=l=>new Be({color:l,roughness:.77}),t=new rn({color:10762828,roughness:.54,sheen:.7,sheenColor:11889009}),n=new Be({color:2246195,roughness:.89}),s=new Be({color:12884822,metalness:.68,roughness:.36});i.add($c({w:.49,h:.166,d:.204,x:-.45,z:1.21,yaw:-.13,paper:e(7874107),binding:t,flat:!0})),i.add($c({w:.233,h:.247,d:.216,x:-.118,z:1.03,yaw:.21,paper:e(15655368),binding:n})),i.add($c({w:.159,h:.133,d:.158,x:-.091,z:1.277,yaw:-.27,paper:e(3364928),binding:s}));let r=y_(__(),e(11501654),e(5325624));r.position.set(-.655,Vt(-.655,.96)+.003,.96),r.rotation.y=-.4,i.add(r),i.updateMatrixWorld();let o=new Map,a=new je;a.name="Christmas parcels and a carved rocking horse",i.traverse(l=>{if(!l.isMesh)return;let c=l.geometry;c.index&&(c=l.geometry.toNonIndexed(),l.geometry.dispose()),c.applyMatrix4(l.matrixWorld),o.has(l.material)||o.set(l.material,[]),o.get(l.material).push(c)});for(let[l,c]of o){let h=new Fe(Pn(c,!1),l);h.castShadow=h.receiveShadow=!0,c.forEach(f=>f.dispose()),a.add(h)}return a}function Gd(){let i=new je;i.name="Handblown glass";let e=new rn({color:16777215,metalness:0,roughness:.014,transmission:1,thickness:.022,ior:1.51,specularIntensity:.32,clearcoat:0,envMapIntensity:1.08,attenuationColor:16777215,attenuationDistance:1/0,side:Vn,depthWrite:!1}),t=rt.transmission_pars_fragment.replace("return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );","return textureLod( transmissionSamplerMap, fragCoord, lod );");e.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <transmission_pars_fragment>",t)};let n=new Lt(2.12,112,80,0,Math.PI*2,0,Math.acos((.69-2.15)/2.12)),s=new Fe(n,e);s.position.y=2.15,s.renderOrder=4,i.add(s);let r=new tt({transparent:!0,depthWrite:!1,side:Vn,blending:Rn,premultipliedAlpha:!0,vertexShader:`
      varying vec3 vGlassNormal;
      varying vec3 vGlassPosition;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        vGlassPosition=world.xyz;
        vGlassNormal=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*world;
      }
    `,fragmentShader:`
      varying vec3 vGlassNormal;
      varying vec3 vGlassPosition;
      // The narrow second reflection from a thin glass wall is most visible
      // when it crosses the side lights. Its position follows the view ray.
      float reflectedPanel(vec3 ray,vec3 centre,vec2 extent){
        vec3 axis=normalize(centre);
        vec3 across=normalize(cross(axis,vec3(0.,1.,0.)));
        vec3 along=cross(across,axis);
        float forward=dot(ray,axis);
        vec2 q=abs(vec2(dot(ray,across),dot(ray,along)))/max(.01,forward);
        vec2 mask=1.-smoothstep(extent*.59,extent*1.24,q);
        return mask.x*mask.y*step(.01,forward);
      }
      float arc(vec2 normal, vec2 direction, float exponent){
        return pow(max(dot(normal,normalize(direction)),0.),exponent);
      }
      float band(float incidence,float centre,float width){
        float d=(incidence-centre)/width;
        return exp(-d*d);
      }
      // Sample the leaded window by reflected direction. Its reflection moves
      // with the eye and curves on the sphere; the dividers follow that curve.
      float windowReflection(vec3 ray){
        vec3 axis=normalize(vec3(.76,.91,-.13));
        vec3 across=normalize(cross(vec3(0.,1.,0.),axis));
        vec3 up=cross(axis,across);
        float forward=dot(ray,axis);
        vec2 uv=vec2(dot(ray,across),dot(ray,up))
          /(max(forward,.001)*vec2(.53,.33))+.5;
        vec2 border=min(uv,1.-uv);
        vec2 aperture=smoothstep(vec2(-.02),vec2(.16,.19),border);
        vec2 panes=fract(uv*vec2(3.,2.));
        vec2 bars=smoothstep(vec2(.012),vec2(.072),min(panes,1.-panes));
        return aperture.x*aperture.y*mix(.42,1.,bars.x*bars.y)
          *mix(.77,1.2,clamp(uv.y,0.,1.))*step(.001,forward);
      }
      void main(){
        vec3 n=normalize(vGlassNormal);
        vec3 view=normalize(cameraPosition-vGlassPosition);
        float facing=clamp(dot(n,view),0.,1.);
        // The studio lights occupy the XY meridian. Their grazing arcs
        // taper away at its poles, including in a side or overhead view.
        vec2 azimuth=n.xy/max(length(n.xy),.5);
        float crown=arc(azimuth,vec2(-.26,1.),13.);
        float key=arc(azimuth,vec2(-.86,.54),11.);
        float edgeLight=arc(azimuth,vec2(.86,.50),14.);
        float snow=arc(azimuth,vec2(.88,-.50),12.)
          +.73*arc(azimuth,vec2(-.86,-.52),17.);
        float bronze=arc(azimuth,vec2(-.92,-.37),27.)
          +.38*arc(azimuth,vec2(.71,-.70),32.);
        // At grazing incidence the front and inner wall resolve separately.
        // The snow reflection fans out as the cut foot approaches the base.
        float fresnel=pow(1.-facing,5.);
        float outer=band(facing,.068,.082);
        float inside=band(facing,.20+.028*n.y,.046);
        float slope=band(facing,.305+.045*n.x,.077);
        float silver=(.042+.97*crown+1.26*key+.72*edgeLight+1.0*snow)*outer
          +(.25*crown+.13*edgeLight+.41*snow)*inside
          +(.066*crown+.12*snow)*slope;
        float amber=bronze*(.36*inside+.43*band(facing,.29,.055)+.11*slope);
        vec3 ray=reflect(-view,n);
        float keyPanel=reflectedPanel(ray,vec3(-3.7,4.8,-4.3),vec2(.092,.34));
        float rightPanel=reflectedPanel(ray,vec3(4.,2.,-3.),vec2(.050,.38));
        float pane=windowReflection(ray)*.13;
        vec3 radiance=vec3(.75,1.03,1.48)*silver
          +vec3(1.10,.57,.24)*amber
          +vec3(.82,1.04,1.35)*(.30*keyPanel+.18*rightPanel)*pow(1.-facing,1.15)
          +vec3(.55,.82,1.2)*pane + vec3(.022,.032,.048)*fresnel;
        // The overlay adds reflected radiance but contributes no coverage.
        gl_FragColor=vec4(radiance,0.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),o=new Fe(n,r);o.name="Narrow grazing glass reflections",o.position.y=2.15,o.scale.setScalar(1.0006),o.renderOrder=6,i.add(o);let a=new Fe(new sn(1.537,.023,12,112),e);return a.rotation.x=Math.PI/2,a.position.y=.7,i.add(a),i}function Vd({mobile:i=!1,height:e=810}={}){let t=gt(9517),n=gt(18337),s=i?2600:5200,r=Math.round(s*(i?2.25:2.9)),o=s+r,a=new Float32Array(o*3),l=new Float32Array(o),c=new Float32Array(o),h=new Float32Array(o),f=new Float32Array(o),d=new Float32Array(o),u=new Float32Array(o),p=new Float32Array(o),x=new Float32Array(o),m=v=>v<s?v/s<.65:(v-s)%19<8,g=(v,R,A)=>.48+.27*Math.sin(v*.47+R*.29+A*.37)+.19*Math.sin(v*.23-R*.41+A*.63+1.7),S=(v,R=!1)=>{let A=v*3,E=v<s?t:n,B=(m(v)?18:v<s?11.5:10.2)*Math.sqrt(E()),P,F,G;for(let O=0;O<6;O++){let J=E()*Math.PI*2;if(P=B*Math.cos(J),G=B*Math.sin(J),F=R?.1+E()*13.9:13.6+E()*.5,E()<g(P,F,G))break}a[A]=P,a[A+1]=F,a[A+2]=f[v]=G,u[v]=an(P,G)};for(let v=0;v<o;v++){let R=v<s,A=R?t:n,E=m(v),D=R?v/s>=.98:(v-s)%37===30;l[v]=E?.018+Math.pow(A(),1.7)*.032:D?.02+Math.pow(A(),1.8)*.051:.028+Math.pow(A(),1.65)*.08,c[v]=A()*Math.PI*2;let B=A();h[v]=E?.11+B*.19:.21+B*.33+l[v]*.8,d[v]=.35+A()*.65,p[v]=R?-1:(v-s+.5)/r,x[v]=R||E?19:12,S(v,!0)}let w=new Ye;w.setAttribute("position",new pt(a,3).setUsage(is)),w.setAttribute("aSize",new pt(l,1)),w.setAttribute("aPhase",new pt(c,1)),w.setAttribute("aScatter",new pt(d,1)),w.setAttribute("aFall",new pt(h,1)),w.setAttribute("aReserve",new pt(p,1)),w.setAttribute("aDriftLimit",new pt(x,1)),w.setAttribute("aGround",new pt(u,1).setUsage(is)),w.setDrawRange(0,s);let _=new tt({transparent:!0,depthWrite:!1,uniforms:{uHeight:{value:e},uTime:{value:0},uPixelRatio:{value:1},uWeatherMotion:{value:new L(0,1,0)},uSnowReserve:{value:0},uSceneDepth:{value:null},uFog:{value:null},uViewport:{value:new oe(1,1)},uCameraClip:{value:new oe(.1,90)},uHasAtmosphere:{value:!1},uFogMin:{value:new L(-10,-.7,-13)},uFogMax:{value:new L(10,7,5)},uFogMaxDistance:{value:38}},vertexShader:`
      attribute float aSize, aPhase, aScatter, aGround, aFall, aReserve, aDriftLimit;
      uniform float uHeight, uTime, uPixelRatio, uSnowReserve;
      uniform vec3 uFogMin,uFogMax,uWeatherMotion;
      varying float vAlpha, vFocus, vAngle, vStretch, vLight;
      varying float vStreak;
      varying vec4 vFogSegment;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        float distanceToLens = -p.z;
        vec3 worldPosition=(modelMatrix*vec4(position,1.)).xyz;
        vec3 cameraDelta=worldPosition-cameraPosition;
        float rayDistance=length(cameraDelta);
        vec3 ray=cameraDelta/max(rayDistance,.0001);
        // These bounds match the integrated air volume. Entry/exit distances
        // keep flakes in front of it clear, even when the camera zooms out.
        vec3 raySign=step(vec3(0.),ray)*2.-1.;
        vec3 inverseRay=raySign/max(abs(ray),vec3(.00001));
        vec3 ta=(uFogMin-cameraPosition)*inverseRay;
        vec3 tb=(uFogMax-cameraPosition)*inverseRay;
        vec3 nearT=min(ta,tb), farT=max(ta,tb);
        float entry=max(0.,max(nearT.x,max(nearT.y,nearT.z)));
        float exitT=min(farT.x,min(farT.y,farT.z));
        vFogSegment=vec4(rayDistance,distanceToLens,entry,exitT);
        float focusDepth = -(viewMatrix*vec4(0.,2.1,0.,1.)).z;
        float close = smoothstep(.18,1.4,focusDepth/max(1., distanceToLens)-1.);
        float far = smoothstep(3., 18., distanceToLens-focusDepth);
        vFocus = clamp(.16+close*.84+far*.22,0.,1.);
        float diameter = aSize * uHeight * 1.55 / max(1.5, distanceToLens);
        // Defocused grains remain small soft flecks, rather than bright bokeh
        // discs. The cap is in CSS pixels so retina displays keep this scale.
        vStreak = smoothstep(.37, 2.5, abs(uWeatherMotion.x)) * (1. - .78 * close);
        gl_PointSize = clamp(diameter * (1. + close * 1.80) * (1. + .94 * vStreak),
                            1.6, (26. + 8. * vStreak) * uPixelRatio);
        gl_Position = projectionMatrix * p;
        float floorFade = smoothstep(.16, .62, position.y-aGround);
        // Exterior snow never visibly crosses the glass. The extra margin
        // covers a grain's physical radius and the globe's small pitch range.
        float glassFade = smoothstep(2.28, 2.56, length(position - vec3(0.,2.62,0.)));
        vec3 lightOffset = (position - vec3(-2.,2.2,-2.8))/vec3(5.8,5.1,7.7);
        vLight = .34 + .72*exp(-dot(lightOffset, lightOffset));
        vAlpha = mix(.85,.16,close)*mix(1.,.55,far)*aScatter*floorFade*glassFade;
        vAlpha *= .72 + .34*vLight;
        // Distant grains lose contrast in the same cold air behind the globe.
        vAlpha *= exp(-max(0.,distanceToLens-focusDepth-3.)*.025);
        float upperSky = smoothstep(.045, .21, ray.y);
        vAlpha *= 1. - .46 * far * upperSky;
        vAlpha *= (1.-smoothstep(13.4,14.,position.y))*(1.-smoothstep(16.,19.,length(position.xz)));
        if (aDriftLimit < 19.) {
          float outerEdge = max(abs(position.x), abs(position.z));
          vAlpha *= 1. - smoothstep(aDriftLimit - 1.1, aDriftLimit - .21, outerEdge);
        }
        // Subpixel flakes approach their pixel-area average, avoiding hard
        // one-pixel blinking when camera scale or display density changes.
        vAlpha *= min(1., diameter * diameter / 2.56);
        vAlpha *= smoothstep(.8, 2., distanceToLens);
        vAlpha *= 1. - smoothstep(uSnowReserve - .055, uSnowReserve, aReserve);
        vAngle = aPhase + .38 * sin(uTime * .55 + aPhase);
        if (vStreak > .0001) {
          // Project physical wind onto the image plane. The motion remains
          // coherent when the scene is viewed from either side or from behind.
          vec3 airflow = mat3(viewMatrix) * vec3(uWeatherMotion.x, -aFall * uWeatherMotion.y, uWeatherMotion.z);
          vec2 apparent = airflow.xy + p.xy * airflow.z / max(.5, distanceToLens);
          if (dot(apparent, apparent) > .0001) {
            float difference = atan(-apparent.y, apparent.x) - vAngle;
            vAngle += atan(sin(difference), cos(difference)) * vStreak;
          }
        }
        vStretch = mix(1.1 + .68*abs(sin(aPhase*.73+uTime*.39)),1.08, close);
      }`,fragmentShader:`
      #include <packing>
      uniform sampler2D uSceneDepth, uFog;
      uniform vec2 uViewport, uCameraClip;
      uniform bool uHasAtmosphere;
      uniform float uFogMaxDistance;
      varying float vAlpha, vFocus, vAngle, vStretch, vLight;
      varying float vStreak;
      varying vec4 vFogSegment;
      void main() {
        vec2 p = (gl_PointCoord - .5) * 2.;
        float c = cos(vAngle), s = sin(vAngle);
        p = mat2(c, -s, s, c) * p;
        p *= vec2(mix(vStretch, .92, vStreak), 1. + 1.58 * vStreak);
        float r2 = dot(p, p);
        // Pairs of small soft lobes read as tumbling snow aggregates at
        // middle distances. Defocus integrates them into one softer flake.
        vec2 lobe = p - vec2(.22,-.19), tip = p + vec2(.12,.28);
        float grains = .63*exp(-r2*4.8) + .29*exp(-dot(lobe,lobe)*11.)
          + .32*exp(-dot(tip,tip)*14.);
        float feather = mix(grains,exp(-r2*3.6),vFocus);
        float alpha = feather * (1. - smoothstep(.55, 1., r2)) * vAlpha;
        vec3 airColour = mix(vec3(.43,.57,.75), vec3(.82,.91,1.), vLight);
        if(uHasAtmosphere){
          vec2 screenUv=gl_FragCoord.xy/uViewport;
          float rawDepth=texture2D(uSceneDepth,screenUv).x;
          float sceneZ=-perspectiveDepthToViewZ(rawDepth,uCameraClip.x,uCameraClip.y);
          // Hardware depth already hides snow behind the miniature. This
          // soft transition avoids a cut-out edge as a blurred grain touches
          // the independently rendered environment snow surface.
          float separation=sceneZ-vFogSegment.y;
          alpha*=smoothstep(0.,mix(.055,.16,vFocus),separation);
          float sceneRay=sceneZ*vFogSegment.x/max(.001,vFogSegment.y);
          float fogEnd=min(min(sceneRay,vFogSegment.w),uFogMaxDistance);
          float fogLength=max(0.,fogEnd-vFogSegment.z);
          if(fogLength>.001){
            // Fog alpha stores full-ray transmittance, not opacity. Taking a
            // power approximates the optical depth to this individual flake;
            // it avoids a second ray march for every transparent snow pixel.
            float fraction=clamp((vFogSegment.x-vFogSegment.z)/fogLength,0.,1.);
            float transmittance=pow(clamp(texture2D(uFog,screenUv).a,.001,1.),fraction);
            alpha*=transmittance;
            airColour=mix(airColour,vec3(.56,.69,.85),(1.-transmittance)*.25);
          }
        }
        if (alpha < .003) discard;
        gl_FragColor = vec4(airColour,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),M=new gn(w,_);M.name="Windborne snow — fine, focal and defocused layers",M.frustumCulled=!1;let b=null;M.onBeforeRender=v=>{_.uniforms.uPixelRatio.value=v.getPixelRatio(),v.getDrawingBufferSize(_.uniforms.uViewport.value);let R=v.getRenderTarget();R&&_.uniforms.uViewport.value.set(R.width,R.height),b&&_.uniforms.uCameraClip.value.set(b.near,b.far)};function y(v,R){v.clearUpdateRanges(),v.addUpdateRange(0,R*v.itemSize),v.needsUpdate=!0}return{points:M,get activeCount(){return w.drawRange.count},bindAtmosphere({depthTexture:v=null,fogTexture:R=null,camera:A=null,fogUniforms:E=null}={}){_.uniforms.uSceneDepth.value=v,_.uniforms.uFog.value=R,_.uniforms.uHasAtmosphere.value=!!(v&&R&&A),b=A,E&&(_.uniforms.uFogMin=E.uBoundsMin,_.uniforms.uFogMax=E.uBoundsMax,_.uniforms.uFogMaxDistance=E.uMaxDistance)},update(v,R,A){let E=_.uniforms;E.uTime.value=v;let B=ye.clamp(A?.snow??0,0,1)*1.055;E.uSnowReserve.value=B;let P=s+Math.min(r,Math.ceil(B*r));w.setDrawRange(0,P);let F=A?.gust??0,G=Math.sin(v*.86)*.64+Math.sin(v*1.87+.7)*.36,O=(A?.wind??0)+F*G,J=F*.22*Math.sin(v*.59+.6),W=A?.fallSpeed??1;E.uWeatherMotion.value.set(O,W,J);let j=.096+.1*Math.sin(v*.19)+.035*Math.sin(v*.57);for(let K=0;K<P;K++){let he=K*3,Pe=c[K],V=x[K],ae=Math.sin(v*.47+a[he+1]*.52+f[K]*.19);a[he]+=(j+ae*.16+Math.sin(v*.79+Pe)*.044+O+F*.39*ae)*R,a[he+1]-=h[K]*(1+.14*ae+.075*Math.sin(v*.65+Pe))*R*W,F>0&&(f[K]+=(J+F*.14*Math.sin(v*.93+Pe))*R,f[K]>V&&(f[K]-=V*2),f[K]<-V&&(f[K]+=V*2)),a[he+2]=f[K]+Math.sin(v*.23+Pe)*.2,a[he+1]<.85&&(u[K]=an(a[he],a[he+2])),a[he+1]<u[K]+.12&&S(K),a[he]>V&&(a[he]-=V*2),a[he]<-V&&(a[he]+=V*2)}y(w.attributes.position,P),y(w.attributes.aGround,P)},resize(v){_.uniforms.uHeight.value=v}}}var Kc=new Map,M_=Math.PI*2,Fi=512;function gl(i=0,e=0){let t=(Math.round(Number(i)||0)%4+4)%4,n=Math.min(24,Math.max(0,Number(e)||0));Kc.has(t)||Kc.set(t,S_(t));let s=document.createElement("canvas");s.width=s.height=Fi;let r=s.getContext("2d");r.translate(Fi/2,Fi/2);let o=Kc.get(t);for(let h of o)r.fillStyle=`rgba(142,190,223,${.17*h.light})`,Qc(r,h,2.05);for(let h of o)r.fillStyle=`rgba(214,237,252,${.82*h.light})`,Qc(r,h,1);for(let h of o)r.fillStyle=`rgba(252,254,255,${.87*h.light})`,Qc(r,h,.25,-.22,-.25);let a=s;if(n>0){a=document.createElement("canvas"),a.width=a.height=Fi;let h=a.getContext("2d");h.filter=`blur(${n}px)`,h.globalAlpha=.76,h.drawImage(s,0,0),h.filter=`blur(${n*.52}px)`,h.globalAlpha=.52,h.drawImage(s,0,0),h.filter="none",h.globalAlpha=1}let l=a.getContext("2d").getImageData(0,0,Fi,Fi).data,c=new Yt(new Uint8Array(l.buffer,l.byteOffset,l.byteLength),Fi,Fi,Zt,dn);return c.name=`Dendritic ice ${t+1}, focus ${n}`,c.colorSpace=Bt,c.minFilter=Gt,c.magFilter=xt,c.wrapS=c.wrapT=Ln,c.flipY=!0,c.generateMipmaps=!0,c.needsUpdate=!0,c}function S_(i){let t=[{radius:216,width:8.4,rows:[.22,.43,.65,.86],lengths:[.16,.34,.3,.13],fork:.28},{radius:207,width:7.2,rows:[.28,.52,.77],lengths:[.15,.36,.17],fork:.31},{radius:214,width:8.8,rows:[.26,.52,.72,.91],lengths:[.18,.37,.25,.078],fork:.35},{radius:210,width:7,rows:[.36,.65,.84],lengths:[.28,.32,.14],fork:.22}][i],n=(1831565813^(i+1)*9721)>>>0,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=(a,l)=>a+(l-a)*s(),o=[];for(let a=0;a<6;a++){let l=a*M_/6+r(-.016,.016),c=t.radius*r(.91,1.035),h=r(-1.35,1.35),f=p=>({x:p.x*Math.cos(l)+p.y*Math.sin(l),y:p.x*Math.sin(l)-p.y*Math.cos(l)}),d=(p,x,m,g,S=0,w=1)=>{let _=x.x-p.x,M=x.y-p.y,b=Math.hypot(_,M);if(b<1.8)return null;let y={x:(p.x+x.x)/2-M/b*S,y:(p.y+x.y)/2+_/b*S},v={a:f(p),b:f(x),c:f(y),width:m,tip:g,light:w};return o.push(v),{a:p,b:x,c:y}},u=d({x:0,y:0},{x:0,y:c},t.width*r(.9,1.12),1.25,h,r(.8,1));for(let p=0;p<t.rows.length;p++){let x=t.rows[p]+r(-.018,.018),m=js(u,x);for(let g of[-1,1]){let S=g*(Math.PI/3+r(-.018,.018)),w=c*t.lengths[p]*r(.78,1.13),_=ao(m,S,w),M=t.width*(.66-p/t.rows.length*.17),b=d(m,_,M,.3,r(-.6,.6),r(.83,1));if(!b)continue;let y=p===1&&i===0?[.4,.73]:[.53];for(let v=0;v<y.length;v++){let R=js(b,y[v]+r(-.035,.035)),A=1-y[v],E=w*t.fork*(v?.72:1)*r(.88,1.12);for(let D of[!1,!0]){if(D&&(p+a+i)%3===0)continue;let B=D?g*Math.PI*2/3:0,P=ao(R,B,E*(D?.89:1)),F=d(R,P,M*.49,.17,r(-.3,.3),r(.82,.97));if(F&&p>0&&p<t.rows.length-2&&v===0&&D){let G=js(F,.59),O=ao(G,g*Math.PI/3,Math.min(E*.38,w*A*.22));d(G,O,M*.25,.08,.12,.88)}}}if(i===1&&p>0&&p<t.rows.length-2){let v=js(b,.76);d(v,ao(v,0,w*.15),M*.37,.12,.1,.88)}}}for(let p of[-1,1]){let x=js(u,.095);d(x,ao(x,p*Math.PI/3,c*.065),t.width*.35,.1,.1,.82)}}return o}function js(i,e){let t=1-e;return{x:t*t*i.a.x+2*t*e*i.c.x+e*e*i.b.x,y:t*t*i.a.y+2*t*e*i.c.y+e*e*i.b.y}}function ao(i,e,t){let n=Math.sin(e),s=Math.cos(e),r=t;for(let o of[-1,1]){let a=o*n-.555*s;a>0&&(r=Math.min(r,Math.max(0,(.555*i.y-o*i.x-1.3)/a)))}return{x:i.x+n*r,y:i.y+s*r}}function Qc(i,e,t,n=0,s=0){let r=[],o=[];for(let l=0;l<=9;l++){let c=l/9,h=1-c,f=js(e,c),d=2*(h*(e.c.x-e.a.x)+c*(e.b.x-e.c.x)),u=2*(h*(e.c.y-e.a.y)+c*(e.b.y-e.c.y)),p=Math.max(.001,Math.hypot(d,u)),x=(e.tip+(e.width-e.tip)*Math.pow(1-c,.74))*t/2,m=-u/p*x,g=d/p*x;r.push([f.x+m+n,f.y+g+s]),o.push([f.x-m+n,f.y-g+s])}i.beginPath(),i.moveTo(...r[0]);for(let l=1;l<r.length;l++)i.lineTo(...r[l]);for(let l=o.length-1;l>=0;l--)i.lineTo(...o[l]);i.closePath(),i.fill()}function w_(i,e,t,n){return new tt({uniforms:{uSharp:{value:i},uSoft:{value:e},uNear:{value:Number(t)},uOpacity:{value:1},uSoftness:{value:n}},vertexShader:`
      uniform float uNear, uSoftness;
      varying vec2 vUv;
      varying float vBlur, vLight, vFacing;
      void main() {
        vUv = uv;
        vec4 viewPoint = modelViewMatrix * vec4(position,1.);
        vec4 focusPoint = viewMatrix * vec4(0.,2.1,0.,1.);
        float lensOffset = -focusPoint.z / max(.01,-viewPoint.z) - 1.;
        // As the orbit passes a physical flake, fade before its out-of-focus
        // footprint can fill the lens or straddle the camera's near plane.
        float centreDepth = -modelViewMatrix[3].z;
        float span = length(modelMatrix[0].xyz) * projectionMatrix[1][1]
                   / max(.01, 2.*centreDepth);
        float lensCoverage = (1.-smoothstep(.36,.62,span))*smoothstep(.6,1.5,centreDepth);
        // Finite-aperture focus, relative to the miniature. The far grains
        // are already softened by their small projected footprint.
        // A different circle of confusion for each passing specimen. The old
        // near formula saturated to 1 for virtually every lens-edge crystal,
        // hiding them all in the same broad, very faint blur.
        float nearBlur = .59 + uSoftness*.28
          + .11*smoothstep(.24,.95,lensOffset);
        float defocus = max(uNear,smoothstep(.18,.86,lensOffset));
        vBlur = clamp(mix(.20 + uSoftness,nearBlur,defocus),0.,1.);
        vec3 face = normalize(mat3(modelMatrix)*normal);
        vec3 key = normalize(vec3(-.66,.58,-.49));
        vLight = .53 + .31 * abs(dot(face,key));
        vec3 toLens = normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
        float behindFocus = smoothstep(.4,3.,centreDepth+focusPoint.z);
        vFacing = (.54 + .46*abs(dot(face,toLens))) * lensCoverage
                * (1.-.82*uNear*behindFocus);
        gl_Position = lensCoverage > .0001 ? projectionMatrix*viewPoint : vec4(2.,2.,2.,1.);
      }`,fragmentShader:`
      uniform sampler2D uSharp, uSoft;
      uniform float uOpacity;
      varying vec2 vUv;
      varying float vBlur, vLight, vFacing;
      void main() {
        vec4 sharp = texture2D(uSharp,vUv);
        vec4 soft = texture2D(uSoft,vUv);
        // Mix premultiplied radiance so transparent texels cannot darken
        // the branched silhouette when camera zoom changes the focus.
        float blur = smoothstep(0.,1.,vBlur);
        float coverage = mix(sharp.a,soft.a,blur);
        if (coverage*uOpacity < .002) discard;
        vec3 ice = mix(sharp.rgb*sharp.a,soft.rgb*soft.a,blur) / coverage;
        ice *= mix(vec3(.43,.56,.72),vec3(.81,.90,.98),vLight);
        // Defocus and the lens edge lose the outer barbs first. This keeps
        // passing crystals light and incomplete instead of outlined icons.
        float edge = 1.-smoothstep(.66,.99,length(vUv-.5)*2.);
        gl_FragColor = vec4(clamp(ice,vec3(0.),vec3(1.)),
          clamp(uOpacity*coverage*vLight*vFacing*edge,0.,1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:Ut,forceSinglePass:!0})}function Wd({mobile:i=!1,aspect:e=16/9}={}){let t=new je;t.name="Drifting large ice crystals";let n=gt(67281),s=[],r=[0,1,2,3].map(_=>({sharp:gl(_,2.2),near:gl(_,7+_*.8),soft:gl(_,[17,24,20,14][_])})),o=new Tn(1,1),a=[[-.97,.36,.34,3.85],[-.57,1.04,.19,4.65],[.99,.83,.27,4.05],[.98,-.43,.22,4.4]],l=(_,M,b,y,v,R,A=!1,E=0)=>{let D=v?[.82,.61,.76,.67][R%4]:A?.68:.4,B=r[R%r.length],P=v?[.26,.93,.68,.47][R%4]+n()*.06:n()*.22,F=w_(v?B.near:B.sharp,B.soft,v,P);F.opacity=D*(.8+n()*.2);let G=new Fe(o,F);G.name=v?"Near softly focused snow crystal":"Mid-distance snow crystal",G.frustumCulled=!1,G.renderOrder=v?8:0;let O=(9.55-y)*Math.tan(ye.degToRad(18)),J={mesh:G,x:_,y:M,fraction:b,z:y,near:v,azimuth:E,cos:Math.cos(E),sin:Math.sin(E),phase:n()*Math.PI*2,speed:.023+n()*.022,spin:(n()-.5)*.095,angle:n()*Math.PI*2,halfWidth:1,halfHeight:1,layerHalfHeight:O,flightHalfHeight:1,initialized:!1,opacityInitialized:!1,baseOpacity:F.opacity,fadeIn:1,fadeOut:-1,floorOpacity:1,clearance:10,horizontalDrift:0,windOffset:0,windTurn:0};s.push(J),t.add(G)};a.forEach((_,M)=>l(..._,!0,M)),[[-.69,.56,.055,-3.7],[.78,.29,.065,-3.6],[-.46,.84,.033,-2.8],[.9,-.23,.043,-2.45]].forEach((_,M)=>l(..._,!1,M,!0)),l(-.78,.49,.2,4.25,!0,5,!1,2.38),l(.76,.28,.23,3.92,!0,6,!1,-2.65),i||l(-.66,.84,.18,4.53,!0,7,!1,3.69);function h(_){e=_;let M=Math.max(9.55,8.2/e);for(let b of s){b.halfHeight=(M-b.z)*Math.tan(ye.degToRad(18)),b.halfWidth=b.halfHeight*e,b.initialized||(b.y>0&&(b.y*=b.halfHeight/b.layerHalfHeight),b.flightHalfHeight=b.halfHeight,b.initialized=!0);let y=Math.min(1,Math.max(.44,e));b.mesh.scale.setScalar(b.fraction*b.halfHeight*2*y)}}let f=new L,d=new ct,u=new L(0,2.62,0),p=[-.5,0,.5].flatMap(_=>[-.5,0,.5].map(M=>[_,M]));function x(_){_.updateMatrix();let M=1/0;for(let[b,y]of p)f.set(b,y,0).applyMatrix4(_.matrix),M=Math.min(M,f.y-an(f.x,f.z));return M}function m(_){return d.copy(_.matrix).invert(),f.copy(u).applyMatrix4(d),f.set(ye.clamp(f.x,-.5,.5),ye.clamp(f.y,-.5,.5),0).applyMatrix4(_.matrix),f.distanceTo(u)-2.12}let g=new L,S=new L;function w(_,M,b,y){b&&b.getWorldDirection(g);let v=y?.wind??0,R=y?.gust??0,A=y?.fallSpeed??1;for(let E of s){E.y-=E.speed*A*M,E.horizontalDrift+=Math.sin(_*.18+E.phase)*.0035*M;let D=Math.max(0,v+R*Math.sin(_*1.08+E.phase));E.windOffset+=D*M*(E.near?.23:.36),E.windTurn+=D*M*(.13+.19*Math.cos(E.phase));let B=Math.sin(_*.16+E.phase)*.027+E.horizontalDrift,P=E.near?1:.65+.35*Math.abs(E.x),F=(E.x+B)*E.halfWidth,G=E.z+Math.sin(_*.13+E.phase)*.22;E.mesh.position.set(F*E.cos+G*E.sin+E.windOffset,2.1+E.y*E.layerHalfHeight,G*E.cos-F*E.sin),E.mesh.rotation.set(.12+Math.sin(_*.26+E.phase)*.69,E.azimuth+.23*Math.sin(E.angle)+Math.cos(_*.21+E.phase)*.72,E.angle+_*E.spin+.09*Math.sin(_*.3+E.phase)+E.windTurn),E.clearance=x(E.mesh),E.fadeOut<0&&E.clearance<.44&&(E.fadeOut=0),E.fadeOut>=0&&(E.fadeOut=Math.min(1,E.fadeOut+M/2.6));let O=E.fadeOut<0?1:1-ye.smoothstep(E.fadeOut,0,1);E.floorOpacity=Math.min(E.floorOpacity,ye.smoothstep(E.clearance,.16,.44),O);let J=1-ye.smoothstep(E.windOffset,E.halfWidth*.53,E.halfWidth*.94);if(E.clearance<=.12||E.y<-1.24||E.floorOpacity<.001||J===0){E.mesh.material.opacity=0,E.mesh.visible=!1,E.flightHalfHeight=E.halfHeight,E.y=(1.14+n()*.18)*E.flightHalfHeight/E.layerHalfHeight,E.x=Math.sign(E.x)*(E.near?.86+n()*.23:.57+n()*.38),E.angle=n()*Math.PI*2,E.phase=n()*Math.PI*2,E.speed=.023+n()*.022,E.fadeIn=0,E.fadeOut=-1,E.floorOpacity=1,E.clearance=10,E.horizontalDrift=0,E.windOffset=E.windTurn=0;continue}E.mesh.visible=!0,b&&(E.mesh.renderOrder=S.subVectors(E.mesh.position,u).dot(g)<0?8:0),E.fadeIn=Math.min(1,E.fadeIn+M*.55);let W=E.y*E.layerHalfHeight/E.flightHalfHeight,j=1-ye.smoothstep(W,1.02,1.35),K=ye.smoothstep(m(E.mesh),.1,.34),he=E.baseOpacity*E.floorOpacity*j*P*E.fadeIn*K*J;E.mesh.material.opacity=E.opacityInitialized?ye.damp(E.mesh.material.opacity,he,18,M):he,K===0&&(E.mesh.material.opacity=0),E.mesh.material.uniforms.uOpacity.value=E.mesh.material.opacity,E.opacityInitialized=!0}}return h(e),w(0,0),{group:t,update:w,resize:h}}var Xd=`
  float auroraHash(float cell) {
    cell = fract(cell * .1031);
    cell *= cell + 33.33;
    return fract((cell + cell) * cell);
  }

  float auroraNoise(float x) {
    float cell = floor(x), f = fract(x);
    return mix(auroraHash(cell), auroraHash(cell + 1.), f * f * (3. - 2. * f));
  }

  float auroraBell(float x) { return exp(-x * x); }

  // Light follows the folds of a thin vertical sheet, extending along the
  // field lines. A ray grazing a pleat sees more emitting gas than one
  // striking it head-on, so the brighter folds emerge from the geometry.
  vec3 auroraCurtain(vec3 ray, float time, int steps, float secondary) {
    if (ray.z > -.48 || ray.y < .023 || ray.y > .69) return vec3(0.);
    float flow = time * .12 + secondary * 37.;
    float bearing = ray.x / -ray.z;
    // A short active sector of the northern arc, with its inner folds in view
    // on narrow screens. The other sector is visible from the rear of the set.
    float east = (.83 * auroraBell((bearing - .296) / .227)
                + .41 * auroraBell((bearing - .120) / .106))
               * smoothstep(-.019, .102, bearing);
    float arc = mix(east, .32 * auroraBell((bearing - .17) / .29), secondary);
    if (arc < .006) return vec3(0.);
    float baseAltitude = .108
                       + .044 * auroraBell((bearing - .107) / .104)
                       - .017 * auroraBell((bearing - .355) / .135)
                       + .026 * auroraBell((bearing - .58) / .15);
    baseAltitude = mix(baseAltitude,
                       .103 + .021 * sin(bearing * 6.), secondary);
    float nearT = 31. / -ray.z, farT = 69. / -ray.z;
    float delta = (farT - nearT) / float(steps);
    float sampleFootprint = delta * (abs(ray.z) + .53 * abs(ray.x));
    vec3 radiance = vec3(0.);
    for (int i = 0; i < 32; ++i) {
      if (i >= steps) break;
      vec3 p = ray * (nearT + (float(i) + .5) * delta);
      float x = p.x + flow;
      // Shear and bow the vertical field lines differently along the sheet.
      float lift = p.y - 6.;
      float lean = lift * (.20 + .14 * sin(x * .151 + .8))
                 + .014 * lift * lift;
      float foldedX = x + lean;
      float fold = 8. * sin(foldedX * .103 + .61)
                 + 5.5 * sin(foldedX * .222 - .53 + time * .054)
                 + 2.2 * sin(foldedX * .364 + 1.9);
      float distanceToSheet = abs(p.z + 52. + fold);
      if (distanceToSheet > 4.5) continue;

      float scallop = auroraNoise(x * .21 + 8.);
      float lowerEdge = -p.z * baseAltitude
                      + .38 * sin(x * .155 + .72) + 1.65 * (scallop - .5)
                      + .19 * sin(x * .46 + time * .06);
      float height = p.y - lowerEdge;
      if (height < -2.1) continue;
      float pleat = auroraNoise(x * .235 + 27.);
      float gaps = smoothstep(.21, .73, auroraNoise(x * .34 + 31.));
      float fibre = auroraNoise(foldedX * 1.48 + 14.);
      float shaft = mix(.20, 1., gaps) * mix(.36, 1.13, fibre * fibre);
      float span = 2.7 + 4.2 * pleat + 1.7 * auroraNoise(x * .41 + 3.);
      float vertical = height / span;
      float lowerFeather = smoothstep(-2.0, .78 + .70 * scallop, height);
      float upperFeather = 1. - smoothstep(.15, 1.16, vertical);
      float skirt = lowerFeather * upperFeather;
      // Preserve the sheet's integrated energy as lower-quality rays increase
      // the distance between samples. This avoids bands as a fold drifts.
      float sheetWidth = 1.00 + .25 * pleat;
      float filteredWidth = sqrt(sheetWidth * sheetWidth
                                 + .22 * sampleFootprint * sampleFootprint);
      float sheet = auroraBell(distanceToSheet / filteredWidth) * sheetWidth / filteredWidth;
      float crest = auroraBell((height - .65) / (1.05 + .62 * pleat));
      vec3 silverGreen = vec3(.095, .253, .197);
      vec3 iceBlue = vec3(.072, .157, .225);
      vec3 lavender = vec3(.140, .112, .211);
      vec3 colour = mix(silverGreen, iceBlue, smoothstep(.10, .73, vertical));
      colour = mix(colour, lavender, .43 * pleat * smoothstep(.47, .91, vertical));
      vec3 emission = colour * (skirt * shaft + crest * mix(.10, .38, gaps))
                    + iceBlue * (.11 * skirt);
      radiance += emission * (sheet * arc * delta * .68);
    }
    return radiance;
  }

  vec3 polarAurora(vec3 ray, float time, int steps) {
    float horizon = smoothstep(.022, .062, ray.y);
    if (horizon <= .001) return vec3(0.);
    steps = clamp(steps, 1, 32);
    vec3 light = auroraCurtain(ray, time, steps, 0.);
    // A quieter high-latitude arc on the far side of the set.
    vec3 side = vec3(-.64 * ray.x - .768375 * ray.z, ray.y,
                     .768375 * ray.x - .64 * ray.z);
    light += auroraCurtain(side, time * .83, steps, 1.);
    return light * horizon / (1. + 1.30 * max(light.g, light.b));
  }
`;var er=`
  float nightHash(vec3 p) {
    p = fract(p * .1031);
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float nightNoise(vec3 p) {
    vec3 cell = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(mix(nightHash(cell), nightHash(cell + vec3(1,0,0)), f.x),
                   mix(nightHash(cell + vec3(0,1,0)), nightHash(cell + vec3(1,1,0)), f.x), f.y),
               mix(mix(nightHash(cell + vec3(0,0,1)), nightHash(cell + vec3(1,0,1)), f.x),
                   mix(nightHash(cell + vec3(0,1,1)), nightHash(cell + vec3(1,1,1)), f.x), f.y), f.z);
  }

  // Natural variations in the column of air between the viewer and the sky.
  // Stars and aurora share the same extinction rather than floating above it.
  float polarCloudDepth(vec3 ray, float time, float cover) {
    vec3 p = ray * vec3(13., 21., 13.) + vec3(5.8 - time * .011, 3.4, 7.2);
    float folds = .68 * nightNoise(p) + .32 * nightNoise(p * 2.18 + 3.7);
    float cloud = smoothstep(.34, .73, folds + cover * .13);
    float slant = 1. - smoothstep(.035, .35, ray.y);
    return .05 + .23 * slant + cloud * (.18 + .83 * slant) + cover * (1.4 + slant);
  }

  // Shared by the sky and distant forest so the trees dissolve into the same
  // twilight, even as the camera moves and the weather shifts.
  vec3 polarTwilight(vec3 ray, float time, float cover, float transmission) {
    vec3 p=ray*6.+vec3(-time*.006,3.7,7.2);
    float air=.60*nightNoise(p)+.28*nightNoise(p*2.07+4.2)+.12*nightNoise(p*4.27-9.3);
    float low=1.-smoothstep(-.21,.37,ray.y);
    vec3 night=mix(vec3(.0016,.0049,.0176),vec3(.012,.031,.064),low*low);
    float horizon=exp(-pow((ray.y+.005)/.155,2.));
    float dusk=.42+.58*smoothstep(-.7,.7,dot(ray.xz,vec2(-.49,-.87)));
    night+=vec3(.008,.024,.052)*horizon*dusk*(.72+air*.48);
    vec3 delta=(ray-normalize(vec3(-.065,-.15,-1.)))/vec3(.27,.25,.6);
    float backlight=exp(-1.14*dot(delta,delta));
    float lowerAir=exp(-pow((ray.y+.24)/.19,2.));
    night+=backlight*mix(vec3(.008,.019,.033),vec3(.044,.077,.118),lowerAir)*(.66+air*.70);
    vec3 silverAir=(ray-normalize(vec3(-.22,.017,-1.)))/vec3(.12,.19,.55);
    night+=vec3(.030,.046,.076)*exp(-dot(silverAir,silverAir))*(.5+air);
    // Diffuse dusk shows through the gaps in the lower treeline. Its broken,
    // asymmetric spread brings out the groves without outlining each tree.
    vec3 west=(ray-normalize(vec3(-.43,-.055,-1.)))/vec3(.24,.16,.60);
    vec3 east=(ray-normalize(vec3(.40,-.078,-1.)))/vec3(.30,.14,.66);
    float treelineLight=.66*exp(-dot(west,west))+.82*exp(-dot(east,east));
    night+=vec3(.009,.019,.036)*treelineLight*(.58+.61*air);
    night+=vec3(.004,.008,.015)*lowerAir*(.5+air);
    vec3 stormSky=mix(vec3(.010,.019,.033),vec3(.031,.053,.085),low*(.55+.45*air));
    night=mix(night,stormSky,cover*.78);
    vec3 veil=vec3(.006,.015,.029)*(low*(.54+.46*dusk));
    return night+veil*(1.-transmission);
  }
`;var lo=60,jc=1840,qd=[[-.386,.119,52,2.08,.16,.94],[-.305,.161,23,1.07,.25,.35],[-.26,.08,26,.96,.68,.44],[-.106,.177,32,1.42,.22,.58],[-.059,.231,22,.92,.68,.31],[.028,.238,40,1.61,.12,.76],[.113,.164,22,.92,.43,.34],[.308,.13,48,1.94,.79,.84],[.37,.069,25,.92,.25,.32],[.436,.142,31,1.28,.34,.53],[.478,.101,18,.83,.47,.29],[-.26,.107,24,1.02,.71,.36,1.52],[.03,.18,42,1.72,.19,.79,1.52],[.27,.128,21,.94,.38,.32,1.52],[-.28,.149,25,1.01,.24,.43,3.12],[.09,.173,39,1.65,.73,.74,3.12],[.36,.098,20,.87,.18,.26,3.12],[-.27,.111,35,1.58,.28,.65,-1.53],[-.07,.185,27,1.18,.67,.49,-1.53],[.29,.155,23,.93,.42,.37,-1.53]];function Yd(){let i=gt(84017),e=jc+qd.length,t=new Float32Array(3*e),n=new Float32Array(4*e);for(let l=0;l<jc;l++){let c=i()*2*Math.PI,h=i(),f=Math.sqrt(1-h*h);t.set([lo*f*Math.cos(c),lo*h,lo*f*Math.sin(c)],l*3);let d=i()**3.6;n.set([3.1+2.25*d,.22+.58*d,i(),0],l*4)}for(let[l,[c,h,f,d,u,p,x=0]]of qd.entries()){let m=lo/Math.hypot(c,h,1),g=Math.cos(x),S=Math.sin(x),w=jc+l;t.set([m*(c*g-S),m*h,-m*(c*S+g)],w*3),n.set([f,d,u,p],w*4)}let s=new Ye;s.setAttribute("position",new pt(t,3)),s.setAttribute("aProfile",new pt(n,4));let r={uPixelHeight:{value:810},uRadius:{value:lo},uCloudCover:{value:0},uTime:{value:0}},o=new tt({uniforms:r,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,blending:Rn,vertexShader:`
      attribute vec4 aProfile;
      uniform float uPixelHeight, uRadius, uCloudCover, uTime;
      varying float vFlux, vTint, vRays, vHaze;
      ${er}
      void main() {
        // Strip translation so a dolly or orbit changes only where we look.
        vec3 view = mat3(viewMatrix) * position;
        gl_Position = projectionMatrix * vec4(view, 1.);
        gl_PointSize = clamp(aProfile.x * uPixelHeight / 810., 2.4, 112.);
        vec3 ray = position / uRadius;
        float cloudDepth = polarCloudDepth(ray, uTime, uCloudCover);
        vFlux = aProfile.y * smoothstep(.012, .119, ray.y) * exp(-cloudDepth - .75 * uCloudCover);
        vHaze = max(1. - smoothstep(.03, .23, ray.y), .50 * (1. - exp(-cloudDepth)));
        vTint = aProfile.z;
        vRays = aProfile.w;
      }`,fragmentShader:`
      varying float vFlux, vTint, vRays, vHaze;

      float rayLight(float along, float across, float reach) {
        float t = abs(along) / reach;
        float width = mix(.148, .043, smoothstep(0., .72, t)) * (1. + .40 * vHaze);
        float crossRay = across / width;
        return exp2(-2.2 * crossRay * crossRay - 4.2 * t * t);
      }

      void main() {
        vec2 p = (vec2(gl_PointCoord.x, 1. - gl_PointCoord.y) - .5) * 2.;
        float rr = dot(p, p);
        float edge = 1. - smoothstep(.57, 1., rr);
        if (vRays < .001) {
          vec3 light = mix(vec3(.50, .69, 1.), vec3(.91, .94, 1.), vTint);
          gl_FragColor = vec4(light * vFlux, exp2(-5.8 * rr) * edge);
          return;
        }

        // A continuous light profile gives the expressive four-point shape
        // without an opaque silhouette. The lower atmosphere broadens the
        // glow and attenuates the rays as they approach the horizon.
        float tilt = .42 * (vTint - .41);
        float c = cos(tilt), s = sin(tilt);
        vec2 q = mat2(c, s, -s, c) * p;
        float spread = 1. + .70 * vHaze;
        float core = exp2(-105. * rr / spread) + .19 * exp2(-24. * rr / spread);
        float longerRay = rayLight(q.y, q.x - .04 * q.y * q.y, q.y > 0. ? .90 : .73);
        float shorterRay = rayLight(q.x, q.y + .035 * q.x * q.x, q.x > 0. ? .61 : .69);
        float rays = (.35 * longerRay + .23 * shorterRay) * vRays * (1. - .66 * vHaze);
        vec3 glowTint = mix(vec3(.29, .57, 1.), vec3(.91, .66, .41), smoothstep(.35, .92, vTint));
        vec3 coreTint = mix(glowTint, vec3(1.), .59);
        float halo = (.028 + .037 * vHaze) * exp2(-3.9 * rr / spread);
        gl_FragColor = vec4((coreTint * (core + rays) + glowTint * halo) * vFlux, edge);
      }`}),a=new gn(s,o);return a.name="Distant stars in the polar blue hour",a.frustumCulled=!1,a.renderOrder=-990,{points:a,resize(l){r.uPixelHeight.value=l},setSkyConditions(l,c){r.uCloudCover.value=l,r.uTime.value=c}}}function eh({reflection:i=!1,mobile:e=!1}={}){let t={uTime:{value:0},uAuroraTime:{value:0},uReflection:{value:i?1:0},uCloudCover:{value:0}},n=new tt({uniforms:t,side:on,depthWrite:!1,depthTest:!1,defines:{AURORA_STEPS:i?14:e?15:24},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vWorld = (modelMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld,1.);
      }`,fragmentShader:`
      varying vec3 vWorld;
      uniform float uTime, uAuroraTime, uReflection, uCloudCover;

      ${Xd}
      ${er}

      void main() {
        vec3 d = normalize(vWorld-cameraPosition);
        float transmission = exp(-polarCloudDepth(d, uAuroraTime, uCloudCover));
        vec3 night = polarTwilight(d, uTime, uCloudCover, transmission);
        vec3 aurora = polarAurora(d, uAuroraTime, AURORA_STEPS);
        night += aurora * transmission * exp(-.85 * uCloudCover) * mix(1., .14, uReflection);
        // The shaded sky hemisphere and lit snow beneath it also light metals
        // and the glass. Only the environment capture needs its ground hemisphere.
        float ground = smoothstep(.03,.49,-d.y)*uReflection;
        vec3 reflectedSnow = vec3(.32,.40,.51)*(.70+.30*max(-d.x,0.));
        vec3 colour = mix(night,reflectedSnow,ground);
        colour += (nightHash(vec3(gl_FragCoord.xy,1.))-.5)*.00030;
        gl_FragColor=vec4(colour,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=new Fe(new Lt(52,36,20),n);s.name="Distant blue-hour sky",s.renderOrder=-1e3;let r=i?null:Yd();return r&&s.add(r.points),{mesh:s,update(o,a=0,l=o){t.uTime.value=o,t.uAuroraTime.value=l,t.uCloudCover.value=a,r?.setSkyConditions(a,l)},resize(o){r?.resize(o)}}}var b_=[[-4.91,-.09,2.8],[-4.12,.014,2.57],[-3.61,.045,2.24],[-3.16,.036,1.8],[-2.89,.115,1.57],[-2.5,.265,1.49],[-2.14,.345,1.69],[-2.08,.235,1.94],[-2.26,.11,2.05],[-2.44,.057,1.96],[-2.24,.052,1.68],[-1.91,.06,1.37],[-1.49,-.08,1.18]];function Zd(i=[]){let e=new je;e.name="Wine velvet ribbon in the snow";let t=gt(842),n=new It(b_.map(v=>new L(...v))),s=[-1,-.965,-.915,-.72,-.4,0,.4,.72,.915,.965,1],r=180,o=[],a=[],l=[],c=[],h=[[],[]],f=new we(7739441),d=new we(10240594),u=new we;function p(v,R){let A=n.getPointAt(v),E=n.getTangentAt(v),D=Math.hypot(E.x,E.z),B=.2+2.23*Math.exp(-((v-.64)**2)/.021)+.21*Math.sin(v*9),P=.153+.015*Math.sin(v*11),F=R*P,G=F*Math.sin(B),O=A.x-(E.z*F*Math.cos(B)+E.x*E.y*G)/D,J=A.z+(E.x*F*Math.cos(B)-E.z*E.y*G)/D,W=ye.smoothstep(A.y,.045,.22),j=ye.lerp(an(O,J),an(A.x,A.z),W),K=(1-R*R)*(.012+.009*Math.sin(17*v));return new L(O,j+A.y+D*G+K,J)}e.userData.landingPoint=p(.65,-1);for(let v=0;v<=r;v++){let R=v/r;for(let A=0;A<s.length;A++){let E=s[A],D=p(R,E);if((A===0||A===s.length-1)&&h[A===0?0:1].push(D),v%4===0&&A===5&&i.push({point:D,radius:.17}),o.push(D.x,D.y,D.z),l.push(R*20,(E+1)*.5),u.copy(f).lerp(d,ye.smoothstep(Math.abs(E),.91,.99)).multiplyScalar(.96+.04*Math.cos(R*19+E*.9)),a.push(u.r,u.g,u.b),v<r&&A<s.length-1){let B=v*s.length+A;c.push(B,B+1,B+s.length,B+1,B+s.length+1,B+s.length)}}}let x=new Ye;x.setAttribute("position",new Ee(o,3)),x.setAttribute("color",new Ee(a,3)),x.setAttribute("uv",new Ee(l,2)),x.setIndex(c),x.computeVertexNormals();let m=64,g=new Uint8Array(m*m);for(let v=0;v<m;v++)for(let R=0;R<m;R++){let A=Math.sin(R*Math.PI*.5+.4*Math.sin(v*Math.PI*.25));g[v*m+R]=125+36*A+24*(t()-.5)}let S=new Yt(g,m,m,Jn);S.wrapS=S.wrapT=xn,S.minFilter=Gt,S.magFilter=xt,S.generateMipmaps=!0,S.needsUpdate=!0;let w=new rn({vertexColors:!0,side:Ut,roughness:.77,sheen:.63,sheenColor:11364729,sheenRoughness:.66,specularIntensity:.27,bumpMap:S,bumpScale:75e-5}),_=new Fe(x,w);_.castShadow=_.receiveShadow=!0,e.add(_);let M=new Be({color:9586261,roughness:.58,metalness:.1});for(let v of h){let R=new Fe(new en(new It(v),r,.0031,6,!1),M);R.receiveShadow=!0,e.add(R)}let b=new zt(new Zi(1,0),new Be({color:13950951,roughness:.91}),95),y=new mt;for(let v=0;v<b.count;v++){let R=(v%3===0?.29:v%3===1?.85:.12)+(t()-.5)*.106;y.position.copy(p(R,(v%3===1?-1:1)*(.74+t()*.26)));let A=.003+t()**2*.014;y.position.y+=A*.24,y.scale.set(A*1.25,A*.55,A),y.rotation.y=t()*Math.PI,y.updateMatrix(),b.setMatrixAt(v,y.matrix)}return b.receiveShadow=!0,e.add(b),e}function Jd(){let i=new je;i.name="Antique brass bell on silk cord";let e=new Be({color:12290369,metalness:.73,roughness:.34,envMapIntensity:1.16}),t=new Be({color:13937764,metalness:.84,roughness:.25}),n=new Be({color:6836274,metalness:.68,roughness:.5}),s=new Be({color:7353140,roughness:.89});function r(d,u,p=i){let x=new Fe(d,u);return x.castShadow=x.receiveShadow=!0,p.add(x),x}let o=r(new sn(.033,.008,8,32),s);o.rotation.y=.48;let a=new It([[0,.01,.028],[.018,-.044,.019],[0,-.094,0],[-.018,-.042,-.013],[0,.015,-.018]].map(d=>new L(...d)));r(new en(a,24,.006,7,!1),s);let l=new je;l.position.y=-.1,l.rotation.set(-.23,.12,.16),i.add(l),r(new sn(.029,.009,8,32),t,l);let c=[[.006,-.048],[.044,-.071],[.065,-.097],[.084,-.157],[.096,-.216],[.116,-.27],[.145,-.307],[.154,-.31],[.161,-.302],[.16,-.294],[.153,-.286],[.132,-.257],[.111,-.204],[.099,-.15],[.089,-.102],[.072,-.071],[.049,-.052],[.025,-.043],[.023,-.032],[.004,-.028]];r(new Ji(c.map(d=>new oe(...d)),72),e,l);for(let[d,u,p]of[[.151,-.286,.0028],[.143,-.276,.0018],[.101,-.158,.002]]){let x=r(new sn(d,p,7,64),t,l);x.rotation.x=Math.PI/2,x.position.y=u}let h=r(new kt(.006,.009,.245,8),n,l);return h.position.y=-.185,r(new Lt(.033,16,10),n,l).position.set(0,-.316,.006),i}function $d(i=[]){let e=new je;e.name="Snow-dusted spruce cutting";let t=gt(25017),n=new L(0,1,0),s=(M,b,y)=>new L(M,b,y),r=[],o=[],a=[],l=[],c=new we(1520940),h=new we(5009495),f=new we,d=new It([[3.58,.003,.3],[3.3,.084,.15],[3,.28,-.1],[2.58,.46,-.43],[2.1,.56,-.66],[1.78,.6,-.91],[1.56,.5,-1.24]].map(([M,b,y])=>s(M,an(M,y)+b,y)));function u(M,b,y,v,R,A){let E=A===0?14:5;for(let P=0;P<E;P++){let F=M.getPoint(P/E),G=M.getPoint((P+1)/E),O=G.clone().sub(F),J=new kt(ye.lerp(b,y,(P+1)/E),ye.lerp(b,y,P/E),O.length()*1.04,A===0?8:5),W=new Ot().setFromUnitVectors(n,O.normalize());J.applyQuaternion(W);let j=F.clone().lerp(G,.5);J.translate(j.x,j.y,j.z),r.push(J)}let D=t()*6.28,B=1.5+t()*.8;for(let P=0;P<R;P++){let F=(P+.4)/R;if(A===0&&F<.11)continue;let G=M.getPoint(F),O=M.getTangent(F),J=O.clone().cross(n).normalize(),W=J.clone().cross(O),j=D+P*2.4;for(let he=0;he<5;he++){let Pe=j+he*1.257+t()*.32,V=J.clone().multiplyScalar(Math.cos(Pe)).addScaledVector(W,Math.sin(Pe)),ae=(.0055+t()*.0031)*(A===0?1.18:1),ge=V.clone().cross(O).normalize().multiplyScalar(ae),Y=v*(.7+t()*.56)*(1-.49*F**4),q=G.clone().addScaledVector(V,ye.lerp(b,y,F)),ee=q.clone().addScaledVector(V,Y*.56).addScaledVector(O,Y*.16),fe=q.clone().addScaledVector(V,Y*.9).addScaledVector(O,Y*(.43+.55*F)),H=ee.clone().sub(ge),k=ee.clone().add(ge),se=ee.clone().addScaledVector(V,ae*.8).addScaledVector(O,-ae*.55),X=.7+t()*.47;for(let[te,ie,pe]of[[q,0,.75],[H,.55,1],[se,.48,1.05],[q,0,.75],[se,.48,1.05],[k,.5,.92],[H,.55,1],[fe,1,.96],[se,.48,1.05],[se,.48,1.05],[fe,1,.96],[k,.5,.92]])o.push(te.x,te.y,te.z),f.copy(c).lerp(h,ie*.72).multiplyScalar(pe*X),a.push(f.r,f.g,f.b)}if(Math.sin(F*7.3+D)+.48*Math.cos(F*15+B)>.28&&P%2===0&&A!==0){let he=G.clone().addScaledVector(W,v*.64);he.addScaledVector(J,(t()-.5)*v*.46),l.push({cap:he,tangent:O,size:v*(.35+t()*.44)})}}}u(d,.042,.005,.13,54,0);let p;for(let M=0;M<17;M++){let b=.14+M*.048,y=d.getPoint(b),v=d.getTangent(b),R=M%2===0?1:-1,A=v.clone().cross(n).normalize().multiplyScalar(R),E=(.54+.23*Math.sin(b*Math.PI))*(1-.55*b*b)*(.89+.18*t()),D=y.clone().addScaledVector(A,E).addScaledVector(v,.18+.16*b);D.y=Math.max(an(D.x,D.z)+.055,y.y-.19+t()*.16);let B=y.clone().lerp(D,.49);B.y+=.07;let P=new It([y,B,D]);u(P,.018*(1-.45*b),.003,.135,18,1);for(let F=0;F<4;F++){let G=.29+F*.156,O=P.getPoint(G),J=P.getTangent(G),W=J.clone().cross(n).normalize().multiplyScalar(F%2?1:-1),j=(.1+.11*(1-G))*(.8+.38*t()),K=O.clone().addScaledVector(J,.11+.07*t()).addScaledVector(W,j);K.y+=.03+.035*t();let he=O.clone().lerp(K,.55);he.y+=.026,u(new It([O,he,K]),.007,.002,.09,8,2)}M===12&&(p=P.getPoint(.91)),i.push({point:P.getPoint(.42),radius:.2},{point:D,radius:.11})}let x=new Fe(Pn(r),new Be({color:6703414,roughness:.92}));for(let M of r)M.dispose();let m=new Ye;m.setAttribute("position",new Ee(o,3)),m.setAttribute("color",new Ee(a,3)),m.computeVertexNormals();let g=new Fe(m,new Be({vertexColors:!0,side:Ut,roughness:.67,envMapIntensity:.42})),S=new zt(new Zi(1,1),new Be({color:14871020,roughness:.94}),l.length),w=new mt;l.forEach(({cap:M,tangent:b,size:y},v)=>{w.position.copy(M),w.rotation.y=Math.atan2(b.x,b.z),w.scale.set(y*(.5+t()*.26),y*.21,y*(1+t()*.46)),w.updateMatrix(),S.setMatrixAt(v,w.matrix)});for(let M of[x,g,S])M.castShadow=M.receiveShadow=!0,e.add(M);let _=Jd();return _.position.copy(p),_.scale.setScalar(1.11),e.add(_),e}function Kd(i,e=!0){let t=gt(i),{smoothstep:n,lerp:s}=ye,r=e?22:14,o=e?44:24,a=i%2===0,l=e?a?12:15:10,c=t()*Math.PI*2,h=(a?.91:1.06)+.13*t(),f=a?.093:.044,d=(t()-.5)*f,u=(t()-.5)*f,p=[];for(let M=0;M<l;++M){let b=M/(l-1),y=s(.116,.97,b**(a?.92:1.21))+(t()-.5)*(.018+.071*(1-b)),v=Math.round(6-2.5*b+t()),R=c+M*2.4+(t()-.5)*.88,A=.75+t()*.46;for(let E=0;E<v;++E){if(E>1&&t()<(a?.28:.13))continue;let D=R+E*Math.PI*2/v+(t()-.5)*.88,B=a?.86+.21*Math.cos(D-c-.6):1,P=(1-y)**(a?.92:.82);p.push({angle:D,height:y+(t()-.5)*.102*P,reach:(.094+.091*t())*P*A*B,droop:(.006+.055*t())*P,below:(.024+.046*t())*(.53+.47*P),above:(.04+.052*t())*(.46+.54*P),spread:.13+t()*.62})}}function x(M,b){let y=(1-M)**.87,v=0;for(let D of p){if(M<D.height-D.droop-D.below||M>D.height+D.above)continue;let B=n(Math.cos(b-D.angle),D.spread,.99),P=e?.006*B*Math.sin(13*(b-D.angle)+D.height*27):0,F=M-D.height+D.droop*B+P,G=1-n(Math.abs(F),0,F<0?D.below:D.above);v=Math.max(v,D.reach*B*G)}let R=.011*Math.sin(5*b+M*26+c)+(e?.01:.005)*Math.sin(9*b-M*67),E=(.086+(a?.01:.031*Math.sin(Math.PI*n(M,.03,.52)))+R)*y+v;return h*s(.013*(1-M),E,n(M,.013,.143))}let m=[0,0,0],g=[];for(let M=0;M<o;++M){let b=((M+1)/(o+1))**.91,y=b*b+(a?Math.sin(b*Math.PI*2)*.23:0),v=d*y,R=u*y,A=1+M*r;for(let E=0;E<r;++E){let D=c+E*Math.PI*2/r+b*.39,B=x(b,D);m.push(v+Math.cos(D)*B,b,R+Math.sin(D)*B);let P=A+E,F=A+(E+1)%r;M===0?g.push(0,P,F):g.push(P-r,P,F-r,F-r,P,F)}}let S=m.length/3,w=S-r;m.push(d,1,u);for(let M=0;M<r;++M)g.push(w+M,S,w+(M+1)%r);let _=new Ye;return _.setAttribute("position",new Ee(m,3)),_.setIndex(g),_.computeVertexNormals(),_.computeBoundingSphere(),_}var E_=[[-9.6,-8.4,4.2],[-8.1,-6.9,4.3],[-7.1,-7.4,3.5],[-6.1,-8.2,3.8],[-5.15,-9,2.75,1],[-3.95,-11.4,3.55],[-3.88,-13.4,2.55],[-10.7,-11.1,4.1],[-7.2,-12.4,4.7],[-5.9,-14.8,3.9],[-4.9,-16.4,3],[-3.6,-18.7,2.3],[-8.3,-7.5,1.9],[-6.65,-8.1,1.8],[-5.7,-8.75,1.35],[4.02,-12.2,3.32],[5.6,-10.8,2.9],[6.15,-8.9,2.8,1],[7,-8.1,3.9],[8.1,-8.7,3.15],[9.15,-8.4,3.7],[10.7,-8.2,3.9],[12.4,-8.2,4.1],[8.6,-12.8,4.5],[6.7,-14.8,3.65],[5.45,-16.6,3.1],[3.9,-20.6,2.1],[7,-8.3,1.6],[8.5,-8.2,1.75],[9.7,-8.6,2],[-12.7,-7.1,4.6],[12.8,-4.6,4.4]],T_=[[-13.2,1.7,6.3,7,5.4,7],[-10.2,12.8,5.7,5.5,4.7,8],[-3.8,16,7.5,5,4.7,6],[6.2,14.9,6.8,6.6,5.5,7],[13.1,6,6.5,7.4,5.6,8],[17,-3.9,8.1,9,5,6],[-15.2,-4.7,6.1,5.7,4.4,8]];function A_(i){return new tt({name:"Silhouettes in the twilight haze",uniforms:i,vertexShader:`
      varying vec3 vPosition;
      varying vec2 vAcrossCrown;
      varying float vHeight, vCoverage;
      void main() {
        mat4 trunk=modelMatrix*instanceMatrix;
        vPosition=(trunk*vec4(position,1.)).xyz;
        vAcrossCrown=(trunk*vec4(position.x,0.,position.z,0.)).xz;
        vHeight=position.y;
        // The clearing stays readable even at maximum orbit distance.
        vec2 eye=cameraPosition.xz/max(.001,length(cameraPosition.xz));
        float ahead=dot(trunk[3].xz,eye);
        float offset=abs(dot(trunk[3].xz,vec2(eye.y,-eye.x)));
        float crossing=smoothstep(3.,7.,ahead)*(1.-smoothstep(1.25,3.9,offset));
        vCoverage=smoothstep(1.4,4.8,distance(cameraPosition,trunk[3].xyz))*(1.-crossing);
        gl_Position=projectionMatrix*viewMatrix*vec4(vPosition,1.);
      }`,fragmentShader:`
      varying vec3 vPosition;
      varying vec2 vAcrossCrown;
      varying float vHeight, vCoverage;
      uniform float uForestCover, uTime, uAirTime;
      ${er}
      void main() {
        float dither=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(vCoverage<dither) discard;
        vec3 sight=vPosition-cameraPosition;
        float depth=length(sight);
        vec3 ray=sight/depth;
        float transmittance=exp(-polarCloudDepth(ray,uAirTime,uForestCover));
        vec3 twilight=polarTwilight(ray,uTime,uForestCover,transmittance);
        // Low boughs collect haze so adjacent crowns join in the same air.
        // Higher and nearer branches retain the soft silhouette of a spruce.
        float groundAir=smoothstep(-.08,1.20,vPosition.y);
        float cloud=nightNoise(vec3(vPosition.xz*.18,vPosition.y*.48)+vec3(3.2,9.4,-uAirTime*.014));
        // Portrait framing backs the lens away. Weight the distance behind
        // the clearing so its fringe remains readable in the taller format.
        float focusDistance=length(cameraPosition-vec3(0.,2.1,0.));
        float airDistance=max(0.,depth-10.-.64*max(0.,focusDistance-10.));
        float depthFade=exp(-airDistance*.063);
        // Approximate the optical path through a crown. Grazing rays take
        // on less colour and feather its outline without a translucent halo.
        float across=max(length(vAcrossCrown),.001);
        float chord=abs(dot(ray.xz,vAcrossCrown))/across;
        float tip=1.-.15*smoothstep(.88,1.,vHeight);
        float outline=(.47+.53*smoothstep(.025,.62,chord))*tip;
        float shadow=(.73+.16*cloud)*groundAir*depthFade*outline*(1.-.68*uForestCover);
        vec3 colour=twilight*mix(vec3(1.),vec3(.21,.31,.46),shadow);
        gl_FragColor=vec4(colour,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function R_(i,e){let t=new je;t.name="Sparsely lit Christmas boughs along the forest edge";let n=gt(41403),s=[];for(let{x:c,z:h,ground:f,height:d,angle:u}of i){let p=d*.166,x=3+Math.floor(n()*3);for(let m=0;m<x;m++){let g=(m+n()*.38)/(x-1),S=u+(g-.5)*2.7,w=f+d*(.378-.074*Math.sin(g*Math.PI)+(n()-.5)*.036),_=p*(.93+n()*.32);s.push({x:c+Math.sin(S)*_,y:w,z:h+Math.cos(S)*_,radius:.019+n()*.016,flux:.47+n()*.53})}}let r=new Ye;r.setAttribute("position",new Ee(s.flatMap(({x:c,y:h,z:f})=>[c,h,f]),3)),r.setAttribute("aLamp",new Ee(s.flatMap(c=>[c.radius,c.flux]),2));let o={value:810},a=new tt({transparent:!0,depthWrite:!1,blending:Rn,uniforms:{uForestCover:e,uPixelHeight:o},vertexShader:`
      attribute vec2 aLamp;
      varying float vLamp;
      uniform float uForestCover, uPixelHeight;
      void main() {
        vec4 view=modelViewMatrix*vec4(position,1.);
        float depth=max(1.,-view.z);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(.05*uPixelHeight/depth+aLamp.x*uPixelHeight*6./depth,3.,22.);
        vLamp=aLamp.y*exp(-1.75*uForestCover)*smoothstep(4.,9.,depth)*exp(-max(0.,depth-15.)*.044);
      }`,fragmentShader:`
      varying float vLamp;
      void main() {
        vec2 p=2.*gl_PointCoord-1.;
        float r=dot(p,p);
        float core=exp(-r*16.), glow=.10*exp(-r*5.2)*(1.-smoothstep(.60,1.,r));
        gl_FragColor=vec4(vec3(1.30,.70,.32),vLamp*(core+glow));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),l=new gn(r,a);return l.name="Warm light between the branches",l.renderOrder=3,t.add(l),{group:t,resize(c){o.value=c}}}function Qd({mobile:i=!1}={}){let e=gt(80873),t=new je;t.name="Boreal spruce forest around the clearing";let n=[...E_];for(let[u,p,x,m,g,S]of T_)for(let w=0;w<S;w++){let _=u+(e()-.5)*x,M=p+(e()-.5)*m;n.push([_,M,g*(.57+.58*e()),w===2&&(p>5||u<-12)])}let s=Array.from({length:4},()=>[]),r=[];for(let[u,p,x,m]of n){let g=an(u,p)-.1,S=x*(.97+.36*e()),w={x:u,z:p,ground:g,height:x,width:S,angle:e()*Math.PI*2},_=Math.hypot(u,p)<(i?11.1:15.2);s[Math.floor(e()*2)+(_?0:2)].push(w),m&&r.push({x:u,z:p,ground:g,height:x,angle:Math.atan2(-u,-p)*.69})}let o={value:0},a={value:0},l={value:0},c=A_({uForestCover:o,uTime:a,uAirTime:l}),h=new mt;for(let[u,p]of s.entries()){if(!p.length)continue;let x=Kd([33,74,103,914][u],u<2),m=new zt(x,c,p.length);m.name=`Spruce silhouettes, stand ${u+1}`;for(let[g,{x:S,z:w,ground:_,height:M,width:b,angle:y}]of p.entries())h.position.set(S,_,w),h.rotation.set(.035*Math.sin(y),y,.04*Math.cos(y)),h.scale.set(b,M,b),h.updateMatrix(),m.setMatrixAt(g,h.matrix);m.computeBoundingSphere(),t.add(m)}let f=R_(r,o);t.add(f.group);let d=r.map(({x:u,z:p})=>new oe(u*.92,p*.92));return{group:t,warmPools:d,cloudCover:o,update(u=0,p=0,x=p){o.value=u,a.value=p,l.value=x},resize:f.resize}}function jd(i){let e=new li;e.add(eh({reflection:!0}).mesh),e.add(Sd({mobile:!0}).mesh);let t=64,n=new Uint8Array(t*t*4);for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=(l*t+c)*4,f=Math.max(Math.abs((c+.5)/t*2-1),Math.abs((l+.5)/t*2-1));n[h]=n[h+1]=n[h+2]=255,n[h+3]=255*(1-ye.smoothstep(f,.42,1))}let s=new Yt(n,t,t);s.magFilter=s.minFilter=xt,s.needsUpdate=!0;function r(l,c,h,f,d=!0){let u=new Fe(new Tn(...c),new Yn({color:new we(h).multiplyScalar(f),side:Ut,map:d?s:null,transparent:d,depthWrite:!d}));u.position.set(...l),u.lookAt(0,0,0),e.add(u)}r([-3.7,4.8,-4.3],[1.35,4.8],15003647,4.8),r([4,2,-3],[.65,3.9],13821695,3.1),r([-4,.25,-.7],[.38,2.2],16760971,2.1),r([1,-2.5,2.3],[5.6,1.3],11980005,1.7);for(let l=0;l<3;l++)for(let c=0;c<2;c++)r([3.4+l*.84,4.5+c*.79,4.8],[.78,.73],11588598,2.3,!1);let o=new Zs(i),a=o.fromScene(e,.018,.1,80);return o.dispose(),hl(e),a}function ef(i,{mobile:e=!1}={}){let t=new je;t.name="Still winter night",i.add(t);let n=new je;n.name="Environment prepass",t.add(n);let s=eh({mobile:e}),r=matchMedia("(prefers-reduced-motion: reduce)"),o=[],a=Zd(o),l=$d(o),c=Qd({mobile:e});n.add(s.mesh,c.group,bd({mobile:e,contacts:o,forest:c}),a,l);let h=Vd({mobile:e,height:innerHeight});t.add(h.points);let f=Wd({mobile:e,aspect:innerWidth/innerHeight});t.add(f.group);let d;return{environment:n,ribbonLanding:a.userData.landingPoint,bindAtmosphere(u){h.bindAtmosphere(u),d=u.camera},update(u,p,x){let m=r.matches?0:u;s.update(u,x?.cloudCover,m),c.update(x?.cloudCover,u,m),h.update(u,p,x),f.update(u,p,d,x)},get snowCount(){return h.points.geometry.drawRange.count},resize(u,p){s.resize(u),c.resize(u),h.resize(u),f.resize(p??innerWidth/innerHeight)}}}var th=2.15,ih=2.055,C_=ih*ih,nh=Math.PI*2;function tf({count:i=1800}={}){let e=gt(769),t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i),c=new Float32Array(i),h=new Float32Array(i),f=new Float32Array(i),d=new Float32Array(i),u=new Uint8Array(i);function p(w,_=!1){let M,b,y;do M=(e()-.5)*3.92,y=(e()-.5)*3.92,b=_?.94+e()*3.14:3.14+e()*.94;while(M*M+(b-th)**2+y*y>4.04||b<1.38&&b<Vt(M,y)+.035);let v=w*3;t[v]=M,t[v+1]=b,t[v+2]=y,n[v]=(e()-.5)*.025,n[v+1]=-o[w],n[v+2]=(e()-.5)*.021,c[w]=0,l[w]=0,h[w]=0,u[w]=0}for(let w=0;w<i;w++)if(s[w]=e()<.17?.014+e()*.014:.0065+e()**1.4*.009,r[w]=e()*nh,a[w]=.38+e()*.31,o[w]=.042+e()*.038+Math.max(0,s[w]-.006)*1.9,p(w,!0),c[w]=2,l[w]=1,e()<.16){let _=e()*nh,M=Math.sqrt(e())*1.46,b=Math.cos(_)*M,y=Math.sin(_)*M;t.set([b,Vt(b,y)+.01,y],w*3),u[w]=2,l[w]=0,d[w]=5+e()*17}let x=new Ye;x.setAttribute("position",new pt(t,3).setUsage(is)),x.setAttribute("aSize",new pt(s,1)),x.setAttribute("aPhase",new pt(r,1)),x.setAttribute("aOpacity",new pt(a,1)),x.setAttribute("aLife",new pt(l,1).setUsage(is));let m=new tt({transparent:!0,depthWrite:!1,uniforms:{uHeight:{value:typeof innerHeight=="number"?innerHeight:810},uTree:{value:1},uHouse:{value:1},uTreePosition:{value:new L(-.3,2.09,-.19)},uHousePosition:{value:new L(.54,1.28,.95)}},vertexShader:`
      uniform float uHeight, uTree, uHouse;
      uniform vec3 uTreePosition, uHousePosition;
      attribute float aSize, aPhase, aOpacity, aLife;
      varying float vAlpha, vShape;
      varying vec3 vSnowColor;
      void main() {
        vec4 p = modelViewMatrix * vec4(position,1.);
        gl_Position = projectionMatrix * p;
        float diameter = aSize * uHeight * projectionMatrix[1][1] * .5 / max(1.,-p.z);
        gl_PointSize = clamp(diameter,1.3,5.2);
        vAlpha = aOpacity * aLife * min(1.,diameter*diameter/1.69);
        vShape = .86 + .25 * fract(aPhase * .618);
        vec3 treeDistance = (position-uTreePosition)/vec3(.86,1.35,.95);
        vec3 houseDistance = (position-uHousePosition)/vec3(.72,.64,.72);
        float treeLight = exp(-dot(treeDistance,treeDistance)*.68)*uTree*.95;
        float houseLight = exp(-dot(houseDistance,houseDistance)*1.1)*uHouse*.78;
        float warmth = clamp(treeLight+houseLight,0.,1.);
        vSnowColor = mix(vec3(.78,.90,1.08),vec3(1.72,.80,.28),warmth);
        // A minority of angled grains briefly reflect the window or the
        // backlight as they turn. Most powder stays soft in the same current.
        float turning = .5 + .5*cos(aPhase*2.1 + position.y*3.7 + position.x*.8);
        float facet = smoothstep(.90,1.,turning)*smoothstep(.19,.68,aOpacity);
        float sidelight = smoothstep(-.9,1.4,-position.x*.74-position.z*.34+position.y*.3);
        float glint = facet*(warmth*.94+sidelight*.39);
        vSnowColor += mix(vec3(.37,.51,.71),vec3(1.05,.56,.16),warmth)*glint;
        vAlpha *= .91 + .33 * warmth + .48*glint;
        gl_PointSize *= 1.+glint*.35;
      }`,fragmentShader:`
      varying float vAlpha, vShape;
      varying vec3 vSnowColor;
      void main() {
        vec2 p=(gl_PointCoord-.5)*2.;
        p.x*=vShape;
        float radiusSquared=dot(p,p);
        float feather=exp(-radiusSquared*1.75)*(1.-smoothstep(.42,1.,radiusSquared));
        float alpha=feather*vAlpha;
        if(alpha<.003)discard;
        gl_FragColor=vec4(vSnowColor,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),g=new gn(x,m);g.name="Fine gently settling snow inside glass",g.renderOrder=5,g.frustumCulled=!1;let S=0;return{points:g,shake(){S=1;for(let w=0;w<i;w++){let _=w*3,M=e()*nh,b=.2+e()*.43,y=u[w]!==0;h[w]=l[w],c[w]=0,u[w]=0,n[_]=Math.cos(M)*b-t[_+2]*.44,n[_+1]=(y?.94:.28)+e()*.86,n[_+2]=Math.sin(M)*b+t[_]*.44}},update(w,_,M){if(M&&(Number.isFinite(M.tree)&&(m.uniforms.uTree.value=ye.clamp(M.tree,0,2.5)),Number.isFinite(M.house)&&(m.uniforms.uHouse.value=ye.clamp(M.house,0,2.5))),!(_>0))return;S*=Math.exp(-_*.31);let b=1-Math.exp(-_*(.92+S*.38)),y=1-Math.exp(-_*1.14);for(let v=0;v<i;v++){if(u[v]===2){d[v]-=_,d[v]<=0&&p(v);continue}if(c[v]+=_,u[v]===1){l[v]=f[v]*(1-ye.smoothstep(c[v],.12,1.55)),c[v]>1.55&&(u[v]=2,l[v]=0,d[v]=8+e()*20);continue}let R=v*3,A=r[v],E=t[R],D=t[R+2],B=Math.sin(w*.63+A)*.019+Math.cos(w*.21+A)*.008,P=Math.cos(w*.54+A)*.016,F=S*(-D*.2+Math.sin(w*1.31+A)*.09),G=S*(E*.2+Math.cos(w*1.17+A)*.08);n[R]+=(B+F-n[R])*b,n[R+2]+=(P+G-n[R+2])*b;let O=-o[v]*(1+S*.22)+Math.sin(w*.77+A)*.004;n[R+1]+=(O-n[R+1])*y,t[R]+=n[R]*_,t[R+1]+=n[R+1]*_,t[R+2]+=n[R+2]*_;let J=t[R],W=t[R+1]-th,j=t[R+2],K=J*J+W*W+j*j;if(K>C_){let he=Math.sqrt(K),Pe=(ih-.003)/he;t[R]*=Pe,t[R+1]=th+W*Pe,t[R+2]*=Pe,J/=he,W/=he,j/=he;let V=n[R]*J+n[R+1]*W+n[R+2]*j;V>0&&(n[R]-=J*V*1.12,n[R+1]-=W*V*1.12,n[R+2]-=j*V*1.12)}if(l[v]=ye.lerp(h[v],1,ye.smoothstep(c[v],0,1.1))*(1-ye.smoothstep(c[v],69,74)),t[R+1]<1.4&&t[R]**2+t[R+2]**2<1.6**2){let he=Vt(t[R],t[R+2])+.006;t[R+1]<=he&&(t[R+1]=he,n[R]=n[R+1]=n[R+2]=0,u[v]=1,c[v]=0,f[v]=l[v])}c[v]>74&&u[v]===0&&p(v)}x.attributes.position.needsUpdate=!0,x.attributes.aLife.needsUpdate=!0},resize(w){m.uniforms.uHeight.value=Math.max(1,w)},get storm(){return S},get stats(){let w=0,_=0;for(let M of u)M===0?w++:M===1&&_++;return{airborne:w,settling:_,resting:i-w-_}}}}function nf({canvas:i,camera:e,pivot:t,targets:n,onShake:s}){let r=new Map,o=new Or,a=new oe,l=new bn(new L(0,2.62,0),2.14),c=new L(0,2.1,0),h=ye.degToRad(1),f=ye.degToRad(54),d=.72,u=1.34,p=1,x=0,m=0,g=0,S=0,w=0,_=[],M=0,b=!1,y=!1,v=!1,R=0,A=0,E=0,D=!1,B=0,P=1,F=1,G=0,O=-1/0,J=-1/0,W={x:0,y:0},j=new Yn,K=n.map(H=>{let k=H.group.userData.interactive==="tree",se=k?new qi(1.02,3,16):new _n(1.45,1.5,1.5),X=new Fe(se,j);return X.name=k?"Tree picking volume":"Cottage picking volume",X.position.y=k?1.5:.75,X.visible=!1,H.group.add(X),X});function he(H,k,se){i.addEventListener(H,k,se),_.push([H,k,se])}function Pe(H,k){let se=i.getBoundingClientRect();a.set((H-se.left)/se.width*2-1,-(k-se.top)/se.height*2+1),o.setFromCamera(a,e)}function V(H,k){Pe(H,k);for(let X of K)X.updateWorldMatrix(!0,!1);let se=o.intersectObjects(K,!1)[0];return se?n.find(X=>X.group===se.object.parent):null}function ae(H,k){return Pe(H,k),o.ray.intersectsSphere(l)}function ge(){G=1,s()}function Y(H,k,se){m-=H*(se?.48:1),se&&(M+=H*.52),g=ye.clamp(g+k,h-x,f-x)}function q(){e.position.setFromSphericalCoords(p*P,Math.PI/2-x-w,S),e.position.add(c),e.lookAt(c),e.updateMatrixWorld()}function ee(){S=Math.atan2(Math.sin(S),Math.cos(S)),M=Math.atan2(Math.sin(M),Math.cos(M)),m=g=A=E=0,O=-1/0,F=1,y=!0}he("pointerdown",H=>{if(H.button!==0)return;let k=performance.now();y=!1,H.pointerType==="touch"&&(J=k),i.focus({preventScroll:!0});let se=i.getBoundingClientRect(),X=ae(H.clientX,H.clientY);if(r.set(H.pointerId,{x:H.clientX,y:H.clientY,startX:H.clientX,startY:H.clientY,moved:!1,time:k,lastMove:k,lastMotion:k,active:X,touch:H.pointerType==="touch",sensitivity:4.7/ye.clamp(Math.min(se.width,se.height),520,900)}),b=X,i.setPointerCapture(H.pointerId),r.size>1){D=!0;let[te,ie]=r.values();v=r.size===2&&te.touch&&ie.touch&&!te.moved&&k-te.time<220,R=te.time;for(let pe of r.values())pe.moved=!0;B=Math.hypot(te.x-ie.x,te.y-ie.y)}A=E=0}),he("pointermove",H=>{let k=r.get(H.pointerId);if(!k){i.style.cursor=V(H.clientX,H.clientY)?"pointer":"grab";return}let se=performance.now(),X=Math.max((se-k.lastMove)/1e3,.001),te=H.clientX-k.x,ie=H.clientY-k.y;k.x=H.clientX,k.y=H.clientY,k.lastMove=se,(te||ie)&&(k.lastMotion=se);let pe=k.moved;if(Math.hypot(k.x-k.startX,k.y-k.startY)>5&&(k.moved=!0,v=!1),r.size===2){let[le,Me]=r.values(),ve=Math.hypot(le.x-Me.x,le.y-Me.y);B>1&&ve>1&&(F=ye.clamp(F*B/ve,d,u)),B=ve}else if(k.moved&&!D){let le=(pe?te:k.x-k.startX)*k.sensitivity,Me=(pe?ie:k.y-k.startY)*k.sensitivity*.58;Y(le,Me,k.active);let ve=1-Math.exp(-X*28);A=ye.lerp(A,ye.clamp(le/X,-6,6),ve),E=ye.lerp(E,ye.clamp(Me/X,-1.5,1.5),ve)}}),he("pointerup",H=>{let k=r.get(H.pointerId);if(!k)return;let se=performance.now();if(H.pointerType==="touch"&&(J=se),se-k.lastMotion>160&&(A=E=0),!D&&!k.moved&&k.active&&se-k.time<500){let X=H.pointerType==="touch";X&&se-O<330&&Math.hypot(k.x-W.x,k.y-W.y)<32?(ge(),O=-1/0):(V(H.clientX,H.clientY)?.activate(),X&&(O=se,W={x:k.x,y:k.y}))}r.delete(H.pointerId),r.size||(v&&se-R<380&&ee(),D=v=!1)});function fe(H){if(r.has(H.pointerId)){v=!1,r.delete(H.pointerId);for(let k of r.values())k.moved=!0;r.size||(D=!1),A=E=0}}return he("pointercancel",fe),he("lostpointercapture",fe),he("dblclick",H=>{if(performance.now()-J<700||H.sourceCapabilities?.firesTouchEvents){H.preventDefault();return}ae(H.clientX,H.clientY)&&(H.preventDefault(),ge())}),he("wheel",H=>{if(!H.altKey)return;H.preventDefault();let k=H.deltaMode===1?16:H.deltaMode===2?i.clientHeight:1;F=ye.clamp(F*Math.exp(H.deltaY*k*55e-5),d,u)},{passive:!1}),he("keydown",H=>{["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," ","+","=","-","t","T","h","H","Home"].includes(H.key)&&H.preventDefault(),(H.key==="ArrowLeft"||H.key==="ArrowRight")&&(y=!1,b=!0,A=H.key==="ArrowLeft"?-2.1:2.1),H.key==="ArrowUp"&&Y(0,.055,!1),H.key==="ArrowDown"&&Y(0,-.055,!1),H.key===" "&&ge(),(H.key==="+"||H.key==="=")&&(F=Math.max(d,F-.06)),H.key==="-"&&(F=Math.min(u,F+.06)),H.key.toLowerCase()==="t"&&n[0].activate(),H.key.toLowerCase()==="h"&&n[1].activate(),H.key==="Home"&&ee()}),{update(H,k){if(!r.size){let se=Math.exp(-k*4.8),X=Math.exp(-k*7);Y(A*(1-se)/4.8,E*(1-X)/7,b),A*=se,E*=X}G*=Math.exp(-k*3.2),y&&(M=ye.damp(M,0,11,k),Math.abs(M)<1e-4&&(M=0,y=!1)),t.rotation.y=M+Math.sin(H*42)*G*.019,t.rotation.x=Math.sin(H*36)*G*.012,P=ye.damp(P,F,9,k),S=ye.damp(S,m,17,k),w=ye.damp(w,g,17,k),q()},resize(H){p=H.length(),x=Math.asin(H.y/p),g=ye.clamp(g,h-x,f-x),w=ye.clamp(w,h-x,f-x),q()},resetView(){for(let H of r.keys())i.hasPointerCapture(H)&&i.releasePointerCapture(H);r.clear(),ee(),S=w=M=G=0,D=v=b=y=!1,P=F,t.rotation.x=t.rotation.y=0,q()},dispose(){for(let[H,k,se]of _)i.removeEventListener(H,k,se);r.clear()},get state(){return{yaw:M,pitch:w,azimuth:S,elevation:x+w,zoom:P,targetZoom:F}}}}var sf=[[0,.79,1.03],[.69,.52,.96],[1,.11,.89],[.8,-.37,.92],[0,-.55,.98],[-.8,-.37,.9],[-1,.11,.88],[-.64,.49,.95]],P_=[1,.961,.981,.947,.987,.969],I_=[[.246,.195,.015],[.403,.276,.019],[.565,.239,.015],[.728,.161,.01],[.859,.091,.006]];function rf(){let i=gt(4921),e=[],t=[],n=[],s=f=>(i()*2-1)*f;function r(f,d,u,p=.67){let x=e.length/3,m=sf.length;for(let S=0;S<f.length;S++){let[w,_,M]=f[S],b=f[Math.max(0,S-1)],y=f[Math.min(f.length-1,S+1)],v=y[0]-b[0],R=y[1]-b[1],A=d[S],E=A/Math.hypot(v,R),D=u+s(.036);for(let[B,P,F]of sf)e.push(w+R*B*E,_-v*B*E,M+P*A*p),t.push(D*F)}for(let S=0;S<f.length-1;S++)for(let w=0;w<m;w++){let _=x+S*m+w,M=x+S*m+(w+1)%m;n.push(_,M,_+m,M,M+m,_+m)}let g=x+(f.length-1)*m;for(let S=1;S<m-1;S++)n.push(x,x+S+1,x+S,g,g+S,g+S+1)}for(let f=0;f<6;f++){let d=Math.PI*(.5+f/3),u=Math.cos(d),p=Math.sin(d),x=P_[f],m=s(.018),g=s(.017),S=(_,M=0,b=0)=>{let y=Math.sin(Math.PI*_),v=M+m*y;return[x*_*u-v*p,x*_*p+v*u,b+g*y]};r([.074,.154,.228,.361,.466,.586,.716,.838,.925,1].map(_=>S(_)),[.029,.035,.028,.033,.026,.023,.017,.0125,.0068,.0012],.99+s(.022));for(let _ of[-1,1])for(let[M,[b,y,v]]of I_.entries()){let R=b+s(.012),A=x*y*(1+s(.1)),E=.51+s(.06),D=s(.013),B=(F,G=0,O=0,J=0)=>S(R+A*F*(E+.085*F)+G,_*(A*F*(.93-.105*F)+O),D*F+J);if(r([0,.2,.46,.7,.88,1].map(F=>B(F)),[v*.6,v,v*.9,v*.67,v*.4,.0015],.94+s(.025)),M===4)continue;let P=M<3?[[.28,.31],[.53,.38],[.76,.27]]:[[.35,.32],[.67,.27]];for(let[F,G]of P){let O=F+s(.042),J=A*G*(1+s(.14)),W=s(.008);r([B(O),B(O,J*.53,J*.16,W*.42),B(O,J,J*.38,W)],[v*.43,v*.39,9e-4],.86+s(.035),.57)}M<2&&i()>.35&&r([B(.45),B(.55,-.021,A*.2,D*.28)],[v*.33,.0011],.82,.55)}}let o=e.length/3,a=[[.043,-.01,.78],[.056,-.021,.88],[.103,-.021,.93],[.128,-.008,.87],[.123,.008,.9],[.093,.026,1.01],[.057,.021,.95],[.043,.01,.82]];for(let[f,d,u]of a)for(let p=0;p<6;p++){let x=Math.PI*(.5+p/3),m=f*(1+.017*Math.cos(p*2.4));e.push(m*Math.cos(x),m*Math.sin(x),d),t.push(u)}for(let f=0;f<a.length;f++){let d=(f+1)%a.length;for(let u=0;u<6;u++){let p=(u+1)%6,x=o+f*6+u,m=o+f*6+p,g=o+d*6+u,S=o+d*6+p;n.push(x,m,g,m,S,g)}}let l=0;for(let f=0;f<e.length;f+=3)l=Math.max(l,Math.hypot(e[f],e[f+1],e[f+2]));let c=new Ye;c.setAttribute("position",new Ee(e.map(f=>f/l),3)),c.setAttribute("aIce",new Ee(t,1)),c.setIndex(n);let h=c.toNonIndexed();return c.dispose(),h.computeVertexNormals(),h.boundingSphere=new bn(new L,1),h}function of(){let i=new je;i.name="Opening journey snow crystal";let e=rf(),t=new tt({uniforms:{uWarmth:{value:0},uOpacity:{value:1},uTime:{value:0},uBackdrop:{value:null},uRenderSize:{value:new oe(1,1)}},transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
      attribute float aIce;
      varying vec3 vNormalView, vPositionView, vCrystal;
      varying float vIce;
      void main() {
        vec4 point = modelViewMatrix * vec4(position, 1.);
        vNormalView = normalize(normalMatrix * normal);
        vPositionView = point.xyz;
        vCrystal = position;
        vIce = aIce;
        gl_Position = projectionMatrix * point;
      }`,fragmentShader:`
      uniform sampler2D uBackdrop;
      uniform vec2 uRenderSize;
      uniform float uWarmth, uOpacity, uTime;
      varying vec3 vNormalView, vPositionView, vCrystal;
      varying float vIce;
      void main() {
        vec3 normal = normalize(vNormalView);
        vec3 eye = normalize(-vPositionView);
        vec3 coolKey = normalize(vec3(-.29, .57, .77));
        vec3 coolRim = normalize(vec3(.73, -.29, .45));
        vec3 warmWindow = normalize(vec3(.66, .21, .62));
        float facing = clamp(dot(normal, eye), 0., 1.);
        float fresnel = pow(1. - facing, 3.2);
        float sky = max(0., dot(normal, coolKey));
        float keyReflection = max(0., dot(normal, normalize(coolKey + eye)));
        float rimReflection = max(0., dot(normal, normalize(coolRim + eye)));
        float etched = smoothstep(.61, .99, vIce);
        float silver = .27 * pow(keyReflection, 16.) + .64 * pow(keyReflection, 53.);
        silver += .26 * pow(rimReflection, 32.);

        // A few soft inclusions catch the light on the broader facets. Filter
        // them away once their projected pattern is smaller than a pixel.
        vec2 grain = vCrystal.xy * vec2(43., 51.);
        float fine = sin(grain.x * 4.4 + sin(grain.y * 2.1))
          * sin(grain.y * 4.9 - sin(grain.x * 2.6));
        float footprint = max(fwidth(grain.x), fwidth(grain.y));
        float frost = smoothstep(.52, .96, fine) * (1. - smoothstep(.32, .82, footprint));

        vec2 screenUv = gl_FragCoord.xy / uRenderSize;
        vec3 behind = texture2D(uBackdrop, screenUv + normal.xy * (.0010 + fresnel * .0014)).rgb;
        vec3 ice = behind * vec3(.77, .94, 1.04);
        ice += vec3(.10, .22, .39) * (.54 + sky * .64 + fresnel * .82);
        ice += vec3(.59, .79, 1.) * silver * (.71 + .27 * etched);
        ice += vec3(.37, .54, .67) * (.10 * etched + .18 * frost);

        float band = (vCrystal.x - .34 * vCrystal.y - .19 - .18 * sin(uTime * 1.22)) * 2.35;
        float paneReflection = max(0., dot(normal, normalize(warmWindow + eye)));
        float warmSpecular = .34 * pow(paneReflection, 8.) + .66 * pow(paneReflection, 29.);
        float warm = uWarmth * exp2(-band * band);
        ice = mix(ice, ice * vec3(1.18, .95, .72), warm * .29);
        ice += vec3(.95, .62, .32) * warm * (.12 + .19 * fresnel + .76 * warmSpecular);
        float alpha = uOpacity * clamp(.63 + .22 * fresnel + .15 * silver + .04 * warm, 0., .97);
        gl_FragColor = vec4(ice, alpha);
      }`});return i.add(new Fe(e,t)),{group:i,bindBackdrop(n,s,r){t.uniforms.uBackdrop.value=n,t.uniforms.uRenderSize.value.set(s,r)},update({warmth:n,opacity:s,time:r}){t.uniforms.uWarmth.value=n,t.uniforms.uOpacity.value=s,t.uniforms.uTime.value=r,i.visible=s>.001},dispose(){i.removeFromParent(),e.dispose(),t.dispose()}}}function L_(i){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=gt(61776),s=(a,l)=>a+(l-a)*n();t.scale(i/1024,i/1024),t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.strokeStyle=t.fillStyle="#fff",t.lineCap="round";function r(a,l,c,h,f,d,u){let p=(M,b)=>M+(b-M)*u(),x=Math.cos(c),m=Math.sin(c),g=p(-.08,.08)*h,S=M=>a+M*h*x-m*g*M*M,w=M=>l+M*h*m+x*g*M*M;if(t.globalAlpha=f,t.lineWidth=Math.max(.51,h*.016),t.beginPath(),t.moveTo(a,l),t.quadraticCurveTo(a+x*h*.5,l+m*h*.5,S(1),w(1)),t.stroke(),!d){u()<.28&&t.fillRect(S(1)-.5,w(1)-.5,p(.8,1.7),p(.8,1.7));return}let _=p(.085,.175);for(let M=p(.13,.3);M<.95;M+=_*p(.67,1.25))for(let b of[-1,1]){if(u()<.1)continue;let y=h*(1.13-M)*p(.29,.49),v=p(.79,1.24)*b;r(S(M),w(M),c+v,y,f*p(.69,.97),d-1,u)}}for(let a=0;a<224;a++){let l=s(0,1024),c=s(0,1024),h=a<82?s(29,71):s(7,32),f=s(0,Math.PI*2),d=a<82?Math.floor(s(2,5)):Math.floor(s(1,4)),u=Math.floor(s(0,268435456)),p=[0],x=[0];l<h*1.24&&p.push(1024),l>1024-h*1.24&&p.push(-1024),c<h*1.24&&x.push(1024),c>1024-h*1.24&&x.push(-1024);for(let m of p)for(let g of x){let S=gt(u);t.save(),t.translate(m,g);for(let w=0;w<d;w++){let _=f+w*Math.PI/3+(S()-.5)*.4;r(l,c,_,h*(.44+.56*S()),.2+.26*S(),h>40?2:1,S)}t.restore()}}for(let a=0;a<4100;a++){t.globalAlpha=s(.018,.27);let l=n()*1024,c=n()*1024;t.fillRect(l,c,s(.35,1.5),s(.42,1.45))}let o=new Fs(e);return o.name="Dendritic frost on the opening glass",o.wrapS=o.wrapT=xn,o.magFilter=xt,o.minFilter=Gt,o}var af=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,D_=`
  uniform sampler2D uImage;
  uniform vec2 uStep;
  varying vec2 vUv;
  void main() {
    vec3 total = vec3(0.);
    float weight = 0.;
    for (int i = -12; i <= 12; i++) {
      float x = float(i);
      float w = exp(-x * x * .017);
      total += texture2D(uImage, vUv + x * uStep).rgb * w;
      weight += w;
    }
    gl_FragColor = vec4(total / weight, 1.);
  }
`,F_=`
  uniform sampler2D tDiffuse;
  uniform sampler2D uSoftImage;
  uniform sampler2D uCrystals;
  uniform float uTime;
  uniform float uReveal;
  uniform float uAspect;
  uniform float uFocus;
  uniform float uSimple;
  uniform vec2 uOrigin;
  uniform vec2 uStar;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 cell = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(cell), hash(cell + vec2(1., 0.)), f.x),
      mix(hash(cell + vec2(0., 1.)), hash(cell + 1.), f.x), f.y);
  }

  void main() {
    vec2 proportion = vec2(uAspect, 1.);
    vec2 p = (vUv - .5) * proportion;
    vec2 d = (vUv - uOrigin) * proportion;
    vec2 grain = mat2(.982, .189, -.189, .982) * p;
    float crystal = texture2D(uCrystals, grain * 1.08 + vec2(.38, .58)).r;
    float shape = noise(p * 7. + vec2(12., 8.));
    float breaks = noise(mat2(.8, .6, -.6, .8) * p * 25. + 4.);
    float edgeDistance = max(abs(vUv.x - .51) * 2.04, abs(vUv.y - .52) * 2.08);
    float bank = smoothstep(.45, 1.10, edgeDistance + .28 * shape + .08 * breaks);
    float shards = smoothstep(.015, .44, crystal);

    // A narrow, crooked opening climbs toward the tree light first. It later
    // widens asymmetrically as separate pockets of frost melt into one.
    float spreading = smoothstep(.32, .71, uReveal);
    float towardStar = clamp(d.y / max(.12, uStar.y - uOrigin.y), 0., 1.);
    float driftToStar = (uStar.x - uOrigin.x) * uAspect * towardStar;
    d.x -= (driftToStar + .024 * sin(d.y * 9.) * (1. - towardStar)) * (1. - spreading);
    d.x *= mix(2.68, 1., spreading);
    d.y *= mix(mix(3.2, .66, step(0., d.y)), 1., spreading);
    float farCorner = length(max(uOrigin, 1. - uOrigin) * proportion);
    float radius = uReveal * max(1.03, farCorner + .18);
    float irregularity = (shape - .5) * .22 + (breaks - .52) * .092 + shards * .037;
    float contour = length(d) + irregularity - radius;
    float melt = (1. - smoothstep(-.052, .045, contour)) * smoothstep(.018, .12, uReveal);
    melt = mix(melt, 1., smoothstep(.90, 1., uReveal));
    float rim = exp(-abs(contour) * 49.) * smoothstep(.05, .23, uReveal)
      * (1. - smoothstep(.65, .98, uReveal));
    if (uSimple > .5) {
      melt = uReveal;
      rim = 0.;
    }

    vec2 starDistance = (vUv - uStar) * proportion;
    float starFocus = exp(-dot(starDistance, starDistance) * 655.) * melt;
    float focus = max(uFocus, starFocus * .92);
    vec2 drift = vec2(breaks - .5, shape - .5) * .025 / proportion * (1. - melt);
    vec3 diffuse = texture2D(uSoftImage, vUv + drift).rgb;
    vec3 sharp = texture2D(tDiffuse, vUv).rgb;
    vec3 dark = vec3(.0026, .0062, .015);
    vec3 blue = vec3(.009, .023, .048);
    vec2 glowPosition = (p - vec2(.015, -.028)) * vec2(.86, 1.9);
    float light = exp(-dot(glowPosition, glowPosition) * 2.1);
    float driftVeil = noise(p * vec2(4.6, 6.3) + vec2(uTime * -.013, uTime * .005));
    vec3 cloud = mix(dark, blue, light * (.33 + .67 * driftVeil));
    vec3 frosted = cloud + min(diffuse, vec3(.43)) * mix(.035, .009, bank);
    frosted += vec3(.004, .012, .026) * (.40 + .60 * shape) * bank;
    frosted += vec3(.087, .150, .221) * shards * mix(.043, .75, bank) * (.52 + .48 * shape);
    float leakingGold = clamp(diffuse.r - 1.12 * diffuse.b - .048, 0., .58);
    frosted += vec3(.26, .151, .050) * leakingGold * light * (1. - bank);
    vec3 world = mix(diffuse, sharp, smoothstep(.22, .98, focus));
    vec3 colour = mix(frosted, world, melt);
    colour += vec3(.102, .186, .306) * rim * (.018 + shards * .40) * (.4 + .6 * breaks);
    gl_FragColor = vec4(colour, 1.);
  }
`,sh=class extends Li{constructor(e){let t=L_(e?512:1024);super(new tt({name:"Winter opening frost and soft focus",depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tDiffuse:{value:null},uCrystals:{value:t},uSoftImage:{value:null},uTime:{value:0},uReveal:{value:0},uAspect:{value:1},uFocus:{value:0},uSimple:{value:0},uOrigin:{value:new oe(.5,.37)},uStar:{value:new oe(.46,.81)}},vertexShader:af,fragmentShader:F_})),this.crystals=t,this.scratch=new wt(1,1,{type:At,depthBuffer:!1}),this.soft=this.scratch.clone(),this.blurMaterial=new tt({name:"Winter opening soft light diffusion",depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uImage:{value:null},uStep:{value:new oe}},vertexShader:af,fragmentShader:D_}),this.blurQuad=new yn(this.blurMaterial),this.uniforms.uSoftImage.value=this.soft.texture}setSize(e,t){let n=Math.max(1,Math.ceil(e/6)),s=Math.max(1,Math.ceil(t/6));this.scratch.setSize(n,s),this.soft.setSize(n,s)}render(e,t,n){let s=this.blurMaterial.uniforms,{uAspect:r,uReveal:o}=this.uniforms,a=Math.min(1,o.value/.3),c=.0072-.0048*(a*a*(3-2*a));s.uImage.value=n.texture,s.uStep.value.set(c/r.value,0),e.setRenderTarget(this.scratch),this.blurQuad.render(e),s.uImage.value=this.scratch.texture,s.uStep.value.set(0,c),e.setRenderTarget(this.soft),this.blurQuad.render(e),super.render(e,t,n)}dispose(){this.crystals.dispose(),this.crystals.image.width=this.crystals.image.height=0,this.scratch.dispose(),this.soft.dispose(),this.blurMaterial.dispose(),this.blurQuad.dispose(),super.dispose()}};function lf({mobile:i=!1}={}){return new sh(i)}var cf=6.65,N_=.95,U_=.65,O_=2.4,{lerp:tr,smoothstep:B_}=ye,Rt=(i,e,t)=>B_(i,e,t),rh=class extends vn{constructor(e,t,n){super(),this.needsSwap=!1,this.camera=e,this.crystal=t,this.scene=new li,this.scene.add(t.group),this.resolutionScale=n?.84:1,this.layer=new wt(1,1,{type:At,samples:n?0:2}),this.viewPosition=new L,this.clearColor=new we,this.defocus=0,this.quad=new yn(new tt({transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uIce:{value:this.layer.texture},uOffset:{value:new oe},uIceBounds:{value:new Pt}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0., 1.);
        }`,fragmentShader:`
        uniform sampler2D uIce;
        uniform vec2 uOffset;
        uniform vec4 uIceBounds;
        varying vec2 vUv;
        void main() {
          if (any(greaterThan(abs(vUv - uIceBounds.xy), uIceBounds.zw))) discard;
          // The ice target stores premultiplied radiance. Filter colour and
          // coverage together so softening never makes dark fringing.
          vec4 ice = texture2D(uIce, vUv) * .44;
          ice += .14 * texture2D(uIce, vUv + uOffset * vec2(1., .43));
          ice += .14 * texture2D(uIce, vUv + uOffset * vec2(-1., -.43));
          ice += .14 * texture2D(uIce, vUv + uOffset * vec2(-.43, 1.));
          ice += .14 * texture2D(uIce, vUv + uOffset * vec2(.43, -1.));
          gl_FragColor = ice;
        }`}))}setSize(e,t){this.layer.setSize(Math.max(1,Math.round(e*this.resolutionScale)),Math.max(1,Math.round(t*this.resolutionScale)))}render(e,t,n){let{group:s}=this.crystal;if(!s.visible)return;let r=this.camera,o=this.viewPosition.copy(s.position).applyMatrix4(r.matrixWorldInverse),a=s.scale.x,l=-o.z,c=r.projectionMatrix.elements,h=Math.max(r.near,l-a),f=this.quad.material.uniforms,d=(.18+1.63*this.defocus)*Math.max(.75,this.layer.height/810);f.uOffset.value.set(d/this.layer.width,d/this.layer.height),f.uIceBounds.value.set(.5+o.x*c[0]/(2*l),.5+o.y*c[5]/(2*l),.68*c[0]*a/h+f.uOffset.value.x*3,.68*c[5]*a/h+f.uOffset.value.y*3);let u=e.getRenderTarget(),p=e.autoClear;e.getClearColor(this.clearColor);let x=e.getClearAlpha();try{e.autoClear=!1,e.setRenderTarget(this.layer),e.setClearColor(0,0),e.clear(!0,!0,!1),this.crystal.bindBackdrop(n.texture,this.layer.width,this.layer.height),e.render(this.scene,r),e.setRenderTarget(this.renderToScreen?null:n),this.quad.render(e)}finally{e.autoClear=p,e.setClearColor(this.clearColor,x),e.setRenderTarget(u)}}dispose(){this.layer.dispose(),this.quad.material.dispose(),this.quad.dispose()}};function hf({camera:i,canvas:e,button:t,replayButton:n,interaction:s,composer:r,volume:o,star:a,ribbonLanding:l,mobile:c}){let h=matchMedia("(prefers-reduced-motion: reduce)"),f=of(),d=lf({mobile:c}),u=new rh(i,f,c);r.addPass(d),r.addPass(u);let p=new L,x=new L(0,2.1,0),m=new oe,g=new oe(.5,.37),S=new L,w=new L,_=new qt,M="waiting",b=0,y=0,v=h.matches,R=1.52,A=0,E,D=!1,B=!1,P=0;function F(V){M=V,e.parentElement.dataset.intro=V,t.dataset.stage=V,n.hidden=V!=="complete"}function G(V,ae){let ge=Rt(ae,.92,4.02),q=1-Rt(ae,4.72,cf);V.position.copy(p),x.set(0,2.1,0),v||(V.position.x+=(.065-ge*.26)*q,V.position.y+=(.19-ge*.53)*q,V.position.z+=(.12-ge*.72)*q,x.x-=ge*.23*q,x.y+=(.13-ge*.3)*q),V.lookAt(x),V.updateMatrixWorld()}function O(V,ae,ge,Y){let q=ge*Math.tan(ye.degToRad(V.fov*.5));return Y.set((ae.x*2-1)*q*V.aspect,(ae.y*2-1)*q,-ge).applyMatrix4(V.matrixWorld)}function J(){_.aspect=i.aspect,_.fov=i.fov,G(_,1);let V=O(_,g,R,new L),ae=m.set(.507,.33),ge=tr(R,p.z-2.5,.47),Y=O(_,ae,ge,new L),q=new L(-.96,2,2.29);Y.y=tr(V.y,q.y,.53),E=new It([V,Y,q,new L(-1.39,1.1,2.27),l.clone().add(new L(0,.018,.018))])}function W(){let V=v?1:Rt(y,0,2.8);m.set(tr(.567,.487,V),tr(.327,.374,V)),v||(m.x+=.0045*Math.sin(y*1.03),m.y+=.006*Math.sin(y*1.56)),g.copy(m),R=tr(1.13,1.52,V),A=v?.06:.22*Math.sin(y*1.09)}function j(){v=h.matches,J(),F("revealing")}function K(V){M==="waiting"&&(V.preventDefault(),D||=V.detail===0,j())}function he(V){M==="complete"&&(D=V.detail===0,v=h.matches,B=!0,b=y=P=0,e.inert=!0,t.hidden=!1,t.style.setProperty("--greeting-opacity","0"),d.enabled=!0,d.uniforms.uAspect.value=i.aspect,d.uniforms.uReveal.value=1,F("covering"))}function Pe(){F("complete"),d.enabled=u.enabled=!1,o.setIntroAir(0,0),t.hidden=!0,e.inert=!1,D&&e.focus({preventScroll:!0})}return F("waiting"),e.inert=!0,t.hidden=!1,t.addEventListener("click",K),n.addEventListener("click",he),{get active(){return M!=="complete"},resize(){p.copy(i.position),d.uniforms.uAspect.value=i.aspect,M==="revealing"&&J()},update(V){if(M==="complete")return;let ae=d.uniforms;if(M==="covering"){if(ae.uReveal.value>0){P+=V,ae.uTime.value=0,ae.uSimple.value=1,ae.uFocus.value=1,ae.uReveal.value=1-Rt(P,0,v?.3:U_);return}s.resetView(),p.copy(i.position),u.enabled=!0,F("waiting"),D&&t.focus({preventScroll:!0})}M==="waiting"?(y+=V,v=h.matches,W(),B&&y>=(v?1.45:O_)&&j()):b+=V;let ge=v?N_:cf;if(b>=ge){Pe();return}G(i,b),ae.uTime.value=v?0:y+b,ae.uSimple.value=v?1:0,ae.uReveal.value=v?Rt(b,.05,ge):.33*Rt(b,.28,2.02)+.67*Rt(b,2.2,6.45),ae.uFocus.value=v?Rt(b,.08,ge):.33*Rt(b,1.3,3.12)+.67*Rt(b,2.76,5.27),M==="waiting"?ae.uOrigin.value.copy(g):ae.uOrigin.value.copy(g).lerp(m.set(.5,.5),Rt(b,2,4.6)*.62),a.getWorldPosition(w).project(i),ae.uStar.value.set(w.x*.5+.5,w.y*.5+.5),o.setIntroAir((1-Rt(b,v?.06:2.42,ge))*.85,v?0:Rt(b,1.85,6.32));let q=(v?1:tr(B?0:.76,1,Rt(y,0,.84)))*(1-Rt(b,.08,v?.32:.76));t.style.setProperty("--greeting-opacity",q.toFixed(3));let ee=Rt(b,1,6.38),fe=v?0:ee;fe>0?E.getPoint(fe,S):O(i,g,R,S);let H=Rt(b,.04,.85),k=v?.1:.06+.12*Math.pow(.5+.5*Math.sin(y*1.09),5)+.64*(H-Rt(b,.91,1.8))+.87*(Rt(b,2.85,3.65)-Rt(b,4.18,5.04));f.group.position.copy(S),f.group.scale.setScalar(.096+.135*Rt(fe,.11,.46)-.195*Rt(fe,.63,1));let se=v?0:.075*Math.sin(y*.81)*(1-H);f.group.rotation.set(.14+se+.32*Math.sin(fe*6.5),A+.78*H-.86*fe,-.15+.57*H+1.48*fe),u.defocus=v?.27:.32-.23*Rt(b,1.05,3.44)+.44*Rt(b,4.54,6.27),f.update({time:ae.uTime.value,warmth:k,opacity:v?1-Rt(b,.04,.67):Rt(y+b,0,.83)*(1-Rt(b,6.15,6.56))})},dispose(){t.removeEventListener("click",K),n.removeEventListener("click",he),r.removePass(d),r.removePass(u),d.dispose(),u.dispose(),f.dispose(),o.setIntroAir(0,0),t.hidden=n.hidden=!0,e.inert=!1}}}var co={light:{snow:.15,wind:0,gust:0,fallSpeed:1,fogDensity:1,groundDensity:1,cloudCover:0},heavy:{snow:.54,wind:.24,gust:.16,fallSpeed:1.38,fogDensity:1.54,groundDensity:1.38,cloudCover:.25},blizzard:{snow:1,wind:2.55,gust:.92,fallSpeed:2.6,fogDensity:2.55,groundDensity:2.15,cloudCover:.8}},H_=Object.keys(co.light),z_=new Set(["wind","gust","fallSpeed"]);function uf(i){let e={...co.light},t="light";return{get mode(){return t},select(n){Object.hasOwn(co,n)&&(t=n)},update(n){let s=1-Math.exp(-n*2.25),r=co[t];for(let o of H_){let a=co.light[o],l=i.matches&&z_.has(o)?.45:1,c=a+(r[o]-a)*l,h=c-e[o];e[o]=Math.abs(h)<1e-4?c:e[o]+h*s}return e}}}function df({element:i,onSelect:e}){let t=i.ownerDocument,n=i.querySelector(".weather-trigger"),s=n.querySelector(".weather-current"),r=i.querySelector("#winter-weather-options"),o=Array.from(r.querySelectorAll("button[data-mode]")),a=o.find(p=>p.getAttribute("aria-pressed")==="true");function l(p){r.hidden=!p,n.setAttribute("aria-expanded",String(p))}function c(p){let x=r.hidden;l(x),x&&p.detail===0&&a.focus()}function h(p){let x=p.target.closest("button[data-mode]");!x||!r.contains(x)||(l(!1),x!==a&&(a.setAttribute("aria-pressed","false"),a=x,a.setAttribute("aria-pressed","true"),s.textContent=a.textContent,n.setAttribute("aria-label",`天气模式，当前${a.textContent}`),e(a.dataset.mode)),n.focus({preventScroll:!0}))}function f(p){if(!r.hidden&&(p.key==="Escape"&&(p.preventDefault(),l(!1),n.focus({preventScroll:!0})),p.key==="ArrowUp"||p.key==="ArrowDown")){p.preventDefault();let x=o.indexOf(t.activeElement),m=p.key==="ArrowDown"?1:-1,g=x===-1?o.indexOf(a):(x+m+o.length)%o.length;o[g].focus()}}function d(p){!r.hidden&&!i.contains(p.target)&&l(!1)}function u(p){p.relatedTarget&&!i.contains(p.relatedTarget)&&l(!1)}return n.addEventListener("click",c),r.addEventListener("click",h),i.addEventListener("keydown",f),i.addEventListener("focusout",u),t.addEventListener("pointerdown",d),{setVisible(p){i.hidden!==!p&&(i.hidden=!p,p||l(!1))},dispose(){n.removeEventListener("click",c),r.removeEventListener("click",h),i.removeEventListener("keydown",f),i.removeEventListener("focusout",u),t.removeEventListener("pointerdown",d),l(!1),i.hidden=!0}}}var Qn=document.querySelector("#scene"),oh=Qn.parentElement;function ff(){return{w:Math.max(1,oh.clientWidth),h:Math.max(1,oh.clientHeight)}}var Ni=matchMedia("(pointer: coarse)").matches,bt;try{bt=new rl({canvas:Qn,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch{document.querySelector("#fallback").hidden=!1}if(bt){let G=function(){let{w:Me,h:ve}=ff();n.aspect=Me/ve,n.updateProjectionMatrix();let We=Math.max(9.55,8.2/n.aspect);_.resize(new L(0,1,We)),D?.active&&D.resize(),bt.setSize(Me,ve),M.setSize(Me,ve),c.resize(ve*bt.getPixelRatio(),Me/ve),m.resize(ve*bt.getPixelRatio())},q=function(Me){if(O=0,j||K||document.hidden)return;O=requestAnimationFrame(q);let ve=Math.max(0,(Me-J)/1e3),We=Math.min(ve,.045);J=Me,W+=We,_.update(W,We),D?.active&&D.update(ve);let He=!D?.active;F!==He&&(F=He,P?.setVisible(F));let Xe=B.update(We);if(u.update(W,We),p.update(W,We),c.update(W,We,Xe),R.setWeather(Xe,We,W),R.update(W,We),g.tree=u.light.intensity/S,g.house=p.light.intensity/w,m.update(W,We,g),(!Number.isFinite(ge)||Math.abs(h.rotation.y-ge)>.003||Math.abs(h.rotation.x-Y)>.003)&&(bt.shadowMap.needsUpdate=!0,ge=h.rotation.y,Y=h.rotation.x),bt.info.reset(),M.render(),Pe++,ae++,We>.036&&he++,ae>=30){let N=_.state;Qn.dataset.renderStats=JSON.stringify({fps:Math.round(ae*1e3/Math.max(1,Me-V)),calls:bt.info.render.calls,triangles:bt.info.render.triangles,rotation:+N.yaw.toFixed(3),zoom:+N.zoom.toFixed(3),azimuthDeg:Math.round(ye.radToDeg(N.azimuth))%360,elevationDeg:Math.round(ye.radToDeg(N.elevation)),storm:+m.storm.toFixed(3),treeLight:+u.light.intensity.toFixed(2),houseLight:+p.light.intensity.toFixed(2),weather:B.mode,weatherWind:+Xe.wind.toFixed(2),outdoorSnow:c.snowCount,fogQuality:R.quality,fogSize:[R.fogTarget.width,R.fogTarget.height],fogSteps:R.fogMaterial.uniforms.uSteps.value}),V=Me,ae=0}Pe===240&&he>130&&bt.getPixelRatio()>1&&(bt.setPixelRatio(1),M.setPixelRatio(1),G())},ee=function(){cancelAnimationFrame(O),O=0},fe=function(){j||K||document.hidden||O||(J=performance.now(),V=J,ae=0,O=requestAnimationFrame(q))},H=function(){document.hidden?ee():k()},k=function(){document.body.dataset.route==="home"?fe():ee()},X=function(Me){Me.persisted?ee():le()},te=function(){fe()},ie=function(Me){Me.preventDefault(),K=!0,ee()},pe=function(){location.reload()},le=function(){if(!j){j=!0,ee(),window.removeEventListener("resize",G),document.removeEventListener("visibilitychange",H),window.removeEventListener("pagehide",X),window.removeEventListener("pageshow",te),Qn.removeEventListener("webglcontextlost",ie),Qn.removeEventListener("webglcontextrestored",pe),P?.dispose(),D?.dispose(),_.dispose();for(let Me of M.passes)Me.dispose?.();hl(e),t.dispose(),M.dispose(),bt.dispose(),delete window.__snowGlobe}},i=ff(),e=new li;e.background=new we(198929),bt.setPixelRatio(Math.min(devicePixelRatio,Ni?1.4:1.75)),bt.setSize(i.w,i.h),bt.shadowMap.enabled=!0,bt.shadowMap.type=ji,bt.shadowMap.autoUpdate=!1,bt.shadowMap.needsUpdate=!0,bt.transmissionResolutionScale=Ni?.6:1,bt.toneMapping=es,bt.toneMappingExposure=.94,bt.outputColorSpace=Bt;let t=jd(bt);e.environment=t.texture,e.environmentIntensity=.56;let n=new qt(36,i.w/i.h,.1,90);e.add(new Dr(12045538,6706763,.88));let s=new Qi(14871551,2.85);s.position.set(-3.7,4.8,-4.3),s.castShadow=!0,s.shadow.mapSize.set(Ni?1024:2048,Ni?1024:2048),s.shadow.camera.left=-4,s.shadow.camera.right=4,s.shadow.camera.top=5,s.shadow.camera.bottom=-4,s.shadow.camera.near=.5,s.shadow.camera.far=18,s.shadow.normalBias=.014,s.shadow.bias=-15e-5,s.shadow.radius=4,s.shadow.intensity=.69,s.target.position.set(0,1.3,0),e.add(s,s.target);let r=new Qi(12111846,1.12);r.position.set(-3.8,4.6,4.2),e.add(r);let o=new Qi(16768962,.79);o.position.set(1,3,6),e.add(o);let a=new Nr(16762779,16,7,.59,.95,2);a.position.set(-3.4,1.75,2.4),a.target.position.set(-.45,.54,.89),e.add(a,a.target);let l=new ui(11785195,7.6,9,2);l.position.set(-1.8,1.35,-2.5),e.add(l);let c=ef(e,{mobile:Ni}),h=new je;h.name="SnowGlobe pivot",h.position.y=2.05,e.add(h);let f=new je;f.name="SnowGlobe",f.position.y=-2.05,h.add(f);let d=Ud();d.scale.y=1.7,f.add(d,Hd(),kd());let u=Xc({height:2.9,radius:.99,seed:73});u.group.position.set(-.3,Vt(-.3,-.19),-.19),f.add(u.group);let p=Fd({seed:27});p.group.position.set(.83,Vt(.83,.3),.3),p.group.rotation.y=-.3,p.group.scale.setScalar(.91),f.add(p.group);let x=[];for(let[Me,ve,We,He,Xe]of[[-1.12,-.42,1.55,.4,13],[1.1,-.65,1.65,.41,18],[.1,-1.12,1.39,.36,24],[-1.12,.5,.67,.24,52],[.95,1.02,.54,.23,42],[.05,1.31,.36,.17,93]]){let N=Xc({height:We,radius:He,decorated:!1,seed:Xe});N.group.position.set(Me,Vt(Me,ve),ve),f.add(N.group),x.push(N)}let m=tf({count:Ni?1100:2e3});f.add(m.points,Gd());let g={tree:1,house:1};u.update(0,0);let S=u.light.intensity,w=p.light.intensity;for(let Me of f.children)Me!==d&&(Me.position.y+=.47);let _=nf({canvas:Qn,camera:n,pivot:h,targets:[u,p],onShake:()=>m.shake()}),M=new cl(bt,new wt(i.w,i.h,{type:At,samples:2})),b=new URLSearchParams(location.search),y={};for(let Me of["density","groundDensity","scattering","anisotropy","windSpeed","warp","groundHeight","maxDistance"]){let ve=b.get(Me);ve!==null&&Number.isFinite(Number(ve))&&(y[Me]=Number(ve))}let v=["high","medium","low"].includes(b.get("fog"))?b.get("fog"):void 0,R=new dl(e,n,{atmosphere:c,globe:f,mobile:Ni,quality:v,config:y}),A={scatter:1,density:2,transmittance:2,depth:3,ground:4}[b.get("fogDebug")]||0;R.setDebug(A),M.addPass(R),A||(M.addPass(new Ks(new oe(i.w,i.h),.145,.18,1.7)),M.addPass(Cd()));let E=(location.hash.replace(/^#/,"").split("?")[0]||"/")==="/",D=A||b.get("intro")==="off"||!E?null:hf({camera:n,canvas:Qn,composer:M,volume:R,mobile:Ni,interaction:_,button:document.querySelector("#winter-intro"),replayButton:document.querySelector("#winter-replay"),star:u.group.getObjectByName("Faceted amber star"),ribbonLanding:c.ribbonLanding});D||(Qn.parentElement.dataset.intro="complete");let B=uf(matchMedia("(prefers-reduced-motion: reduce)")),P=A?null:df({element:document.querySelector("#winter-weather"),onSelect:B.select}),F=!D?.active;P?.setVisible(F),M.addPass(new fl),G(),window.addEventListener("resize",G),typeof ResizeObserver=="function"&&new ResizeObserver(()=>G()).observe(oh);let O=0,J=performance.now(),W=0,j=!1,K=!1,he=0,Pe=0,V=performance.now(),ae=0,ge=NaN,Y=NaN;bt.info.autoReset=!1,(typeof MutationObserver=="function"?new MutationObserver(k):null)?.observe(document.body,{attributes:!0,attributeFilter:["data-route"]}),document.addEventListener("visibilitychange",H),window.addEventListener("pagehide",X),window.addEventListener("pageshow",te),Qn.addEventListener("webglcontextlost",ie),Qn.addEventListener("webglcontextrestored",pe),fe(),window.__snowGlobe={scene:e,camera:n,renderer:bt,globe:f,tree:u,house:p,interiorSnow:m,interaction:_,volume:R,ready:!0,get stats(){return{drawCalls:bt.info.render.calls,triangles:bt.info.render.triangles,geometries:bt.info.memory.geometries,textures:bt.info.memory.textures}}}}})();
