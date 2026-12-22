var Cn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iu=0,gc=1,nu=2;var Zn=1,su=2,Os=3,In=0,qe=1,Ve=2,ke=0,Bs=1,$n=2,_c=3,xc=4,zs=5;var li=100,ru=101,ou=102,au=103,lu=104,hn=200,Hs=201,cu=202,hu=203,vc=204,yc=205,kr=206,uu=207,Wr=208,du=209,fu=210,pu=211,mu=212,gu=213,_u=214,Yo=0,Zo=1,$o=2,vs=3,Jo=4,Ko=5,jo=6,Qo=7,wa=0,xu=1,vu=2,qi=0,Xr=1,qr=2,Yr=3,Jn=4,Zr=5,$r=6,Jr=7;var bc=300,Kn=301,Gs=302,Ta=303,Ea=304,je=1e3,Bi=1001,ta=1002,Ie=1003,yu=1004;var Kr=1005;var ni=1006,Aa=1007;var un=1008;var ti=1009,Sc=1010,Mc=1011,Vs=1012,Ra=1013,Li=1014,wi=1015,Ce=1016,Ca=1017,Pa=1018,dn=1020,wc=35902,Tc=35899,Ec=1021,Ac=1022,xi=1023,an=1026,Ni=1027,Ia=1028,Da=1029,Dn=1030,La=1031;var Na=1033,jr=33776,Qr=33777,to=33778,eo=33779,Ua=35840,Fa=35841,Oa=35842,Ba=35843,za=36196,Ha=37492,Ga=37496,Va=37488,ka=37489,io=37490,Wa=37491,Xa=37808,qa=37809,Ya=37810,Za=37811,$a=37812,Ja=37813,Ka=37814,ja=37815,Qa=37816,tl=37817,el=37818,il=37819,nl=37820,sl=37821,rl=36492,ol=36494,al=36495,ll=36283,cl=36284,no=36285,hl=36286;var ur=2300,ea=2301,Wo=2302,sc=2303,rc=2400,oc=2401,ac=2402;var bu=3200;var ks=0,Su=1,vi="",Pe="srgb",Hn="srgb-linear",dr="linear",pe="srgb";var Xo=7680;var Mu=519,wu=512,Tu=513,Eu=514,Rc=515,Au=516,Ru=517,Cc=518,Pc=519,Cu=35044;var Ic="300 es",Si=2e3,ys=2001;function nf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pu(){let n=bs("canvas");return n.style.display="block",n}var bh={},Ss=null;function Dc(...n){let t="THREE."+n.shift();Ss?Ss("log",t,...n):console.log(t,...n)}function Iu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Jt(...n){n=Iu(n);let t="THREE."+n.shift();if(Ss)Ss("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Kt(...n){n=Iu(n);let t="THREE."+n.shift();if(Ss)Ss("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function or(...n){let t=n.join(" ");t in bh||(bh[t]=!0,Jt(...n))}function Du(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Lu={[Yo]:Yo,[$o]:jo,[Jo]:Jo,[vs]:Ko,[Zo]:Zo,[jo]:$o,[Qo]:Qo,[Ko]:vs},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=1234567,ar=Math.PI/180,Ms=180/Math.PI;function jn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function Lc(n,t){return(n%t+t)%t}function rf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function of(n,t,e){return n!==t?(e-n)/(t-n):0}function lr(n,t,e){return(1-e)*n+e*t}function af(n,t,e,i){return lr(n,t,1-Math.exp(-e*i))}function lf(n,t=1){return t-Math.abs(Lc(n,t*2)-t)}function cf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function hf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function uf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function df(n,t){return n+Math.random()*(t-n)}function ff(n){return n*(.5-Math.random())}function pf(n){n!==void 0&&(Sh=n);let t=Sh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mf(n){return n*ar}function gf(n){return n*Ms}function _f(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function xf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Nc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vf(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(n,t){if(t.constructor===Float32Array)return n;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Uu(n,t){if(t.constructor===Float32Array)return n;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Qn={DEG2RAD:ar,RAD2DEG:Ms,generateUUID:jn,clamp:re,euclideanModulo:Lc,mapLinear:rf,inverseLerp:of,lerp:lr,damp:af,pingpong:lf,smoothstep:cf,smootherstep:hf,randInt:uf,randFloat:df,randFloatSpread:ff,seededRandom:pf,degToRad:mf,radToDeg:gf,isPowerOfTwo:_f,ceilPowerOfTwo:xf,floorPowerOfTwo:Nc,setQuaternionFromProperEuler:vf,normalize:Uu,denormalize:Nu},Gc=class Gc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gc.prototype.isVector2=!0;var nt=Gc,pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||l!==d||c!==u||h!==m){let g=l*d+c*u+h*m+f*_;g<0&&(d=-d,u=-u,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),b=Math.sin(x);p=Math.sin(p*x)/b,a=Math.sin(a*x)/b,l=l*p+d*a,c=c*p+u*a,h=h*p+m*a,f=f*p+_*a}else{l=l*p+d*a,c=c*p+u*a,h=h*p+m*a,f=f*p+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-a*u,t[e+2]=c*m+h*u+a*d-l*f,t[e+3]=h*m-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vc=class Vc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vc.prototype.isVector3=!0;var L=Vc,Ul=new L,Mh=new pi,kc=class kc{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],_=s[0],g=s[3],p=s[6],x=s[1],b=s[4],v=s[7],T=s[2],w=s[5],y=s[8];return r[0]=o*_+a*x+l*T,r[3]=o*g+a*b+l*w,r[6]=o*p+a*v+l*y,r[1]=c*_+h*x+f*T,r[4]=c*g+h*b+f*w,r[7]=c*p+h*v+f*y,r[2]=d*_+u*x+m*T,r[5]=d*g+u*b+m*w,r[8]=d*p+u*v+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,m=e*f+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kc.prototype.isMatrix3=!0;var te=kc,Fl=new te,wh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yf(){let n={enabled:!0,workingColorSpace:Hn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=on(s.r),s.g=on(s.g),s.b=on(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hn]:{primaries:t,whitePoint:i,transfer:dr,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),n}var he=yf();function on(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ns,ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ns===void 0&&(ns=bs("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ns}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=on(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(on(e[i]/255)*255):e[i]=on(e[i]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bf=0,ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ol(s[o].image)):r.push(Ol(s[o]))}else r=Ol(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ol(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ia.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Sf=0,Bl=new L,Qe=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=ni,o=un,a=xi,l=ti,c=n.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=jn(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case je:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case je:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=bc;Qe.DEFAULT_ANISOTROPY=1;var Wc=class Wc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(u+1)/2,T=(p+1)/2,w=(h+d)/4,y=(f+_)/4,M=(m+g)/4;return b>v&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=y/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=M/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=y/r,s=M/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wc.prototype.isVector4=!0;var Me=Wc,na=class extends Pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},we=class extends na{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fr=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ma=class Ma{constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,m,_,g)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ma().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,_=c*f;e[0]=d+_*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mf,t,wf)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),mn.crossVectors(i,ui),mn.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),mn.crossVectors(i,ui)),mn.normalize(),bo.crossVectors(ui,mn),s[0]=mn.x,s[4]=bo.x,s[8]=ui.x,s[1]=mn.y,s[5]=bo.y,s[9]=ui.y,s[2]=mn.z,s[6]=bo.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],b=i[7],v=i[11],T=i[15],w=s[0],y=s[4],M=s[8],P=s[12],R=s[1],I=s[5],O=s[9],F=s[13],C=s[2],z=s[6],V=s[10],G=s[14],ct=s[3],X=s[7],st=s[11],at=s[15];return r[0]=o*w+a*R+l*C+c*ct,r[4]=o*y+a*I+l*z+c*X,r[8]=o*M+a*O+l*V+c*st,r[12]=o*P+a*F+l*G+c*at,r[1]=h*w+f*R+d*C+u*ct,r[5]=h*y+f*I+d*z+u*X,r[9]=h*M+f*O+d*V+u*st,r[13]=h*P+f*F+d*G+u*at,r[2]=m*w+_*R+g*C+p*ct,r[6]=m*y+_*I+g*z+p*X,r[10]=m*M+_*O+g*V+p*st,r[14]=m*P+_*F+g*G+p*at,r[3]=x*w+b*R+v*C+T*ct,r[7]=x*y+b*I+v*z+T*X,r[11]=x*M+b*O+v*V+T*st,r[15]=x*P+b*F+v*G+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],_=t[7],g=t[11],p=t[15],x=l*u-c*d,b=a*u-c*f,v=a*d-l*f,T=o*u-c*h,w=o*d-l*h,y=o*f-a*h;return e*(_*x-g*b+p*v)-i*(m*x-g*T+p*w)+s*(m*b-_*T+p*y)-r*(m*v-_*w+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=e*a-i*o,b=e*l-s*o,v=e*c-r*o,T=i*l-s*a,w=i*c-r*a,y=s*c-r*l,M=h*_-f*m,P=h*g-d*m,R=h*p-u*m,I=f*g-d*_,O=f*p-u*_,F=d*p-u*g,C=x*F-b*O+v*I+T*R-w*P+y*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(a*F-l*O+c*I)*z,t[1]=(s*O-i*F-r*I)*z,t[2]=(_*y-g*w+p*T)*z,t[3]=(d*w-f*y-u*T)*z,t[4]=(l*R-o*F-c*P)*z,t[5]=(e*F-s*R+r*P)*z,t[6]=(g*v-m*y-p*b)*z,t[7]=(h*y-d*v+u*b)*z,t[8]=(o*O-a*R+c*M)*z,t[9]=(i*R-e*O-r*M)*z,t[10]=(m*w-_*v+p*x)*z,t[11]=(f*v-h*w-u*x)*z,t[12]=(a*P-o*I-l*M)*z,t[13]=(e*I-i*P+s*M)*z,t[14]=(_*b-m*T-g*x)*z,t[15]=(h*T-f*b+d*x)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,m=r*f,_=o*h,g=o*f,p=a*f,x=l*c,b=l*h,v=l*f,T=i.x,w=i.y,y=i.z;return s[0]=(1-(_+p))*T,s[1]=(u+v)*T,s[2]=(m-b)*T,s[3]=0,s[4]=(u-v)*w,s[5]=(1-(d+p))*w,s[6]=(g+x)*w,s[7]=0,s[8]=(m+b)*y,s[9]=(g-x)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ss.set(s[0],s[1],s[2]).length(),a=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ai.copy(this);let c=1/o,h=1/a,f=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,e.setFromRotationMatrix(Ai),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Si,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Si)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ys)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Si,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Si)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ys)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ma.prototype.isMatrix4=!0;var oe=Ma,ss=new L,Ai=new oe,Mf=new L(0,0,0),wf=new L(1,1,1),mn=new L,bo=new L,ui=new L,Eh=new oe,Ah=new pi,Hi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tf=0,Rh=new L,rs=new pi,tn=new oe,So=new L,Qs=new L,Ef=new L,Af=new pi,Ch=new L(1,0,0),Ph=new L(0,1,0),Ih=new L(0,0,1),Dh={type:"added"},Rf={type:"removed"},os={type:"childadded",child:null},zl={type:"childremoved",child:null},Ne=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Hi,i=new pi,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new te}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?So.copy(t):So.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(Qs,So,this.up):tn.lookAt(So,Qs,this.up),this.quaternion.setFromRotationMatrix(tn),s&&(tn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(tn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dh),os.child=t,this.dispatchEvent(os),os.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rf),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dh),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ne.DEFAULT_UP=new L(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Se=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cf={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Lc(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Hl(o,r,t+1/3),this.g=Hl(o,r,t),this.b=Hl(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let i=Fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return he.workingToColorSpace(Je.copy(this),t),Math.round(re(Je.r*255,0,255))*65536+Math.round(re(Je.g*255,0,255))*256+Math.round(re(Je.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Je.copy(this),e);let i=Je.r,s=Je.g,r=Je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Pe){he.workingToColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,s=Je.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(Mo);let i=lr(gn.h,Mo.h,e),s=lr(gn.s,Mo.s,e),r=lr(gn.l,Mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Ft;Ft.NAMES=Fu;var Gn=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new L,en=new L,Gl=new L,nn=new L,as=new L,ls=new L,Lh=new L,Vl=new L,kl=new L,Wl=new L,Xl=new Me,ql=new Me,Yl=new Me,yn=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ri.subVectors(s,e),en.subVectors(i,e),Gl.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(en),l=Ri.dot(Gl),c=en.dot(en),h=en.dot(Gl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(o,nn.y),l.addScaledVector(a,nn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,i),Yl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Yl,r.z),o}static isFrontFacing(t,e,i,s){return Ri.subVectors(i,e),en.subVectors(t,e),Ri.cross(en).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),en.subVectors(this.a,this.b),Ri.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,i),ls.subVectors(r,i),Vl.subVectors(t,i);let l=as.dot(Vl),c=ls.dot(Vl);if(l<=0&&c<=0)return e.copy(i);kl.subVectors(t,s);let h=as.dot(kl),f=ls.dot(kl);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(as,o);Wl.subVectors(t,r);let u=as.dot(Wl),m=ls.dot(Wl);if(m>=0&&u<=m)return e.copy(r);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(ls,a);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Lh.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(Lh,a);let p=1/(g+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(as,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),To.subVectors(this.max,tr),cs.subVectors(t.a,tr),hs.subVectors(t.b,tr),us.subVectors(t.c,tr),_n.subVectors(hs,cs),xn.subVectors(us,hs),Fn.subVectors(cs,us);let e=[0,-_n.z,_n.y,0,-xn.z,xn.y,0,-Fn.z,Fn.y,_n.z,0,-_n.x,xn.z,0,-xn.x,Fn.z,0,-Fn.x,-_n.y,_n.x,0,-xn.y,xn.x,0,-Fn.y,Fn.x,0];return!Zl(e,cs,hs,us,To)||(e=[1,0,0,0,1,0,0,0,1],!Zl(e,cs,hs,us,To))?!1:(Eo.crossVectors(_n,xn),e=[Eo.x,Eo.y,Eo.z],Zl(e,cs,hs,us,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},sn=[new L,new L,new L,new L,new L,new L,new L,new L],Ci=new L,wo=new Gi,cs=new L,hs=new L,us=new L,_n=new L,xn=new L,Fn=new L,tr=new L,To=new L,Eo=new L,On=new L;function Zl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){On.fromArray(n,r);let a=s.x*Math.abs(On.x)+s.y*Math.abs(On.y)+s.z*Math.abs(On.z),l=t.dot(On),c=e.dot(On),h=i.dot(On);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Le=new L,Ao=new nt,Pf=0,Xe=class extends Pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cu,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uu(t,this.array)}};var pr=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mr=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},If=new Gi,er=new L,$l=new L,bn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):If.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add($l)),this.expandByPoint(er.copy(t.center).sub($l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Df=0,bi=new oe,Jl=new Ne,ds=new L,di=new Gi,ir=new Gi,Ge=new L,be=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nf(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(di.min,ir.min),di.expandByPoint(Ge),Ge.addVectors(di.max,ir.max),di.expandByPoint(Ge)):(di.expandByPoint(ir.min),di.expandByPoint(ir.max))}di.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(t,c),Ge.add(ds)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new L,l[P]=new L;let h=new L,f=new L,d=new L,u=new nt,m=new nt,_=new nt,g=new L,p=new L;function x(P,R,I){c[P]=c[R]=c[I]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),u.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,I),f.sub(h),d.sub(h),m.sub(u),_.sub(u);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(O),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(O),a[P].add(g),a[R].add(g),a[I].add(g),l[P].add(p),l[R].add(p),l[I].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,R=b.length;P<R;++P){let I=b[P],O=I.start,F=I.count;for(let C=O,z=O+F;C<z;C+=3)x(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new L,T=new L,w=new L,y=new L;function M(P){w.fromBufferAttribute(s,P),y.copy(w);let R=a[P];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(y,R);let O=T.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,O)}for(let P=0,R=i.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new Xe(d,h,f)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kl=new L,Lf=new L,Nf=new te,fi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kl.subVectors(i,e).cross(Lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Nf.getNormalMatrix(t),s=this.coplanarPoint(Kl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Uf=0,Vi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Bs,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var rn=new L,jl=new L,Ro=new L,Co=new L,Vn=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rn.copy(this.origin).addScaledVector(this.direction,e),rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jl.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Co.copy(this.origin).sub(jl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=Co.dot(this.direction),l=-Co.dot(Ro),c=Co.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*l-a,d=o*a-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jl).addScaledVector(Ro,d),u}intersectSphere(t,e){if(t.radius<0)return null;rn.subVectors(t.center,this.origin);let i=rn.dot(this.direction),s=rn.dot(rn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,rn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,_=e.y-o.y,g=e.z-o.z,p=i.x-o.x,x=i.y-o.y,b=i.z-o.z,v=Math.abs(l),T=Math.abs(c),w=Math.abs(h),y,M,P,R,I,O,F,C,z,V,G,ct;if(v>=T&&v>=w?(P=l,O=f,z=m,ct=p,l>=0?(y=c,M=h,R=d,I=u,F=_,C=g,V=x,G=b):(y=h,M=c,R=u,I=d,F=g,C=_,V=b,G=x)):T>=w?(P=c,O=d,z=_,ct=x,c>=0?(y=h,M=l,R=u,I=f,F=g,C=m,V=b,G=p):(y=l,M=h,R=f,I=u,F=m,C=g,V=p,G=b)):(P=h,O=u,z=g,ct=b,h>=0?(y=l,M=c,R=f,I=d,F=m,C=_,V=p,G=x):(y=c,M=l,R=d,I=f,F=_,C=m,V=x,G=p)),P===0)return null;let X=y/P,st=M/P,at=1/P,Ct=R-X*O,Gt=I-st*O,$=F-X*z,mt=C-st*z,_t=V-X*ct,Lt=G-st*ct,vt=_t*mt-Lt*$,Bt=Ct*Lt-Gt*_t,ne=$*Gt-mt*Ct;if(s){if(vt<0||Bt<0||ne<0)return null}else if((vt<0||Bt<0||ne<0)&&(vt>0||Bt>0||ne>0))return null;let Ht=vt+Bt+ne;if(Ht===0)return null;let Z=at*(vt*O+Bt*z+ne*ct);return(Ht>0?Z<0:Z>0)?null:this.at(Z/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nh=new oe,Bn=new Vn,Po=new bn,Uh=new L,Io=new L,Do=new L,Lo=new L,Ql=new L,No=new L,Fh=new L,Uo=new L,ce=class extends Ne{constructor(t=new be,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ql.fromBufferAttribute(f,t),o?No.addScaledVector(Ql,h):No.addScaledVector(Ql.sub(e),h))}e.add(No)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(r),Bn.copy(t.ray).recast(t.near),!(Po.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(Po,Uh)===null||Bn.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),Bn.copy(t.ray).applyMatrix4(Nh),!(i.boundingBox!==null&&Bn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bn)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,u.start),b=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,T=b;v<T;v+=3){let w=a.getX(v),y=a.getX(v+1),M=a.getX(v+2);s=Fo(this,p,t,i,c,h,f,w,y,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){let x=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);s=Fo(this,o,t,i,c,h,f,x,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,T=b;v<T;v+=3){let w=v,y=v+1,M=v+2;s=Fo(this,p,t,i,c,h,f,w,y,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){let x=g,b=g+1,v=g+2;s=Fo(this,o,t,i,c,h,f,x,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ff(n,t,e,i,s,r,o,a){let l;if(t.side===qe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===In,a),l===null)return null;Uo.copy(a),Uo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Uo);return c<e.near||c>e.far?null:{distance:c,point:Uo.clone(),object:n}}function Fo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Io),n.getVertexPosition(l,Do),n.getVertexPosition(c,Lo);let h=Ff(n,t,e,i,Io,Do,Lo,Fh);if(h){let f=new L;yn.getBarycoord(Fh,Io,Do,Lo,f),s&&(h.uv=yn.getInterpolatedAttribute(s,a,l,c,f,new nt)),r&&(h.uv1=yn.getInterpolatedAttribute(r,a,l,c,f,new nt)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,l,c,f,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};yn.getNormal(Io,Do,Lo,d.normal),h.face=d,h.barycoord=f}return h}var ln=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ie,h=Ie,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new oe,Oh=new oe,Oo=[],Bh=new Gi,Of=new oe,nr=new ce,sr=new bn,mi=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Of)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),Bh.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(Bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),sr.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(i),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),Oh.multiplyMatrices(i,fs),nr.matrixWorld=Oh,nr.raycast(t,Oo);for(let o=0,a=Oo.length;o<a;o++){let l=Oo[o];l.instanceId=r,l.object=this,e.push(l)}Oo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ln(new Float32Array(s*this.count),s,this.count,Ia,wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zn=new bn,Bf=new nt(.5,.5),Bo=new L,Sn=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],b=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,u-h,p-m,T-x).normalize(),s[1].setComponents(c+o,u+h,p+m,T+x).normalize(),s[2].setComponents(c+a,u+f,p+_,T+b).normalize(),s[3].setComponents(c-a,u-f,p-_,T-b).normalize(),i)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,u-d,p-g,T-v).normalize();else if(s[4].setComponents(c-l,u-d,p-g,T-v).normalize(),e===Si)s[5].setComponents(c+l,u+d,p+g,T+v).normalize();else if(e===ys)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){zn.center.set(0,0,0);let e=Bf.distanceTo(t.center);return zn.radius=.7071067811865476+e,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Bo.x=s.normal.x>0?t.max.x:t.min.x,Bo.y=s.normal.y>0?t.max.y:t.min.y,Bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zh=new oe,ra=class n{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Sn),i[s].setFromProjectionMatrix(zh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Sn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var gr=class extends Qe{constructor(t=[],e=Kn,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mn=class extends Qe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Qe{constructor(t,e,i=Li,s,r,o,a=Ie,l=Ie,c,h=an,f=1){if(h!==an&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends Ii{constructor(t,e=Li,i=Kn,s,r,o=Ie,a=Ie,l,c=an){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function m(_,g,p,x,b,v,T,w,y,M,P){let R=v/y,I=T/M,O=v/2,F=T/2,C=w/2,z=y+1,V=M+1,G=0,ct=0,X=new L;for(let st=0;st<V;st++){let at=st*I-F;for(let Ct=0;Ct<z;Ct++){let Gt=Ct*R-O;X[_]=Gt*x,X[g]=at*b,X[p]=C,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[p]=w>0?1:-1,h.push(X.x,X.y,X.z),f.push(Ct/y),f.push(1-st/M),G+=1}}for(let st=0;st<M;st++)for(let at=0;at<y;at++){let Ct=d+at+z*st,Gt=d+at+z*(st+1),$=d+(at+1)+z*(st+1),mt=d+(at+1)+z*st;l.push(Ct,Gt,mt),l.push(Gt,$,mt),ct+=6}a.addGroup(u,ct,P),u+=ct,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mi=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,_=[],g=i/2,p=0;x(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(u,2));function x(){let v=new L,T=new L,w=0,y=(e-t)/i;for(let M=0;M<=r;M++){let P=[],R=M/r,I=R*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,C=F*l+a,z=Math.sin(C),V=Math.cos(C);T.x=I*z,T.y=-R*i+g,T.z=I*V,f.push(T.x,T.y,T.z),v.set(z,y,V).normalize(),d.push(v.x,v.y,v.z),u.push(F,1-R),P.push(m++)}_.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let R=_[P][M],I=_[P+1][M],O=_[P+1][M+1],F=_[P][M+1];(t>0||P!==0)&&(h.push(R,I,F),w+=3),(e>0||P!==r-1)&&(h.push(I,O,F),w+=3)}c.addGroup(p,w,0),p+=w}function b(v){let T=m,w=new nt,y=new L,M=0,P=v===!0?t:e,R=v===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*R,0),d.push(0,R,0),u.push(.5,.5),m++;let I=m;for(let O=0;O<=s;O++){let C=O/s*l+a,z=Math.cos(C),V=Math.sin(C);y.x=P*V,y.y=g*R,y.z=P*z,f.push(y.x,y.y,y.z),d.push(0,R,0),w.x=z*.5+.5,w.y=V*.5*R+.5,u.push(w.x,w.y),m++}for(let O=0;O<s;O++){let F=T+O,C=I+O;v===!0?h.push(C,C+1,F):h.push(C+1,C,F),M+=3}c.addGroup(p,M,v===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oa=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new L,v=new L,T=new L;for(let w=0;w<e.length;w+=3)u(e[w+0],b),u(e[w+1],v),u(e[w+2],T),l(b,v,T,x)}function l(x,b,v,T){let w=T+1,y=[];for(let M=0;M<=w;M++){y[M]=[];let P=x.clone().lerp(v,M/w),R=b.clone().lerp(v,M/w),I=w-M;for(let O=0;O<=I;O++)O===0&&M===w?y[M][O]=P:y[M][O]=P.clone().lerp(R,O/I)}for(let M=0;M<w;M++)for(let P=0;P<2*(w-M)-1;P++){let R=Math.floor(P/2);P%2===0?(d(y[M][R+1]),d(y[M+1][R]),d(y[M][R])):(d(y[M][R+1]),d(y[M+1][R+1]),d(y[M+1][R]))}}function c(x){let b=new L;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(x),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let x=new L;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let v=g(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;o.push(v,1-T)}m(),f()}function f(){for(let x=0;x<o.length;x+=6){let b=o[x+0],v=o[x+2],T=o[x+4],w=Math.max(b,v,T),y=Math.min(b,v,T);w>.9&&y<.1&&(b<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,b){let v=x*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function m(){let x=new L,b=new L,v=new L,T=new L,w=new nt,y=new nt,M=new nt;for(let P=0,R=0;P<r.length;P+=9,R+=6){x.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),w.set(o[R+0],o[R+1]),y.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),T.copy(x).add(b).add(v).divideScalar(3);let I=g(T);_(w,R+0,x,I),_(y,R+2,b,I),_(M,R+4,v,I)}}function _(x,b,v,T){T<0&&x.x===1&&(o[b]=x.x-1),v.x===0&&v.z===0&&(o[b]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,l=new oe;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(re(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(re(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rs=class extends gi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},aa=class extends Rs{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Hh=new L,Gh=new L,tc=new Fc,ec=new Fc,ic=new Fc,cn=class extends gi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gh.subVectors(s[0],s[1]).add(s[0]),c=Gh);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),tc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,_,g),ec.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,_,g),ic.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),ec.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),ic.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(tc.calc(l),ec.calc(l),ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function zf(n,t){let e=1-n;return e*e*t}function Hf(n,t){return 2*(1-n)*n*t}function Gf(n,t){return n*n*t}function cr(n,t,e,i){return zf(n,t)+Hf(n,e)+Gf(n,i)}function Vf(n,t){let e=1-n;return e*e*e*t}function kf(n,t){let e=1-n;return 3*e*e*n*t}function Wf(n,t){return 3*(1-n)*n*n*t}function Xf(n,t){return n*n*n*t}function hr(n,t,e,i,s){return Vf(n,t)+kf(n,e)+Wf(n,i)+Xf(n,s)}var vr=class extends gi{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends gi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y),hr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yr=class extends gi{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cs=class extends gi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends gi{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(cr(t,s.x,r.x,o.x),cr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends gi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(cr(t,s.x,r.x,o.x),cr(t,s.y,r.y,o.y),cr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Vh(a,l.x,c.x,h.x,f.x),Vh(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:aa,CatmullRomCurve3:cn,CubicBezierCurve:vr,CubicBezierCurve3:la,EllipseCurve:Rs,LineCurve:yr,LineCurve3:Cs,QuadraticBezierCurve:br,QuadraticBezierCurve3:Sr,SplineCurve:Mr}),Ps=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ca[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wr=class extends Ps{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new yr(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new br(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new vr(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Mr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Rs(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ki=class extends wr{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new wr().fromJSON(s))}return this}};function qf(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ou(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Kf(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<s;d+=e){let u=n[d],m=n[d+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Tr(r,o,e,a,l,c,0),o}function Ou(n,t,e,i,s){let r;if(s===lp(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=kh(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=kh(o/i|0,n[o],n[o+1],r);return r&&Is(r,r.next)&&(Ar(r),r=r.next),r}function kn(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Is(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Tr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ip(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Zf(n,i,s,r):Yf(n)){t.push(l.i,n.i,c.i),Ar(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=$f(kn(n),t),Tr(n,t,e,i,s,r,2)):o===2&&Jf(n,t,e,i,s,r):Tr(kn(n),t,e,i,s,r,1);break}}}function Yf(n){let t=n.prev,e=n,i=n.next;if(Ae(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&rr(s,a,r,l,o,c,m.x,m.y)&&Ae(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Zf(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ae(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),m=Math.min(h,f,d),_=Math.max(a,l,c),g=Math.max(h,f,d),p=lc(u,m,t,e,i),x=lc(_,g,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=p&&v&&v.z<=x;){if(b.x>=u&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&rr(a,h,l,f,c,d,b.x,b.y)&&Ae(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=u&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&rr(a,h,l,f,c,d,v.x,v.y)&&Ae(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=u&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&rr(a,h,l,f,c,d,b.x,b.y)&&Ae(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=x;){if(v.x>=u&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&rr(a,h,l,f,c,d,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $f(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Is(i,s)&&zu(i,e,e.next,s)&&Er(i,s)&&Er(s,i)&&(t.push(i.i,e.i,s.i),Ar(e),Ar(e.next),e=n=s),e=e.next}while(e!==n);return kn(e)}function Jf(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rp(o,a)){let l=Hu(o,a);o=kn(o,o.next),l=kn(l,l.next),Tr(o,t,e,i,s,r,0),Tr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Kf(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Ou(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(sp(c))}s.sort(jf);for(let r=0;r<s.length;r++)e=Qf(s[r],e);return e}function jf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Qf(n,t){let e=tp(n,t);if(!e)return t;let i=Hu(e,n);return kn(i,i.next),kn(e,e.next)}function tp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Is(n,e))return e;do{if(Is(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Bu(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Er(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&ep(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function ep(n,t){return Ae(n.prev,n,t.prev)<0&&Ae(t.next,n,n.next)<0}function ip(n,t,e,i){let s=n;do s.z===0&&(s.z=lc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,np(s)}function np(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function lc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function sp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bu(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function rr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Bu(n,t,e,i,s,r,o,a)}function rp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!op(n,t)&&(Er(n,t)&&Er(t,n)&&ap(n,t)&&(Ae(n.prev,n,t.prev)||Ae(n,t.prev,t))||Is(n,t)&&Ae(n.prev,n,n.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Is(n,t){return n.x===t.x&&n.y===t.y}function zu(n,t,e,i){let s=Ho(Ae(n,t,e)),r=Ho(Ae(n,t,i)),o=Ho(Ae(e,i,n)),a=Ho(Ae(e,i,t));return!!(s!==r&&o!==a||s===0&&zo(n,e,t)||r===0&&zo(n,i,t)||o===0&&zo(e,n,i)||a===0&&zo(e,t,i))}function zo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ho(n){return n>0?1:n<0?-1:0}function op(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Er(n,t){return Ae(n.prev,n,n.next)<0?Ae(n,t,n.next)>=0&&Ae(n,n.prev,t)>=0:Ae(n,t,n.prev)<0||Ae(n,n.next,t)<0}function ap(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Hu(n,t){let e=cc(n.i,n.x,n.y),i=cc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function kh(n,t,e,i){let s=cc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ar(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lp(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var hc=class{static triangulate(t,e,i=2){return qf(t,e,i)}},zi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wh(t),Xh(i,t);let o=t.length;e.forEach(Wh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xh(i,e[l]);let a=hc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ds=class n extends be{constructor(t=new ki([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:cp,b,v=!1,T,w,y,M;if(p){b=p.getSpacedPoints(h),v=!0,d=!1;let j=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,j),w=new L,y=new L,M=new L}d||(g=0,u=0,m=0,_=0);let P=a.extractPoints(c),R=P.shape,I=P.holes;if(!zi.isClockWise(R)){R=R.reverse();for(let j=0,ut=I.length;j<ut;j++){let gt=I[j];zi.isClockWise(gt)&&(I[j]=gt.reverse())}}function F(j){let gt=10000000000000001e-36,Dt=j[0];for(let wt=1;wt<=j.length;wt++){let $t=wt%j.length,Vt=j[$t],ee=Vt.x-Dt.x,k=Vt.y-Dt.y,tt=ee*ee+k*k,D=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Pt=gt*D*D;if(tt<=Pt){j.splice($t,1),wt--;continue}Dt=Vt}}F(R),I.forEach(F);let C=I.length,z=R;for(let j=0;j<C;j++){let ut=I[j];R=R.concat(ut)}function V(j,ut,gt){return ut||Kt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ut,gt)}let G=R.length;function ct(j,ut,gt){let Dt,wt,$t,Vt=j.x-ut.x,ee=j.y-ut.y,k=gt.x-j.x,tt=gt.y-j.y,D=Vt*Vt+ee*ee,Pt=Vt*tt-ee*k;if(Math.abs(Pt)>Number.EPSILON){let pt=Math.sqrt(D),St=Math.sqrt(k*k+tt*tt),it=ut.x-ee/pt,Et=ut.y+Vt/pt,bt=gt.x-tt/St,At=gt.y+k/St,A=((bt-it)*tt-(At-Et)*k)/(Vt*tt-ee*k);Dt=it+Vt*A-j.x,wt=Et+ee*A-j.y;let S=Dt*Dt+wt*wt;if(S<=2)return new nt(Dt,wt);$t=Math.sqrt(S/2)}else{let pt=!1;Vt>Number.EPSILON?k>Number.EPSILON&&(pt=!0):Vt<-Number.EPSILON?k<-Number.EPSILON&&(pt=!0):Math.sign(ee)===Math.sign(tt)&&(pt=!0),pt?(Dt=-ee,wt=Vt,$t=Math.sqrt(D)):(Dt=Vt,wt=ee,$t=Math.sqrt(D/2))}return new nt(Dt/$t,wt/$t)}let X=[];for(let j=0,ut=z.length,gt=ut-1,Dt=j+1;j<ut;j++,gt++,Dt++)gt===ut&&(gt=0),Dt===ut&&(Dt=0),X[j]=ct(z[j],z[gt],z[Dt]);let st=[],at,Ct=X.concat();for(let j=0,ut=C;j<ut;j++){let gt=I[j];at=[];for(let Dt=0,wt=gt.length,$t=wt-1,Vt=Dt+1;Dt<wt;Dt++,$t++,Vt++)$t===wt&&($t=0),Vt===wt&&(Vt=0),at[Dt]=ct(gt[Dt],gt[$t],gt[Vt]);st.push(at),Ct=Ct.concat(at)}let Gt;if(g===0)Gt=zi.triangulateShape(z,I);else{let j=[],ut=[];for(let gt=0;gt<g;gt++){let Dt=gt/g,wt=u*Math.cos(Dt*Math.PI/2),$t=m*Math.sin(Dt*Math.PI/2)+_;for(let Vt=0,ee=z.length;Vt<ee;Vt++){let k=V(z[Vt],X[Vt],$t);Bt(k.x,k.y,-wt),Dt===0&&j.push(k)}for(let Vt=0,ee=C;Vt<ee;Vt++){let k=I[Vt];at=st[Vt];let tt=[];for(let D=0,Pt=k.length;D<Pt;D++){let pt=V(k[D],at[D],$t);Bt(pt.x,pt.y,-wt),Dt===0&&tt.push(pt)}Dt===0&&ut.push(tt)}}Gt=zi.triangulateShape(j,ut)}let $=Gt.length,mt=m+_;for(let j=0;j<G;j++){let ut=d?V(R[j],Ct[j],mt):R[j];v?(y.copy(T.normals[0]).multiplyScalar(ut.x),w.copy(T.binormals[0]).multiplyScalar(ut.y),M.copy(b[0]).add(y).add(w),Bt(M.x,M.y,M.z)):Bt(ut.x,ut.y,0)}for(let j=1;j<=h;j++)for(let ut=0;ut<G;ut++){let gt=d?V(R[ut],Ct[ut],mt):R[ut];v?(y.copy(T.normals[j]).multiplyScalar(gt.x),w.copy(T.binormals[j]).multiplyScalar(gt.y),M.copy(b[j]).add(y).add(w),Bt(M.x,M.y,M.z)):Bt(gt.x,gt.y,f/h*j)}for(let j=g-1;j>=0;j--){let ut=j/g,gt=u*Math.cos(ut*Math.PI/2),Dt=m*Math.sin(ut*Math.PI/2)+_;for(let wt=0,$t=z.length;wt<$t;wt++){let Vt=V(z[wt],X[wt],Dt);Bt(Vt.x,Vt.y,f+gt)}for(let wt=0,$t=I.length;wt<$t;wt++){let Vt=I[wt];at=st[wt];for(let ee=0,k=Vt.length;ee<k;ee++){let tt=V(Vt[ee],at[ee],Dt);v?Bt(tt.x,tt.y+b[h-1].y,b[h-1].x+gt):Bt(tt.x,tt.y,f+gt)}}}_t(),Lt();function _t(){let j=s.length/3;if(d){let ut=0,gt=G*ut;for(let Dt=0;Dt<$;Dt++){let wt=Gt[Dt];ne(wt[2]+gt,wt[1]+gt,wt[0]+gt)}ut=h+g*2,gt=G*ut;for(let Dt=0;Dt<$;Dt++){let wt=Gt[Dt];ne(wt[0]+gt,wt[1]+gt,wt[2]+gt)}}else{for(let ut=0;ut<$;ut++){let gt=Gt[ut];ne(gt[2],gt[1],gt[0])}for(let ut=0;ut<$;ut++){let gt=Gt[ut];ne(gt[0]+G*h,gt[1]+G*h,gt[2]+G*h)}}i.addGroup(j,s.length/3-j,0)}function Lt(){let j=s.length/3,ut=0;vt(z,ut),ut+=z.length;for(let gt=0,Dt=I.length;gt<Dt;gt++){let wt=I[gt];vt(wt,ut),ut+=wt.length}i.addGroup(j,s.length/3-j,1)}function vt(j,ut){let gt=j.length;for(;--gt>=0;){let Dt=gt,wt=gt-1;wt<0&&(wt=j.length-1);for(let $t=0,Vt=h+g*2;$t<Vt;$t++){let ee=G*$t,k=G*($t+1),tt=ut+Dt+ee,D=ut+wt+ee,Pt=ut+wt+k,pt=ut+Dt+k;Ht(tt,D,Pt,pt)}}}function Bt(j,ut,gt){l.push(j),l.push(ut),l.push(gt)}function ne(j,ut,gt){Z(j),Z(ut),Z(gt);let Dt=s.length/3,wt=x.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);zt(wt[0]),zt(wt[1]),zt(wt[2])}function Ht(j,ut,gt,Dt){Z(j),Z(ut),Z(Dt),Z(ut),Z(gt),Z(Dt);let wt=s.length/3,$t=x.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);zt($t[0]),zt($t[1]),zt($t[3]),zt($t[1]),zt($t[2]),zt($t[3])}function Z(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function zt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return hp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ca[s.type]().fromJSON(s)),new n(i,t.options)}},cp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-f),new nt(d,1-m),new nt(_,1-p)]:[new nt(a,1-l),new nt(h,1-f),new nt(u,1-m),new nt(g,1-p)]}};function hp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wn=class n extends oa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Rr=class n extends be{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new L,d=new nt,u=new L,m=new L,_=new L,g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-g,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let x=0;x<=e;x++){let b=i+x*h*s,v=Math.sin(b),T=Math.cos(b);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*v,f.y=t[w].y,f.z=t[w].x*T,o.push(f.x,f.y,f.z),d.x=x/e,d.y=w/(t.length-1),a.push(d.x,d.y);let y=l[3*w+0]*v,M=l[3*w+1],P=l[3*w+0]*T;c.push(y,M,P)}}for(let x=0;x<e;x++)for(let b=0;b<t.length-1;b++){let v=b+x*t.length,T=v,w=v+t.length,y=v+t.length+1,M=v+1;r.push(T,w,M),r.push(y,M,w)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Wi=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let x=p*d-o;for(let b=0;b<c;b++){let v=b*f-r;m.push(v,-x,0),_.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let b=x+c*p,v=x+c*(p+1),T=x+1+c*(p+1),w=x+1+c*p;u.push(b,v,w),u.push(v,T,w)}this.setIndex(u),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Cr=class n extends be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new L,m=new nt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let p=r+g/i*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let p=0;p<i;p++){let x=p+g,b=x,v=x+i+1,T=x+i+2,w=x+1;a.push(b,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Pr=class n extends be{constructor(t=new ki([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,m=d.holes;zi.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){let x=m[g];zi.isClockWise(x)===!0&&(m[g]=x.reverse())}let _=zi.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){let x=m[g];u=u.concat(x)}for(let g=0,p=u.length;g<p;g++){let x=u[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=_.length;g<p;g++){let x=_[g],b=x[0]+f,v=x[1]+f,T=x[2]+f;i.push(b,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return up(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function up(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Xn=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new L,d=new L,u=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let x=[],b=p/i,v=o+b*a,T=t*Math.cos(v),w=Math.sqrt(t*t-T*T),y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let P=M/e,R=s+P*r;f.x=-w*Math.cos(R),f.y=T,f.z=w*Math.sin(R),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(P+y,1-b),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let b=h[p][x+1],v=h[p][x],T=h[p+1][x],w=h[p+1][x+1];(p!==0||o>0)&&u.push(b,v,w),(p!==i-1||l<Math.PI)&&u.push(v,T,w)}this.setIndex(u),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xi=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new L,u=new L,m=new L;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let p=0;p<=s;p++){let x=p/s*r;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(p/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,b=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(p,x,v),l.push(x,b,v)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var wn=class n extends be{constructor(t=new Sr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new nt,h=new L,f=[],d=[],u=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(u,2));function _(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),x(),p()}function g(b){h=t.getPointAt(b/e,h);let v=o.normals[b],T=o.binormals[b];for(let w=0;w<=s;w++){let y=w/s*Math.PI*2,M=Math.sin(y),P=-Math.cos(y);l.x=P*v.x+M*T.x,l.y=P*v.y+M*T.y,l.z=P*v.z+M*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let T=(s+1)*(b-1)+(v-1),w=(s+1)*b+(v-1),y=(s+1)*b+v,M=(s+1)*(b-1)+v;m.push(T,w,M),m.push(w,y,M)}}function x(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)c.x=b/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ts(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(qh(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=ts(n[e]);for(let s in i)t[s]=i[s]}return t}function qh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function dp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Oc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var si={clone:ts,merge:ei},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ls=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tn=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ir=class extends Vi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Dr=class extends Vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ps(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Go(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var En=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends En{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oc:r=t,a=2*e-i;break;case ac:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:o=t,l=2*i-e;break;case ac:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,b=(-1-u)*g+(1.5+u)*_+.5*m,v=u*g-u*_;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+x*o[c+T]+b*o[l+T]+v*o[f+T];return r}},fa=class extends En{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},pa=class extends En{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ma=class extends En{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let d=a*2,u=t-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],p=u*d+m*2,x=f[p],b=f[p+1],v=t*d+m*2,T=h[v],w=h[v+1],y=gp(i,e,x,T,s);r[m]=Gu(y,_,b,w,g)}return r}};function Gu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function mp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function gp(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Gu(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=mp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Go(t.settings)&&(i.settings={inTangents:ps(t.settings.inTangents,Array),outTangents:ps(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break;case sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Go(this.settings)&&(Yh(this.settings.inTangents,t),Yh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Go(this.settings)&&(Zh(this.settings.inTangents,t),Zh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let m=0;m!==i;++m){let _=e[f+m];if(_!==e[d+m]||_!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Zh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=ea;var An=class extends _i{constructor(t,e,i){super(t,e,i)}};An.prototype.ValueTypeName="bool";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=ur;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};ga.prototype.ValueTypeName="color";var _a=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};_a.prototype.ValueTypeName="number";var xa=class extends En{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lr=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rn=class extends _i{constructor(t,e,i){super(t,e,i)}};Rn.prototype.ValueTypeName="string";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=ur;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};va.prototype.ValueTypeName="vector";var qo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&($h(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!$h(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function $h(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ya=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new ya,Ns=class{constructor(t){this.manager=t!==void 0?t:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=new WeakMap,ba=class extends Ns{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=qo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=ms.get(o);f===void 0&&(f=[],ms.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=bs("img");function l(){h(),e&&e(this);let f=ms.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}ms.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),qo.remove(`image:${t}`);let d=ms.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onError&&m.onError(f)}ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Nr=class extends Ns{constructor(t){super(t)}load(t,e,i,s){let r=new Qe,o=new ba(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},qn=class extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ur=class extends qn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nc=new oe,Jh=new L,Kh=new L,Fr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sn,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),Kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vo=new L,ko=new pi,Oi=new L,Or=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vo,ko,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,ko,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Vo,ko,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,ko,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vn=new L,jh=new nt,Qh=new nt,Ke=class extends Or{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vn.x,vn.y).multiplyScalar(-t/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vn.x,vn.y).multiplyScalar(-t/vn.z)}getViewSize(t,e){return this.getViewBounds(t,jh,Qh),e.subVectors(Qh,jh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ar*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uc=class extends Fr{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}},Di=class extends qn{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yn=class extends Or{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dc=class extends Fr{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends qn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},zr=class extends qn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var gs=-90,_s=1,Us=class extends Ne{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(gs,_s,t,e);s.layers=this.layers,this.add(s);let r=new Ke(gs,_s,t,e);r.layers=this.layers,this.add(r);let o=new Ke(gs,_s,t,e);o.layers=this.layers,this.add(o);let a=new Ke(gs,_s,t,e);a.layers=this.layers,this.add(a);let l=new Ke(gs,_s,t,e);l.layers=this.layers,this.add(l);let c=new Ke(gs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Sa=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Hr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=_p.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _p(){this._document.hidden===!1&&this.reset()}var Bc="\\[\\]\\.:\\/",xp=new RegExp("["+Bc+"]","g"),zc="[^"+Bc+"]",vp="[^"+Bc.replace("\\.","")+"]",yp=/((?:WC+[\/:])*)/.source.replace("WC",zc),bp=/(WCOD+)?/.source.replace("WCOD",vp),Sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),wp=new RegExp("^"+yp+bp+Sp+Mp+"$"),Tp=["material","materials","bones","map"],fc=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(t){let e=wp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Tp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=fc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iv=new Float32Array(1);var tu=new oe,Gr=class{constructor(t,e,i=0,s=1/0){this.ray=new Vn(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tu),this}intersectObject(t,e=!0,i=[]){return pc(t,this,i,e),i.sort(eu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pc(t[s],this,i,e);return i.sort(eu),i}};function eu(n,t){return n.distance-t.distance}function pc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)pc(r[o],t,e,!0)}}var Fs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xc=class Xc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Xc.prototype.isMatrix2=!0;var mc=Xc;var Vr=class extends Pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Hc(n,t,e,i){let s=Ep(i);switch(e){case Ec:return n*t;case Ia:return n*t/s.components*s.byteLength;case Da:return n*t/s.components*s.byteLength;case Dn:return n*t*2/s.components*s.byteLength;case La:return n*t*2/s.components*s.byteLength;case Ac:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case Na:return n*t*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fa:case Ba:return Math.max(n,16)*Math.max(t,8)/4;case Ua:case Oa:return Math.max(n,8)*Math.max(t,8)/2;case za:case Ha:case Va:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ga:case io:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case rl:case ol:case al:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ll:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case no:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ep(n){switch(n){case ti:case Sc:return{byteLength:1,components:1};case Vs:case Mc:case Ce:return{byteLength:2,components:1};case Ca:case Pa:return{byteLength:2,components:4};case Li:case Ra:case wi:return{byteLength:4,components:1};case wc:case Tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Lp(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let _=f[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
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
#endif`,Im=`uniform sampler2D dfgLUT;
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
}`,Dm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform float backgroundBlurriness;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,Q0=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,og=`#define TOON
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
}`,ag=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:Bp,alphatest_pars_fragment:zp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:kp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:Yp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:jp,color_fragment:Qp,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:im,common:nm,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:dm,envmap_pars_fragment:fm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:_m,fog_fragment:xm,fog_pars_fragment:vm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:bm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:Mm,lights_pars_begin:wm,lights_toon_fragment:Em,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Im,lights_fragment_begin:Dm,lights_fragment_maps:Lm,lights_fragment_end:Nm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:zm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:km,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:Zm,morphtarget_pars_vertex:$m,morphtarget_vertex:Jm,normal_fragment_begin:Km,normal_fragment_maps:jm,normal_pars_fragment:Qm,normal_pars_vertex:t0,normal_vertex:e0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:o0,opaque_fragment:a0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:d0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:_0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:y0,skinning_vertex:b0,skinnormal_vertex:S0,specularmap_fragment:M0,specularmap_pars_fragment:w0,tonemapping_fragment:T0,tonemapping_pars_fragment:E0,transmission_fragment:A0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:P0,uv_vertex:I0,worldpos_vertex:D0,background_vert:L0,background_frag:N0,backgroundCube_vert:U0,backgroundCube_frag:F0,cube_vert:O0,cube_frag:B0,depth_vert:z0,depth_frag:H0,distance_vert:G0,distance_frag:V0,equirect_vert:k0,equirect_frag:W0,linedashed_vert:X0,linedashed_frag:q0,meshbasic_vert:Y0,meshbasic_frag:Z0,meshlambert_vert:$0,meshlambert_frag:J0,meshmatcap_vert:K0,meshmatcap_frag:j0,meshnormal_vert:Q0,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ig,meshphysical_vert:ng,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:og,points_vert:ag,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:dg},Ut={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Zi={basic:{uniforms:ei([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:ei([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:ei([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:ei([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:ei([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:ei([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:ei([Ut.points,Ut.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:ei([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:ei([Ut.common,Ut.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:ei([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:ei([Ut.sprite,Ut.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:ei([Ut.common,Ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:ei([Ut.lights,Ut.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Zi.physical={uniforms:ei([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var ul={r:0,b:0,g:0},fg=new oe,ud=new te;ud.set(-1,0,0,0,1,0,0,0,1);function pg(n,t,e,i,s,r){let o=new Ft(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function u(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let v=x.backgroundBlurriness>0;b=t.get(b,v)}return b}function m(x){let b=!1,v=u(x);v===null?g(o,a):v&&v.isColor&&(g(v,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,b){let v=u(b);v&&v.isCubeTexture?(c===void 0&&(c=new ce(new Re(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:ts(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=he.getTransfer(v.colorSpace)!==pe,(h!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ce(new Wi(2,2),new Te({name:"BackgroundMaterial",uniforms:ts(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=he.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,b){x.getRGB(ul,Oc(n)),e.buffers.color.setClear(ul.r,ul.g,ul.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:m,addToRenderList:_,dispose:p}}function mg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,O,F,C,z){let V=!1,G=f(I,C,F,O);r!==G&&(r=G,c(r.object)),V=u(I,C,F,z),V&&m(I,C,F,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(I,O,F,C),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,O,F,C){let z=C.wireframe===!0,V=i[O.id];V===void 0&&(V={},i[O.id]=V);let G=I.isInstancedMesh===!0?I.id:0,ct=V[G];ct===void 0&&(ct={},V[G]=ct);let X=ct[F.id];X===void 0&&(X={},ct[F.id]=X);let st=X[z];return st===void 0&&(st=d(l()),X[z]=st),st}function d(I){let O=[],F=[],C=[];for(let z=0;z<e;z++)O[z]=0,F[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:C,object:I,attributes:{},index:null}}function u(I,O,F,C){let z=r.attributes,V=O.attributes,G=0,ct=F.getAttributes();for(let X in ct)if(ct[X].location>=0){let at=z[X],Ct=V[X];if(Ct===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Ct=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Ct=I.instanceColor)),at===void 0||at.attribute!==Ct||Ct&&at.data!==Ct.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function m(I,O,F,C){let z={},V=O.attributes,G=0,ct=F.getAttributes();for(let X in ct)if(ct[X].location>=0){let at=V[X];at===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(at=I.instanceColor));let Ct={};Ct.attribute=at,at&&at.data&&(Ct.data=at.data),z[X]=Ct,G++}r.attributes=z,r.attributesNum=G,r.index=C}function _(){let I=r.newAttributes;for(let O=0,F=I.length;O<F;O++)I[O]=0}function g(I){p(I,0)}function p(I,O){let F=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;F[I]=1,C[I]===0&&(n.enableVertexAttribArray(I),C[I]=1),z[I]!==O&&(n.vertexAttribDivisor(I,O),z[I]=O)}function x(){let I=r.newAttributes,O=r.enabledAttributes;for(let F=0,C=O.length;F<C;F++)O[F]!==I[F]&&(n.disableVertexAttribArray(F),O[F]=0)}function b(I,O,F,C,z,V,G){G===!0?n.vertexAttribIPointer(I,O,F,z,V):n.vertexAttribPointer(I,O,F,C,z,V)}function v(I,O,F,C){_();let z=C.attributes,V=F.getAttributes(),G=O.defaultAttributeValues;for(let ct in V){let X=V[ct];if(X.location>=0){let st=z[ct];if(st===void 0&&(ct==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),ct==="instanceColor"&&I.instanceColor&&(st=I.instanceColor)),st!==void 0){let at=st.normalized,Ct=st.itemSize,Gt=t.get(st);if(Gt===void 0)continue;let $=Gt.buffer,mt=Gt.type,_t=Gt.bytesPerElement,Lt=mt===n.INT||mt===n.UNSIGNED_INT||st.gpuType===Ra;if(st.isInterleavedBufferAttribute){let vt=st.data,Bt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,ne=st.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ht=0;Ht<X.locationSize;Ht++)p(X.location+Ht,vt.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ht=0;Ht<X.locationSize;Ht++)g(X.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ht=0;Ht<X.locationSize;Ht++)b(X.location+Ht,Ct/X.locationSize,mt,at,Bt*_t,(ne+Ct/X.locationSize*Ht)*_t,Lt)}else{if(st.isInstancedBufferAttribute){for(let vt=0;vt<X.locationSize;vt++)p(X.location+vt,st.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let vt=0;vt<X.locationSize;vt++)g(X.location+vt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let vt=0;vt<X.locationSize;vt++)b(X.location+vt,Ct/X.locationSize,mt,at,Ct*_t,Ct/X.locationSize*vt*_t,Lt)}}else if(G!==void 0){let at=G[ct];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(X.location,at);break;case 3:n.vertexAttrib3fv(X.location,at);break;case 4:n.vertexAttrib4fv(X.location,at);break;default:n.vertexAttrib1fv(X.location,at)}}}}x()}function T(){P();for(let I in i){let O=i[I];for(let F in O){let C=O[F];for(let z in C){let V=C[z];for(let G in V)h(V[G].object),delete V[G];delete C[z]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let O=i[I.id];for(let F in O){let C=O[F];for(let z in C){let V=C[z];for(let G in V)h(V[G].object),delete V[G];delete C[z]}}delete i[I.id]}function y(I){for(let O in i){let F=i[O];for(let C in F){let z=F[C];if(z[I.id]===void 0)continue;let V=z[I.id];for(let G in V)h(V[G].object),delete V[G];delete z[I.id]}}}function M(I){for(let O in i){let F=i[O],C=I.isInstancedMesh===!0?I.id:0,z=F[C];if(z!==void 0){for(let V in z){let G=z[V];for(let ct in G)h(G[ct].object),delete G[ct];delete z[V]}delete F[C],Object.keys(F).length===0&&delete i[O]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function gg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _g(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==xi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===Ce&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ti&&y!==wi&&!M&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,maxSamples:T,samples:w}}function xg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,b=x*4,v=p.clippingState||null;l.value=v,v=h(m,d,b,u);for(let T=0;T!==b;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=u+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=u;b!==_;++b,v+=4)o.copy(f[b]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var oo=class extends we{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:ke});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===un&&(e.minFilter=ni),new Us(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ku=256,vg=3,yg=20,dd=256,fd=16,bg=3,Sg=new L,Mg=new Ft,Xs=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Us(1,10,null),this._boxMesh=new ce(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Sg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Mg));let g=new Us(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ku,Nc(t))}_fromTexture(t,e){t.mapping===Kn||t.mapping===Gs?this._setSize(t.image.length===0?ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wu(t,!1,!1),i=Math.log2(t)-vg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Kn||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wg(),this._integrationMaterial=Tg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-bg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(dd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Eg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Wu(n,t,e){return new oo(n,{minFilter:un,generateMipmaps:t,type:Ce,colorSpace:Hn,depthBuffer:e})}function ao(n,t,e){return new Te({name:n,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:qe,blending:ke,depthTest:!1,depthWrite:!1})}function wg(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dd}u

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
	`)}function Tg(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function Eg(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yg}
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
	`)}function Xu(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qu(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ag(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ta||u===Ea)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new oo(m.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Ta||u===Ea,_=u===Kn||u===Gs;if(m||_){let g=e.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Xs(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Xs(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,u){return u===Ta?d.mapping=Kn:u===Ea&&(d.mapping=Gs),d}function l(d){let u=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Rg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&or("WebGLRenderer: "+i+" extension not supported."),s}}}function Cg(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function f(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=_!==null?_.array.length:g.array.length/3-1,b=g.count>=65535?mr:pr,v=new b(Math.ceil(x/3)*6,1),T=v.array;if(_!==null){let y=_.array;p=_.version;for(let M=0,P=0;M<x;M+=3){let R=y[M+0],I=y[M+1],O=y[M+2];T[P++]=R,T[P++]=I,T[P++]=I,T[P++]=O,T[P++]=O,T[P++]=R}}else{p=g.version;for(let y=0,M=0;y<x;y+=3){let P=y+0,R=y+1,I=y+2;T[M++]=P,T[M++]=R,T[M++]=R,T[M++]=I,T[M++]=I,T[M++]=P}}v.version=p;let w=r.get(m);w&&t.remove(w),r.set(m,v)}function d(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Pg(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let _=0;for(let g=0;g<u;g++)_+=d[g];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ig(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dg(n,t,e){let i=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let P=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;u===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*T*4*f),y=new fr(w,v,T,f);y.type=wi,y.needsUpdate=!0;let M=b*4;for(let R=0;R<f;R++){let I=g[R],O=p[R],F=x[R],C=v*T*4*R;for(let z=0;z<I.count;z++){let V=z*M;u===!0&&(s.fromBufferAttribute(I,z),w[C+V+0]=s.x,w[C+V+1]=s.y,w[C+V+2]=s.z,w[C+V+3]=0),m===!0&&(s.fromBufferAttribute(O,z),w[C+V+4]=s.x,w[C+V+5]=s.y,w[C+V+6]=s.z,w[C+V+7]=0),_===!0&&(s.fromBufferAttribute(F,z),w[C+V+8]=s.x,w[C+V+9]=s.y,w[C+V+10]=s.z,w[C+V+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new nt(v,T)},i.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Lg(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ng={[Xr]:"LINEAR_TONE_MAPPING",[qr]:"REINHARD_TONE_MAPPING",[Yr]:"CINEON_TONE_MAPPING",[Jn]:"ACES_FILMIC_TONE_MAPPING",[$r]:"AGX_TONE_MAPPING",[Jr]:"NEUTRAL_TONE_MAPPING",[Zr]:"CUSTOM_TONE_MAPPING"};function Ug(n,t,e,i,s,r){let o=new we(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new be;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let f=new Ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ce(h,f),u=new Yn(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,x=null,b=[],v=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let y=0;y<b.length;y++){let M=b[y];M.setSize&&M.setSize(T,w)}},this.setEffects=function(T){b=T,v=b.length>0&&b[0].isRenderPass===!0;let w=o.width,y=o.height;b.length>0&&a===null&&(a=new we(w,y,{type:Ce,depthBuffer:!1,stencilBuffer:!1}),l=new we(w,y,{type:Ce,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ii(w,y),r===!0&&(c.format=Ni,c.type=dn)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<b.length;P++){let R=b[P];R.setSize&&R.setSize(w,y),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(g||T.toneMapping===qi&&b.length===0)return!1;if(x=w,w!==null){let y=w.width,M=w.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return v===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=qi,!0},this.hasRenderPass=function(){return v},this.end=function(T,w){T.toneMapping=p,g=!0;let y=o,M=a;for(let P=0;P<b.length;P++){let R=b[P];R.enabled!==!1&&(R.render(T,M,y,w),R.needsSwap!==!1&&(y=M,M=M===a?l:a))}if(m!==T.outputColorSpace||_!==T.toneMapping){m=T.outputColorSpace,_=T.toneMapping,f.defines={},he.getTransfer(m)===pe&&(f.defines.SRGB_TRANSFER="");let P=Ng[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(x),T.render(d,u),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var pd=new Qe,md=new Ii(1,1),gd=new _r(1),_d=new fr,xd=new sa,vd=new gr,Yu=[],Zu=[],$u=new Float32Array(16),Ju=new Float32Array(9),Ku=new Float32Array(4);function qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pl(n,t){let e=Zu[t];e===void 0&&(e=new Int32Array(t),Zu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function Hg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;Ku.set(i),n.uniformMatrix2fv(this.addr,!1,Ku),Oe(e,i)}}function Gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;Ju.set(i),n.uniformMatrix3fv(this.addr,!1,Ju),Oe(e,i)}}function Vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;$u.set(i),n.uniformMatrix4fv(this.addr,!1,$u),Oe(e,i)}}function kg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function Yg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function ml(n){return n.version===0&&(n.compareFunction=Pc,n.needsUpdate=!0),n}function Kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ml(md):r=pd,e.setTexture2D(t||r,s)}function jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||xd,s)}function Qg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ml(gd):r=vd,e.setTextureCube(t||r,s)}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_d,s)}function e_(n){switch(n){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return Hg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return kg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return $g;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(n,t){n.uniform1fv(this.addr,t)}function n_(n,t){let e=qs(t,this.size,2);n.uniform2fv(this.addr,e)}function s_(n,t){let e=qs(t,this.size,3);n.uniform3fv(this.addr,e)}function r_(n,t){let e=qs(t,this.size,4);n.uniform4fv(this.addr,e)}function o_(n,t){let e=qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function a_(n,t){let e=qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function l_(n,t){let e=qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function c_(n,t){n.uniform1iv(this.addr,t)}function h_(n,t){n.uniform2iv(this.addr,t)}function u_(n,t){n.uniform3iv(this.addr,t)}function d_(n,t){n.uniform4iv(this.addr,t)}function f_(n,t){n.uniform1uiv(this.addr,t)}function p_(n,t){n.uniform2uiv(this.addr,t)}function m_(n,t){n.uniform3uiv(this.addr,t)}function g_(n,t){n.uniform4uiv(this.addr,t)}function __(n,t,e){let i=this.cache,s=t.length,r=pl(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ml(md):o=pd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function x_(n,t,e){let i=this.cache,s=t.length,r=pl(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xd,r[o])}function v_(n,t,e){let i=this.cache,s=t.length,r=pl(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ml(gd):o=vd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function y_(n,t,e){let i=this.cache,s=t.length,r=pl(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_d,r[o])}function b_(n){switch(n){case 5126:return i_;case 35664:return n_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}var Zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}},$c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},qc=/(\w+)(\])?(\[|\.)?/g;function ju(n,t){n.seq.push(t),n.map[t.id]=t}function S_(n,t,e){let i=n.name,s=i.length;for(qc.lastIndex=0;;){let r=qc.exec(i),o=qc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ju(e,c===void 0?new Zc(a,n,t):new $c(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Jc(a),ju(e,f)),e=f}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);S_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Qu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var M_=37297,w_=0;function T_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var td=new te;function E_(n){he._getMatrix(td,he.workingColorSpace,n);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case dr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ed(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+T_(n.getShaderSource(t),a)}else return r}function A_(n,t){let e=E_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R_={[Xr]:"Linear",[qr]:"Reinhard",[Yr]:"Cineon",[Jn]:"ACESFilmic",[$r]:"AgX",[Jr]:"Neutral",[Zr]:"Custom"};function C_(n,t){let e=R_[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dl=new L;function P_(){he.getLuminanceCoefficients(dl);let n=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function D_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ro(n){return n!==""}function id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(N_,U_)}function U_(n,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kc(e)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(n){return n.replace(F_,O_)}function O_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var B_={[Zn]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function z_(n){return B_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H_={[Gs]:"ENVMAP_MODE_REFRACTION"};function G_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":H_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V_={[wa]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function k_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":V_[n.combine]||"ENVMAP_BLENDING_NONE"}function W_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=z_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G_(e),f=k_(e),d=I_(e),u=D_(r),m=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ro).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ro).join(`
`),g.length>0&&(g+=`
`)):(_=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),g=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?le.tonemapping_pars_fragment:"",e.toneMapping!==qi?C_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,A_("linearToOutputTexel",e.outputColorSpace),P_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),o=Kc(o),o=id(o,e),o=nd(o,e),a=Kc(a),a=id(a,e),a=nd(a,e),o=sd(o),a=sd(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+_+o,b=p+g+a,v=Qu(s,s.VERTEX_SHADER,x),T=Qu(s,s.FRAGMENT_SHADER,b);s.attachShader(m,v),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(T)||"",C=I.trim(),z=O.trim(),V=F.trim(),G=!0,ct=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,T);else{let X=ed(s,v,"vertex"),st=ed(s,T,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+X+`
`+st)}else C!==""?Jt("WebGLProgram: Program Info Log:",C):(z===""||V==="")&&(ct=!1);ct&&(R.diagnostics={runnable:G,programLog:C,vertexShader:{log:z,prefix:_},fragmentShader:{log:V,prefix:g}})}s.deleteShader(v),s.deleteShader(T),y=new Ws(s,m),M=L_(s,m)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,M_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=T,this}var X_=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qc(t),e.set(t,i)),i}},Qc=class{constructor(t){this.id=X_++,this.code=t,this.usedTimes=0}};function q_(n){return n===Dn||n===io||n===no}function Y_(n,t,e,i,s,r){let o=new Ts,a=new jc,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,P,R,I,O){let F=R.fog,C=I.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||z,V),ct=d[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&Jt("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let st=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,at=st!==void 0?st.length:0,Ct=0;C.morphAttributes.position!==void 0&&(Ct=1),C.morphAttributes.normal!==void 0&&(Ct=2),C.morphAttributes.color!==void 0&&(Ct=3);let Gt,$,mt,_t;if(ct){let Nt=Zi[ct];Gt=Nt.vertexShader,$=Nt.fragmentShader}else{Gt=y.vertexShader,$=y.fragmentShader;let Nt=a.getVertexShaderStage(y),_e=a.getFragmentShaderStage(y);a.update(y,Nt,_e),mt=Nt.id,_t=_e.id}let Lt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Bt=I.isInstancedMesh===!0,ne=I.isBatchedMesh===!0,Ht=!!y.map,Z=!!y.matcap,zt=!!G,j=zt&&G.isPMREMTexture===!0,ut=!!y.aoMap,gt=!!y.lightMap,Dt=!!y.bumpMap&&y.wireframe===!1,wt=!!y.normalMap,$t=!!y.displacementMap,Vt=!!y.emissiveMap,ee=!!y.metalnessMap,k=!!y.roughnessMap,tt=y.anisotropy>0,D=y.clearcoat>0,Pt=y.diffuseRoughness>0,pt=y.dispersion>0,St=y.retroreflectivity>0,it=y.iridescence>0,Et=y.sheen>0,bt=y.transmission>0,At=tt&&!!y.anisotropyMap,A=D&&!!y.clearcoatMap,S=D&&!!y.clearcoatNormalMap,H=D&&!!y.clearcoatRoughnessMap,dt=Pt&&!!y.diffuseRoughnessMap,J=it&&!!y.iridescenceMap,ot=it&&!!y.iridescenceThicknessMap,ht=Et&&!!y.sheenColorMap,Y=Et&&!!y.sheenRoughnessMap,Q=!!y.specularMap,ft=!!y.specularColorMap,N=!!y.specularIntensityMap,rt=bt&&!!y.transmissionMap,et=bt&&!!y.thicknessMap,Mt=!!y.gradientMap,xt=!!y.alphaMap,Tt=y.alphaTest>0,Yt=!!y.alphaHash,ae=!!y.extensions,yt=qi;y.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(yt=n.toneMapping);let Zt=j?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,se={shaderID:ct,shaderType:y.type,shaderName:y.name,vertexShader:Gt,fragmentShader:$,defines:y.defines,customVertexShaderID:mt,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:ne,batchingColor:ne&&I._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&I.instanceColor!==null,instancingMorph:Bt&&I.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ht,matcap:Z,envMap:zt,envMapMode:zt&&G.mapping,envMapPMREM:j,envMapMaxLod:j?Zt.length-1:null,envMapSize:j?Zt[0].width:null,aoMap:ut,lightMap:gt,bumpMap:Dt,normalMap:wt,displacementMap:$t,emissiveMap:Vt,normalMapObjectSpace:wt&&y.normalMapType===Su,normalMapTangentSpace:wt&&y.normalMapType===ks,packedNormalMap:wt&&y.normalMapType===ks&&q_(y.normalMap.format),metalnessMap:ee,roughnessMap:k,anisotropy:tt,anisotropyMap:At,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Pt,diffuseRoughnessMap:dt,dispersion:pt,retroreflection:St,iridescence:it,iridescenceMap:J,iridescenceThicknessMap:ot,sheen:Et,sheenColorMap:ht,sheenRoughnessMap:Y,specularMap:Q,specularColorMap:ft,specularIntensityMap:N,transmission:bt,transmissionMap:rt,thicknessMap:et,gradientMap:Mt,opaque:y.transparent===!1&&y.blending===Bs&&y.alphaToCoverage===!1,alphaMap:xt,alphaTest:Tt,alphaHash:Yt,combine:y.combine,mapUv:Ht&&u(y.map.channel),aoMapUv:ut&&u(y.aoMap.channel),lightMapUv:gt&&u(y.lightMap.channel),bumpMapUv:Dt&&u(y.bumpMap.channel),normalMapUv:wt&&u(y.normalMap.channel),displacementMapUv:$t&&u(y.displacementMap.channel),emissiveMapUv:Vt&&u(y.emissiveMap.channel),metalnessMapUv:ee&&u(y.metalnessMap.channel),roughnessMapUv:k&&u(y.roughnessMap.channel),anisotropyMapUv:At&&u(y.anisotropyMap.channel),clearcoatMapUv:A&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:J&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&u(y.sheenRoughnessMap.channel),specularMapUv:Q&&u(y.specularMap.channel),specularColorMapUv:ft&&u(y.specularColorMap.channel),specularIntensityMapUv:N&&u(y.specularIntensityMap.channel),transmissionMapUv:rt&&u(y.transmissionMap.channel),thicknessMapUv:et&&u(y.thicknessMap.channel),alphaMapUv:xt&&u(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(wt||tt),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Ht||xt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&wt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Ct,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ht&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:Vt&&y.emissiveMap.isVideoTexture===!0&&he.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ve,flipSided:y.side===qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ae&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&y.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(g(M,y),p(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let M=d[y.type],P;if(M){let R=Zi[M];P=si.clone(R.uniforms)}else P=y.uniforms;return P}function b(y,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new W_(n,M,y,s),c.push(P),h.set(M,P)),P}function v(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:b,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:w}}function Z_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function od(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ad(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,_,g,p){let x=n[t];return x===void 0?(x={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},n[t]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=m,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=p),t++,x}function l(d,u,m,_,g,p,x){x.reversedDepth===!0&&(g=-g);let b=a(d,u,m,_,g,p);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(d,u,m,_,g,p){let x=a(d,u,m,_,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,u){e.length>1&&e.sort(d||$_),i.length>1&&i.sort(u||od),s.length>1&&s.sort(u||od)}function f(){for(let d=t,u=n.length;d<u;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function J_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ad,n.set(i,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function K_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Ft};break;case"SpotLight":e={position:new L,direction:new L,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function j_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Q_=0;function tx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ex(n){let t=new K_,e=j_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new oe,o=new oe;function a(c){let h=0,f=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,x=0,b=0,v=0,T=0,w=0,y=0,M=0,P=0,R=0;c.sort(tx);for(let O=0,F=c.length;O<F;O++){let C=c[O],z=C.color,V=C.intensity,G=C.distance,ct=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Dn?ct=C.shadow.map.texture:ct=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*V,f+=z.g*V,d+=z.b*V;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],V);R++}else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let st=C.shadow,at=e.get(C);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[m]=at,i.sunShadowMap[m]=ct;let Ct=st.getViewportCount();for(let Gt=0;Gt<Ct;Gt++)i.sunShadowMatrix[_+Gt]=st.getMatrix(Gt),i.sunShadowCascade[_+Gt]=st._cascadeData[Gt];_+=Ct,m++}i.sun[u]=X,u++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let st=C.shadow,at=e.get(C);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize=st.mapSize,i.directionalShadow[g]=at,i.directionalShadowMap[g]=ct,i.directionalShadowMatrix[g]=C.shadow.matrix,T++}i.directional[g]=X,g++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(z).multiplyScalar(V),X.distance=G,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[x]=X;let st=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,st.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[x]=st.matrix,C.castShadow){let at=e.get(C);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize=st.mapSize,i.spotShadow[x]=at,i.spotShadowMap[x]=ct,y++}x++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(z).multiplyScalar(V),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[b]=X,b++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let st=C.shadow,at=e.get(C);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize=st.mapSize,at.shadowCameraNear=st.camera.near,at.shadowCameraFar=st.camera.far,i.pointShadow[p]=at,i.pointShadowMap[p]=ct,i.pointShadowMatrix[p]=C.shadow.matrix,w++}i.point[p]=X,p++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(V),X.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[v]=X,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let I=i.hash;(I.sunLength!==u||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==b||I.hemiLength!==v||I.numSunShadows!==m||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==y||I.numSpotMaps!==M||I.numLightProbes!==R)&&(i.sun.length=u,i.directional.length=g,i.spot.length=x,i.rectArea.length=b,i.point.length=p,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,I.sunLength=u,I.directionalLength=g,I.pointLength=p,I.spotLength=x,I.rectAreaLength=b,I.hemiLength=v,I.numSunShadows=m,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=y,I.numSpotMaps=M,I.numLightProbes=R,i.version=Q_++)}function l(c,h){let f=0,d=0,u=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let v=c[x];if(v.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),f++}else if(v.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(v.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function ld(n){let t=new ex(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ix(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ld(n),t.set(s,[a])):r>=o.length?(a=new ld(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
}`,rx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],ox=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],cd=new oe,so=new L,Yc=new L;function ax(n,t,e){let i=new Sn,s=new nt,r=new nt,o=new Me,a=new ha,l=new ua,c={},h=e.maxTextureSize,f={[In]:qe,[qe]:In,[Ve]:Ve},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:nx,fragmentShader:sx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new be;m.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zn;let p=this.type;this.render=function(w,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===su&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zn);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ke),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==this.type;F&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=w.length;C<z;C++){let V=w[C],G=V.shadow;if(G===void 0){Jt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ct=G.getFrameExtents();s.multiply(ct),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,G.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Os){if(V.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new we(s.x,s.y,{format:Dn,type:Ce,minFilter:ni,magFilter:ni,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new Ii(s.x,s.y,wi),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=an,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ie,G.map.depthTexture.magFilter=Ie}else V.isPointLight?(G.map=new oo(s.x),G.map.depthTexture=new _r(s.x,Li)):(G.map=new we(s.x,s.y),G.map.depthTexture=new Ii(s.x,s.y,Li)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=an,this.type===Zn?(G.map.depthTexture.compareFunction=X?Cc:Rc,G.map.depthTexture.minFilter=ni,G.map.depthTexture.magFilter=ni):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ie,G.map.depthTexture.magFilter=Ie);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let st=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,M);let at=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Ct=0;Ct<st;Ct++){let Gt=G.getCamera(Ct);if(V.isPointLight){let $=G.camera,mt=G.matrix,_t=V.distance||$.far;_t!==$.far&&($.far=_t,$.updateProjectionMatrix()),so.setFromMatrixPosition(V.matrixWorld),$.position.copy(so),Yc.copy($.position),Yc.add(rx[Ct]),$.up.copy(ox[Ct]),$.lookAt(Yc),$.updateMatrixWorld(),mt.makeTranslation(-so.x,-so.y,-so.z),cd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(cd,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget(G.map),n.clear());let $=G.getViewport(Ct);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(o)}i=G.getFrustum(Ct),v(y,M,Gt,V,at,this.type)}G.isPointLightShadow!==!0&&this.type===Os&&x(G,M),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(P,R,I)};function x(w,y){let M=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new we(s.x,s.y,{format:Dn,type:Ce}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,M,d,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,M,u,_,null)}function b(w,y,M,P){let R=null,I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=R.uuid,F=y.uuid,C=c[O];C===void 0&&(C={},c[O]=C);let z=C[F];z===void 0&&(z=R.clone(),C[F]=z,y.addEventListener("dispose",T)),R=z}if(R.visible=y.visible,R.wireframe=y.wireframe,P===Os?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=M}return R}function v(w,y,M,P,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Os)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let C=t.update(w),z=w.material;if(Array.isArray(z)){let V=C.groups;for(let G=0,ct=V.length;G<ct;G++){let X=V[G],st=z[X.materialIndex];if(st&&st.visible){let at=b(w,st,P,I);w.onBeforeShadow(n,w,y,M,C,at,X),n.renderBufferDirect(M,null,C,at,w,X),w.onAfterShadow(n,w,y,M,C,at,X)}}}else if(z.visible){let V=b(w,z,P,I);w.onBeforeShadow(n,w,y,M,C,V,null),n.renderBufferDirect(M,null,C,V,w,null),w.onAfterShadow(n,w,y,M,C,V,null)}}let F=w.children;for(let C=0,z=F.length;C<z;C++)v(F[C],y,M,P,R,I)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let P=c[M],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function lx(n,t){function e(){let N=!1,rt=new Me,et=null,Mt=new Me(0,0,0,0);return{setMask:function(xt){et!==xt&&!N&&(n.colorMask(xt,xt,xt,xt),et=xt)},setLocked:function(xt){N=xt},setClear:function(xt,Tt,Yt,ae,yt){yt===!0&&(xt*=ae,Tt*=ae,Yt*=ae),rt.set(xt,Tt,Yt,ae),Mt.equals(rt)===!1&&(n.clearColor(xt,Tt,Yt,ae),Mt.copy(rt))},reset:function(){N=!1,et=null,Mt.set(-1,0,0,0)}}}function i(){let N=!1,rt=!1,et=null,Mt=null,xt=null;return{setReversed:function(Tt){if(rt!==Tt){let Yt=t.get("EXT_clip_control");Tt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),rt=Tt;let ae=xt;xt=null,this.setClear(ae)}},getReversed:function(){return rt},setTest:function(Tt){Tt?vt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(Tt){et!==Tt&&!N&&(n.depthMask(Tt),et=Tt)},setFunc:function(Tt){if(rt&&(Tt=Lu[Tt]),Mt!==Tt){switch(Tt){case Yo:n.depthFunc(n.NEVER);break;case Zo:n.depthFunc(n.ALWAYS);break;case $o:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case Jo:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){xt!==Tt&&(xt=Tt,rt&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){N=!1,et=null,Mt=null,xt=null,rt=!1}}}function s(){let N=!1,rt=null,et=null,Mt=null,xt=null,Tt=null,Yt=null,ae=null,yt=null;return{setTest:function(Zt){N||(Zt?vt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(Zt){rt!==Zt&&!N&&(n.stencilMask(Zt),rt=Zt)},setFunc:function(Zt,se,Nt){(et!==Zt||Mt!==se||xt!==Nt)&&(n.stencilFunc(Zt,se,Nt),et=Zt,Mt=se,xt=Nt)},setOp:function(Zt,se,Nt){(Tt!==Zt||Yt!==se||ae!==Nt)&&(n.stencilOp(Zt,se,Nt),Tt=Zt,Yt=se,ae=Nt)},setLocked:function(Zt){N=Zt},setClear:function(Zt){yt!==Zt&&(n.clearStencil(Zt),yt=Zt)},reset:function(){N=!1,rt=null,et=null,Mt=null,xt=null,Tt=null,Yt=null,ae=null,yt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],_=null,g=!1,p=null,x=null,b=null,v=null,T=null,w=null,y=null,M=new Ft(0,0,0),P=0,R=!1,I=null,O=null,F=null,C=null,z=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ct=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=ct>=1):X.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=ct>=2);let st=null,at={},Ct=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),$=new Me().fromArray(Ct),mt=new Me().fromArray(Gt);function _t(N,rt,et,Mt){let xt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(N,Tt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<et;Yt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(rt+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return Tt}let Lt={};Lt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(n.DEPTH_TEST),o.setFunc(vs),Dt(!1),wt(gc),vt(n.CULL_FACE),ut(ke);function vt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Bt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function ne(N,rt){return d[N]!==rt?(n.bindFramebuffer(N,rt),d[N]=rt,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=rt),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ht(N,rt){let et=m,Mt=!1;if(N){et=u.get(rt),et===void 0&&(et=[],u.set(rt,et));let xt=N.textures;if(et.length!==xt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,Yt=xt.length;Tt<Yt;Tt++)et[Tt]=n.COLOR_ATTACHMENT0+Tt;et.length=xt.length,Mt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(et)}function Z(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let zt={[li]:n.FUNC_ADD,[ru]:n.FUNC_SUBTRACT,[ou]:n.FUNC_REVERSE_SUBTRACT};zt[au]=n.MIN,zt[lu]=n.MAX;let j={[hn]:n.ZERO,[Hs]:n.ONE,[cu]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[fu]:n.SRC_ALPHA_SATURATE,[Wr]:n.DST_COLOR,[kr]:n.DST_ALPHA,[hu]:n.ONE_MINUS_SRC_COLOR,[yc]:n.ONE_MINUS_SRC_ALPHA,[du]:n.ONE_MINUS_DST_COLOR,[uu]:n.ONE_MINUS_DST_ALPHA,[pu]:n.CONSTANT_COLOR,[mu]:n.ONE_MINUS_CONSTANT_COLOR,[gu]:n.CONSTANT_ALPHA,[_u]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(N,rt,et,Mt,xt,Tt,Yt,ae,yt,Zt){if(N===ke){g===!0&&(Bt(n.BLEND),g=!1);return}if(g===!1&&(vt(n.BLEND),g=!0),N!==zs){if(N!==p||Zt!==R){if((x!==li||T!==li)&&(n.blendEquation(n.FUNC_ADD),x=li,T=li),Zt)switch(N){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFunc(n.ONE,n.ONE);break;case _c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Kt("WebGLState: Invalid blending: ",N);break}else switch(N){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _c:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",N);break}b=null,v=null,w=null,y=null,M.set(0,0,0),P=0,p=N,R=Zt}return}xt=xt||rt,Tt=Tt||et,Yt=Yt||Mt,(rt!==x||xt!==T)&&(n.blendEquationSeparate(zt[rt],zt[xt]),x=rt,T=xt),(et!==b||Mt!==v||Tt!==w||Yt!==y)&&(n.blendFuncSeparate(j[et],j[Mt],j[Tt],j[Yt]),b=et,v=Mt,w=Tt,y=Yt),(ae.equals(M)===!1||yt!==P)&&(n.blendColor(ae.r,ae.g,ae.b,yt),M.copy(ae),P=yt),p=N,R=!1}function gt(N,rt){N.side===Ve?Bt(n.CULL_FACE):vt(n.CULL_FACE);let et=N.side===qe;rt&&(et=!et),Dt(et),N.blending===Bs&&N.transparent===!1?ut(ke):ut(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Mt=N.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(N){I!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),I=N)}function wt(N){N!==iu?(vt(n.CULL_FACE),N!==O&&(N===gc?n.cullFace(n.BACK):N===nu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),O=N}function $t(N){N!==F&&(G&&n.lineWidth(N),F=N)}function Vt(N,rt,et){N?(vt(n.POLYGON_OFFSET_FILL),(C!==rt||z!==et)&&(C=rt,z=et,o.getReversed()&&(rt=-rt,et=-et),n.polygonOffset(rt,et))):Bt(n.POLYGON_OFFSET_FILL)}function ee(N){N?vt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function k(N){N===void 0&&(N=n.TEXTURE0+V-1),st!==N&&(n.activeTexture(N),st=N)}function tt(N,rt,et){et===void 0&&(st===null?et=n.TEXTURE0+V-1:et=st);let Mt=at[et];Mt===void 0&&(Mt={type:void 0,texture:void 0},at[et]=Mt),(Mt.type!==N||Mt.texture!==rt)&&(st!==et&&(n.activeTexture(et),st=et),n.bindTexture(N,rt||Lt[N]),Mt.type=N,Mt.texture=rt)}function D(){let N=at[st];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function pt(){try{n.compressedTexImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function St(){try{n.texSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function it(){try{n.texSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Et(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function bt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function At(){try{n.texStorage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function A(){try{n.texStorage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function S(){try{n.texImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function H(){try{n.texImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function dt(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function J(N,rt){f[N]!==rt&&(n.pixelStorei(N,rt),f[N]=rt)}function ot(N){$.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function ht(N){mt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),mt.copy(N))}function Y(N,rt){let et=c.get(rt);et===void 0&&(et=new WeakMap,c.set(rt,et));let Mt=et.get(N);Mt===void 0&&(Mt=n.getUniformBlockIndex(rt,N.name),n.uniformBlockBinding(rt,Mt,Mt),et.set(N,Mt))}function Q(N,rt,et){let xt=c.get(rt).get(N);l[xt]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,et),l[xt]=et)}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},st=null,at={},d={},l={},u=new WeakMap,m=[],_=null,g=!1,p=null,x=null,b=null,v=null,T=null,w=null,y=null,M=new Ft(0,0,0),P=0,R=!1,I=null,O=null,F=null,C=null,z=null,$.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Bt,bindFramebuffer:ne,drawBuffers:Ht,useProgram:Z,setBlending:ut,setMaterial:gt,setFlipSided:Dt,setCullFace:wt,setLineWidth:$t,setPolygonOffset:Vt,setScissorTest:ee,activeTexture:k,bindTexture:tt,unbindTexture:D,compressedTexImage2D:Pt,compressedTexImage3D:pt,texImage2D:S,texImage3D:H,pixelStorei:J,getParameter:dt,updateUBOMapping:Y,uniformBlockBinding:Q,texStorage2D:At,texStorage3D:A,texSubImage2D:St,texSubImage3D:it,compressedTexSubImage2D:Et,compressedTexSubImage3D:bt,scissor:ot,viewport:ht,reset:ft}}function cx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,_=new FinalizationRegistry(A=>m.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return g?new OffscreenCanvas(A,S):bs("canvas")}function x(A,S,H){let dt=1,J=At(A);if((J.width>H||J.height>H)&&(dt=H/Math.max(J.width,J.height)),dt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(dt*J.width),ht=Math.floor(dt*J.height);d===void 0&&(d=p(ot,ht));let Y=S?p(ot,ht):d;return Y.width=ot,Y.height=ht,Y.getContext("2d").drawImage(A,0,0,ot,ht),Jt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ot+"x"+ht+")."),Y}else return"data"in A&&Jt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function b(A){return A.generateMipmaps}function v(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,S,H,dt,J,ot=!1){if(A!==null){if(n[A]!==void 0)return n[A];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;dt&&(ht=t.get("EXT_texture_norm16"),ht||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=S;if(S===n.RED&&(H===n.FLOAT&&(Y=n.R32F),H===n.HALF_FLOAT&&(Y=n.R16F),H===n.UNSIGNED_BYTE&&(Y=n.R8),H===n.UNSIGNED_SHORT&&ht&&(Y=ht.R16_EXT),H===n.SHORT&&ht&&(Y=ht.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.R8UI),H===n.UNSIGNED_SHORT&&(Y=n.R16UI),H===n.UNSIGNED_INT&&(Y=n.R32UI),H===n.BYTE&&(Y=n.R8I),H===n.SHORT&&(Y=n.R16I),H===n.INT&&(Y=n.R32I)),S===n.RG&&(H===n.FLOAT&&(Y=n.RG32F),H===n.HALF_FLOAT&&(Y=n.RG16F),H===n.UNSIGNED_BYTE&&(Y=n.RG8),H===n.UNSIGNED_SHORT&&ht&&(Y=ht.RG16_EXT),H===n.SHORT&&ht&&(Y=ht.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RG8UI),H===n.UNSIGNED_SHORT&&(Y=n.RG16UI),H===n.UNSIGNED_INT&&(Y=n.RG32UI),H===n.BYTE&&(Y=n.RG8I),H===n.SHORT&&(Y=n.RG16I),H===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),H===n.UNSIGNED_INT&&(Y=n.RGB32UI),H===n.BYTE&&(Y=n.RGB8I),H===n.SHORT&&(Y=n.RGB16I),H===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),H===n.UNSIGNED_INT&&(Y=n.RGBA32UI),H===n.BYTE&&(Y=n.RGBA8I),H===n.SHORT&&(Y=n.RGBA16I),H===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&ht&&(Y=ht.RGB16_EXT),H===n.SHORT&&ht&&(Y=ht.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){let Q=ot?dr:he.getTransfer(J);H===n.FLOAT&&(Y=n.RGBA32F),H===n.HALF_FLOAT&&(Y=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Y=Q===pe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ht&&(Y=ht.RGBA16_EXT),H===n.SHORT&&ht&&(Y=ht.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(A,S){let H;return A?S===null||S===Li||S===dn?H=n.DEPTH24_STENCIL8:S===wi?H=n.DEPTH32F_STENCIL8:S===Vs&&(H=n.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Li||S===dn?H=n.DEPTH_COMPONENT24:S===wi?H=n.DEPTH_COMPONENT32F:S===Vs&&(H=n.DEPTH_COMPONENT16),H}function M(A,S){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ie&&A.minFilter!==ni?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){let S=new WeakRef(A);i.get(A).__ref=S,m.add(S),_.register(A,S,S)}function R(A){let S=i.get(A).__ref;S!==void 0&&(m.delete(S),_.unregister(S))}function I(A){F(A.target)}function O(A){C(A.target)}function F(A){A.removeEventListener("dispose",I),R(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function C(A){A.removeEventListener("dispose",O),R(A),ct(A)}function z(){for(let A of m){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):F(S))}m.clear(),f.clear()}function V(A){let S=i.get(A);if(S.__webglInit===void 0)return;let H=A.source,dt=u.get(H);if(dt){let J=dt[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(A),Object.keys(dt).length===0&&u.delete(H)}i.remove(A)}function G(A){let S=i.get(A);n.deleteTexture(S.__webglTexture);let H=A.source,dt=u.get(H);delete dt[S.__cacheKey],o.memory.textures--}function ct(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&F(H),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let ot=0;ot<S.__webglFramebuffer[J].length;ot++)n.deleteFramebuffer(S.__webglFramebuffer[J][ot]);else n.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)n.deleteFramebuffer(S.__webglFramebuffer[J]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let dt=A.textures;for(let J=0,ot=dt.length;J<ot;J++){let ht=i.get(dt[J]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),o.memory.textures--),i.remove(dt[J])}i.remove(A)}let X=0;function st(){X=0}function at(){return X}function Ct(A){X=A}function Gt(){let A=X;return A>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function $(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function mt(A,S){let H=i.get(A);if(A.isVideoTexture&&Et(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let dt=A.image;if(dt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(H,A,S);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function _t(A,S){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){gt(H,A,S);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function Lt(A,S){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){gt(H,A,S);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function vt(A,S){let H=i.get(A);if(A.version>0&&H.__version!==A.version){Dt(H,A,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let Bt={[je]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[ta]:n.MIRRORED_REPEAT},ne={[Ie]:n.NEAREST,[yu]:n.NEAREST_MIPMAP_NEAREST,[Kr]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[un]:n.LINEAR_MIPMAP_LINEAR},Ht={[wu]:n.NEVER,[Pc]:n.ALWAYS,[Tu]:n.LESS,[Rc]:n.LEQUAL,[Eu]:n.EQUAL,[Cc]:n.GEQUAL,[Au]:n.GREATER,[Ru]:n.NOTEQUAL};function Z(A,S){if(S.type===wi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ni||S.magFilter===Aa||S.magFilter===Kr||S.magFilter===un||S.minFilter===ni||S.minFilter===Aa||S.minFilter===Kr||S.minFilter===un)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Bt[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Bt[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Bt[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ne[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ne[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ie||S.minFilter!==Kr&&S.minFilter!==un||S.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function zt(A,S){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",I),P(S));let dt=S.source,J=u.get(dt);J===void 0&&(J={},u.set(dt,J));let ot=$(S);if(ot!==A.__cacheKey){J[ot]===void 0&&(J[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),J[ot].usedTimes++;let ht=J[A.__cacheKey];ht!==void 0&&(J[A.__cacheKey].usedTimes--,ht.usedTimes===0&&G(S)),A.__cacheKey=ot,A.__webglTexture=J[ot].texture}return H}function j(A,S,H){return Math.floor(Math.floor(A/H)/S)}function ut(A,S,H,dt){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,dt,S.data);else{ot.sort((N,rt)=>N.start-rt.start);let ht=0;for(let N=1;N<ot.length;N++){let rt=ot[ht],et=ot[N],Mt=rt.start+rt.count,xt=j(et.start,S.width,4),Tt=j(rt.start,S.width,4);et.start<=Mt+1&&xt===Tt&&j(et.start+et.count-1,S.width,4)===xt?rt.count=Math.max(rt.count,et.start+et.count-rt.start):(++ht,ot[ht]=et)}ot.length=ht+1;let Y=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let N=0,rt=ot.length;N<rt;N++){let et=ot[N],Mt=Math.floor(et.start/4),xt=Math.ceil(et.count/4),Tt=Mt%S.width,Yt=Math.floor(Mt/S.width),ae=xt,yt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(n.TEXTURE_2D,0,Tt,Yt,ae,yt,H,dt,S.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Y),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function gt(A,S,H){let dt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(dt=n.TEXTURE_3D);let J=zt(A,S),ot=S.source;e.bindTexture(dt,A.__webglTexture,n.TEXTURE0+H);let ht=i.get(ot);if(ot.version!==ht.__version||J===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let yt=he.getPrimaries(he.workingColorSpace),Zt=S.colorSpace===vi?null:he.getPrimaries(S.colorSpace),se=S.colorSpace===vi||yt===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=x(S.image,!1,s.maxTextureSize);Q=bt(S,Q);let ft=r.convert(S.format,S.colorSpace),N=r.convert(S.type),rt=w(S.internalFormat,ft,N,S.normalized,S.colorSpace,S.isVideoTexture);Z(dt,S);let et,Mt=S.mipmaps,xt=S.isVideoTexture!==!0,Tt=ht.__version===void 0||J===!0,Yt=ot.dataReady,ae=M(S,Q);if(S.isDepthTexture)rt=y(S.format===Ni,S.type),Tt&&(xt?e.texStorage2D(n.TEXTURE_2D,1,rt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,rt,Q.width,Q.height,0,ft,N,null));else if(S.isDataTexture)if(Mt.length>0){xt&&Tt&&e.texStorage2D(n.TEXTURE_2D,ae,rt,Mt[0].width,Mt[0].height);for(let yt=0,Zt=Mt.length;yt<Zt;yt++)et=Mt[yt],xt?Yt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,et.width,et.height,ft,N,et.data):e.texImage2D(n.TEXTURE_2D,yt,rt,et.width,et.height,0,ft,N,et.data);S.generateMipmaps=!1}else xt?(Tt&&e.texStorage2D(n.TEXTURE_2D,ae,rt,Q.width,Q.height),Yt&&ut(S,Q,ft,N)):e.texImage2D(n.TEXTURE_2D,0,rt,Q.width,Q.height,0,ft,N,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xt&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,rt,Mt[0].width,Mt[0].height,Q.depth);for(let yt=0,Zt=Mt.length;yt<Zt;yt++)if(et=Mt[yt],S.format!==xi)if(ft!==null)if(xt){if(Yt)if(S.layerUpdates.size>0){let se=Hc(et.width,et.height,S.format,S.type);for(let Nt of S.layerUpdates){let _e=et.data.subarray(Nt*se/et.data.BYTES_PER_ELEMENT,(Nt+1)*se/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,Nt,et.width,et.height,1,ft,_e)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,et.width,et.height,Q.depth,ft,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,rt,et.width,et.height,Q.depth,0,et.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,et.width,et.height,Q.depth,ft,N,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,rt,et.width,et.height,Q.depth,0,ft,N,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xt&&Tt&&e.texStorage2D(n.TEXTURE_2D,ae,rt,Mt[0].width,Mt[0].height);for(let yt=0,Zt=Mt.length;yt<Zt;yt++)et=Mt[yt],S.format!==xi?ft!==null?xt?Yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,et.width,et.height,ft,et.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,rt,et.width,et.height,0,et.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Yt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,et.width,et.height,ft,N,et.data):e.texImage2D(n.TEXTURE_2D,yt,rt,et.width,et.height,0,ft,N,et.data)}else if(S.isDataArrayTexture)if(xt){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,rt,Q.width,Q.height,Q.depth),Yt)if(S.layerUpdates.size>0){let yt=Hc(Q.width,Q.height,S.format,S.type);for(let Zt of S.layerUpdates){let se=Q.data.subarray(Zt*yt/Q.data.BYTES_PER_ELEMENT,(Zt+1)*yt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,Q.width,Q.height,1,ft,N,se)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,N,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,rt,Q.width,Q.height,Q.depth,0,ft,N,Q.data);else if(S.isData3DTexture)xt?(Tt&&e.texStorage3D(n.TEXTURE_3D,ae,rt,Q.width,Q.height,Q.depth),Yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,N,Q.data)):e.texImage3D(n.TEXTURE_3D,0,rt,Q.width,Q.height,Q.depth,0,ft,N,Q.data);else if(S.isFramebufferTexture){if(Tt)if(xt)e.texStorage2D(n.TEXTURE_2D,ae,rt,Q.width,Q.height);else{let yt=Q.width,Zt=Q.height;for(let se=0;se<ae;se++)e.texImage2D(n.TEXTURE_2D,se,rt,yt,Zt,0,ft,N,null),yt>>=1,Zt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let yt=n.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),Q.parentNode!==yt){yt.appendChild(Q),f.add(S),yt.onpaint=Zt=>{let se=Zt.changedElements;for(let Nt of f)se.includes(Nt.image)&&(Nt.needsUpdate=!0)},yt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let se=n.RGBA,Nt=n.RGBA,_e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,se,Nt,_e,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(xt&&Tt){let yt=At(Mt[0]);e.texStorage2D(n.TEXTURE_2D,ae,rt,yt.width,yt.height)}for(let yt=0,Zt=Mt.length;yt<Zt;yt++)et=Mt[yt],xt?Yt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,ft,N,et):e.texImage2D(n.TEXTURE_2D,yt,rt,ft,N,et);S.generateMipmaps=!1}else if(xt){if(Tt){let yt=At(Q);e.texStorage2D(n.TEXTURE_2D,ae,rt,yt.width,yt.height)}Yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,N,Q)}else e.texImage2D(n.TEXTURE_2D,0,rt,ft,N,Q);b(S)&&S.mipmapsAutoUpdate===!0&&v(dt),ht.__version=ot.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Dt(A,S,H){if(S.image.length!==6)return;let dt=zt(A,S),J=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let ot=i.get(J);if(J.version!==ot.__version||dt===!0){e.activeTexture(n.TEXTURE0+H);let ht=he.getPrimaries(he.workingColorSpace),Y=S.colorSpace===vi?null:he.getPrimaries(S.colorSpace),Q=S.colorSpace===vi||ht===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,rt=[];for(let Nt=0;Nt<6;Nt++)!ft&&!N?rt[Nt]=x(S.image[Nt],!0,s.maxCubemapSize):rt[Nt]=N?S.image[Nt].image:S.image[Nt],rt[Nt]=bt(S,rt[Nt]);let et=rt[0],Mt=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),Tt=w(S.internalFormat,Mt,xt,S.normalized,S.colorSpace),Yt=S.isVideoTexture!==!0,ae=ot.__version===void 0||dt===!0,yt=J.dataReady,Zt=M(S,et);Z(n.TEXTURE_CUBE_MAP,S);let se;if(S.isDepthTexture){if(Tt=y(S.format===Ni,S.type),ae)if(Yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Tt,et.width,et.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Tt,et.width,et.height,0,Mt,xt,null)}else if(ft){Yt&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Tt,et.width,et.height);for(let Nt=0;Nt<6;Nt++){se=rt[Nt].mipmaps;for(let _e=0;_e<se.length;_e++){let ze=se[_e];S.format!==xi?Mt!==null?Yt?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,0,0,ze.width,ze.height,Mt,ze.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,Tt,ze.width,ze.height,0,ze.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,0,0,ze.width,ze.height,Mt,xt,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,Tt,ze.width,ze.height,0,Mt,xt,ze.data)}}}else{if(se=S.mipmaps,Yt&&ae){se.length>0&&Zt++;let Nt=At(rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Tt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(N){Yt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,rt[Nt].width,rt[Nt].height,Mt,xt,rt[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Tt,rt[Nt].width,rt[Nt].height,0,Mt,xt,rt[Nt].data);for(let _e=0;_e<se.length;_e++){let fn=se[_e].image[Nt].image;Yt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,0,0,fn.width,fn.height,Mt,xt,fn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,Tt,fn.width,fn.height,0,Mt,xt,fn.data)}}else{Yt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Mt,xt,rt[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Tt,Mt,xt,rt[Nt]);for(let _e=0;_e<se.length;_e++){let ze=se[_e];Yt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,0,0,Mt,xt,ze.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,Tt,Mt,xt,ze.image[Nt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ot.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function wt(A,S,H,dt,J,ot){let ht=r.convert(H.format,H.colorSpace),Y=r.convert(H.type),Q=w(H.internalFormat,ht,Y,H.normalized,H.colorSpace),ft=i.get(S),N=i.get(H);if(N.__renderTarget=S,!ft.__hasExternalTextures){let rt=Math.max(1,S.width>>ot),et=Math.max(1,S.height>>ot);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,ot,Q,rt,et,S.depth,0,ht,Y,null):e.texImage2D(J,ot,Q,rt,et,0,ht,Y,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),it(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,J,N.__webglTexture,0,St(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,J,N.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(A,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){let dt=S.depthTexture,J=dt&&dt.isDepthTexture?dt.type:null,ot=y(S.stencilBuffer,J),ht=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;it(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(S),ot,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(S),ot,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ot,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,A)}else{let dt=S.textures;for(let J=0;J<dt.length;J++){let ot=dt[J],ht=r.convert(ot.format,ot.colorSpace),Y=r.convert(ot.type),Q=w(ot.internalFormat,ht,Y,ot.normalized,ot.colorSpace);it(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(S),Q,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(S),Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(A,S,H){let dt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(S.depthTexture);J.__renderTarget=S;let ot=dt?S.depthTexture.image[0]:S.depthTexture.image;(!J.__webglTexture||ot.width!==S.width||ot.height!==S.height)&&(ot.width=S.width,ot.height=S.height,S.depthTexture.needsUpdate=!0),dt?vt(S.depthTexture,0):mt(S.depthTexture,0);let ht=J.__webglTexture,Y=St(S),Q=dt?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ft=S.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===an)it(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,Q,ht,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ft,Q,ht,0);else if(S.depthTexture.format===Ni)it(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,Q,ht,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ft,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(A){let S=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let dt=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),dt){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,dt.removeEventListener("dispose",J)};dt.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=dt}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let dt=0;dt<6;dt++)Vt(S.__webglFramebuffer[dt],A,dt);else A.texture.mipmaps.length>0?Vt(S.__webglFramebuffer[0],A,0):Vt(S.__webglFramebuffer,A,0);else if(H){S.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[dt]),S.__webglDepthbuffer[dt]===void 0)S.__webglDepthbuffer[dt]=n.createRenderbuffer(),$t(S.__webglDepthbuffer[dt],A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer[dt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),$t(S.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function k(A,S,H){let dt=i.get(A);S!==void 0&&wt(dt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ee(A)}function tt(A){let S=A.texture,H=i.get(A),dt=i.get(S);A.addEventListener("dispose",O),P(A);let J=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ht=J.length>1;if(ht||(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=S.version,o.memory.textures++),ot){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let Q=0;Q<S.mipmaps.length;Q++)H.__webglFramebuffer[Y][Q]=n.createFramebuffer()}else H.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)H.__webglFramebuffer[Y]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ht)for(let Y=0,Q=J.length;Y<Q;Y++){let ft=i.get(J[Y]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&it(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let Q=J[Y];H.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);let ft=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),rt=w(Q.internalFormat,ft,N,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),et=St(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,rt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),Z(n.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)wt(H.__webglFramebuffer[Y][Q],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Q);else wt(H.__webglFramebuffer[Y],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(S)?v(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Y=0,Q=J.length;Y<Q;Y++){let ft=J[Y],N=i.get(ft),rt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(rt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,N.__webglTexture),Z(rt,ft),wt(H.__webglFramebuffer,A,ft,n.COLOR_ATTACHMENT0+Y,rt,0),b(ft)&&v(rt)}e.unbindTexture()}else{let Y=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,dt.__webglTexture),Z(Y,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)wt(H.__webglFramebuffer[Q],A,S,n.COLOR_ATTACHMENT0,Y,Q);else wt(H.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,Y,0);b(S)?v(Y):S.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ee(A)}function D(A){let S=A.textures;for(let H=0,dt=S.length;H<dt;H++){let J=S[H];if(b(J)&&J.mipmapsAutoUpdate===!0){let ot=T(A),ht=i.get(J).__webglTexture;e.bindTexture(ot,ht),v(ot),e.unbindTexture()}}}let Pt=[];function pt(A){if(A.samples>0){if(it(A)===!1){let S=A.textures,H=A.width,dt=A.height,J=n.COLOR_BUFFER_BIT,ot=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(A),Y=S.length>1;if(Y)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ft]);let N=i.get(S[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,H,dt,0,0,H,dt,J,n.NEAREST),l===!0&&(Pt.length=0,Pt.push(n.COLOR_ATTACHMENT0+ft),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Pt.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ft]);let N=i.get(S[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function St(A){return Math.min(s.maxSamples,A.samples)}function it(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Et(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function bt(A,S){let H=A.colorSpace,dt=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Hn&&H!==vi&&(he.getTransfer(H)===pe?(dt!==xi||J!==ti)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",H)),S}function At(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=st,this.getTextureUnits=at,this.setTextureUnits=Ct,this.setTexture2D=mt,this.setTexture2DArray=_t,this.setTexture3D=Lt,this.setTextureCube=vt,this.rebindTextures=k,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=it,this.dispose=z}function hx(n,t){function e(i,s=vi){let r,o=he.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Ca)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sc)return n.BYTE;if(i===Mc)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===Ra)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===Ce)return n.HALF_FLOAT;if(i===Ec)return n.ALPHA;if(i===Ac)return n.RGB;if(i===xi)return n.RGBA;if(i===an)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Ia)return n.RED;if(i===Da)return n.RED_INTEGER;if(i===Dn)return n.RG;if(i===La)return n.RG_INTEGER;if(i===Na)return n.RGBA_INTEGER;if(i===jr||i===Qr||i===to||i===eo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ua||i===Fa||i===Oa||i===Ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===za||i===Ha||i===Ga||i===Va||i===ka||i===io||i===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===za||i===Ha)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Va)return r.COMPRESSED_R11_EAC;if(i===ka)return r.COMPRESSED_SIGNED_R11_EAC;if(i===io)return r.COMPRESSED_RG11_EAC;if(i===Wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xa||i===qa||i===Ya||i===Za||i===$a||i===Ja||i===Ka||i===ja||i===Qa||i===tl||i===el||i===il||i===nl||i===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===ol||i===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===rl)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===cl||i===no||i===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Te({vertexShader:ux,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,_=typeof XRWebGLBinding<"u",g=new th,p={},x=e.getContextAttributes(),b=null,v=null,T=[],w=[],y=new nt,M=null,P=null,R=new Ke;R.viewport=new Me;let I=new Ke;I.viewport=new Me;let O=[R,I],F=new Sa,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let mt=T[$];return mt===void 0&&(mt=new Es,T[$]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function($){let mt=T[$];return mt===void 0&&(mt=new Es,T[$]=mt),mt.getGripSpace()},this.getHand=function($){let mt=T[$];return mt===void 0&&(mt=new Es,T[$]=mt),mt.getHandSpace()};function V($){let mt=w.indexOf($.inputSource);if(mt===-1)return;let _t=T[mt];_t!==void 0&&(_t.update($.inputSource,$.frame,c||o),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ct);for(let $=0;$<T.length;$++){let mt=w[$];mt!==null&&(w[$]=null,T[$].disconnect(mt))}C=null,z=null,g.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(b),u=null,d=null,f=null,s=null,v=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ct),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Lt=null,vt=null;x.depth&&(vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=x.stencil?Ni:an,Lt=x.stencil?dn:Li);let Bt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new we(d.textureWidth,d.textureHeight,{format:xi,type:ti,depthTexture:new Ii(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new we(u.framebufferWidth,u.framebufferHeight,{format:xi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ct($){for(let mt=0;mt<$.removed.length;mt++){let _t=$.removed[mt],Lt=w.indexOf(_t);Lt>=0&&(w[Lt]=null,T[Lt].disconnect(_t))}for(let mt=0;mt<$.added.length;mt++){let _t=$.added[mt],Lt=w.indexOf(_t);if(Lt===-1){for(let Bt=0;Bt<T.length;Bt++)if(Bt>=w.length){w.push(_t),Lt=Bt;break}else if(w[Bt]===null){w[Bt]=_t,Lt=Bt;break}if(Lt===-1)break}let vt=T[Lt];vt&&vt.connect(_t)}}function X($,mt){mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let mt=$.near,_t=$.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),F.near=I.near=R.near=mt,F.far=I.far=R.far=_t,(C!==F.near||z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,z=F.far),F.layers.mask=$.layers.mask|6,R.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let Lt=$.parent,vt=F.cameras;X(F,Lt);for(let Bt=0;Bt<vt.length;Bt++)X(vt[Bt],Lt);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),st($,F,Lt)};function st($,mt,_t){_t===null?$.matrix.copy(mt.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(mt.projectionMatrix),$.projectionMatrixInverse.copy(mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ms*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function($){return p[$]};let at=null;function Ct($,mt){if(h=mt.getViewerPose(c||o),m=mt,h!==null){let _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Lt=!1;_t.length!==F.cameras.length&&(F.cameras.length=0,Lt=!0);for(let Ht=0;Ht<_t.length;Ht++){let Z=_t[Ht],zt=null;if(u!==null)zt=u.getViewport(Z);else{let ut=f.getViewSubImage(d,Z);zt=ut.viewport,Ht===0&&(t.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(v))}let j=O[Ht];j===void 0&&(j=new Ke,j.layers.enable(Ht),j.viewport=new Me,O[Ht]=j),j.matrix.fromArray(Z.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Z.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(zt.x,zt.y,zt.width,zt.height),Ht===0&&(F.matrix.copy(j.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Lt===!0&&F.cameras.push(j)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Ht=f.getDepthInformation(_t[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(Ht,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Ht=0;Ht<_t.length;Ht++){let Z=_t[Ht].camera;if(Z){let zt=p[Z];zt||(zt=new xr,p[Z]=zt);let j=f.getCameraImage(Z);zt.sourceTexture=j}}}}for(let _t=0;_t<T.length;_t++){let Lt=w[_t],vt=T[_t];Lt!==null&&vt!==void 0&&vt.update(Lt,mt,c||o)}at&&at($,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}let Gt=new hd;Gt.setAnimationLoop(Ct),this.setAnimationLoop=function($){at=$},this.dispose=function(){}}},fx=new oe,yd=new te;yd.set(-1,0,0,0,1,0,0,0,1);function px(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Oc(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,b,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),b=x.envMap,v=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(yd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mx(n,t,e,i){let s={},r={};function o(x,b){let v=b.program;i.uniformBlockBinding(x,v,s[x.id])}function a(x,b){let v=s[x.id];v===void 0&&(m(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",g));let T=b.program;i.updateUBOMapping(x,T);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let b=n.createBuffer(),v=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,y=v.length;w<y;w++){let M=v[w];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)h(M[P],w,P,T);else h(M,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,b,v,T){if(d(x,b,v,T)===!0){let w=x.__offset,y=x.value;if(Array.isArray(y)){let M=0;for(let P=0;P<y.length;P++){let R=y[P],I=_(R,!0);f(R,x.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function f(x,b,v){typeof x=="number"||typeof x=="boolean"?b[v]=x:x.isMatrix3?(b[v]=x.elements[0],b[v+1]=x.elements[1],b[v+2]=x.elements[2],b[v+3]=0,b[v+4]=x.elements[3],b[v+5]=x.elements[4],b[v+6]=x.elements[5],b[v+7]=0,b[v+8]=x.elements[6],b[v+9]=x.elements[7],b[v+10]=x.elements[8],b[v+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-v),v):x.toArray(b,v)}function d(x,b,v,T){let w=x.value,y=b+"_"+v;if(Array.isArray(w)){T[y]===void 0&&(T[y]=[]);let M=T[y],P=!1;for(let R=0;R<w.length;R++)u(w[R],M,R)===!0&&(P=!0);return P}return u(w,T,y)}function u(x,b,v){if(b[v]===void 0)return typeof x=="number"||typeof x=="boolean"?b[v]=x:ArrayBuffer.isView(x)?b[v]=x.slice():b[v]=x.clone(),!0;{let T=b[v];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return b[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function m(x){let b=x.uniforms,v=0,T=16;for(let y=0,M=b.length;y<M;y++){let P=Array.isArray(b[y])?b[y]:[b[y]];for(let R=0,I=P.length;R<I;R++){let O=P[R],F=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(b[y])||Array.isArray(O.value),z=v;for(let G=0,ct=F.length;G<ct;G++){let X=F[G],st=_(X,C),at=v%T,Ct=at%st.boundary,Gt=at+Ct;v+=Ct,Gt!==0&&T-Gt<st.storage&&(v+=T-Gt),G===0&&(z=v),v+=st.storage}let V=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new V((v-z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=z}}let w=v%T;return w>0&&(v+=T-w),x.__size=v,x.__cache={},this}function _(x,b){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(x){let b=x.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function _x(){return Yi===null&&(Yi=new ln(gx,16,16,Dn,Ce),Yi.name="DFG_LUT",Yi.minFilter=ni,Yi.magFilter=ni,Yi.wrapS=Bi,Yi.wrapT=Bi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var fl=class{constructor(t={}){let{canvas:e=Pu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ti}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=u,g=new Set([Na,La,Da]),p=new Set([ti,Li,Vs,dn,Ca,Pa]),x=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,w=null,y=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,O=null,F=null,C=null,z=null;this._outputColorSpace=Pe;let V=0,G=0,ct=null,X=-1,st=null,at=new Me,Ct=new Me,Gt=null,$=new Ft(0),mt=0,_t=e.width,Lt=e.height,vt=1,Bt=null,ne=null,Ht=new Me(0,0,_t,Lt),Z=new Me(0,0,_t,Lt),zt=!1,j=new Sn,ut=new ra,gt=!1,Dt=!1,wt=new oe,$t=new L,Vt=new Me,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function tt(){return ct===null?vt:1}let D=i;function Pt(E,B){return e.getContext(E,B)}let pt,St,it,Et,bt,At,A,S,H,dt,J,ot,ht,Y,Q,ft,N,rt,et,Mt,xt,Tt,Yt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),D===null){let B="webgl2";if(D=Pt(B,E),D===null)throw Pt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(E){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Kt("WebGLRenderer: "+E.message),E}function ae(){pt=new Rg(D),pt.init(),xt=new hx(D,pt),St=new _g(D,pt,t,xt),it=new lx(D,pt),St.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),F=D.createFramebuffer(),C=D.createFramebuffer(),z=D.createFramebuffer(),Et=new Ig(D),bt=new Z_,At=new cx(D,pt,it,bt,St,xt,Et),A=new Ag(R),S=new Lp(D),Tt=new mg(D,S),H=new Cg(D,S,Et,Tt),dt=new Lg(D,H,S,Tt,Et),rt=new Dg(D,St,At),Q=new xg(bt),J=new Y_(R,A,pt,St,Tt,Q),ot=new px(R,bt),ht=new J_,Y=new ix(pt),N=new pg(R,A,it,dt,m,l),ft=new ax(R,dt,St),Yt=new mx(D,Et,St,it),et=new gg(D,pt,Et),Mt=new Pg(D,pt,Et),Et.programs=J.programs,R.capabilities=St,R.extensions=pt,R.properties=bt,R.renderLists=ht,R.shadowMap=ft,R.state=it,R.info=Et}_!==ti&&(P=new Ug(_,e.width,e.height,a,s,r));let yt=new eh(R,D);this.xr=yt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(E){E!==void 0&&(vt=E,this.setSize(_t,Lt,!1))},this.getSize=function(E){return E.set(_t,Lt)},this.setSize=function(E,B,K=!0){if(yt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=E,Lt=B,e.width=Math.floor(E*vt),e.height=Math.floor(B*vt),K===!0&&(e.style.width=E+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(_t*vt,Lt*vt).floor()},this.setDrawingBufferSize=function(E,B,K){_t=E,Lt=B,vt=K,e.width=Math.floor(E*K),e.height=Math.floor(B*K),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(_===ti){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(Ht)},this.setViewport=function(E,B,K,W){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,B,K,W),it.viewport(at.copy(Ht).multiplyScalar(tt()).round())},this.getScissor=function(E){return E.copy(Z)},this.setScissor=function(E,B,K,W){E.isVector4?Z.set(E.x,E.y,E.z,E.w):Z.set(E,B,K,W),it.scissor(Ct.copy(Z).multiplyScalar(tt()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(E){it.setScissorTest(zt=E)},this.setOpaqueSort=function(E){Bt=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,K=!0){let W=0;if(E){let q=!1;if(ct!==null){let It=ct.texture.format;q=g.has(It)}if(q){let It=ct.texture.type,kt=p.has(It),Rt=N.getClearColor(),Ot=N.getClearAlpha(),qt=Rt.r,ie=Rt.g,ue=Rt.b;kt?(x[0]=qt,x[1]=ie,x[2]=ue,x[3]=Ot,D.clearBufferuiv(D.COLOR,0,x)):(b[0]=qt,b[1]=ie,b[2]=ue,b[3]=Ot,D.clearBufferiv(D.COLOR,0,b))}else W|=D.COLOR_BUFFER_BIT}B&&(W|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),N.dispose(),ht.dispose(),Y.dispose(),At.dispose(),bt.dispose(),A.dispose(),dt.dispose(),H.dispose(),Tt.dispose(),Yt.dispose(),J.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",uh),yt.removeEventListener("sessionend",dh),Ln.stop()};function Zt(E){E.preventDefault(),Dc("WebGLRenderer: Context Lost."),I=!0}function se(){Dc("WebGLRenderer: Context Restored."),I=!1;let E=Et.autoReset,B=ft.enabled,K=ft.autoUpdate,W=ft.needsUpdate,q=ft.type;ae(),Et.autoReset=E,ft.enabled=B,ft.autoUpdate=K,ft.needsUpdate=W,ft.type=q}function Nt(E){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _e(E){let B=E.target;B.removeEventListener("dispose",_e),ze(B)}function ze(E){fn(E),bt.remove(E)}function fn(E){let B=bt.get(E).programs;B!==void 0&&(B.forEach(function(K){J.releaseProgram(K)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,K,W,q,It){B===null&&(B=ee);let kt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Rt=Qd(E,B,K,W,q);it.setMaterial(W,kt);let Ot=K.index,qt=1;if(W.wireframe===!0){if(Ot=H.getWireframeAttribute(K),Ot===void 0)return;qt=2}let ie=K.drawRange,ue=K.attributes.position,Wt=ie.start*qt,de=(ie.start+ie.count)*qt;It!==null&&(Wt=Math.max(Wt,It.start*qt),de=Math.min(de,(It.start+It.count)*qt)),Ot!==null?(Wt=Math.max(Wt,0),de=Math.min(de,Ot.count)):ue!=null&&(Wt=Math.max(Wt,0),de=Math.min(de,ue.count));let De=de-Wt;if(De<0||De===1/0)return;Tt.setup(q,W,Rt,K,Ot);let ve,xe=et;if(Ot!==null&&(ve=S.get(Ot),xe=Mt,xe.setIndex(ve)),q.isMesh)W.wireframe===!0?(it.setLineWidth(W.wireframeLinewidth*tt()),xe.setMode(D.LINES)):xe.setMode(D.TRIANGLES);else if(q.isLine){let Ye=W.linewidth;Ye===void 0&&(Ye=1),it.setLineWidth(Ye*tt()),q.isLineSegments?xe.setMode(D.LINES):q.isLineLoop?xe.setMode(D.LINE_LOOP):xe.setMode(D.LINE_STRIP)}else q.isPoints?xe.setMode(D.POINTS):q.isSprite&&xe.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))xe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ye=q._multiDrawStarts,Xt=q._multiDrawCounts,ii=q._multiDrawCount,me=Ot?S.get(Ot).bytesPerElement:1,Nn=bt.get(W).currentProgram.getUniforms();for(let Ze=0;Ze<ii;Ze++)Nn.setValue(D,"_gl_DrawID",Ze),xe.render(Ye[Ze]/me,Xt[Ze])}else if(q.isInstancedMesh)xe.renderInstances(Wt,De,q.count);else if(K.isInstancedBufferGeometry){let Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Xt=Math.min(K.instanceCount,Ye);xe.renderInstances(Wt,De,Xt)}else xe.render(Wt,De)};function hh(E,B,K,W){O!==null&&E.isNodeMaterial&&O.setObject(W,E),gt===!0&&Q.setState(E,K,!1),E.transparent===!0&&E.side===Ve&&E.forceSinglePass===!1?(E.side=qe,E.needsUpdate=!0,js(E,B,W),E.side=In,E.needsUpdate=!0,js(E,B,W),E.side=Ve):js(E,B,W)}this.compile=function(E,B,K=null){K===null&&(K=E),O!==null&&O.renderStart(E,B,K),w=Y.get(K),w.init(B),M.push(w),K.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),E!==K&&E.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Dt=this.localClippingEnabled,gt=Q.init(this.clippingPlanes,Dt),gt===!0&&Q.setGlobalState(this.clippingPlanes,B),O!==null&&ft.render(w.state.shadowsArray,K,B);let W=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let It=q.material;if(It)if(Array.isArray(It))for(let kt=0;kt<It.length;kt++){let Rt=It[kt];hh(Rt,K,B,q),W.add(Rt)}else hh(It,K,B,q),W.add(It)}),w=M.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(E,B,K=null){let W=this.compile(E,B,K);return new Promise(q=>{function It(){if(W.forEach(function(kt){let Ot=bt.get(kt).currentProgram;(Ot===void 0||Ot.isReady())&&W.delete(kt)}),W.size===0){q(E);return}setTimeout(It,10)}pt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ll=null;function Kd(E){Ll&&Ll(E)}function uh(){Ln.stop()}function dh(){Ln.start()}let Ln=new hd;Ln.setAnimationLoop(Kd),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(E){Ll=E,yt.setAnimationLoop(E),E===null?Ln.stop():Ln.start()},yt.addEventListener("sessionstart",uh),yt.addEventListener("sessionend",dh),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(E,B);let K=yt.enabled===!0&&yt.isPresenting===!0,W=P!==null&&(ct===null||K)&&P.begin(R,ct);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(B),B=yt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,B,ct),w=Y.get(E,M.length),w.init(B),w.state.textureUnits=At.getTextureUnits(),M.push(w),wt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ut.setFromArrayCamera(B):j.setFromProjectionMatrix(wt,Si,B.reversedDepth),Dt=this.localClippingEnabled,gt=Q.init(this.clippingPlanes,Dt),T=ht.get(E,y.length),T.init(),y.push(T),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let kt=R.xr.getDepthSensingMesh();kt!==null&&Nl(kt,B,-1/0,R.sortObjects)}Nl(E,B,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Bt,ne),k=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,k&&N.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),gt===!0&&Q.beginShadows();let q=w.state.shadowsArray;if(ft.render(q,E,B),gt===!0&&Q.endShadows(),(W&&P.hasRenderPass())===!1){let kt=T.opaque,Rt=T.transmissive;if(w.setupLights(),B.isArrayCamera){let Ot=B.cameras;if(Rt.length>0)for(let qt=0,ie=Ot.length;qt<ie;qt++){let ue=Ot[qt];ph(kt,Rt,E,ue)}k&&N.render(E);for(let qt=0,ie=Ot.length;qt<ie;qt++){let ue=Ot[qt];fh(T,E,ue,ue.viewport)}}else Rt.length>0&&ph(kt,Rt,E,B),k&&N.render(E),fh(T,E,B)}ct!==null&&G===0&&(At.updateMultisampleRenderTarget(ct),At.updateRenderTargetMipmap(ct)),W&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,B),Tt.resetDefaultState(),X=-1,st=null,M.pop(),M.length>0?(w=M[M.length-1],At.setTextureUnits(w.state.textureUnits),gt===!0&&Q.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,O!==null&&O.renderEnd()};function Nl(E,B,K,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let kt=B.isArrayCamera?ut:j;if(!E.frustumCulled||E.intersectsFrustum(kt)){W&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let Rt=dt.update(E),Ot=E.material;Ot.visible&&T.push(E,Rt,Ot,K,Vt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let kt=B.isArrayCamera?ut:j;if(!E.frustumCulled||E.intersectsFrustum(kt)){let Rt=dt.update(E),Ot=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Vt.copy(Rt.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(Ot)){let qt=Rt.groups;for(let ie=0,ue=qt.length;ie<ue;ie++){let Wt=qt[ie],de=Ot[Wt.materialIndex];de&&de.visible&&T.push(E,Rt,de,K,Vt.z,Wt,B)}}else Ot.visible&&T.push(E,Rt,Ot,K,Vt.z,null,B)}}}let It=E.children;for(let kt=0,Rt=It.length;kt<Rt;kt++)Nl(It[kt],B,K,W)}function fh(E,B,K,W){let{opaque:q,transmissive:It,transparent:kt}=E;w.setupLightsView(K),gt===!0&&Q.setGlobalState(R.clippingPlanes,K),W&&it.viewport(at.copy(W)),q.length>0&&vo(q,B,K),It.length>0&&vo(It,B,K),kt.length>0&&vo(kt,B,K),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function ph(E,B,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Wt=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new we(1,1,{generateMipmaps:!0,type:Wt?Ce:ti,minFilter:un,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let It=w.state.transmissionRenderTarget[W.id],kt=W.viewport||at;It.setSize(kt.z*R.transmissionResolutionScale,kt.w*R.transmissionResolutionScale);let Rt=R.getRenderTarget(),Ot=R.getActiveCubeFace(),qt=R.getActiveMipmapLevel();R.setRenderTarget(It),R.getClearColor($),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),k&&N.render(K);let ie=R.toneMapping;R.toneMapping=qi;let ue=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),gt===!0&&Q.setGlobalState(R.clippingPlanes,W),vo(E,K,W),At.updateMultisampleRenderTarget(It),At.updateRenderTargetMipmap(It),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let de=0,De=B.length;de<De;de++){let ve=B[de],{object:xe,geometry:Ye,material:Xt,group:ii}=ve;if(Xt.side===Ve&&xe.layers.test(W.layers)){let me=Xt.side;Xt.side=qe,Xt.needsUpdate=!0,mh(xe,K,W,Ye,Xt,ii),Xt.side=me,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(At.updateMultisampleRenderTarget(It),At.updateRenderTargetMipmap(It))}R.setRenderTarget(Rt,Ot,qt),R.setClearColor($,mt),ue!==void 0&&(W.viewport=ue),R.toneMapping=ie}function vo(E,B,K){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,It=E.length;q<It;q++){let kt=E[q],{object:Rt,geometry:Ot,group:qt}=kt,ie=kt.material;ie.allowOverride===!0&&W!==null&&(ie=W),Rt.layers.test(K.layers)&&mh(Rt,B,K,Ot,ie,qt)}}function mh(E,B,K,W,q,It){O!==null&&q.isNodeMaterial&&O.setObject(E,q),E.onBeforeRender(R,B,K,W,q,It),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(R,B,K,W,E,It),q.transparent===!0&&q.side===Ve&&q.forceSinglePass===!1?(q.side=qe,q.needsUpdate=!0,R.renderBufferDirect(K,B,W,q,E,It),q.side=In,q.needsUpdate=!0,R.renderBufferDirect(K,B,W,q,E,It),q.side=Ve):R.renderBufferDirect(K,B,W,q,E,It),E.onAfterRender(R,B,K,W,q,It)}function gh(E){let B=0;for(let K of E)K.texture!==null&&B++;return B}function js(E,B,K){B.isScene!==!0&&(B=ee);let W=bt.get(E),q=w.state.lights,It=w.state.shadowsArray,kt=q.state.version,Rt=J.getParameters(E,q.state,It,B,K,w.state.lightProbeGridArray),Ot=J.getProgramCacheKey(Rt),qt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=A.get(E.envMap||W.environment,ie),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",_e),qt=new Map,W.programs=qt,W.programVariants=new Map);let ue=qt.get(Ot);if(ue!==void 0){if(W.currentProgram===ue&&W.lightsStateVersion===kt)return xh(E,Rt),ue}else Rt.uniforms=J.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,K,Rt),E.onBeforeCompile(Rt,R),ue=J.acquireProgram(Rt,Ot),qt.set(Ot,ue),W.uniforms=Rt.uniforms;let Wt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Wt.clippingPlanes=Q.uniform),xh(E,Rt),W.needsLights=ef(E),W.lightsStateVersion=kt,W.needsLights&&(Wt.ambientLightColor.value=q.state.ambient,Wt.lightProbe.value=q.state.probe,Wt.sunLights.value=q.state.sun,Wt.sunLightShadows.value=q.state.sunShadow,Wt.directionalLights.value=q.state.directional,Wt.directionalLightShadows.value=q.state.directionalShadow,Wt.spotLights.value=q.state.spot,Wt.spotLightShadows.value=q.state.spotShadow,Wt.rectAreaLights.value=q.state.rectArea,Wt.ltc_1.value=q.state.rectAreaLTC1,Wt.ltc_2.value=q.state.rectAreaLTC2,Wt.pointLights.value=q.state.point,Wt.pointLightShadows.value=q.state.pointShadow,Wt.hemisphereLights.value=q.state.hemi,Wt.sunShadowMatrix.value=q.state.sunShadowMatrix,Wt.sunShadowCascade.value=q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=q.state.spotLightMatrix,Wt.spotLightMap.value=q.state.spotLightMap,Wt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=gh(w.state.lightProbeGridArray),W.currentProgram=ue,W.uniformsList=null,ue}function jd(E,B,K,W,q){let It=bt.get(E),kt=It.currentProgram.id+","+W+","+q,Rt=It.programVariants.get(kt);return Rt===void 0?(Rt=js(E,B,K),It.programVariants.set(kt,Rt)):(It.currentProgram=Rt,It.uniformsList=null,It.outputColorSpace=W,It.toneMapping=q),Rt}function _h(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ws.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function xh(E,B){let K=bt.get(E);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Qd(E,B,K,W,q){B.isScene!==!0&&(B=ee),At.resetTextureUnits();let It=B.fog,kt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,Rt=ct===null?R.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:he.workingColorSpace,Ot=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,qt=A.get(W.envMap||kt,Ot),ie=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ue=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Wt=!!K.morphAttributes.position,de=!!K.morphAttributes.normal,De=!!K.morphAttributes.color,ve=qi;W.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ve=R.toneMapping);let xe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ye=xe!==void 0?xe.length:0,Xt=bt.get(W),ii=w.state.lights;if(gt===!0&&(Dt===!0||E!==st)){let Ee=E===st&&W.id===X;Q.setState(W,E,Ee)}let me=!1,Nn=!1;W.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==ii.state.version||q.isBatchedMesh&&Xt.batching===!1||!q.isBatchedMesh&&Xt.batching===!0||q.isBatchedMesh&&Xt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Xt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Xt.instancing===!1||!q.isInstancedMesh&&Xt.instancing===!0||q.isSkinnedMesh&&Xt.skinning===!1||!q.isSkinnedMesh&&Xt.skinning===!0||q.isInstancedMesh&&Xt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xt.instancingMorph===!1&&q.morphTexture!==null||Xt.envMap!==qt||W.fog===!0&&Xt.fog!==It||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Q.numPlanes||Xt.numIntersection!==Q.numIntersection)||Xt.vertexAlphas!==ie||Xt.vertexTangents!==ue||Xt.morphTargets!==Wt||Xt.morphNormals!==de||Xt.morphColors!==De||Xt.morphTargetsCount!==Ye||Xt.numLightProbeGrids!==gh(w.state.lightProbeGridArray)?me=!0:(Xt.outputColorSpace!==Rt||Xt.toneMapping!==ve)&&(Nn=!0):(me=!0,Xt.__version=W.version);let Ze=Xt.currentProgram;(me===!0||Nn===!0)&&(Ze=Nn===!0?jd(W,B,q,Rt,ve):js(W,B,q),O&&W.isNodeMaterial&&O.onUpdateProgram(W,Ze,Xt));let yo=!1,pn=!1,Un=!1,fe=Ze.getUniforms(),We=Xt.uniforms;if(it.useProgram(Ze.program)&&(yo=!0,pn=!0,Un=!0),W.id!==X&&(X=W.id,pn=!0),yo||st!==E){it.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),fe.setValue(D,"projectionMatrix",E.projectionMatrix),fe.setValue(D,"viewMatrix",E.matrixWorldInverse);let He=fe.map.cameraPosition;He!==void 0&&He.setValue(D,$t.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&fe.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&fe.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),st!==E&&(st=E,pn=!0,Un=!0)}if(Xt.needsLights&&(ii.state.sunShadowMap.length>0&&fe.setValue(D,"sunShadowMap",ii.state.sunShadowMap,At),ii.state.directionalShadowMap.length>0&&fe.setValue(D,"directionalShadowMap",ii.state.directionalShadowMap,At),ii.state.spotShadowMap.length>0&&fe.setValue(D,"spotShadowMap",ii.state.spotShadowMap,At),ii.state.pointShadowMap.length>0&&fe.setValue(D,"pointShadowMap",ii.state.pointShadowMap,At)),q.isSkinnedMesh){fe.setOptional(D,q,"bindMatrix"),fe.setOptional(D,q,"bindMatrixInverse");let Ee=q.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),fe.setValue(D,"boneTexture",Ee.boneTexture,At))}q.isBatchedMesh&&(fe.setOptional(D,q,"batchingTexture"),fe.setValue(D,"batchingTexture",q._matricesTexture,At),fe.setOptional(D,q,"batchingIdTexture"),fe.setValue(D,"batchingIdTexture",q._indirectTexture,At),fe.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&fe.setValue(D,"batchingColorTexture",q._colorsTexture,At));let Ei=K.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&rt.update(q,K,Ze),(pn||Xt.receiveShadow!==q.receiveShadow)&&(Xt.receiveShadow=q.receiveShadow,fe.setValue(D,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(We.envMapIntensity.value=B.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=_x()),pn){if(fe.setValue(D,"toneMappingExposure",R.toneMappingExposure),Xt.needsLights&&tf(We,Un),It&&W.fog===!0&&ot.refreshFogUniforms(We,It),ot.refreshMaterialUniforms(We,W,vt,Lt,w.state.transmissionRenderTarget[E.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Ee=v,He=0;for(let Qi of w.state.lightProbeGridArray)Qi.texture!==null&&(Ee.textures[He]=Qi.texture,Ee.min[He]=Qi.boundingBox.min,Ee.max[He]=Qi.boundingBox.max,Ee.resolution[He]=Qi.resolution,He++);for(let Qi in Ee)Ee[Qi].length=He;We.probesSH.value=Ee.textures,We.probesMin.value=Ee.min,We.probesMax.value=Ee.max,We.probesResolution.value=Ee.resolution}Ws.upload(D,_h(Xt),We,At)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ws.upload(D,_h(Xt),We,At),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&fe.setValue(D,"center",q.center),fe.setValue(D,"modelViewMatrix",q.modelViewMatrix),fe.setValue(D,"normalMatrix",q.normalMatrix),fe.setValue(D,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ee=W.uniformsGroups;for(let He=0,Qi=Ee.length;He<Qi;He++){let yh=Ee[He];Yt.update(yh,Ze),Yt.bind(yh,Ze)}}return Ze}function tf(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function ef(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(E,B,K){let W=bt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),bt.get(E.texture).__webglTexture=B,bt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let K=bt.get(E);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,K=0){ct=E,V=B,G=K;let W=null,q=!1,It=!1;if(E){let Rt=bt.get(E);if(Rt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(D.FRAMEBUFFER,Rt.__webglFramebuffer),at.copy(E.viewport),Ct.copy(E.scissor),Gt=E.scissorTest,it.viewport(at),it.scissor(Ct),it.setScissorTest(Gt),X=-1;return}else if(Rt.__webglFramebuffer===void 0)At.setupRenderTarget(E);else if(Rt.__hasExternalTextures)At.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(Rt.__boundDepthTexture!==ie){if(ie!==null&&bt.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(E)}}let Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(It=!0);let qt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?W=qt[B][K]:W=qt[B],q=!0):E.samples>0&&At.useMultisampledRTT(E)===!1?W=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[K]:W=qt,at.copy(E.viewport),Ct.copy(E.scissor),Gt=E.scissorTest}else at.copy(Ht).multiplyScalar(vt).floor(),Ct.copy(Z).multiplyScalar(vt).floor(),Gt=zt;if(K!==0&&(W=F),it.bindFramebuffer(D.FRAMEBUFFER,W)&&it.drawBuffers(E,W),it.viewport(at),it.scissor(Ct),it.setScissorTest(Gt),q){let Rt=bt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,K)}else if(It){let Rt=B;for(let Ot=0;Ot<E.textures.length;Ot++){let qt=bt.get(E.textures[Ot]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ot,qt.__webglTexture,K,Rt)}}else if(E!==null&&K!==0){let Rt=bt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,K)}X=-1};function vh(E){let B=bt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=St.textureFormatReadable(E.format),B.__typeReadable=St.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,K,W,q,It,kt,Rt=0){if(!(E&&E.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){it.bindFramebuffer(D.FRAMEBUFFER,Ot);try{let qt=E.textures[Rt],ie=qt.format,ue=qt.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Rt);let Wt=vh(qt);if(Wt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&K>=0&&K<=E.height-q&&D.readPixels(B,K,W,q,xt.convert(ie),xt.convert(ue),It)}finally{let qt=ct!==null?bt.get(ct).__webglFramebuffer:null;it.bindFramebuffer(D.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,B,K,W,q,It,kt,Rt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(B>=0&&B<=E.width-W&&K>=0&&K<=E.height-q){it.bindFramebuffer(D.FRAMEBUFFER,Ot);let qt=E.textures[Rt],ie=qt.format,ue=qt.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Rt);let Wt=vh(qt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,de),D.bufferData(D.PIXEL_PACK_BUFFER,It.byteLength,D.STREAM_READ),D.readPixels(B,K,W,q,xt.convert(ie),xt.convert(ue),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let De=ct!==null?bt.get(ct).__webglFramebuffer:null;it.bindFramebuffer(D.FRAMEBUFFER,De);let ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Du(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,de),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,It),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(de),D.deleteSync(ve),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,K=0){let W=Math.pow(2,-K),q=Math.floor(E.image.width*W),It=Math.floor(E.image.height*W),kt=B!==null?B.x:0,Rt=B!==null?B.y:0;At.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,kt,Rt,q,It),it.unbindTexture()},this.copyTextureToTexture=function(E,B,K=null,W=null,q=0,It=0){let kt,Rt,Ot,qt,ie,ue,Wt,de,De,ve=E.isCompressedTexture?E.mipmaps[It]:E.image;if(K!==null)kt=K.max.x-K.min.x,Rt=K.max.y-K.min.y,Ot=K.isBox3?K.max.z-K.min.z:1,qt=K.min.x,ie=K.min.y,ue=K.isBox3?K.min.z:0;else{let fe=Math.pow(2,-q);kt=Math.floor(ve.width*fe),Rt=Math.floor(ve.height*fe),E.isDataArrayTexture?Ot=ve.depth:E.isData3DTexture?Ot=Math.floor(ve.depth*fe):Ot=1,qt=0,ie=0,ue=0}W!==null?(Wt=W.x,de=W.y,De=W.z):(Wt=0,de=0,De=0);let xe=xt.convert(B.format),Ye=xt.convert(B.type),Xt;B.isData3DTexture?(At.setTexture3D(B,0),Xt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(At.setTexture2DArray(B,0),Xt=D.TEXTURE_2D_ARRAY):(At.setTexture2D(B,0),Xt=D.TEXTURE_2D),it.activeTexture(D.TEXTURE0),it.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),it.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),it.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let ii=it.getParameter(D.UNPACK_ROW_LENGTH),me=it.getParameter(D.UNPACK_IMAGE_HEIGHT),Nn=it.getParameter(D.UNPACK_SKIP_PIXELS),Ze=it.getParameter(D.UNPACK_SKIP_ROWS),yo=it.getParameter(D.UNPACK_SKIP_IMAGES);it.pixelStorei(D.UNPACK_ROW_LENGTH,ve.width),it.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve.height),it.pixelStorei(D.UNPACK_SKIP_PIXELS,qt),it.pixelStorei(D.UNPACK_SKIP_ROWS,ie),it.pixelStorei(D.UNPACK_SKIP_IMAGES,ue);let pn=E.isDataArrayTexture||E.isData3DTexture,Un=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let fe=bt.get(E),We=bt.get(B),Ei=bt.get(fe.__renderTarget),Ee=bt.get(We.__renderTarget);it.bindFramebuffer(D.READ_FRAMEBUFFER,Ei.__webglFramebuffer),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let He=0;He<Ot;He++)pn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,q,ue+He),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,It,De+He)),D.blitFramebuffer(qt,ie,qt+kt,ie+Rt,Wt,de,Wt+kt,de+Rt,D.DEPTH_BUFFER_BIT,D.NEAREST);it.bindFramebuffer(D.READ_FRAMEBUFFER,null),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||bt.has(E)){let fe=bt.get(E),We=bt.get(B);it.bindFramebuffer(D.READ_FRAMEBUFFER,C),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,z);for(let Ei=0;Ei<Ot;Ei++)pn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.__webglTexture,q,ue+Ei):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fe.__webglTexture,q),Un?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,We.__webglTexture,It,De+Ei):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,We.__webglTexture,It),q!==0?D.blitFramebuffer(qt,ie,qt+kt,ie+Rt,Wt,de,Wt+kt,de+Rt,D.COLOR_BUFFER_BIT,D.NEAREST):Un?D.copyTexSubImage3D(Xt,It,Wt,de,De+Ei,qt,ie,kt,Rt):D.copyTexSubImage2D(Xt,It,Wt,de,qt,ie,kt,Rt);it.bindFramebuffer(D.READ_FRAMEBUFFER,null),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Un?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Xt,It,Wt,de,De,kt,Rt,Ot,xe,Ye,ve.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Xt,It,Wt,de,De,kt,Rt,Ot,xe,ve.data):D.texSubImage3D(Xt,It,Wt,de,De,kt,Rt,Ot,xe,Ye,ve):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,It,Wt,de,kt,Rt,xe,Ye,ve.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,It,Wt,de,ve.width,ve.height,xe,ve.data):D.texSubImage2D(D.TEXTURE_2D,It,Wt,de,kt,Rt,xe,Ye,ve);it.pixelStorei(D.UNPACK_ROW_LENGTH,ii),it.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me),it.pixelStorei(D.UNPACK_SKIP_PIXELS,Nn),it.pixelStorei(D.UNPACK_SKIP_ROWS,Ze),it.pixelStorei(D.UNPACK_SKIP_IMAGES,yo),It===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&D.generateMipmap(Xt),it.unbindTexture()},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&At.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?At.setTextureCube(E,0):E.isData3DTexture?At.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?At.setTexture2DArray(E,0):At.setTexture2D(E,0),it.unbindTexture()},this.resetState=function(){V=0,G=0,ct=null,it.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var bd={type:"change"},nh={type:"start"},Md={type:"end"},gl=new Vn,Sd=new fi,xx=Math.cos(70*Qn.DEG2RAD),Be=new L,ci=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ih=1e-6,_l=class extends Vr{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cn.ROTATE,MIDDLE:Cn.DOLLY,RIGHT:Cn.PAN},this.touches={ONE:Pn.ROTATE,TWO:Pn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new pi,this._lastTargetPosition=new L,this._quat=new pi().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fs,this._sphericalDelta=new Fs,this._scale=1,this._panOffset=new L,this._rotateStart=new nt,this._rotateEnd=new nt,this._rotateDelta=new nt,this._panStart=new nt,this._panEnd=new nt,this._panDelta=new nt,this._dollyStart=new nt,this._dollyEnd=new nt,this._dollyDelta=new nt,this._dollyDirection=new L,this._mouse=new nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yx.bind(this),this._onPointerDown=vx.bind(this),this._onPointerUp=bx.bind(this),this._onContextMenu=Rx.bind(this),this._onMouseWheel=wx.bind(this),this._onKeyDown=Tx.bind(this),this._onTouchStart=Ex.bind(this),this._onTouchMove=Ax.bind(this),this._onMouseDown=Sx.bind(this),this._onMouseMove=Mx.bind(this),this._interceptControlDown=Cx.bind(this),this._interceptControlUp=Px.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ge.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bd),this.update(),this.state=ge.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Be.copy(e).sub(this.target),Be.applyQuaternion(this._quat),this._spherical.setFromVector3(Be),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ci:i>Math.PI&&(i-=ci),s<-Math.PI?s+=ci:s>Math.PI&&(s-=ci),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Be.setFromSpherical(this._spherical),Be.applyQuaternion(this._quatInverse),e.copy(this.target).add(Be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Be.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(gl.origin.copy(this.object.position),gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gl.direction))<xx?this.object.lookAt(this.target):(Sd.setFromNormalAndCoplanarPoint(this.object.up,this.target),gl.intersectPlane(Sd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ih||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ih||this._lastTargetPosition.distanceToSquared(this.target)>ih?(this.dispatchEvent(bd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ci/60*this.autoRotateSpeed*t:ci/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Be.setFromMatrixColumn(e,0),Be.multiplyScalar(-t),this._panOffset.add(Be)}_panUp(t,e){this.screenSpacePanning===!0?Be.setFromMatrixColumn(e,1):(Be.setFromMatrixColumn(e,0),Be.crossVectors(this.object.up,Be)),Be.multiplyScalar(t),this._panOffset.add(Be)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Be.copy(s).sub(this.target);let r=Be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/e.clientHeight),this._rotateUp(ci*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/e.clientHeight),this._rotateUp(ci*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function vx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function yx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function bx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Md),this.state=ge.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case Cn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case Cn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(nh)}function Mx(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function wx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(nh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Md))}function Tx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ex(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Pn.ROTATE:if(this.enableRotate===!1){this.state=ge.NONE;break}this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case Pn.PAN:if(this.enablePan===!1){this.state=ge.NONE;break}this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case Pn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case Pn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(nh)}function Ax(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function Rx(n){this.enabled!==!1&&n.preventDefault()}function Cx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Px(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xl=class extends Gn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Re;t.deleteAttribute("uv");let e=new Tn({side:qe}),i=new Tn,s=new Di(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ce(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new mi(t,i,6),a=new Ne;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ce(t,Ys(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ce(t,Ys(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ce(t,Ys(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ce(t,Ys(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new ce(t,Ys(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new ce(t,Ys(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ys(n){return new Dr({color:0,emissive:16777215,emissiveIntensity:n})}var $i={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ix=new Yn(-1,1,1,-1,0,1),sh=class extends be{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}},Dx=new sh,Ji=class{constructor(t){this._mesh=new ce(Dx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ix)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var vl=class extends ri{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=si.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ji(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var co=class extends ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},yl=class extends ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var bl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new nt);this._width=i.width,this._height=i.height,e=new we(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ce}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vl($i),this.copyPass.material.blending=ke,this.timer=new Hr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}co!==void 0&&(o instanceof co?i=!0:o instanceof yl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Sl=class extends ri{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ft}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var ho={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new nt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new oe},cameraProjectionMatrixInverse:{value:new oe},cameraWorldMatrix:{value:new oe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},uo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ml={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function wd(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=Lx(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new L(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ln(s,t,t);return r.wrapS=je,r.wrapT=je,r.needsUpdate=!0,r}function Lx(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var fo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:rh(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new nt},cameraProjectionMatrixInverse:{value:new oe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function rh(n,t,e){let i=Nx(n,t,e),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function Nx(n,t,e){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new L(Math.cos(r),Math.sin(r),o))}return i}var wl=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,d=l-f,u=c-f,m=t-d,_=e-u,g,p;m>_?(g=1,p=0):(g=0,p=1);let x=m-g+h,b=_-p+h,v=m-1+2*h,T=_-1+2*h,w=l&255,y=c&255,M=this.perm[w+this.perm[y]]%12,P=this.perm[w+g+this.perm[y+p]]%12,R=this.perm[w+1+this.perm[y+1]]%12,I=.5-m*m-_*_;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[M],m,_));let O=.5-x*x-b*b;O<0?s=0:(O*=O,s=O*O*this._dot(this.grad3[P],x,b));let F=.5-v*v-T*T;return F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[R],v,T)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a,c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),f=Math.floor(e+c),d=Math.floor(i+c),u=1/6,m=(h+f+d)*u,_=h-m,g=f-m,p=d-m,x=t-_,b=e-g,v=i-p,T,w,y,M,P,R;x>=b?b>=v?(T=1,w=0,y=0,M=1,P=1,R=0):x>=v?(T=1,w=0,y=0,M=1,P=0,R=1):(T=0,w=0,y=1,M=1,P=0,R=1):b<v?(T=0,w=0,y=1,M=0,P=1,R=1):x<v?(T=0,w=1,y=0,M=0,P=1,R=1):(T=0,w=1,y=0,M=1,P=1,R=0);let I=x-T+u,O=b-w+u,F=v-y+u,C=x-M+2*u,z=b-P+2*u,V=v-R+2*u,G=x-1+3*u,ct=b-1+3*u,X=v-1+3*u,st=h&255,at=f&255,Ct=d&255,Gt=this.perm[st+this.perm[at+this.perm[Ct]]]%12,$=this.perm[st+T+this.perm[at+w+this.perm[Ct+y]]]%12,mt=this.perm[st+M+this.perm[at+P+this.perm[Ct+R]]]%12,_t=this.perm[st+1+this.perm[at+1+this.perm[Ct+1]]]%12,Lt=.6-x*x-b*b-v*v;Lt<0?s=0:(Lt*=Lt,s=Lt*Lt*this._dot3(this.grad3[Gt],x,b,v));let vt=.6-I*I-O*O-F*F;vt<0?r=0:(vt*=vt,r=vt*vt*this._dot3(this.grad3[$],I,O,F));let Bt=.6-C*C-z*z-V*V;Bt<0?o=0:(Bt*=Bt,o=Bt*Bt*this._dot3(this.grad3[mt],C,z,V));let ne=.6-G*G-ct*ct-X*X;return ne<0?a=0:(ne*=ne,a=ne*ne*this._dot3(this.grad3[_t],G,ct,X)),32*(s+r+o+a)}noise4d(t,e,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,f,d,u,m,_=(t+e+i+s)*l,g=Math.floor(t+_),p=Math.floor(e+_),x=Math.floor(i+_),b=Math.floor(s+_),v=(g+p+x+b)*c,T=g-v,w=p-v,y=x-v,M=b-v,P=t-T,R=e-w,I=i-y,O=s-M,F=P>R?32:0,C=P>I?16:0,z=R>I?8:0,V=P>O?4:0,G=R>O?2:0,ct=I>O?1:0,X=F+C+z+V+G+ct,st=o[X][0]>=3?1:0,at=o[X][1]>=3?1:0,Ct=o[X][2]>=3?1:0,Gt=o[X][3]>=3?1:0,$=o[X][0]>=2?1:0,mt=o[X][1]>=2?1:0,_t=o[X][2]>=2?1:0,Lt=o[X][3]>=2?1:0,vt=o[X][0]>=1?1:0,Bt=o[X][1]>=1?1:0,ne=o[X][2]>=1?1:0,Ht=o[X][3]>=1?1:0,Z=P-st+c,zt=R-at+c,j=I-Ct+c,ut=O-Gt+c,gt=P-$+2*c,Dt=R-mt+2*c,wt=I-_t+2*c,$t=O-Lt+2*c,Vt=P-vt+3*c,ee=R-Bt+3*c,k=I-ne+3*c,tt=O-Ht+3*c,D=P-1+4*c,Pt=R-1+4*c,pt=I-1+4*c,St=O-1+4*c,it=g&255,Et=p&255,bt=x&255,At=b&255,A=a[it+a[Et+a[bt+a[At]]]]%32,S=a[it+st+a[Et+at+a[bt+Ct+a[At+Gt]]]]%32,H=a[it+$+a[Et+mt+a[bt+_t+a[At+Lt]]]]%32,dt=a[it+vt+a[Et+Bt+a[bt+ne+a[At+Ht]]]]%32,J=a[it+1+a[Et+1+a[bt+1+a[At+1]]]]%32,ot=.6-P*P-R*R-I*I-O*O;ot<0?h=0:(ot*=ot,h=ot*ot*this._dot4(r[A],P,R,I,O));let ht=.6-Z*Z-zt*zt-j*j-ut*ut;ht<0?f=0:(ht*=ht,f=ht*ht*this._dot4(r[S],Z,zt,j,ut));let Y=.6-gt*gt-Dt*Dt-wt*wt-$t*$t;Y<0?d=0:(Y*=Y,d=Y*Y*this._dot4(r[H],gt,Dt,wt,$t));let Q=.6-Vt*Vt-ee*ee-k*k-tt*tt;Q<0?u=0:(Q*=Q,u=Q*Q*this._dot4(r[dt],Vt,ee,k,tt));let ft=.6-D*D-Pt*Pt-pt*pt-St*St;return ft<0?m=0:(ft*=ft,m=ft*ft*this._dot4(r[J],D,Pt,pt,St)),27*(h+f+d+u+m)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}};var po=class n extends ri{constructor(t,e,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=wd(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new we(this.width,this.height,{type:Ce,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Te({defines:Object.assign({},ho.defines),uniforms:si.clone(ho.uniforms),vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader,blending:ke,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ir,this.normalMaterial.blending=ke,this.pdMaterial=new Te({defines:Object.assign({},fo.defines),uniforms:si.clone(fo.uniforms),vertexShader:fo.vertexShader,fragmentShader:fo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Te({defines:Object.assign({},uo.defines),uniforms:si.clone(uo.uniforms),vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,blending:ke}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Te({uniforms:si.clone($i.uniforms),vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Wr,blendDst:hn,blendEquation:li,blendSrcAlpha:kr,blendDstAlpha:hn,blendEquationAlpha:li}),this.blendMaterial=new Te({uniforms:si.clone(Ml.uniforms),vertexShader:Ml.vertexShader,fragmentShader:Ml.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:zs,blendSrc:Wr,blendDst:hn,blendEquation:li,blendSrcAlpha:kr,blendDstAlpha:hn,blendEquationAlpha:li}),this._fsQuad=new Ji(null),this._originalClearColor=new Ft,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Ii;s.format=Ni,s.type=dn,this.normalRenderTarget=new we(this.width,this.height,{minFilter:Ie,magFilter:Ie,type:Ce,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=rh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new wl,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new ln(s,t,t,xi,ti);return r.wrapS=je,r.wrapT=je,r.needsUpdate=!0,r}};po.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Td={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Zs=class n extends ri{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new we(r,o,{type:Ce,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new we(r,o,{type:Ce,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new we(r,o,{type:Ce,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Td;this.highPassUniforms=si.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=si.clone($i.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,premultipliedAlpha:!0,blending:$n,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new ai,this._fsQuad=new Ji(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Te({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Zs.BlurDirectionX=new nt(1,0);Zs.BlurDirectionY=new nt(0,1);var mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Tl=class extends ri{constructor(){super(),this.isOutputPass=!0,this.uniforms=si.clone(mo.uniforms),this.material=new Ls({name:mo.name,uniforms:this.uniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader}),this._fsQuad=new Ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Zr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var go=new L;function Ti(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;go.copy(t),go[i]=0,go.normalize();let c=.5*o/(o+a),h=1-go.angleTo(n)/l;return Math.sign(go[e])===1?h*c:a/(o+a)+c+c*(1-h)}var $s=class n extends Re{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,_=new L,g=.5/o;for(let p=0,x=0;p<f.length;p+=3,x+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),u[x+0]=Ti(_,c,"z","y",r,i),u[x+1]=1-Ti(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[x+0]=1-Ti(_,c,"z","y",r,i),u[x+1]=1-Ti(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[x+0]=1-Ti(_,c,"x","z",r,t),u[x+1]=Ti(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),u[x+0]=1-Ti(_,c,"x","z",r,t),u[x+1]=1-Ti(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),u[x+0]=1-Ti(_,c,"x","y",r,t),u[x+1]=1-Ti(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[x+0]=Ti(_,c,"x","y",r,t),u[x+1]=1-Ti(_,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Ad(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Ed(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][d]);let m=Ed(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Ed(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Xe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);a.setComponent(d+f,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var El=16.4,Rd=n=>{El=n},U=n=>n*10/El;function hi(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function oi(n,t=512){let e=document.createElement("canvas");e.width=e.height=t,n(e.getContext("2d"),t);let i=new Mn(e);return i.wrapS=i.wrapT=je,i.colorSpace=Pe,i.anisotropy=4,i}var oh=(n,t,e,i,s=4,r=s)=>oi((o,a)=>{let l=hi(11),c=a/s,h=a/r;o.fillStyle=i,o.fillRect(0,0,a,a);for(let f=0;f<s;f++)for(let d=0;d<r;d++){o.fillStyle=`hsl(${n}, ${t}%, ${e+(l()-.5)*4}%)`,o.fillRect(f*c+1.5,d*h+1.5,c-3,h-3);for(let u=0;u<140;u++)o.fillStyle=`rgba(${l()<.5?"255,255,255":"60,55,50"},${.05+l()*.06})`,o.fillRect(f*c+l()*c,d*h+l()*h,1+l()*2,1+l()*2)}});function Ux(n,t,e){let i=Array.from({length:e*e},()=>n()),s=(r,o)=>i[(o+e)%e*e+(r+e)%e];return(r,o)=>{let a=r/t*e,l=o/t*e,c=Math.floor(a),h=Math.floor(l),f=a-c,d=l-h,u=f*f*(3-2*f),m=d*d*(3-2*d),_=s(c,h)+(s(c+1,h)-s(c,h))*u,g=s(c,h+1)+(s(c+1,h+1)-s(c,h+1))*u;return _+(g-_)*m}}function yi({size:n=256,height:t,tint:e,strength:i=2,seed:s=1}){let r=hi(s),o={r,n,noise:m=>Ux(r,n,m)},a=new Float32Array(n*n),l=t(o);for(let m=0;m<n;m++)for(let _=0;_<n;_++)a[m*n+_]=l(_,m);let c=(m,_)=>{let g=document.createElement("canvas");g.width=g.height=n;let p=g.getContext("2d"),x=p.createImageData(n,n);m(x.data),p.putImageData(x,0,0);let b=new Mn(g);return b.wrapS=b.wrapT=je,b.anisotropy=8,b.colorSpace=_?Pe:vi,b},h=(m,_)=>a[(_+n)%n*n+(m+n)%n],f=c(m=>{for(let _=0;_<n;_++)for(let g=0;g<n;g++){let p=(h(g+1,_)-h(g-1,_))*i,x=(h(g,_-1)-h(g,_+1))*i,b=Math.hypot(p,x,1),v=(_*n+g)*4;m[v]=(-p/b*.5+.5)*255,m[v+1]=(-x/b*.5+.5)*255,m[v+2]=(1/b*.5+.5)*255,m[v+3]=255}},!1),d=e?e(o):null,u=d&&c(m=>{for(let _=0;_<n;_++)for(let g=0;g<n;g++){let p=Math.max(0,Math.min(1,d(h(g,_),g,_)))*255,x=(_*n+g)*4;m[x]=m[x+1]=m[x+2]=p,m[x+3]=255}},!0);return{normalMap:f,map:u}}var Al={fabric:()=>yi({seed:3,strength:3,size:256,height:({noise:n})=>{let t=n(32);return(e,i)=>{let s=Math.sin(e/256*Math.PI*2*64),r=Math.sin(i/256*Math.PI*2*64);return .5+.22*((e+i)%2?s:r)+.25*t(e,i)}},tint:({noise:n})=>{let t=n(16);return(e,i,s)=>.86+.1*e+.06*t(i,s)}}),wood:()=>yi({seed:5,strength:1.2,size:512,height:({noise:n})=>{let t=n(6),e=n(48);return(i,s)=>{let r=s/512*34+t(i,s)*6+e(i,s)*.6;return .5+.5*Math.sin(r*Math.PI)}},tint:({noise:n})=>{let t=n(4);return(e,i,s)=>.74+.2*e+.08*t(i,s)}}),plaster:()=>yi({seed:9,strength:1.4,size:256,height:({noise:n})=>{let t=n(8),e=n(40),i=n(128);return(s,r)=>.5*t(s,r)+.3*e(s,r)+.2*i(s,r)},tint:()=>n=>.94+.06*n}),lacquer:()=>yi({seed:13,strength:.5,size:256,height:({noise:n})=>{let t=n(64);return(e,i)=>t(e,i)}}),stone:()=>yi({seed:17,strength:.8,size:256,height:({noise:n,r:t})=>{let e=n(24),i=new Float32Array(256*256).map(()=>t()<.06?t():0);return(s,r)=>.6*e(s,r)+.4*i[r*256+s]},tint:({noise:n})=>{let t=n(10);return(e,i,s)=>.8+.3*(e-.4)+.1*t(i,s)}}),brushed:()=>yi({seed:21,strength:.6,size:256,height:({r:n})=>{let t=Float32Array.from({length:256},()=>n());return(e,i)=>t[i]*.8+.2*Math.sin(e*.05)},tint:()=>n=>.9+.1*n}),rug:()=>yi({seed:25,strength:3,size:256,height:({noise:n,r:t})=>{let e=n(64);return(i,s)=>.6*e(i,s)+.4*t()},tint:()=>n=>.8+.2*n}),concrete:()=>yi({seed:29,strength:1,size:256,height:({noise:n})=>{let t=n(6),e=n(30),i=n(100);return(s,r)=>.5*t(s,r)+.3*e(s,r)+.2*i(s,r)},tint:()=>n=>.82+.22*n})};function Ki(n,t=0,e=0,i=0,s=1){let r=n.attributes.position,o=n.attributes.normal,a=n.attributes.uv;for(let l=0;l<r.count;l++){let c=Math.abs(o.getX(l)),h=Math.abs(o.getY(l)),f=Math.abs(o.getZ(l)),d=r.getX(l)+t,u=r.getY(l)*s+e,m=r.getZ(l)+i;c>=h&&c>=f?a.setXY(l,m,u):h>=f?a.setXY(l,d,m):a.setXY(l,d,u)}return a.needsUpdate=!0,n.userData.wuv=!0,n}var Cd=()=>oi((n,t)=>{let i=t/16;n.fillStyle="#f4f2ee",n.fillRect(0,0,t,t),n.fillStyle="rgba(70,100,150,0.45)";for(let s=0;s<16;s+=2)n.fillRect(s*i,0,i,t),n.fillRect(0,s*i,t,i)},256),lt=(n,t=.8,e=0,i={})=>new Tn({color:n,roughness:t,metalness:e,...i}),Pd=!0,Id=n=>{Pd=n};function Ue(n,t,e,i,s,r,o,a=!0){let l=Math.max(.05,e-n),c=Math.max(.05,r-s),h=Math.max(.05,i-t),f=Math.min(U(1),Math.min(l,c,h)*.22),d=Pd&&a&&f>.12?new $s(l,c,h,2,f):new Re(l,c,h);Ki(d,(n+e)/2,(s+r)/2,(t+i)/2);let u=new ce(d,o);return u.position.set((n+e)/2,(s+r)/2,(t+i)/2),u.castShadow=a,u.receiveShadow=!0,u}function es(n,t,e,i,s,r,o,a=20){let l=new ce(new Mi(e,i,r-s,a),o);return l.position.set(n,(s+r)/2,t),l.castShadow=!0,l.receiveShadow=!0,l}function is(n,t){let e=new Map,i=s=>{if(!(s.userData.keep&&!n.includes(s))){if(s.isMesh&&!s.isInstancedMesh&&!Array.isArray(s.material)&&s.material.visible!==!1){let r=`${s.material.uuid}|${s.castShadow}`;e.has(r)||e.set(r,[]),e.get(r).push(s)}for(let r of s.children)i(r)}};for(let s of n)s.updateMatrixWorld(!0),i(s);for(let s of e.values()){let r=s[0].material.vertexColors,o=s.map(c=>{let h=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(let f of Object.keys(h.attributes))["position","normal","uv",...r?["color"]:[]].includes(f)||h.deleteAttribute(f);return h.morphAttributes={},h.clearGroups(),h.applyMatrix4(c.matrixWorld)}),a=Ad(o,!1);if(!a)continue;a.userData.wuv=!0;let l=new ce(a,s[0].material);l.castShadow=s[0].castShadow,l.receiveShadow=!0;for(let c of s)c.removeFromParent(),c.geometry.dispose();for(let c of o)c.dispose();t.add(l)}}var Rl=n=>new L(U(n[0]),U(n[1]),U(n[2])),Ui=class n{constructor(t=new Se){this.g=t}add(t,e,i=0,s=0,r=0,o=!0){let a=new ce(t,e);return a.position.set(U(i),U(s),U(r)),a.castShadow=o,a.receiveShadow=!0,this.g.add(a),a}sub(t=0,e=0,i=0,s=0,r=0,o=0){let a=new Se;return a.position.set(U(t),U(s),U(e)),a.rotation.set(r,i,o,"YXZ"),this.g.add(a),new n(a)}b(t,e,i,s,r,o,a,l=!0){let c=Ue(U(t),U(e),U(i),U(s),U(r),U(o),a,l);return this.g.add(c),c}p(t,e,i,s,r,o,a,l=!1){let c=new Re(U(i-t),U(o-r),U(s-e));return Ki(c,U((t+i)/2),U((r+o)/2),U((e+s)/2)),this.add(c,a,(t+i)/2,(r+o)/2,(e+s)/2,l)}soft(t,e,i,s,r,o,a,l){let c=U(i-t),h=U(o-r),f=U(s-e),d=new $s(c,h,f,5,Math.min(U(a),Math.min(c,h,f)*.49));return Ki(d,U((t+i)/2),U((r+o)/2),U((e+s)/2)),this.add(d,l,(t+i)/2,(r+o)/2,(e+s)/2)}c(t,e,i,s,r,o,a,l=20,c=!0){return this.add(new Mi(U(s),U(i),U(o-r),l),a,t,(r+o)/2,e,c)}disc(t,e,i,s,r,o,a=20){let l=new Mi(U(s),U(s),U(r),a);return l.rotateX(Math.PI/2),this.add(l,o,t,e,i+r/2,!1)}e(t,e,i,s,r,o,a,l=16){let c=new Xn(1,l,Math.max(8,Math.round(l*.7)));return c.scale(U(s),U(r),U(o)),c.computeVertexNormals(),this.add(c,a,t,e,i)}tube(t,e,i,s=!0,r=24,o=8){let a=t.map(Rl),l;if(s)l=new cn(a,!1,"centripetal");else{l=new Ps;for(let c=1;c<a.length;c++)l.add(new Cs(a[c-1],a[c]))}return this.add(new wn(l,r,U(e),o,!1),i)}horn(t,e,i,s,r=24,o=14){let a=new cn(t.map(Rl)),l=new wn(a,r,1,o,!1),c=l.attributes.position,h=new L,f=new L;for(let d=0;d<=r;d++){a.getPointAt(d/r,h);let u=U(e+(i-e)*Math.pow(d/r,1.4));for(let m=0;m<=o;m++){let _=d*(o+1)+m;f.fromBufferAttribute(c,_).sub(h).multiplyScalar(u).add(h),c.setXYZ(_,f.x,f.y,f.z)}}return l.computeVertexNormals(),this.add(l,s)}rod(t,e,i,s,r=10){let o=Rl(t),a=Rl(e),l=this.add(new Mi(U(i),U(i),o.distanceTo(a),r),s);return l.position.copy(o).add(a).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new L(0,1,0),a.sub(o).normalize()),l}plan(t,e,i,s,r=0){let o=new ki(t.map(([h,f])=>new nt(U(h),-U(f)))),a=U(i-e),l=U(r),c=new Ds(o,{depth:a-2*l,bevelEnabled:r>0,bevelSize:l,bevelThickness:l,bevelOffset:-l,bevelSegments:3,curveSegments:12});return c.translate(0,0,l),c.rotateX(-Math.PI/2),Ki(c),this.add(c,s,0,e,0)}front(t,e,i,s,r=0){let o=new ki(t.map(([h,f])=>new nt(U(h),U(f)))),a=U(i-e),l=U(r),c=new Ds(o,{depth:a-2*l,bevelEnabled:r>0,bevelSize:l,bevelThickness:l,bevelOffset:-l,bevelSegments:3,curveSegments:12});return c.translate(0,0,l),Ki(c),this.add(c,s,0,0,e)}sheet(t,e,i,s,r,o,a=!1){let l=[],c=[],h=[];for(let u=0;u<=i;u++)for(let m=0;m<=e;m++){let[_,g,p]=t(m/e,u/i);l.push(U(_),U(g),U(p)),c.push(U(m/e*s),U(u/i*r))}let f=e+1;for(let u=0;u<i;u++)for(let m=0;m<e;m++){let _=u*f+m;h.push(_,_+f,_+1,_+1,_+f,_+f+1)}let d=new be;if(d.setAttribute("position",new jt(l,3)),d.setAttribute("uv",new jt(c,2)),d.setIndex(h),d.computeVertexNormals(),a){let u=d.attributes.normal;for(let m=0;m<=i;m++){let _=m*f,g=m*f+e,p=new L(u.getX(_)+u.getX(g),u.getY(_)+u.getY(g),u.getZ(_)+u.getZ(g)).normalize();u.setXYZ(_,p.x,p.y,p.z),u.setXYZ(g,p.x,p.y,p.z)}}return d.userData.wuv=!0,this.add(d,o)}loft(t,e,i,s=40){return this.sheet((r,o)=>{let a=e[Math.round(o*(e.length-1))],[l,c]=t(1-r);return[l*a[1],a[0],a[3]+(c-a[3])*a[2]]},s,e.length-1,100,60,i,!0)}pillow(t,e,i,s,r,o,a,l=0,c=0,h=0){let f=this.sub(t,i,l,e,c,h),d=u=>Math.pow(Math.max(0,1-Math.pow(Math.abs(u),3)),.55);for(let u of[1,-1])f.sheet((m,_)=>{let g=(u>0?_:1-_)*2-1,p=m*2-1,x=1-.05*(1-g*g),b=1-.05*(1-p*p);return[p*s*x/2,u*o*d(g)*d(p)/2,g*r*b/2]},14,12,s,r,a)}pull(t,e,i,s,r,o=!1,a=3,l=.55){let c=s/2,h=(f,d)=>o?[t,e+f,i+d]:[t+f,e,i+d];this.rod(h(-c,0),h(-c,a),l,r,8),this.rod(h(c,0),h(c,a),l,r,8),this.rod(h(-c-l,a),h(c+l,a),l,r,8)}};var Ud=3.6,Fx=(n,t,e,i,s)=>{for(let r of[-n,0,n])for(let o of[-n,0,n])t+r>-i&&t+r<n+i&&e+o>-i&&e+o<n+i&&s(t+r,e+o)},Ox=()=>oi((n,t)=>{let e=hi(31);n.fillStyle="#f3ecdf",n.fillRect(0,0,t,t);let i=["#e0699a","#8cb84a","#e9a13b","#8a62ac","#d9534a","#d6c84a","#c986b8","#5f9f8f"];for(let s=0;s<95;s++){let r=i[Math.floor(e()*i.length)],o=i[Math.floor(e()*i.length)],a=14+e()*30,l=8+Math.floor(e()*9),c=e()*6;Fx(t,e()*t,e()*t,a,(h,f)=>{n.fillStyle=r;for(let d=0;d<l;d++){let u=c+d/l*Math.PI*2;n.beginPath(),n.ellipse(h+Math.cos(u)*a*.6,f+Math.sin(u)*a*.6,a*.36,a*.13,u,0,7),n.fill()}n.fillStyle=o,n.beginPath(),n.arc(h,f,a*.24,0,7),n.fill(),n.fillStyle="#f3ecdf",n.beginPath(),n.arc(h,f,a*.09,0,7),n.fill()})}}),Bx=()=>oi((n,t)=>{let e=hi(37),i=9,s=t/i,r=Array.from({length:i*i},(a,l)=>[(l%i+.15+e()*.7)*s,(Math.floor(l/i)+.15+e()*.7)*s]),o=n.createImageData(t,t);for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=1e9,h=1e9,f=Math.floor(l/s),d=Math.floor(a/s);for(let _=-2;_<=2;_++)for(let g=-2;g<=2;g++){let p=r[(d+_+i)%i*i+(f+g+i)%i],x=Math.abs(p[0]-l),b=Math.abs(p[1]-a);x=Math.min(x,t-x),b=Math.min(b,t-b);let v=Math.hypot(x,b);v<c?(h=c,c=v):v<h&&(h=v)}let u=Math.min(1,Math.max(0,(h-c-1.5)/3)),m=(a*t+l)*4;o.data[m]=150+74*u,o.data[m+1]=134+80*u,o.data[m+2]=118+80*u,o.data[m+3]=255}n.putImageData(o,0,0)},256),zx=()=>oi((n,t)=>{n.fillStyle="#9a1c25",n.fillRect(0,0,t,t),n.fillStyle=n.strokeStyle="#f4ece6";let e=(o,a,l)=>{for(let c=a/2;c<t;c+=a)l(c,o)},i=o=>(a,l)=>{n.lineWidth=o*.16;for(let c=0;c<6;c++){let h=c*Math.PI/3;n.beginPath(),n.moveTo(a,l),n.lineTo(a+Math.cos(h)*o,l+Math.sin(h)*o),n.stroke(),n.beginPath(),n.arc(a+Math.cos(h)*o*.75,l+Math.sin(h)*o*.75,o*.15,0,7),n.fill()}},s=(o,a)=>{for(let l=0;l<3;l++)n.beginPath(),n.moveTo(o,a-30+l*14),n.lineTo(o-11-l*4,a-8+l*14),n.lineTo(o+11+l*4,a-8+l*14),n.fill()},r=o=>{n.lineWidth=5,n.beginPath();for(let a=0;a<=t;a+=16)n.lineTo(a,o+(a/16%2?8:-8));n.stroke()};e(52,85.33,i(32)),r(112),e(168,64,s),r(222),e(290,128,i(46)),e(290,128,(o,a)=>{n.beginPath(),n.arc(o+64,a,9,0,7),n.fill()}),r(360),e(400,32,(o,a)=>{n.beginPath(),n.arc(o,a,6,0,7),n.fill()}),r(440),e(482,42.67,i(14))}),Hx=()=>oi((n,t)=>{n.fillStyle="#86b4dc",n.fillRect(0,0,t,t),n.strokeStyle="#eef3f6",n.lineWidth=5;for(let[e,i]of[[64,60],[190,128],[70,196]])for(let s=4;s<30;s+=8)n.beginPath(),n.arc(e,i,s,s,s+5.2),n.stroke()},256),Gx=()=>oi((n,t)=>{let e=hi(41);n.fillStyle="#eceae6",n.fillRect(0,0,t,t);for(let i=0;i<46;i++){let s=e()*t,r=e()*t,o=.6+(e()-.5)*.9;n.strokeStyle=`rgba(${120+e()*40},${122+e()*40},${126+e()*40},${.05+e()*.16})`,n.lineWidth=1+e()*(i%5?3:9),n.beginPath(),n.moveTo(s,r);for(let a=0;a<14;a++)o+=(e()-.5)*.7,s+=Math.cos(o)*22,r+=Math.sin(o)*22,n.lineTo(s,r);n.stroke()}}),Vx=()=>oi((n,t)=>{let e=hi(43);for(let i=0;i<2;i++)for(let s=0;s<2;s++)n.fillStyle=`hsl(33, 11%, ${59+(e()-.5)*2.5}%)`,n.fillRect(s*t/2,i*t/2,t/2,t/2);for(let i=0;i<9e3;i++){n.fillStyle=`rgba(${e()<.5?"255,250,240":"70,62,52"},${e()*.05})`;let s=1+e()*2.5;n.fillRect(e()*t,e()*t,s,s)}n.fillStyle="#c9c1b4";for(let i of[0,t/2])n.fillRect(i,0,2,t),n.fillRect(0,i,t,2)}),kx=()=>oi((n,t)=>{let e=hi(47),i=t*60/260;n.fillStyle="#ebe6de",n.fillRect(0,0,t,i);let s=(t-i)/3;for(let r=0;r<3;r++)for(let o=0;o<2;o++)n.fillStyle=`hsl(33, 9%, ${58+(e()-.5)*2.5}%)`,n.fillRect(o*t/2,i+r*s,t/2,s);for(let r=0;r<9e3;r++)n.fillStyle=`rgba(${e()<.5?"255,250,240":"70,62,52"},${e()*.05})`,n.fillRect(e()*t,i+e()*(t-i),3,1.5);n.fillStyle="#bdb5a8";for(let r of[0,t/2])n.fillRect(r,i,2,t);for(let r=0;r<3;r++)n.fillRect(0,i+r*s,t,1.5)},1024),Wx=()=>oi((n,t)=>{n.fillStyle="#e4e5e3",n.fillRect(0,0,t,t);let e=t/6;for(let i=0;i<12;i++)for(let s=-1;s<7;s++){let r=(s+i%2/2+.25)*e,o=(i+.5)*(t/12);n.fillStyle="#565b5e",n.beginPath(),n.ellipse(r,o,e*.27,t*.017,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(r,o+t*.02,e*.27,t*.008,0,0,7),n.fill()}}),ah=n=>oi((t,e)=>{let i=t.createLinearGradient(0,0,e,e);n.forEach((s,r)=>i.addColorStop(r/(n.length-1),s)),t.fillStyle=i,t.fillRect(0,0,e,e),t.fillStyle="rgba(255,255,255,.12)";for(let s=0;s<5;s++)t.beginPath(),t.ellipse(e*(.2+s*.17),e*(.75-s%2*.2),e*.22,e*.12,.5,0,7),t.fill()},256);function Fd(n){let t=(o,a,l=a)=>(o.repeat.set(1/U(a),1/U(l)),o),e={},i=(o,a,l,c,h=!1)=>{e[a]=e[a]||(s[a]||Al[a])();let{map:f,normalMap:d}=e[a];return o.normalMap=t(d.clone(),l),o.normalMap.needsUpdate=!0,o.normalScale=new nt(c,c),h&&f&&!o.map&&(o.map=t(f.clone(),l),o.map.needsUpdate=!0),o},s={boucle:()=>yi({seed:51,strength:5,size:256,height:({noise:o})=>{let a=o(52),l=o(90);return(c,h)=>Math.abs(a(c,h)-.5)*1.6+.3*l(c,h)},tint:()=>o=>.72+.34*o}),crease:()=>yi({seed:53,strength:7,size:256,height:({noise:o})=>{let a=o(5),l=o(11);return(c,h)=>{let f=a(c,h)*5+l(c,h)*1.6;return Math.abs(Math.sin(f*Math.PI))**.6*.6}}}),matt:()=>yi({seed:59,strength:.8,size:256,height:({noise:o})=>{let a=o(9),l=o(70),c=o(128);return(h,f)=>.3*a(h,f)+.35*l(h,f)+.35*c(h,f)},tint:()=>o=>.93+.09*o}),leather:()=>yi({seed:57,strength:1.6,size:256,height:({noise:o})=>{let a=o(44),l=o(100);return(c,h)=>Math.abs(a(c,h)-.5)+.3*l(c,h)}})},r={side:Ve};return Object.assign(n,{taupe:i(lt(11314072,.62),"matt",60,.2,!0),deskWhite:i(lt(14671062,.55),"matt",60,.15,!0),insert:lt(16119025,.42),groove:lt(2762790,.9),anthracite:i(lt(4277835,.5),"lacquer",60,.12),shoeGrey:i(lt(7304570,.5),"lacquer",60,.15),knob:lt(8817809,.4),knox:i(lt(4935250,.55),"lacquer",60,.12),marble:lt(16777215,.28,0,{map:t(Gx(),90)}),boucle:i(lt(13879741,1),"boucle",14,1.1,!0),leather:i(lt(1645085,.4),"leather",12,.35),leatherSoft:i(lt(2369066,.5),"leather",12,.4),plastic:lt(1513756,.45),plasticGrey:lt(3816769,.5),glassBlack:lt(460810,.22,0),chrome:lt(15133164,.12,.6),satin:lt(13225166,.3,.55),sheet:i(lt(2645919,.85,0,r),"crease",170,.16),duvet:i(lt(15658734,.95,0,r),"fabric",12,.35),floral:i(lt(16777215,.92,0,{map:t(Ox(),62),...r}),"fabric",12,.4),giraffe:i(lt(16777215,.95,0,{map:t(Bx(),56),...r}),"fabric",10,.6),xmas:i(lt(16777215,.95,0,{map:t(zx(),70),...r}),"fabric",10,.6),roses:i(lt(16777215,.98,0,{map:t(Hx(),26),...r}),"rug",10,.6),towelBlue:i(lt(1529776,.98,0,r),"rug",10,.7),towelGreen:i(lt(7320876,.98,0,r),"rug",10,.7),clothTeal:i(lt(4891583,.95,0,r),"fabric",10,.6),olive:i(lt(5002308,.97,0,r),"fabric",10,.7),plush:i(lt(11035692,1),"boucle",12,1.4,!0),plushDark:i(lt(5582874,1),"boucle",12,1.4,!0),plushWhite:i(lt(15788511,1),"boucle",12,1.4,!0),steelDark:lt(7172469,.3,.6),kitchen:i(lt(12434359,.5),"lacquer",60,.12),bathTile:lt(16777215,.4,0,{map:t(Vx(),120,120)}),bathWall:lt(16777215,.45,0,{map:t(kx(),120,260)}),mirrorLed:lt(16777215,.5,0,{emissive:new Ft(16054527),emissiveIntensity:1.1}),terry:i(lt(15855078,.98,0,r),"rug",10,.6),stripeRed:lt(10824238,.95,0,r),stripeDark:lt(2368042,.95,0,r),woven:i(lt(11049087,.98,0,r),"boucle",9,1.6,!0),towelDark:i(lt(3486522,.98,0,r),"rug",10,.6),towelGrey:i(lt(12038579,.98,0,r),"rug",10,.5),appliance:lt(15987697,.3),pot:lt(10692141,.6),pine:lt(16777215,.85,0,r),pineDark:lt(991767,1),bauble:lt(16777215,.22,.35,{vertexColors:!0}),starSilver:lt(14277856,.25,.6),frosted:lt(14938092,.12),chairGrey:lt(8356999,.45,.3),ivory:lt(14604488,.55),rattan:i(lt(3882048,.85),"boucle",9,1.2),vacBlue:lt(1922756,.3,.2),perf:lt(16777215,.55,.1,{map:t(Wx(),24)}),ice:lt(14673642,.4,0,{emissive:new Ft(0)}),winGlass:lt(12572386,.06,0,{transparent:!0,opacity:.2,depthWrite:!1}),inox:lt(11449013,.42,.55),ledViolet:lt(0,1,0,{emissive:new Ft(10120191),emissiveIntensity:1.1}),sanit:lt(16250869,.14,0,r),sanitCloth:i(lt(13949922,.95,0,r),"rug",10,.5),water:lt(12176852,.05),seam:lt(10984592,.95),stripe:i(lt(7033411,.97,0,r),"fabric",10,.6),bronze:lt(4866105,.35,.5),ovenGlass:lt(1776153,.1,.1),hob:lt(723982,.5),hobLine:lt(7172728,.5),mat:i(lt(9146001,.8),"fabric",8,.5),laptop:lt(461068,.2,0,{emissive:new Ft(3892136),emissiveIntensity:.35}),hoodLight:lt(16777215,.5,0,{emissive:new Ft(14674687),emissiveIntensity:.5}),ledBlue:lt(0,1,0,{emissive:new Ft(5223679),emissiveIntensity:1.2}),vivid:lt(16777215,.7,0,{vertexColors:!0})}),t(n.cloth.map,38),n}var Cl=new Ft;function Qt(n,t){let e=n.geometry;Cl.set(t);let i=e.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=Cl.r,s[r*3+1]=Cl.g,s[r*3+2]=Cl.b;return e.setAttribute("color",new Xe(s,3)),n}function Xx(n,t,e,i){if(!n)return null;let s=n.poly,r=t==="sx"||t==="dx",o=r?e:i,a=r?i:e,l=null;return s.forEach((c,h)=>{let f=s[(h+1)%s.length],[d,u]=r?[0,1]:[1,0];if(c[d]!==f[d]||Math.min(c[u],f[u])>a||Math.max(c[u],f[u])<a)return;let m=t==="sx"||t==="su";(m?c[d]>o:c[d]<o)||(l===null||(m?c[d]>l:c[d]<l))&&(l=c[d])}),l}function qx(n,t,e=!0){let[i,s,r,o]=n.rect,a=(i+r)/2,l=(s+o)/2,c=n.lato||"sx",h=c==="sx"||c==="dx",f=e?Xx(t,c,a,l):null,d={sx:i,dx:r,su:s,giu:o}[c],m=f===null?d:f+(c==="sx"||c==="su"?1:-1)*Ud,_=new Ui;_.g.position.set(h?m:a,0,h?l:m),_.g.rotation.y={su:0,giu:Math.PI,sx:Math.PI/2,dx:-Math.PI/2}[c];let g=1/U(1);return _.W=(h?o-s:r-i)*g,_.D=Math.abs((h?c==="sx"?r:i:c==="su"?o:s)-m)*g,_}function ji(n,t,e){let i=t.sub();i.g.userData.keep=!0,t.g.updateMatrixWorld(!0);let s=new L(0,0,-U(6)).applyMatrix4(t.g.matrixWorld);return n._wallItems.push({obj:i.g,x:s.x,z:s.z}),i}var Od=n=>{let t=n*Math.PI*2,e=Math.sin(t),i=Math.cos(t);return i>0?[18*e,30+24*i]:[18*Math.sign(e)*Math.pow(Math.abs(e),.35),30+28*Math.sign(i)*Math.pow(Math.abs(i),.45)]};function Bd(n,t,e,i,s,r,o=!0){let a=i*.565;n.b(-i/2,r,i/2,r+1.4,s,s+a,t.plastic),n.b(-i/2,r+1.2,i/2,r+2.2,s,s+a,t.satin);let l=lt(329225,.1,.1,{emissive:new Ft(0),emissiveMap:ah(["#7f5bd6","#3f8fe0","#7fe0d0","#f0b070"])}),c=new Wi(U(i-.8),U(a-.8));return c.userData.wuv=!0,n.add(c,l,0,s+a/2,r+2.35,!1),o&&e?.tv.push(l),s+a}function _o(n,t,e,i,s,r,o,a,l,c=1){let h=n.sub(e,i,0,s);h.g.scale.z=c,Qt(h.c(0,0,o,o,0,r*.68,t.vivid,14),a),Qt(h.c(0,0,o,o*.4,r*.68,r*.82,t.vivid,14),a),Qt(h.c(0,0,o*.42,o*.38,r*.82,r,t.vivid,12),l)}function Yx(n,t){n.b(-86,0,86,6,6,96,t.taupe);for(let o of[-1,1])n.p(o*56-8,5.6,o*56+8,7,34,96.4,t.insert),n.p(o*24-.15,5.9,o*24+.15,6.15,34,95,t.groove),n.disc(o*24,90,6,.9,.3,t.groove,10);n.p(-80,8,80,200,.5,9,t.groove),n.b(-86,6,-82,206,9,40,t.taupe),n.b(82,6,86,206,9,40,t.taupe),n.b(-82,202,82,206,9,40,t.taupe),n.soft(-80,8,80,200,24,51,5,t.mattressSide),n.soft(-80.4,7.6,80.4,206-5.6,45,52,3,t.mattressTop);for(let o of[55,105,155])for(let a of[-1,1])n.p(a*80.2-.5,o-2,a*80.2+.5,o+2,40.5,47,t.black);let r=(o,a)=>1.2*Math.sin(o*9+a*14+2*Math.sin(a*5))*Math.sin(a*6+1)+.6*Math.sin(o*22-a*31+3*Math.sin(o*6));n.sheet((o,a)=>{let l=o*2-1,c=Math.max(0,Math.abs(l)-.94)/.06;return[l*81.4,53.4+r(o,a)*(1-c)-c*c*(7+2.5*Math.sin(a*21)),10+a*189]},64,60,166,190,t.sheet),n.sheet((o,a)=>{let l=-52+o*142,c=Math.max(0,l-83),h=4*Math.pow(Math.abs(Math.sin(o*Math.PI*5)*Math.sin(a*Math.PI*4)),.5),f=10*Math.exp(-(((a-.1)/.13)**2))+4*Math.sin(o*7+a*3),d=112+a*102+7*Math.sin(o*5),u=Math.max(0,d-203);return[Math.min(l,88+.12*c),59.5+h+f*(1-Math.min(1,(c+u)/12))-Math.min(38,c*5.2)-Math.min(30,u*2.7),Math.min(d,208+u*.15)]},72,56,150,110,t.duvet);for(let o of[-1,1])n.pillow(o*41,60,34,76,48,15,t.floral,o*.05,.05),n.pillow(o*39,71,32,74,46,15,t.floral,-o*.14,.2,o*.03)}function Zx(n,t,e){let s=e?-1:1;n.p(-21,3,21,34,.5,6,t.groove),n.b(-25,0,25,38,6,46,t.taupe),n.p(-25+.3,38,25-.3,38.2,25.6,26.2,t.groove),n.p(s*-4-4.5,37.6,s*-4+4.5,39.2,26.4,46.3,t.insert),n.p(s*-4-4.5,37.6,s*-4+4.5,39.2,6,25.4,t.insert),e||(n.c(12,18,4,4,46,47,t.plastic,24),n.sub(12,14,0,47,-.3).b(-3.6,-.5,3.6,.5,0,9,t.plastic))}function $x(n,t){let e=n.W/2,i=n.D,s=3,r=240;n.p(-e+1,2,e-1,i-3,.5,6,t.white),n.b(-e,0,e,i-2,6,r,t.white);for(let o=0;o<s;o++){let a=-e+n.W*o/s,l=a+n.W/s;n.b(a+.25,i-2,l-.25,i,6,r,t.insert),o&&n.p(a-.35,i-2.4,a+.35,i-.4,6,r,t.groove)}}function Jx(n,t,e){n.p(-55,4,55,42,.5,6,t.groove),n.b(-60,0,60,44,6,78,t.taupe);for(let a=0;a<3;a++){let l=6.3+a*24,c=l+23.3;n.b(-60,44,60,46,l,c,t.taupe),n.p(6,46-.4,15,46+1.2,l,c+.2,t.insert),a&&n.p(-60+.3,46-2.1,60-.3,46-.3,l-.75,l+.05,t.groove)}n.b(-16,12,16,34,78,78+1.6,t.plastic),n.b(-9,17,9,21,78,84,t.plastic),Bd(n,t,e,122,78+4.5,20),n.b(-54,28,-37,34,78,78+10.5,t.white),n.p(-52,33.6,-39,34.15,78+1.2,78+9.4,t.insert),n.disc(-39.5,78+1.6,34,.35,.2,t.ledBlue,8);let o=n.sub(-13,39,.1,78);o.b(-5,-2,5,2,.4,9,t.plastic);for(let a of[-1,1]){o.soft(a*6.6-1.9,-1.6,a*6.6+1.9,2,.2,10,1.5,t.white),o.disc(a*6.6,a>0?4:7,2,.9,.7,t.plastic,12);for(let[l,c]of[[0,1],[0,-1],[1,0],[-1,0]])o.disc(a*6.6+l,(a>0?7.2:4)+c,2,.32,.3,t.plastic,8)}n.tube([[-34,78+.6,33],[-28,78+2.5,36],[-24,78+.6,31],[-30,78+.6,28],[-20,78+1.4,34]],.3,t.plastic),n.soft(-32,36,-26,40,78,81,.8,t.plastic),n.soft(17,38,24,41,78,78+6.5,1,t.white),n.p(18.2,40.9,22.8,41.15,78+1.6,83,t.plasticGrey),_o(n,t,31,36,78,22,3.2,12176336,13073034),n.c(36,41,2,2,78,92,t.plastic,14),_o(n,t,41,36,78,22,4.2,10692138,15921904,.6),Qt(n.p(37.5,35,44.5,38.7,82,90,t.vivid),15325624),Qt(n.b(37,34.6,43.5,37.4,99,103,t.vivid),15921904),Qt(n.p(35,35.4,37.5,36.6,101,78+24.4,t.vivid),15921904)}function Kx(n,t){let o=hi(9),a=[[2237742,2895936,9056060,13000572,4086352,12159563,1710879,7152688],[13863482,4026277,15260868,2303018,5922665,10242607,1513499,11117722],[12143218,7290767,8342179,9394356,3355708,9060256,2763568,5526362],[11871021,3105456,15723750,14711454,8071774,1908258,14238527,4889280],[4869719,2895670,11739178,14202156,2576780,7301752,9407380,1776672]],l=(167-1.8)/5;for(let c of[0,1]){let h=-60+c*60;for(let f=0;f<=5;f++){let d=2+l*f,u=f===5;if(n.b(h+(u?-1:0),0,h+60+(u?1:0),24+(u?1:0),d,d+1.8,t.rebecca),u)break;let m=4-f,_=f%2,g=h+(_?5:0),p=h+60-(_?0:5),x=_?g+19:p-19;for(let b of[g,x,p-1.8])n.p(b,.3,b+1.8,24-.3,d+1.8,d+l,t.rebecca,!0);n.p(g,.3,p,1,d+1.8,d+l,t.rebecca);for(let[b,v]of[[g+1.8,x],[x+1.8,p-1.8]]){let T=b+.4,w={left:0,c:0,h:0,w:0};for(;w.left||(w.left=1+Math.floor(o()*5),w.c=a[m][Math.floor(o()*8)],w.h=19.5+o()*6.5,w.w=2.1+o()*2.1),w.left--,!(T+w.w>v-.3);){let y=14+o()*3.5,M=21-o()*1.6,P=d+1.8,R=new Ft(w.c).offsetHSL((o()-.5)*.03,0,(o()-.5)*.07);Qt(n.p(T,M-y,T+w.w-.15,M,P,P+w.h,t.vivid,!0),R),Qt(n.p(T+.25,M-y+.2,T+w.w-.4,M-.4,P+w.h,P+w.h+.12,t.vivid),15327695);let I=R.getHSL({}).l>.6?3815994:o()<.4?14201944:15328991,O=P+w.h*(.55+o()*.25);Qt(n.p(T+.45,M,T+w.w-.6,M+.06,O,O+1.4+o()*3.4,t.vivid),I),Qt(n.p(T+.3,M,T+w.w-.45,M+.05,P+2,P+2.5,t.vivid),I),T+=w.w}}}}for(let[c,h]of[[22,5910306],[29,3813416]])Qt(n.c(c,13,1.6,1.1,169,173,t.vivid,12),h),Qt(n.e(c,169+5.4,13,1.9,1.9,1.9,t.vivid,12),14265222),Qt(n.e(c,169+6.2,12.6,2,1.7,2,t.vivid,12),h)}function jx(n,t){let s=[];for(let[l,c]of[[-28,1],[28,1],[43,1+15*.8],[43,46-15*.8],[28,46],[-28,46],[-43,46-15*.8],[-43,1+15*.8]])s.push([l,c]);n.plan(s,1,33,t.boucle,1.4),n.plan(s,33.6,42,t.boucle,2.2);let o=n.sub(23,24,.35,42);o.g.position.x=U(-22),o.e(0,17,0,14,18,12,t.plush,24),o.e(0,15,7,9.5,13,7,t.plushWhite,20),o.e(0,40,3,12.5,12,12,t.plush,24),o.e(0,41,9,3.6,10.5,7,t.plushWhite,18),o.e(0,36,13,6.4,5,6,t.plushWhite,18),o.e(0,38.6,18.4,2.2,1.7,1.6,t.plastic,12);for(let l of[-1,1])o.e(l*5,43.5,13,1.3,1.5,1,t.glassBlack,10),o.sub(l*12,3,0,38,0,l*.22).e(0,-1,0,3.4,11,6.5,t.plushDark,18),o.sub(l*13,6,0,22,-.5,l*.35).e(0,-5,0,4.6,11,4.6,t.plush,16),o.e(l*14.5,10,13.5,4.8,4.4,5,t.plushWhite,14),o.e(l*10,5,15,6,6,12,t.plush,18),o.e(l*10.5,5.5,25,5.2,6,3.6,t.plushWhite,16);let a=(l,c,h,f,d,u,m,_)=>n.sheet((g,p)=>{let x=g*2-1,b=p*2-1,v=Math.min(1,Math.hypot(x,b)),T=c+b*f+2*Math.sin(g*9+m),w=Math.max(0,T-46);return[l+x*h*(1+.1*Math.sin(p*11+m)),Math.max(43,43+d*(1-v*v)+2.4*Math.sin(g*13+m)*Math.sin(p*9)*(1-v))-Math.min(_,w*4),Math.min(T,48)]},28,28,40,40,u);a(17,22,19,17,21,t.olive,0,0),a(24,38,13,18,9,t.black,2,26)}function Qx(n,t,e,i){t.b(-44.5-2.5,0,44.5+2.5,32,127-2.6,127,e.shoeGrey);for(let d of[-1,1])t.b(d*(44.5-2.2)-2.2,30-4.6,d*(44.5-2.2)+2.2,30,0,127-2.6,e.shoeGrey),t.b(d*(44.5-2.2)-2.2,0,d*(44.5-2.2)+2.2,4,0,127-2.6,e.shoeGrey),t.b(d*(44.5-1.1)-.9,3,d*(44.5-1.1)+.9,27,20,127-2.6,e.shoeGrey);t.p(-44.5+2,1,44.5-2,30-3.2,21,124,e.groove);let a=(d,u)=>t.p(-44.5+4.2,30-2.6,44.5-4.2,30-.4,d,d+u,e.shoeGrey,!0);a(18,4),a(62,1.6),a(106,1.8),a(127-4.8,2.2);let l=(d,u,m,_,g)=>{t.b(d,28,u,30-.2,m,_,e.shoeGrey);for(let[p,x]of g)t.disc(p,x,30-.3,.8,1.6,e.knob,12),t.e(p,x,32,1.9,1.9,1.3,e.knob,14)};l(-44.5+4.8,-1.2,108.4,127-5.4,[[-21,115]]),l(1.2,44.5-4.8,108.4,127-5.4,[[21,115]]),t.p(-1,30-2.4,1,30-.4,107,123,e.shoeGrey),l(-44.5+4.8,44.5-4.8,64.2,105.4,[[-21,95],[21,95]]),l(-44.5+4.8,44.5-4.8,22.6,61.4,[[-21,52],[21,52]]);let c=t.sub(-29,15,.18,127);Qt(c.b(-9,-7,9,7,0,38,e.vivid),15658214),Qt(c.p(-.15,7,.15,7.1,0,38,e.vivid),12104874),Qt(c.p(-9.2,-7.2,9.2,7.25,15,16.8,e.vivid),11569724);for(let d of[-1,1])Qt(c.tube([[0,16,7.6],[d*4,19,9],[d*5.5,15.6,8.6],[0,16,7.8]],.55,e.vivid),11569724),Qt(c.tube([[0,16,7.6],[d*2,10,8.2],[d*3,3,7.8]],.5,e.vivid),11569724);let h=t.sub(18,15,-.12,127),f=hi(63);Qt(h.b(-17,-9,17,9,0,32,e.vivid),2304611),Qt(h.p(-.12,9,.12,9.1,0,32,e.vivid),988214);for(let d=0;d<60;d++){let u=[14042490,4961232,15787734,15242058,8019136,3827400][Math.floor(f()*6)];Qt(h.disc(-15.5+f()*31,1.6+f()*28.8,9,.4+f()*1.3,.08,e.vivid,5+Math.floor(f()*6)),u)}t.rod([44.5+.2,116,20],[44.5+4,116.6,20],.5,e.satin),t.sub(44.5+4.2,20,0,104,0,.12).e(0,0,0,3.6,10,8.5,e.black,18),t.sub(44.5+5,21,0,94,0,.1).e(0,0,0,1,7,7.5,e.black,14);for(let[d,u,m]of[[-7,47,.5],[6,52,.62]]){let _=t.sub(d,u,m,.4);_.soft(-5.2,-14,5.2,15,0,3.8,1.8,e.white),_.e(0,5,7,4.8,4,8,e.white,16),_.e(0,6.4,-6,4.5,6,7.4,e.white,16),_.e(0,8.4,-5,3,4.6,5.4,e.black,14),_.soft(-2.6,0,2.6,10,6,8.6,1,e.black)}}function tv(n,t,e,i){let s=ji(n,t,i),r=46;for(let a of[-1,1])s.b(a*(r+2.5)-2.5,-1,a*(r+2.5)+2.5,3,0,213,e.black);s.b(-r-5,-1,r+5,3,208,213,e.black),s.b(-r,-1,r,1.8,.5,208,e.door),s.disc(r-7,104,1.8,2.7,1,e.satin),s.rod([r-7,104,2],[r-7,104,6.4],.9,e.satin),s.rod([r-7,104,6.4],[r-18,104,6.4],.85,e.satin);for(let a of[94,122])s.disc(r-7,a,1.8,2.7,1.6,e.satin),s.p(r-7.3,3.4,r-6.7,3.6,a-1,a+1,e.groove);s.disc(0,150,1.8,1.3,.6,e.satin,14);let o=r+24;s.b(o-8,-1,o+8,1.8,138,157,e.insert),s.p(o-5.6,1.7,o+5.6,2,145.5,154.5,e.glassBlack);for(let a=0;a<4;a++)s.disc(o-4.5+a*3,141.5,1.7,.5,.25,e.plasticGrey,10);s.b(o-6,-1,o+6,.6,104,112,e.insert);for(let a=-1;a<=1;a++)s.p(o+a*2.4-1.05,.5,o+a*2.4+1.05,1,105.8,110.2,e.white);s.b(o-6,-1,o+6,.6,28,36,e.insert),s.disc(o,32,.5,2,.3,e.white)}function ev(n,t){for(let s=0;s<5;s++){let r=s/5*Math.PI*2+.3,o=n.sub(0,0,r,0);o.front([[0,8.5],[30,6.2],[31,8.4],[4,13.5],[0,13.5]],-2.6,2.6,t.plastic,.6);for(let a of[-1.6,1.6]){let l=o.add(new Mi(U(3),U(3),U(2),18),t.plastic,30,3.4,a);l.rotation.x=Math.PI/2}o.e(30,5.6,0,3,2.2,2.6,t.plasticGrey,12)}n.c(0,0,3.4,3.4,8,24,t.plastic),n.c(0,0,2.2,2.2,24,40,t.steelDark),n.b(-16,-14,16,14,38,42,t.plastic),n.soft(-25,-24,25,28,41,51,5,t.leather);for(let s of[-1,1])n.sub(s*23.5,2,0,47,0,s*-.28).soft(-4.4,-25,4.4,24,-5,7.5,4,t.leather);let e=n.sub(0,-22,0,46,-.16),i=[[17,0],[23,8],[22,24],[25,38],[28,52],[27,60],[18,66],[15,74],[13,84],[8,88]];e.front([...i,...i.map(([s,r])=>[-s,r]).reverse()],-6,6,t.leather,3);for(let s of[-1,1])e.front([[s*17,6],[s*24,14],[s*23.5,28],[s*27.5,46],[s*26.5,56],[s*20,52],[s*16,30]],4,11,t.leatherSoft,2.4),e.tube([[s*12,6,6.6],[s*13,24,6.6],[s*9,38,6.6],[s*13,50,6.6],[s*12,60,6.6]],.22,t.satin,!0,40,5),e.tube([[s*5,26,6.6],[s*7,40,6.6],[s*4,52,6.6]],.18,t.satin,!0,24,5),e.horn([[s*10,74,2],[s*15.5,82,3],[s*16,92,4.5],[s*10.5,101,6]],4.4,.7,t.leather);e.soft(-14,3,14,13,62,80,5,t.leatherSoft),e.disc(0,71,12.9,2.2,.3,t.white,24),e.disc(0,71,13.05,1.5,.3,t.leatherSoft,24),e.soft(-17,5,17,15,6,25,5,t.leatherSoft),e.p(-15,14.9,15,15.1,15.2,15.6,t.plasticGrey);for(let s of[-1,1])n.b(s*29-2.4,-4,s*29+2.4,4,40,63,t.plastic),n.b(Math.min(s*14,s*31),-3,Math.max(s*14,s*31),3,38,41,t.plastic),n.soft(s*29-5,-13,s*29+5,13,63,66.6,1.7,t.plasticGrey);n.sheet((s,r)=>{let o=s*2-1,a=-14+r*58,l=Math.max(0,a-27);return[o*(23-2*r)+1.5*Math.sin(r*7),52.4+.5*Math.sin(s*15+r*6)+3*Math.max(0,Math.abs(o)-.78)*4-l*.96,Math.min(a,28.8+1.2*Math.sin(s*12))]},34,40,46,58,t.clothTeal)}function iv(n,t,e,i){t.b(-70,2,70,70,74-2.6,74,e.deskWhite),t.p(-56,32,56,37,67,74-2.6,e.deskLeg,!0);for(let f of[-1,1]){let d=f*53;t.b(d-4,31,d+4,38,30,74-2.6,e.deskLeg),t.b(d-3.2,31.8,d+3.2,37.2,2,34,e.deskLeg),t.b(d-4,5,d+4,66,.5,4,e.deskLeg),t.p(d-3,8,d+3,62,69,74-2.6,e.deskLeg)}t.b(-44,22,40,68,74,74+.3,e.white);let a=(f,d,u,m,_,g,p,x)=>{let b=t.sub(f,d,u,g);b.b(-m/2,-2.4,m/2,0,0,_,e.plastic),b.soft(-m/5,-5,m/5,-1.6,_*.25,_*.75,1.5,e.plastic);let v=new Wi(U(m-1.4),U(_-1.8));return v.userData.wuv=!0,b.add(v,lt(461068,.2,0,{emissive:new Ft(16777215),emissiveMap:p,emissiveIntensity:x}),0,_/2+.2,.08,!1),b};a(-35,20,.2,61,36,92,ah(["#0d5f96","#2a9ad2","#46b4e4","#2386bd"]),.5),a(29,20,-.16,60,34,88,ah(["#16122e","#2c2350","#1c2f55","#0e1428"]),.4),t.b(-12,6,-4,14,74,77,e.plastic),t.rod([-8,77,10],[-8,108,10],1.8,e.plastic),t.rod([-8,96,10],[-22,108,13],1.7,e.plastic),t.rod([-22,108,13],[-35,110,17],1.7,e.plastic),t.rod([29,74,14],[29,94,15],2,e.plastic),t.b(19,6,39,24,74,74+1.2,e.plastic),t.soft(24,15,34,20,122,74+51.6,1.4,e.white),t.disc(29,74+49.8,20,1.2,.3,e.glassBlack,16);let l=t.sub(-6,50,.1,74+.3);l.b(-22,-7,22,7,0,1.8,e.plastic);let c=[16726858,16751150,5693562,4175615,8019199,14048511].map(f=>lt(1118484,.6,0,{emissive:new Ft(f),emissiveIntensity:.55}));for(let f=0;f<5;f++)for(let d=0;d<17;d++)l.p(-20.8+d*2.46,-5.6+f*2.3,-18.8+d*2.46,-3.8+f*2.3,1.8,2.5,c[Math.floor((d+f*.6)/3.1)%6]);t.e(25,74+1.6,50,3.2,2.2,5.6,e.plastic,18),t.p(24.8,45.4,25.2,48,74+3.2,74+3.7,e.ledBlue),Qt(t.e(12,77,32,3.4,2.8,4,e.vivid,16),15043226),Qt(t.e(12,74+7.2,33.6,2.4,2.4,2.4,e.vivid,14),15043226),Qt(t.e(12,74+6.8,36.2,1.1,.6,1.3,e.vivid,10),15245370),Qt(t.c(-18,30,2,1.6,74,78,e.vivid,12),5917240),Qt(t.e(-18,74+6.4,30,2.6,2.6,2.6,e.vivid,14),14931650),t.b(53,12,69,34,74,74+17.5,e.plasticGrey);for(let f=0;f<4;f++)t.b(54+f*3.6,33.6,57.2+f*3.6,34.5,74+2.5,90,e.plastic);t.disc(55,74+1.3,34,.35,.25,e.ledBlue,8);for(let[f,d]of[[-30,1],[-6,-1],[16,1]])t.tube([[f,70,12],[f+5*d,46,10],[f-6*d,26,13],[f+12*d,8,9],[f+24*d,3,8]],.45,e.plastic,!0,30,6);let h=t.sub(47,34,0,.5);for(let[f,d,u,m,_,g]of[[-11,-24,11,22,0,4],[-11,-24,11,22,45,48],[-11,-24,11,-22,4,45],[10,-22,11,22,4,45]])h.b(f,d,u,m,_,g,e.plastic);h.b(-11,20.6,11,22,4,45,e.plastic),h.b(-9,-20,9,18,5,14,e.plasticGrey),h.p(8.6,-20,9.6,18,15,44,e.plasticGrey),h.p(-6,-10,8,14,22,27,e.white),h.p(-6.2,-10,-6,14,23.6,25,e.ledViolet);for(let f of[14,28,40]){let d=new Xi(U(5),U(.6),8,28);h.add(d,e.ledViolet,0,f-2,22.1,!1)}h.p(-11.1,-21,-10.9,20,4.5,44.5,e.glass),h.p(-9,-21.4,9,-21,40,43,e.ledViolet),ev(t.sub(-4,104,Math.PI-.55),e)}function nv(n,t,e,i,s){t.b(-19,0,19,43,4,118,e.white),t.p(-18,2,18,41,.5,4,e.groove);for(let u=0;u<4;u++)t.b(-19+.3,43,19-.3,45,4.4+u*17.6,21.4+u*17.6,e.white),t.disc(0,13+u*17.6,45,1.1,1.6,e.satin,14);for(let[u,m,_,g]of[[-19+.3,-14,75,118-.5],[14,19-.3,75,118-.5],[-14,14,75,80],[-14,14,118-5.5,118-.5]])t.b(u,43,m,45,_,g,e.white);t.p(-19+4.6,45-1.6,19-4.6,45-1.2,79.6,113,e.plasticGrey),t.p(-14,44,14,45-.6,80,118-5.5,e.glass),t.disc(19-2.6,96,45,.9,1.6,e.satin,14);let l=t.sub(-2,20,.2,118,-.12);l.soft(-12,-2,12,3,.5,21,1.6,e.white),l.b(-9,-5,9,6,0,1.6,e.white);for(let u=0;u<3;u++)l.disc(-3+u*3,3.4,2.95,.4,.15,e.ledBlue,8);if(!s)return;let c=Math.min(...s.poly.map(u=>u[0])),h=new Ui;h.g.position.set(c+Ud,0,i.rect[1]-U(18)),h.g.rotation.y=Math.PI/2,t.world=[h.g];let f=ji(n,h,i),d=hi(71);f.p(-15,-.5,15,.2,112,160,e.plastic);for(let[u,m,_,g]of[[-15,-13.6,112,160],[13.6,15,112,160],[-15,15,112,113.4],[-15,15,158.6,160]])f.p(u,-.5,m,1.4,_,g,e.steelDark);for(let[u,m,_,g,p]of[[-11,-1,148,157,e.white],[-11,10,135,145,e.plasticGrey],[-11,-2,118,128,e.white],[2,11,147,156,e.plastic]])f.p(u,.1,m,2.6,_,g,p);for(let u=0;u<4;u++){let m=5+u*.7,_=new Xi(U(m),U(.28),6,30);Qt(f.add(_,e.vivid,5,124,1.6+u*.35,!1),14723102)}for(let u=0;u<7;u++){let m=-10+d()*20,_=130+d()*24;Qt(f.tube([[m,_,1.5],[m+4,_-6,4],[m-5+d()*10,_-13,3.4],[d()*8,116+d()*5,2.4]],.3,e.vivid,!0,20,6),[3108792,14606046,14723102,3108792][u%4])}for(let[u,m]of[[3108792,0],[14723102,4]])Qt(f.tube([[-13,118+m,1.6],[-22,114+m,5],[-34,117+m,12],[-42,119,20]],.35,e.vivid,!0,26,6),u);f.b(17,-.5,52,.7,108,158,e.insert),f.b(8,-.5,40,.7,34,50,e.insert)}function zd(n,t){return e=>n.loft(Od,e,t.sanit)}function sv(n,t,e,i){zd(t,e)([[9,.55,.5,6],[11,.66,.62,5],[18,.82,.8,3],[28,.95,.95,1],[38,1,1,0],[41,.99,.99,0],[41.4,.96,.97,1],[41,.66,.62,33],[36,.6,.57,33],[27,.44,.42,30],[20,.26,.26,26],[18,.02,.02,24]]),t.c(0,25,4.6,4.6,20.2,20.6,e.water,20,!1),t.loft(Od,[[41.6,.97,.96,4],[43.6,.99,.98,4],[44.4,.95,.95,5],[44.2,.7,.68,33],[42,.66,.64,33]],e.sanit);let r=t.sub(0,9,0,43,-.13),o=[];for(let l=0;l<=28;l++){let c=l/28*Math.PI;o.push([Math.cos(c)*17.6,23+Math.sin(c)*23])}o.push([-17.4,2],[17.4,2]),r.front(o,-1,1.2,e.sanit,.9);for(let l of[-1,1])r.disc(l*9,38,1.1,1.3,.8,e.white,12),t.c(l*8,9,1.6,1.6,41.5,44.6,e.sanit,12);let a=ji(n,t,i);a.b(-12.3,-1,12.3,.9,96,112.4,e.insert),a.disc(-3.4,104.2,.85,5.6,.25,e.satin,30),a.disc(-3.4,104.2,.95,5.3,.3,e.insert,30),a.disc(5.4,104.2,.85,3.9,.25,e.satin,30),a.disc(5.4,104.2,.95,3.6,.3,e.insert,30)}function rv(n,t,e,i){zd(t,e)([[9,.5,.48,6],[12,.64,.62,5],[20,.82,.82,2],[32,.97,.97,0],[38,1,1,0],[40.4,.99,.99,0],[40.8,.95,.96,1],[40.2,.78,.66,38],[36,.71,.6,38],[30,.52,.45,36],[26.6,.2,.18,32],[26.3,.02,.02,32]]),t.c(0,31,2.6,2.6,26.4,27.2,e.chrome,20),t.disc(0,36,21,.9,.4,e.groove,12),t.c(0,10,2.5,2.2,40.6,48,e.chrome),t.tube([[0,45,11],[0,47.5,16],[0,45.5,21],[0,43.8,22]],1.2,e.chrome),t.sub(0,9,0,48.6,-.35).b(-1.5,-1,1.5,8,0,1.5,e.chrome),_o(t,e,9,9,40.8,17,3.4,15984358,15178418,.75),_o(t,e,-13,9,40.8,14,2.8,15790066,5582970,.65);let r=ji(n,t,i);for(let l of[-1,1]){r.soft(l*24-1.8,6,l*24+1.8,9.2,86,196,1.4,e.white);for(let c of[96,186])r.rod([l*24,c,-1],[l*24,c,7],1,e.white)}for(let[l,c]of[[90,5],[118,5],[146,6],[178,4]])for(let h=0;h<c;h++)r.rod([-23,l+h*4.4,8.6],[23,l+h*4.4,8.6],1.05,e.white,10);r.soft(14,7,31,11.4,78,85.5,2,e.white);let o=r.disc(25.5,81.8,11.3,2.3,.4,e.glassBlack,24);o.scale.x=1.35,r.disc(18.4,81.8,11.3,1.7,.4,e.satin,20);let a=(l,c,h,f,d,u,m,_)=>r.sheet((g,p)=>{let x=p*(d+f+6),b=x<d,v=!b&&x<d+6,T=b?h-d+x:v?h+1.6*Math.sin((x-d)/6*Math.PI):h-(x-d-6),w=b?0:Math.min(1,(x-d)/26),y=(b?6.6:v?6.6+(x-d)/6*4.4:11)+w*(1.6+1.5*Math.sin(g*17+m)+.8*Math.sin(g*31+m)),M=1-.22*w*(b?0:Math.min(1,(x-d)/f)),P=(l+c)/2;return[P+(l+g*(c-l)-P)*M,T-(b?0:w*5*Math.sin(g*3+m)),y]},40,44,_,f+d+6,u);a(-22,2,168,74,30,e.roses,.5,34),a(4,23,171,48,34,e.towelBlue,2,32),r.sheet((l,c)=>[4.6+l*17.8,134-c*5.5-1.2*Math.sin(l*3+2),13.6+1.5*Math.sin(l*17*.94+2.2)+.8*Math.sin(l*29+2)],40,2,30,6,e.sanitCloth)}function ov(n,t,e,i,s){t.b(-71,0,71,38,27,65,e.anthracite),t.p(-71+.4,40-2.1,71-.4,40-1.6,27+.4,65-2.3,e.groove);for(let u of[0,1])t.b(-71+u*71+(u?.2:0),38,u*71-(u?0:.2),40,27,65-2.2,e.anthracite);t.soft(-34,14,-18,30,65,65+7.4,3.6,e.plastic),t.e(-26,65+5.4,22,8.6,4.4,8.6,e.plasticGrey,24);let c=t.sub(2,20,.05,65);c.b(-15,-12,15,12,0,6,e.plastic),c.p(-15.1,11.6,15.1,12.15,2.9,3.2,e.groove),c.p(-13,12,-5,12.2,1.4,1.9,e.glassBlack),c.disc(12.4,4.4,12,.7,.2,e.white,14);let h=(u,m,_,g)=>{let p=u.sub(m[0],m[1],m[2],m[3]);p.soft(-7,-3,7,3.4,1,4.4,1.5,_);for(let x of[-1,1])p.sub(x*5.8,3.6,x*.35,1).e(0,1,0,2.5,2.1,4.6,g,14),p.c(x*2.7,1.4,1,1,4.2,5.4,e.plastic,12);p.c(-5,-1,1,1,4.2,5.2,e.plastic,12);for(let[x,b]of[[0,1],[0,-1],[1,0],[-1,0]])p.c(5+x,-.8+b,.4,.4,4.2,4.9,e.white,8)};h(c,[-6,0,.3,6],e.plastic,e.plastic),h(c,[8,-1,-.25,6],e.white,e.towelBlue),t.b(33,17,41,25,65,68,e.plastic),t.e(37,72,21,4.4,4.6,4.2,e.plastic,16),t.disc(37,72,24.8,2,.4,e.glassBlack,16);let f=ji(n,t,s),d=Bd(f,e,i,123,86,3);f.p(-20,-.5,20,3,100,140,e.plastic),f.soft(-6,1.5,6,6.5,d,d+3.4,1.2,e.plasticGrey),f.disc(0,d+1.8,6.3,1,.3,e.glassBlack,14),f.tube([[-4,87,2.6],[-2,82,3],[-9,76,4],[-6,71,10]],.4,e.plastic),f.b(-70,-1,-58,.8,159,167,e.insert),f.disc(-61.5,163,.8,2,.6,e.white,20),f.p(-68.4,.7,-65,1.1,160.6,165.4,e.white)}function av(n,t,e,i){let s=ji(n,t,i),r=42;s.soft(-r,0,r,20,226,255,3.5,e.insert),s.p(-r+2,19.7,r-2,20.3,233.6,234.1,e.groove),s.sub(0,17,0,226.4,-.5).p(-r+5,-4,r-5,4,0,.8,e.white),s.p(-r+5,8,r-5,18.4,225.4,226.2,e.groove),s.p(r-13,20,r-6,20.2,229,230,e.plasticGrey)}function lv(n,t){let e=n.W/2,i=n.D,s=88,r=74,o=17,a=-e,l=e;for(let[_,g]of[[a+7,8],[l-7,8],[l-7,s-8],[a+7,i-8],[a+r-6,i-8]])n.c(_,g,1.6,2.2,.4,9,t.steelDark,14);n.soft(a,2,l,s-3,8,27,3,t.fabric),n.soft(a,4,a+r,i-1,8,27,3,t.fabric);let c=a+r,h=l-o,f=2;n.soft(a+13,18,c-.4,i,25,45,6,t.fabric);for(let _=0;_<f;_++)n.soft(c+(h-c)*_/f+.3,18,c+(h-c)*(_+1)/f-.3,s,25,45,6,t.fabric);n.p(a+14,i-1.2,c-2,i-.4,26.2,26.6,t.seam),n.p(c+2,s-1.2,h-2,s-.4,26.2,26.6,t.seam);let d=(_,g)=>{let p=n.sub((_+g)/2,10,0,40,-.1),x=(g-_)/2-.4;p.soft(-x,-9,x,11,0,37,6,t.fabric),p.p(-x+5,10.8,x-5,11.15,18,18.35,t.seam);let b=p.sub(0,-3,0,35,.16);b.soft(-x+1,-6.5,x-1,7.5,0,20,6,t.fabric),b.p(-x+5,7.2,x-5,7.6,9.6,9.9,t.seam)};n.soft(a,0,l,13,14,62,5,t.fabricDark),d(a+14,c);for(let _=0;_<f;_++)d(c+(h-c)*_/f,c+(h-c)*(_+1)/f);n.soft(l-o,1,l,s-1,9,61,7,t.fabric),n.soft(a,1,a+14,i*.62,9,58,6,t.fabric),n.p(l-o-.1,20,l-o+.2,s-8,44,44.4,t.seam),n.pillow(h-21,65,30,42,42,15,t.cushion,-.12,1.25,.08);let u=(_,g,p)=>_<g?[_,p]:[g+1.2,p-(_-g)];((_,g,p,x,b,v,T,w,y)=>n.sheet((M,P)=>{let R=p+P*x,[I,O]=u(R,b,45.4+w),F=Math.sin(M*11+y)*Math.sin(P*9+y);return[_+M*(g-_)+2.2*Math.sin(P*6+y),O+(R<b?1+.9*F:0),I+(R<b?0:.7+.9*Math.sin(M*19+y))]},44,60,T,x,v))(a+15,c-3,i-104,124,i,t.giraffe,62,.4,0);for(let _ of[i-88,i-14])n.sheet((g,p)=>{let x=_+p*9;return[a+15+g*(c-18-a)+2.2*Math.sin((x-i+104)/124*6),47.2+.9*Math.sin(g*11)*Math.sin((x-i+104)/124*9),x]},44,6,60,9,t.stripe);n.sheet((_,g)=>{let p=26+g*88,[x,b]=u(p,s,46.4);return[c-12+_*66+5*Math.sin(g*5),b+(p<s?1.7*Math.sin(_*8+g*5)*Math.sin(g*11)+1.4:0),x+(p<s?0:1.4+1.3*Math.sin(_*16))]},48,56,72,88,t.xmas)}function Dd(n,t){n.soft(-24,-23,24,24,41,50,4.4,t.tubChair);let e=1.95;n.sheet((i,s)=>{let r=(i*2-1)*e,o=s*Math.PI*2,a=Math.abs(i*2-1),l=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,a-.93)/.07,2))),c=81-13*Math.pow(a,2.2),h=47+4*Math.pow(a,2),f=(c+h)/2,d=(c-h)/2*(.75+.25*l),u=27+2.6*Math.cos(o)*l+2.2*Math.max(0,Math.sin(o))*(1-a);return[Math.sin(r)*u,f+d*Math.sign(Math.sin(o))*Math.pow(Math.abs(Math.sin(o)),.6),-Math.cos(r)*u]},48,18,110,70,t.tubChair),n.p(-24,-1,24,1,39.6,41.4,t.black);for(let[i,s]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.rod([i*19,42,s*18],[i*25,.4,s*24],1.05,t.black,8)}function cv(n,t){let e=n.W/2,i=n.D/2,s=76;n.c(0,i,26,26,.4,2.4,t.black,36),n.c(0,i,4.5,4.5,2.4,s-3,t.black,24);let r=n.sheet((l,c)=>{let h=-l*Math.PI*2,f=Math.cos(h),d=Math.sin(h);if(c<=.6){let _=c/.6;return[f*e*_,s+.2-.5*Math.pow(_,14),i+d*i*_]}let u=(c-.6)/.4,m=u*(1.6+1.5*Math.sin(l*Math.PI*2*17)+.7*Math.sin(l*Math.PI*2*29+1));return[f*(e+.6+m),s-.3-u*(19+1.4*Math.sin(l*Math.PI*2*6)),i+d*(i+.6+m)]},170,25,1,1,t.cloth,!0),o=r.geometry.attributes.position,a=r.geometry.attributes.uv;for(let l=0;l<o.count;l++){let c=o.getX(l),h=o.getZ(l)-U(i),f=Math.max(0,U(s)-o.getY(l)),d=Math.hypot(c,h)||1;a.setXY(l,c+c/d*f,h+h/d*f)}for(let l of[-e*.46,e*.46])Dd(n.sub(l,-17,0),t),Dd(n.sub(l,n.D+17,Math.PI),t)}function hv(n,t,e,i){let s=t.D,r=t.W/420,o=Z=>-t.W/2+Z*r,a=90,l=s,c=60*r,h=(Z,zt,j,ut,gt=e.kitchen)=>t.b(o(Z)+.2,l-2,o(zt)-.2,l,j,ut,gt),f=(Z,zt,j=16)=>{t.b(Z-j/2,l+2.2,Z+j/2,l+3.3,zt-.7,zt+.7,e.satin);for(let ut of[-1,1])t.p(Z+ut*(j/2-.7)-.7,l,Z+ut*(j/2-.7)+.7,l+2.6,zt-.7,zt+.7,e.satin)},d=o(0)+2,u=o(120)-.6,m=(d+u)/2;for(let[Z,zt]of[[d+1.5,l-5],[u-1.5,l-5],[d+1.5,4],[u-1.5,4]])t.p(Z-1.5,zt-2,Z+1.5,zt+2,.4,9,e.white);t.p(d+3,3,u-3,l-8,.5,8.4,e.groove),t.b(d,0,u,l-2,8,85.6,e.white),t.b(d+.3,l-2,m-.2,l,8,85,e.knox),t.b(m+.2,l-2,u-.3,l,70.6,85,e.knox),t.b(m+.2,l-2,u-.3,l,8,70,e.knox),t.b(d-1,0,u+.4,l+2,85.8,89.4,e.marble),t.pull(m-5,60,l,15,e.satin,!0),t.pull(m+5,57,l,15,e.satin,!0),t.pull(m+c*.42,78,l,15,e.satin);let _=89.4,g=t.sub(d+30,17,.06,_);g.b(-25,-16,25,14,1,30,e.plasticGrey),g.b(-25,13.6,25,15.4,1,30,e.plastic),g.p(-25,15.2,25,15.9,26,30,e.satin),g.p(-23,15.3,10,15.7,3,25,e.glassBlack),g.p(12,15.3,24,15.7,3,25,e.glassBlack),g.p(16,15.7,21,15.8,21.6,23.4,e.ledBlue);for(let Z=0;Z<9;Z++)g.p(13.6+Z%3*3.3,15.7,15.6+Z%3*3.3,15.78,11+Math.floor(Z/3)*2.8,12.4+Math.floor(Z/3)*2.8,e.plasticGrey);g.disc(18,6.4,15.6,2,1.4,e.steelDark,20);let p=g.sub(0,-3,0,30);p.c(0,0,5,4.6,0,2,e.bronze,28),p.c(0,0,4.2,3.4,2,4,e.bronze,28);for(let Z of[-1,1])p.rod([Z*1.4,4,0],[Z*1.2,9,0],1,e.bronze),p.rod([Z*2.2,13,0],[Z*4.6,10+(Z>0?4:0),2],.75,e.bronze);p.e(0,11.6,0,2.7,3.6,2.2,e.bronze),p.e(0,16.6,.4,3,2.7,2.8,e.bronze),p.e(0,20.4,0,5.4,5.2,5.4,e.bronze,14),g.c(16,2,4.4,4.6,30,33.8,e.white,28);let x=t.sub(d+74,16,-.12,_);x.front([[-17,0],[17,0],[15,11],[13,18],[-13,18],[-15,11]],-15,2.5,e.white,1.4);let b=x.sub(0,13.5,0,.4,-.62);b.b(-15.5,-7,15.5,0,0,20.5,e.white),b.p(-10.5,-.1,8.5,.3,6.4,17.6,e.glassBlack),b.disc(0,3,0,2.2,1.6,e.satin,20),Qt(b.disc(7,3,0,.8,.3,e.vivid,14),13115436),x.c(0,-4,8.4,9.6,18,31,e.steel,32),x.c(0,-4,10.6,10.2,31,34,e.plastic,32),x.c(0,-4,4,3.6,34,36.6,e.plasticGrey,24),x.tube([[-9,31,1],[-15,31.5,4],[-15.6,25,4.4],[-13,20.6,3],[-8.6,20.4,0]],1.5,e.plastic,!0,30,10);let v=t.sub(d+113,18,.05,_);v.b(-12.5,-17,12.5,6,0,36,e.plastic),v.b(-12.5,6,12.5,15,23,36,e.plastic),v.b(-12.5,6,-10.5,14,0,24,e.plastic),v.b(10.5,6,12.5,14,0,24,e.plastic),v.p(-10.5,6,10.5,6.3,4,23,e.glassBlack),v.b(-12,6,12,21,0,4,e.plastic);for(let Z=0;Z<9;Z++)v.p(-10+Z*2.35,8,-8.9+Z*2.35,20,4,4.4,e.steelDark);v.soft(-4.2,9,4.2,17,13,26,1.4,e.chrome);for(let Z of[-1,1])v.c(Z*1.7,14,.8,.7,10.6,13.2,e.plastic,10);v.sub(0,12.6,0,35.6,-.95).p(-11,-3.8,11,3.4,0,.8,e.glassBlack),v.sub(0,13,0,36,-.95).p(-3,-2,3,1.4,.3,.9,e.ledBlue),v.b(-11,-16,11,2,36,39,e.plasticGrey);for(let Z=0;Z<5;Z++)v.p(-10,2.4+Z*1.3,10,3+Z*1.3,36,36.4,e.plasticGrey);for(let Z=0;Z<6;Z++)v.p(12.4,-12+Z*2.4,12.7,-10.8+Z*2.4,22,32,e.groove);let T=o(120),w=o(360);t.p(T+1,3,o(420)-1,l-5,.5,9,e.kitchen),t.b(T+.2,0,w,l-2.2,9,70,e.kitchen),t.p(T+.4,l-2.3,w,l-1.9,9,86,e.groove),h(120,180,9.4,85.4),f(o(150)-8,78),h(180,240,9.4,80),f(o(210),72),t.p(o(180)+.4,l-1.6,o(240)-.4,l-.6,80.4,85.6,e.glassBlack);for(let Z=0;Z<8;Z++)t.disc(o(192)+Z*4.6,83.2,l-.6,.6,.1,e.plasticGrey,10);let y=o(240)+.3,M=o(300)-.3,P=(y+M)/2;t.b(y,l-2,M,l,9.4,21,e.kitchen),t.b(y,l-2,M,l+.6,72,85.4,e.steel),t.b(y,l-2,M,l+1.4,21.6,71.4,e.glassBlack),t.p(y+8,l+1.3,M-8,l+1.6,29,58,e.ovenGlass);for(let Z=0;Z<3;Z++)t.p(y+9,l+1.55,M-9,l+1.7,36+Z*7,36.3+Z*7,e.steelDark);t.p(P-11,l+.5,P+11,l+.9,75,82.4,e.glassBlack),t.p(P-4,l+.9,P+4,l+1,78,80.4,e.ledBlue);for(let Z of[-1,1])t.disc(P+Z*c*.36,78.7,l+.5,3,.5,e.satin,28),t.disc(P+Z*c*.36,78.7,l+1,2.2,2.4,e.steel,24),t.p(P+Z*c*.36-.25,l+3.3,P+Z*c*.36+.25,l+3.6,78.7,80.8,e.groove);t.tube([[y+5,66.4,l+1.2],[y+7,66.2,l+4],[P,64.6,l+6],[M-7,66.2,l+4],[M-5,66.4,l+1.2]],1.15,e.steel,!0,40,10);for(let Z=0;Z<3;Z++)h(300,360,9.4+Z*25.4,34.4+Z*25.4),f(o(330),28+Z*25.4,18);let R=o(130),I=R+46,O=4,F=l-5,C=72,z=(Z,zt,j,ut)=>t.b(Z,zt,j,ut,a-4,a,e.stoneTop);z(T,0,R,l+1.6),z(I,0,w+.3,l+1.6),z(R-.5,0,I+.5,O),z(R-.5,F,I+.5,l+1.6),t.p(T,0,w,1,a,a+2.6,e.steelDark);for(let[Z,zt,j,ut]of[[R-1.4,O-1.4,I+1.4,O+1.6],[R-1.4,F-1.6,I+1.4,F+1.4],[R-1.4,O,R+1.6,F],[I-1.6,O,I+1.4,F]])t.b(Z,zt,j,ut,a-.4,a+.6,e.inox);t.p(R,O,I,F,C,C+.8,e.inox);for(let[Z,zt,j,ut]of[[R,O,I,O+.8],[R,F-.8,I,F],[R,O,R+.8,F],[I-.8,O,I,F]])t.p(Z,zt,j,ut,C,a,e.inox);t.c(I-13,(O+F)/2,4,4,C+.8,C+1.2,e.satin,28),t.c(I-13,(O+F)/2,2.6,2.6,C+1.2,C+1.5,e.steelDark,20);let V=(R+I)/2+2;t.c(V,3.4,2.4,2,a,a+5,e.chrome),t.tube([[V,a+4,3.4],[V,a+24,3.4],[V,a+32,7],[V,a+32,14],[V,a+24,17.4],[V,a+20,17.4]],1.15,e.chrome,!0,40,10),t.rod([V,a+3.4,4],[V+6.4,a+7,5],.8,e.chrome),t.sheet((Z,zt)=>{let j=(zt-.5)*2,ut=Math.abs(j),gt=Z*2-1,Dt=a+34-Math.pow(ut,1.25)*27-Math.abs(gt)*5-1.5*Math.sin(Z*14);return[V+gt*(6+5*ut)+1.1*Math.sin(zt*9),Math.max(a+2,Dt),10.4+j*(4.4+4.2*ut)+1.5*Math.sin(Z*15+j*3)*ut]},40,40,34,60,e.towelGreen),_o(t,e,R-8,9,a,21,3.4,3842623,6277434,.65),Qt(t.p(R-11,11.1,R-5,11.3,a+3,a+10,e.vivid),15659236),Qt(t.soft(I-9,1.6,I,6.4,a+.6,a+2.4,.6,e.vivid),15119930),Qt(t.p(I-9,1.6,I,6.4,a+2.4,a+3.2,e.vivid),3107644),t.b(o(183),3,o(238),l-2,a,a+.7,e.mat);for(let Z of[o(188),o(194)])Qt(t.rod([Z,a+1.7,24],[Z+1,a+2,12],.9,e.vivid),3421754),Qt(t.e(Z+1.2,a+2.4,9,1.7,1.6,4,e.vivid,12),15785180);let G=t.sub(o(222),17,0,a+.7);G.soft(-14.5,-15,14.5,13,0,39,4.5,e.plasticGrey),G.soft(-13,9,13,16.6,2,17,2.6,e.plastic),G.soft(-13,9,13,16.6,18,33,2.6,e.plastic);for(let Z of[9.5,25.5])G.rod([0,Z-4.6,16],[0,Z-5.4,21.4],1.1,e.steel),G.rod([0,Z+4.6,16],[0,Z+4,21.4],1.1,e.steel),G.rod([0,Z-6.2,21.4],[0,Z+5.2,21.4],1.5,e.steel);G.p(-11,13,11,13.4,34,37.4,e.glassBlack);let ct=P-32,X=P+32;t.b(ct,2.6,X,l-2.6,a,a+.7,e.hob);for(let[Z,zt,j]of[[-16,.3,8],[-16,.72,6.6],[15,.3,6.6],[15,.72,8]]){let ut=new Cr(U(j-.18),U(j),48);ut.rotateX(-Math.PI/2),t.add(ut,e.hobLine,P+Z,a+.76,2.6+zt*(l-5.2),!1)}for(let Z=0;Z<6;Z++)t.p(P-9+Z*3.4,l-5.4,P-7.6+Z*3.4,l-4.8,a+.7,a+.76,e.hobLine);let st=t.sub(o(339),22,-.16,a);st.b(-16,-11,16,11,0,1.6,e.satin),st.p(-14,-8,14,2,1.6,1.8,e.plastic),st.p(-5,4,5,10,1.6,1.72,e.steelDark);let at=st.sub(0,-11,0,1.4,-.3);at.b(-16,-.8,16,0,0,21,e.satin),at.p(-15.2,0,15.2,.2,1,20.2,e.laptop);let Ct=t.sub(o(317),23,.3,a+.7);Qt(Ct.b(-14,-5,14,5,0,6,e.vivid),15986924),Qt(Ct.p(-14.1,4.2,4,5.2,.8,5,e.vivid),13180971),Qt(Ct.p(-13,-4,2,3,6,6.1,e.vivid),13180971),Qt(Ct.p(5,-3,12,3,6,6.12,e.vivid),5911072);let Gt=o(360)+.6,$=o(420),mt=216;t.b(Gt,0,Gt+1.8,l,.5,mt,e.kitchen),t.b(Gt+1.8,0,$,l-2,9,mt,e.kitchen),t.b(Gt+2,l-2,$,l,9.4,92,e.kitchen),t.b(Gt+2,l-2,$,l,92.6,mt,e.kitchen),t.p(Gt+2,l-2.2,$,l-.8,91.8,92.8,e.groove),f((Gt+$)/2+9,86),f((Gt+$)/2+9,98.6);let _t=ji(n,t,i),Lt=32,vt=[120,178,236,322];for(let Z=0;Z<3;Z++){let zt=o(vt[Z]),j=o(vt[Z+1]);_t.b(zt+.2,0,j-.2,Lt-2,144,mt,e.kitchen),_t.b(zt+.2,Lt-2,j-.2,Lt,143,mt,e.kitchen),Z&&_t.p(zt-.2,Lt-2.4,zt+.2,Lt-.3,143,mt,e.groove)}_t.b(P-30,2,P+30,Lt-3,139,143.6,e.plastic),_t.sub(P,Lt-4,0,130.5,.32).b(-30,-.6,30,.6,0,13,e.glassBlack);for(let Z=0;Z<6;Z++)_t.p(P+2+Z*3,Lt-1.5,P+2.9+Z*3,Lt-1.1,138.6,139.4,e.ledBlue);_t.p(P-26,8,P+26,14,138.7,139.1,e.hoodLight);let Bt=o(322),ne=o(360)+.6;for(let Z of[144,178.5,mt-1.8])_t.b(Bt,0,ne,Lt,Z,Z+1.8,e.kitchen);_t.p(Bt,0,ne,.8,144,mt,e.kitchen),_t.b(Bt,0,Bt+1.6,Lt,144,mt,e.kitchen);let Ht=(Bt+ne)/2;Qt(_t.soft(Ht-14,8,Ht+13,27,145.8,165,2,e.vivid),12067883),Qt(_t.p(Ht-6,27,Ht+6,27.2,152,158,e.vivid),15316266),_t.tube([[Ht-9,163,18],[Ht,171,18],[Ht+9,163,18]],.8,e.plastic),Qt(_t.soft(Ht-15,9,Ht-2,21,180.3,203,3,e.vivid),2305109),Qt(_t.soft(Ht+0,11,Ht+14,23,180.3,201,3,e.vivid),13806149)}function uv(n,t,e,i){let s=t.W/2,r=Math.max(t.D,38);t.b(-s,0,s,r-2,30,82,e.bathGrey);for(let c of[30.5,56.5])t.b(-s+.3,r-2,s-.3,r,c,c+25,e.bathGrey);t.b(-s-.5,0,s+.5,r+1.5,82,86,e.ceramic);let o=c=>[Math.sin(c*Math.PI*2)*25,r/2+2+Math.cos(c*Math.PI*2)*13],a=r/2+2;t.loft(o,[[86,1,1,a],[87,1,1,a],[87,.94,.9,a],[83,.86,.8,a],[79,.6,.55,a],[78.4,.02,.02,a]],e.sanit),t.c(0,a,2,2,78.5,79.2,e.chrome),t.c(0,4.5,2.2,1.9,86,101,e.chrome),t.tube([[0,99,5],[0,102,11],[0,99,17]],1.1,e.chrome),t.p(-.6,1.5,.6,7,101,102.4,e.chrome),t.c(-36,9,3.2,3,86,99,e.insert),t.c(-36,9,.7,.7,99,103,e.chrome),t.c(37,9,3.4,3.8,86,96,e.glassBlack);let l=ji(n,t,i);l.disc(0,148,0,38,2.4,e.satin,56),l.disc(0,148,2.4,37,.5,e.mirrorLed,56),l.disc(0,148,2.9,33.5,.3,e.mirror,56)}function dv(n,t,e,i){let s=ji(n,t,i),r=t.W/2,o=t.D;s.b(-r,0,r,o-2,38,188,e.bathAnthracite),s.b(-r+.3,o-2,r-.3,o,38.3,112.6,e.bathAnthracite),s.b(-r+.3,o-2,r-.3,o,113.4,187.7,e.bathAnthracite)}function fv(n,t,e,i){let s=t.W/2,r=t.D,o=198;t.b(-s,0,s,r,0,9,e.sanit),t.c(0,r/2,5.5,5.5,9,9.6,e.chrome);let a=(u,m,_=2.6)=>t.b(u-_/2,m-_/2,u+_/2,m+_/2,9,o,e.chrome);a(s-1.4,r-1.4,3.4),a(-s+1.4,r-1.4),a(s-1.4,1.4);for(let u of[9,o-3.4])t.b(-s,r-3.2,s,r,u,u+3.4,e.chrome),t.b(s-3.2,0,s,r,u,u+3.4,e.chrome);let l=(u,m,_,g)=>t.p(u,m,_,g,12,o-3,e.glass);l(-s+2,r-1,3,r-.5),l(-3,r-2.4,s-3,r-1.9),l(s-1,2,s-.5,r/2+3),l(s-2.4,r/2-3,s-1.9,r-3);for(let u of[3,-3])t.p(u-.7,r-2.6,u+.7,r-.3,12,o-3,e.chrome);t.p(s-2.6,r/2-.7,s-.3,r/2+.7,12,o-3,e.chrome),t.rod([4,100,5],[4,188,5],1,e.chrome),t.rod([4,188,5],[4,190,26],.9,e.chrome),t.c(4,27,9,7,187,189,e.chrome,28),t.soft(-3,2,11,7,104,109,2,e.chrome),t.tube([[4,104,6],[10,70,9],[16,48,8],[19,80,7],[12,142,7]],.75,e.satin,!0,36),t.rod([12,142,6],[14,160,11],1.3,e.chrome),t.disc(14,161,10,4.5,2,e.chrome);let c=r-8;for(let u of[126,154]){for(let m of[-6,0,6])t.rod([-s+7,u,c-8+m],[-s+29,u,c-8+m],.3,e.chrome,6);t.tube([[-s+7,u+5,c-14],[-s+29,u+5,c-14],[-s+29,u+5,c-2],[-s+7,u+5,c-2],[-s+7,u+5,c-14]],.35,e.chrome,!1,16,6)}for(let u of[-s+7,-s+29])t.rod([u,126,c-2],[u,o,c-2],.35,e.chrome,6);for(let[u,m,_,g,p]of[[12,154,3.4,17,3425884],[21,154,3.8,15,14842170],[11,126,3,18,13777532],[18,126,3.2,16,13218508],[25,126,2.6,13,15526114]])Qt(t.c(-s+u,c-8,_,_*.9,m+.4,m+g,e.vivid,14),p),Qt(t.c(-s+u,c-8,1.1,1.1,m+g,m+g+3.5,e.vivid,10),15856113);let h=(u,m,_)=>t.sheet((g,p)=>{let x=u+(m-u)*p;return[-s-1+17*g*(1+.12*x),o-4-(o-66)*x,r+4+2.6*(.4+x)*Math.sin(g*Math.PI*5)+1.5*Math.sin(x*7)]},30,Math.max(2,Math.round((m-u)*18)),24,(m-u)*130,_),f=0;for(let[u,m]of[[.77,e.terry],[.79,e.stripeRed],[.805,e.terry],[.82,e.stripeDark],[.835,e.terry],[.855,e.stripeRed],[1,e.terry]])h(f,u,m),f=u;let d=(u,m,_,g,p,x)=>t.sheet((b,v)=>{let T=v*(_+g+4),w=u+m*b,y=T<_?o+1-_+T:T<_+4?o+1+.6*Math.sin((T-_)/4*Math.PI):o+1-(T-_-4);return[s+(T<_?1.2+x:T<_+4?1.2+x-(T-_)*1.2:-4-x)+.5*Math.sin(b*14+v*5),y,w]},16,30,m,_+g+4,p);d(r-34,26,52,18,e.woven,0),d(r-48,13,84,10,e.towelDark,.6)}function pv(n,t){let e=Math.min(n.W,60)/2,i=Math.max(n.D,50),s=85;n.b(-e,1,e,i,1.5,s-2.5,t.appliance),n.b(-e-.2,.6,e+.2,i+.6,s-2.5,s,t.appliance),n.p(-e+.6,i,e-.6,i+.7,s-14,s-3.2,t.insert),n.p(-e+2,i+.7,-e+17,i+1,s-12.5,s-4.5,t.appliance),n.disc(0,s-8.6,i+.6,3.6,2.2,t.satin,28),n.p(8,i+.7,24,i+1,s-11.5,s-5.5,t.glassBlack);let r=(o,a,l,c)=>{let h=new Xi(U(o),U(a),12,48);n.add(h,l,0,41,c)};r(20.5,3,t.chrome,i+1),r(16.6,1.8,t.plasticGrey,i+2.2),n.e(0,41,i-.5,16,16,5.2,t.glassBlack,28),n.soft(17.5,i+1,21,i+5,35,47,1.4,t.satin),n.p(12,i,26,i+.5,4,13,t.insert);for(let o of[-e+5,e-5])for(let a of[6,i-5])n.c(o,a,2,2,0,1.6,t.black,10);n.sheet((o,a)=>[-22+17*o+2*Math.sin(a*9),s+.5+2*Math.abs(Math.sin(o*5+a*4)),i-24+15*a+Math.sin(o*8)],14,12,17,15,t.towelGrey),Qt(n.c(20,14,3.4,2.8,s,s+20,t.vivid,16),14243882),Qt(n.c(20,14,1.4,1.2,s+20,s+24,t.vivid,10),15790057)}function mv(n,t,e,i){let s=ji(n,t,i);s.b(-t.W/2,-1,t.W/2,t.D,0,200,e.bathTile),s.b(-t.W/2,-1,t.W/2,t.D,200,259,e.wall)}function gv(n,t,e,i,s){let[r,o,a,l]=s.rect,c=U(52),h=(r+a)/2,f=(o+l)/2;if(i){let F=i.poly.map(z=>z[0]),C=i.poly.map(z=>z[1]);h=Math.min(Math.max(h,Math.min(...F)+c+4),Math.max(...F)-c-4),f=Math.min(Math.max(f,Math.min(...C)+c+4),Math.max(...C)-c-4)}t.g.position.set(h,0,f),t.g.rotation.y=0;let d=hi(5),u=F=>3+49*Math.pow(Math.max(0,1-(F-34)/170),.92);t.c(0,0,15,18,0,24,e.pot,28),t.c(0,0,2.6,2.2,20,60,e.trunk),t.c(0,0,27,1,40,196,e.pineDark,20);let m=[],_=[],g=(F,C,z,V)=>{m.push(...F,...C,...z),_.push(...V,...V,...V)};g([0,0,-.02],[0,0,.02],[1,0,0],[0,1,0]);for(let F=0;F<17;F++){let C=.06+F/17*.92,z=.3*(1-.55*C);for(let[V,G]of[[.12,1],[.12,-1],[.85,.45],[.85,-.45]]){let ct=[C+z*.62,V*z*.7,G*z*.8];g([C-.017,0,0],[C+.017,0,0],ct,[.45,.8,G*.35])}}let p=new be;p.setAttribute("position",new jt(m,3)),p.setAttribute("normal",new jt(_,3)),p.setAttribute("uv",new jt(new Float32Array(m.length/3*2),2));let x=[];for(let F=36;F<200;F+=5.6){let C=u(F),z=Math.max(6,Math.round(C*.62)),V=d()*6;for(let G=0;G<z;G++)x.push({y:F+(d()-.5)*5,a:V+G/z*6.283+(d()-.5)*.25,R:C*(.9+d()*.2)})}let b=new mi(p,e.pine,x.length),v=new Ne,T=new Ft;v.rotation.order="YZX",x.forEach((F,C)=>{let z=Math.min(34,F.R*.75+5),V=Math.max(0,F.R-z);v.position.set(U(Math.cos(F.a)*V),U(F.y+z*.1),U(-Math.sin(F.a)*V)),v.rotation.set((d()-.5)*.8,F.a,-.24+(F.y-36)/420+(d()-.5)*.2),v.scale.setScalar(U(z)),v.updateMatrix(),b.setMatrixAt(C,v.matrix),b.setColorAt(C,T.setHSL(.37+d()*.03,.34+d()*.1,.15+d()*.08))}),b.castShadow=b.receiveShadow=!0,t.g.add(b);let w=[14262436,15723750,13214812,12896460,12088188];for(let F=0;F<44;F++){let C=44+d()*138,z=F*2.4,V=u(C)*.93,G=2.7+d()*1.1;Qt(t.e(Math.cos(z)*V,C-3,Math.sin(z)*V,G,G,G,e.bauble,12),w[F%w.length])}let y=[];for(let F=0;F<10;F++){let C=Math.PI/2+F*Math.PI/5,z=F%2?4:10;y.push([Math.cos(C)*z,209+Math.sin(C)*z])}t.front(y,-1,1,e.starSilver,.5);let M=[[],[],[],[],[]];for(let F=0;F<120;F++){let C=40+d()*152,z=F*2.39996,V=u(C)*(.9+d()*.08);M[F%5].push([Math.cos(z)*V,C,Math.sin(z)*V])}let P=new oe;[16761963,16766348,16747100,9425151,16761963].forEach((F,C)=>{let z=lt(1118481,.4,0,{emissive:new Ft(F),emissiveIntensity:1.2}),V=new mi(new Wn(.72,1),z,M[C].length);M[C].forEach(([G,ct,X],st)=>V.setMatrixAt(st,P.makeTranslation(U(G),U(ct),U(X)))),t.g.add(V),n._twinkle.push({mat:z,phase:C*1.3})});let R=new Di(16758605,1,110,0);R.position.set(0,U(120),0),t.g.add(R);let I=new Se,O=new ce(new Mi(c,c,U(210),10),new ai({visible:!1}));O.position.y=U(105),I.add(O),t.g.add(I),n._tree={group:I,pl:R}}function Ld(n,t,e){let i=e?132:68,s=i/2,r=70,o=4;for(let h of[-1,1]){let f=h<0?-s:s-5,d=f+5;n.b(f,o,d,o+r,0,3,t.alu),n.b(f,o+r-4,d,o+r,3,58,t.alu),n.b(f,o,d,o+4,3,58,t.alu),n.b(f,o,d,o+r,58,61.5,t.alu)}for(let h of[o+5,o+r-8])n.b(-s+5,h,s-5,h+3,26,31,t.alu);n.b(-s+5,o+5,s-5,o+r-5,29,31,t.alu),n.b(-s+5,o,s-5,o+3,62,66,t.alu),n.b(-s+5,o,s-5,o+3,31,35,t.alu);let a=e?2:1,l=e?5:3;for(let h=0;h<l;h++){let f=-s+5+(i-14)*h/(l-1);n.b(f,o,f+4,o+3,31,64,t.alu)}let c=(i-11)/a;for(let h=0;h<a;h++){let f=-s+5.5+h*c;n.soft(f+.3,o+6,f+c-.3,o+r-2,31,43,3,t.lyra),n.sub(f+c/2,o+11,0,43,-.2).soft(-c/2+.6,-7,c/2-.6,7,-1,36,5.5,t.lyra)}}function _v(n,t){let e=Math.min(n.W,92)/2,i=50,s=Math.max(0,(n.D-i)/2);for(let r of[-e,e-5])n.b(r,s,r+5,s+i,0,3,t.alu),n.b(r,s,r+5,s+4,3,36,t.alu),n.b(r,s+i-4,r+5,s+i,3,36,t.alu);n.b(-e,s,e,s+i,35,38.5,t.alu),n.b(-e+1.5,s+1.5,e-1.5,s+i-1.5,38.5,39.3,t.frosted)}function Nd(n,t){n.sheet((e,i)=>[(e-.5)*45,45-1.6*Math.sin(i*Math.PI)-1.2*Math.sin(e*Math.PI),-20+42*i],8,8,45,42,t.sling),n.sheet((e,i)=>[(e-.5)*45,52+40*i,-20-9*i-1.5*Math.sin(e*Math.PI)],8,8,45,40,t.sling);for(let e of[-1,1]){let i=e*23.4;n.rod([i,1,24],[i,45,-18],1.1,t.chairGrey),n.rod([i,45,-18],[i,94,-30],1.1,t.chairGrey),n.rod([i-e*2,1,-24],[i-e*2,45,22],1.1,t.chairGrey),n.rod([i,45,-20],[i,45,22],1.1,t.chairGrey),n.soft(i-1.7,-20,i+1.7,14,63,65.4,1,t.chairGrey),n.rod([i,45,10],[i,63,10],.9,t.chairGrey)}for(let[e,i]of[[1,24],[1,-24],[94,-30],[45,22]])n.rod([-23.4,e,i],[23.4,e,i],1,t.chairGrey)}function xv(n,t){let e=n.W/2,i=n.D;for(let s=0;s<4;s++)n.b(-e+.6+s*(n.W-1)/4,.8,-e+(s+1)*(n.W-1)/4+.2,i-.8,73.4,75.4,t.ceramicTop);n.b(-e,0,e,i,71.5,73.6,t.brown),n.b(-e+2,2,e-2,i-2,63,71.5,t.brown);for(let s of[-e,e-8])for(let r of[0,i-8])n.b(s,r,s+8,r+8,0,72,t.brown);for(let s of[-e*.45,e*.42])Nd(n.sub(s,-13,0),t),Nd(n.sub(s+4,i+13,Math.PI),t)}function vv(n,t){let e=Math.min(n.W,44)/2,i=n.D;n.b(-e,0,e,i,6,98,t.black),n.b(-e-.4,-.2,e+.4,i+.6,98,99.6,t.black),n.b(-e+1,i,e-1,i+.9,8,96.5,t.black),n.p(-e+.6,i+.05,e-.6,i+.2,7.4,97,t.groove),n.c(e-4,i+1.4,.9,.9,52,56,t.satin,10);for(let s of[-e+1.5,e-1.5])for(let r of[2,i-2])n.p(s-1.2,r-1.2,s+1.2,r+1.2,0,6,t.black)}function yv(n,t){n.b(-40,3,40,33,6,62,t.ivory),n.b(-40-.5,2.5,40+.5,30+3.5,62,64,t.ivory);for(let r=0;r<5;r++)n.b(-35,6+r*5.4,35,8+r*5.4,62+1.6,62+2.8,t.ivory);n.disc(-9,34,33,25,.5,t.groove,40);for(let r=1;r<=7;r++)n.add(new Xi(U(r*3.5),U(.28),5,40),t.ivory,-9,34,34);for(let r=0;r<8;r++){let o=r/8*Math.PI;n.rod([-9-Math.cos(o)*25,34-Math.sin(o)*25,30+4.1],[-9+Math.cos(o)*25,34+Math.sin(o)*25,30+4.1],.3,t.ivory,5)}n.disc(-9,34,30+3.6,4.5,1,t.ivory);for(let r=0;r<12;r++)n.p(20,33,37,30+3.3,14+r*3.6,15.6+r*3.6,t.groove);for(let r of[-30,26])n.b(r,4,r+5,32,0,6,t.black)}function bv(n,t){for(let[e,i,s]of[[-24,.16,92],[22,-.1,84]]){let r=n.sub(e,17,i,0,-.07);r.b(-16,-13,-13.5,13,0,s,t.plastic),r.b(13.5,-13,16,13,0,s,t.plastic),r.b(-16,-14,16,-11.5,0,s,t.plastic),r.b(-14,-12,14,12,0,6,t.plastic),r.b(-15.5,13,15.5,15,1,s-6,t.alu);for(let o of[-1,1])r.b(o*14.8-2,-13.5,o*14.8+2,-9,s,s+5,t.plastic)}}function Sv(n,t){let e=n.W/2,i=n.D;n.b(-e,0,e,i,2,40,t.rattan),n.b(-e-1,-.3,e+1,i+1,40,45,t.plasticGrey),n.b(-e+8,3,-e+46,9,45,49,t.insert);let s=n.sub(e+20,22);s.soft(-12,-10,12,14,0,13,3,t.plastic),s.soft(-7,-6,7,6,13,52,4,t.plastic),s.c(0,5,5.5,5.5,24,46,t.glassBlack,20),s.c(0,0,2,2,52,92,t.vacBlue,16),s.tube([[0,92,0],[0,100,-4],[0,110,-3],[0,113,5],[0,106,9],[0,98,3]],1.8,t.plastic,!0,26,10)}var Mv={letto:(n,t,e)=>Yx(t,e),comodino:(n,t,e,i,s)=>Zx(t,e,n._geo.furniture.filter(r=>r.kind==="comodino").some(r=>r.rect[0]<s.rect[0]-40)),armadio:(n,t,e)=>$x(t,e),cassettiera_tv:(n,t,e,i)=>Jx(t,e,i),libreria:(n,t,e)=>Kx(t,e),panca:(n,t,e)=>jx(t,e),scarpiera:(n,t,e,i,s)=>Qx(n,t,e,s),porta_ingresso:(n,t,e,i,s)=>tv(n,t,e,s),scrivania:(n,t,e,i,s)=>iv(n,t,e,s),mobiletto:(n,t,e,i,s)=>nv(n,t,e,s,i),wc:(n,t,e,i,s)=>sv(n,t,e,s),bidet:(n,t,e,i,s)=>rv(n,t,e,s),mobile_tv:(n,t,e,i,s)=>ov(n,t,e,i,s),clima:(n,t,e,i,s)=>av(n,t,e,s),divano_l:(n,t,e)=>lv(t,e),tavolo:(n,t,e)=>cv(t,e),cucina:(n,t,e,i,s)=>hv(n,t,e,s),lavabo:(n,t,e,i,s)=>uv(n,t,e,s),colonna_bagno:(n,t,e,i,s)=>dv(n,t,e,s),doccia:(n,t,e,i,s)=>fv(n,t,e,s),lavatrice:(n,t,e)=>pv(t,e),pilastro:(n,t,e,i,s)=>mv(n,t,e,s),albero:(n,t,e,i,s)=>gv(n,t,e,i,s),divano_lyra:(n,t,e)=>Ld(t,e,!0),poltrona_lyra:(n,t,e)=>Ld(t,e,!1),tavolino_lyra:(n,t,e)=>_v(t,e),tavolo_terrazzo:(n,t,e)=>xv(t,e),armadietto_nero:(n,t,e)=>vv(t,e),condizionatore:(n,t,e)=>yv(t,e),fioriera:(n,t,e)=>bv(t,e),cassapanca:(n,t,e)=>Sv(t,e)};function Hd(n,t,e){let i=Mv[t.kind];if(!i)return new Se;let s=qx(t,e,!["divano_l","tavolo","albero"].includes(t.kind));if(i(n,s,n._M,e,t),!s.world)return s.g;let r=new Se;return r.add(s.g,...s.world),r}var Vd=(n,t)=>{let e=n.attributes.position,i=n.attributes.uv;for(let s=0;s<e.count;s++)i.setXY(s,e.getX(s)/(2*t)+.5,e.getZ(s)/(2*t)+.5);return n.userData.wuv=!0,n},Pl=(n,t)=>Vd(new Rr(n.map(([e,i])=>new nt(Math.max(U(e),.001),U(i))),48),U(t)),Il=(n,t,e,i=2)=>{let s=[];for(let r=0;r<=14;r++){let o=r/14*Math.PI/2;s.push([n*Math.pow(Math.sin(o),2/i),-t*Math.pow(Math.cos(o),2/i)])}for(let r=1;r<=8;r++){let o=r/8*Math.PI/2;s.push([n*Math.pow(Math.cos(o),2/i),e*Math.pow(Math.sin(o),2/i)])}return s},wv=()=>oi((n,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,t,t),n.fillStyle="#b9bcbd";for(let e=0;e<4;e++){let i=t*(.2+e*.2);n.beginPath(),n.moveTo(i-3,0),n.bezierCurveTo(i+t*.05,t*.35,i-t*.03,t*.6,i-t*.035,t),n.lineTo(i+t*.045,t),n.bezierCurveTo(i+t*.05,t*.65,i+t*.07,t*.4,i+3,0),n.fill()}}),Tv=()=>oi((n,t)=>{n.fillStyle="#eef6f1",n.fillRect(0,0,t,t),n.strokeStyle="#93a79d",n.lineWidth=4;let e=(i,s,r,o,a)=>{n.save(),n.translate(i,s),n.rotate(r),n.fillStyle="rgba(205,224,214,.85)",n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(o*.5,-a,o,0),n.quadraticCurveTo(o*.5,a,0,0),n.fill(),n.stroke(),n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.lineTo(o,0);for(let l=1;l<8;l++){let c=l/8*o,h=a*.42*Math.sin(l/8*Math.PI);n.moveTo(c,0),n.lineTo(c+o*.07,-h),n.moveTo(c,0),n.lineTo(c+o*.07,h)}n.stroke(),n.lineWidth=4,n.restore()};e(t*.08,t*.9,-.75,t*1.05,t*.34),e(t*.95,t*.98,-2.2,t*.7,t*.24),e(t*.05,t*.1,.3,t*.72,t*.2)}),Gd={cupola(n,t,e){for(let i=0;i<3;i++){let s=i/3*Math.PI*2+.6,r=Math.cos(s),o=Math.sin(s);n.tube([[r*19,e+3,o*19],[r*21.2,e+.5,o*21.2],[r*19.6,e-2.6,o*19.6],[r*17.6,e-2.8,o*17.6]],.45,t.chrome,!0,12,6)}return n.c(0,0,13,13,e+3,e+5,t.white,32),{R:20,geo:Pl(Il(20,9,3),20),tint:15987953}},onde(n,t,e){let i=new Xi(U(19.4),U(.35),6,56);i.rotateX(Math.PI/2),n.add(i,t.chrome,0,e,0);for(let s of[-1,1])n.soft(s*19-2.2,-3,s*19+2.2,3,e-1.6,e+1.6,1,t.chrome),n.disc(s*17.6,e-1.8,-.8,.9,1.6,t.chrome,12);return n.c(0,0,13,13,e+3,e+5,t.white,32),{R:19.4,geo:Pl(Il(19.4,5.5,3),19.4),map:wv(),tint:16777215}},foglia(n,t,e){let s=new Wi(U(38),U(38),20,20);s.rotateX(Math.PI/2);let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)/U(19),l=r.getZ(o)/U(19);r.setY(o,U(-7+4.2*a*a+4.2*l*l))}s.computeVertexNormals();for(let[o,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.c(o*15,a*15,.8,.8,e-2.4,e+1,t.black,10);return n.c(0,0,13,13,e+2,e+4.5,t.white,32),{R:19,geo:Vd(s,U(19)),map:Tv(),tint:15397870}},globo(n,t,e){return n.c(0,0,11,11,e+6.4,e+8,t.white,32),{R:24,geo:Pl(Il(24,8,7,2.3),24),tint:16053231}},sospensione(n,t,e){n.c(0,0,5,5,256,259.5,t.satin,24),n.rod([0,256,0],[0,e+4,0],.3,t.insert,6);let i=[];for(let s=0;s<=44;s++){let r=s/44*Math.PI*6;i.push([Math.cos(r)*(3.4+.5*Math.sin(s)),248+4.5*Math.sin(r),1.2*Math.sin(s*.7)])}return n.tube(i,.28,t.insert,!0,90,5),n.c(0,0,2.4,2.4,e+4,e+6.5,t.satin,20),{R:22,geo:Pl(Il(22,5,5,3.4),22),tint:16184817}}};function kd(n,t,e,i){let s=new Ui,r=(Gd[n]||Gd.cupola)(s,t,e),o=r.map||null;s.add(r.geo,lt(r.tint,.28,0,{side:Ve,map:o}),0,e,0);let a=r.geo.clone();a.userData.wuv=!0,a.scale(1.008,1.008,1.008);let l=a.attributes.position.count;a.setAttribute("color",new Xe(new Float32Array(l*3),3));let c=s.add(a,new ai({vertexColors:!0,map:o,blending:$n,transparent:!0,depthWrite:!1,side:Ve}),0,e,0,!1);c.receiveShadow=!1,c.visible=!1,c.userData.keep=!0;let h=U(r.R),f=new Float32Array(l*i),d=a.attributes.position;for(let m=0;m<l;m++){let _=0;for(let g=0;g<i;g++){let p=g/i*Math.PI*2+.4,x=i>1?h*.5:0,b=Math.hypot(d.getX(m)-Math.cos(p)*x,d.getZ(m)-Math.sin(p)*x)/h;_+=f[m*i+g]=Math.exp(-b*b*2.6)}for(let g=0;g<i;g++)f[m*i+g]/=_}let u=m=>{let _=a.attributes.color;if(c.visible=m.some(g=>g.k>0),!!c.visible){for(let g=0;g<l;g++){let p=0,x=0,b=0;for(let v=0;v<i;v++){let T=f[g*i+v]*m[v].k;p+=m[v].color.r*T,x+=m[v].color.g*T,b+=m[v].color.b*T}_.setXYZ(g,p,x,b)}_.needsUpdate=!0}};return{group:s.g,glow:c,R:r.R,accendi:u}}function lh(n,t,e,i,s){let r=new Se,o=Math.hypot(t[0]-n[0],t[1]-n[1])/U(1),a=p=>[n[0]+(t[0]-n[0])*p,n[1]+(t[1]-n[1])*p],l=p=>e-7*Math.sin(p%95/95*Math.PI),c=hi(71),h=[],f=[];for(let p=4;p<o;p+=9){let x=[16,34,24,46][Math.round(p/9)%4]+c()*5,[b,v]=a(p/o),T=l(p);h.push([b,T-x/2,v,x]);for(let w=0;w<=x;w+=8)f.push([b+(c()-.5)*.6,T-w,v+(c()-.5)*.6])}let d=new oe,u=new mi(new Re(.16,1,.16),s,h.length);h.forEach(([p,x,b,v],T)=>u.setMatrixAt(T,d.makeScale(1,U(v),1).setPosition(p,U(x),b)));let m=new mi(new Wn(.75,0),i,f.length);f.forEach(([p,x,b],v)=>m.setMatrixAt(v,d.makeTranslation(p,U(x),b))),r.add(u,m);let _=[];for(let p=0;p<=o;p+=12){let[x,b]=a(p/o);_.push(new L(x,U(l(p)),b))}let g=new wn(new cn(_),_.length*2,.22,5);return g.userData.wuv=!0,r.add(new ce(g,s)),r.userData.keep=!0,r}var Wd={rainy:{pioggia:.6,sole:.6,testo:"piove"},pouring:{pioggia:1,sole:.45,testo:"piove forte"},"lightning-rainy":{pioggia:.9,sole:.45,testo:"temporale"},lightning:{sole:.6,testo:"temporale"},hail:{pioggia:.7,sole:.5,testo:"grandina"},snowy:{neve:1,sole:.75,testo:"nevica"},"snowy-rainy":{pioggia:.35,neve:.6,sole:.6,testo:"nevischio"},fog:{sole:.65,testo:"nebbia"},cloudy:{sole:.82}},Fi=8,Dl=class{constructor(t,{bounds:e,stanze:i,terrazzo:s,dentro:r,centro:o,raggio:a}){this.canvas=t,this.ctx=t.getContext("2d"),this.centro=o,this.raggio=a,this.pioggia=0,this.neve=0,this.fermo=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;let[l,c,h,f]=e,d=U(170);this.gx=l-d,this.gz=c-d,this.nx=Math.ceil((h+2*d)/Fi),this.nz=Math.ceil((f+2*d)/Fi),this.casa=new Uint8Array(this.nx*this.nz);for(let p=0;p<this.nz;p++)for(let x=0;x<this.nx;x++){let b=this.gx+(x+.5)*Fi,v=this.gz+(p+.5)*Fi;i.some(T=>r(b,v,T))&&(this.casa[p*this.nx+x]=1)}this.gocce=[];for(let p=0;this.gocce.length<620&&p<6e3;p++){let x=this.gx+Math.random()*this.nx*Fi,b=this.gz+Math.random()*this.nz*Fi;if(this._casa(x,b)||this._casa(x+6,b)||this._casa(x-6,b))continue;let v=Math.max(l-x,x-l-h,c-b,b-c-f,0)/d;Math.random()<v*.8||this.gocce.push({x,z:b,via:v,fase:Math.random(),v:.8+Math.random()*.4,r:Math.random(),terra:r(x,b,s),min:-1e9})}let u=s.map(p=>p[0]),m=s.map(p=>p[1]),_=Math.min(...u),g=Math.min(...m);for(let p=0;p<260;p++){let x=_+4+Math.random()*(Math.max(...u)-_-8),b=g+4+Math.random()*(Math.max(...m)-g-8);this.gocce.push({x,z:b,via:0,fase:Math.random(),v:.8+Math.random()*.4,r:Math.random(),terra:!0,min:-1e9})}for(let p=this.gocce.length-1;p>0;p--){let x=Math.floor(Math.random()*(p+1));[this.gocce[p],this.gocce[x]]=[this.gocce[x],this.gocce[p]]}}_casa(t,e){let i=Math.floor((t-this.gx)/Fi),s=Math.floor((e-this.gz)/Fi);return i>=0&&s>=0&&i<this.nx&&s<this.nz&&this.casa[s*this.nx+i]===1}_copertura(t){let{x:e,y:i,z:s}=t.position,r=e-this.centro.x,o=s-this.centro.z,a=Math.hypot(r,o)||1,l=Math.hypot(this.nx,this.nz)*Fi;for(let c of this.gocce){c.min=-1e9;let h=e-c.x,f=s-c.z,d=Math.hypot(h,f)||1;for(let u=Fi;u<Math.min(d,l);u+=Fi){let m=u/d,_=c.x+h*m,g=c.z+f*m;if(!this._casa(_,g))continue;let p=((_-this.centro.x)*r+(g-this.centro.z)*o)/a/this.raggio,x=Math.min(1,Math.max(0,(p+.42)/.37)),b=U(260-185*x*x*(3-2*x));c.min=(b-m*i)/(1-m);break}}}get attivo(){return!this.fermo&&(this.pioggia>.01||this.neve>.01)}disegna(t,e,i,s){let r=this.ctx,o=this.canvas;if(!this.attivo){this.pieno&&(r.clearRect(0,0,o.width,o.height),this.pieno=!1);return}let a=Math.min(window.devicePixelRatio||1,1.5),l=Math.round(i*a),c=Math.round(s*a);(o.width!==l||o.height!==c)&&(o.width=l,o.height=c),r.clearRect(0,0,l,c),this.pieno=!0;let h=e.projectionMatrix.clone().multiply(e.matrixWorldInverse).elements,f=`${h[0].toFixed(4)},${h[5].toFixed(4)},${h[12].toFixed(1)},${h[13].toFixed(1)},${h[8].toFixed(4)}`;f!==this.firma&&(this.firma=f,this._copertura(e));let d=(_,g,p)=>{let x=h[3]*_+h[7]*g+h[11]*p+h[15];return x<=0?null:[((h[0]*_+h[4]*g+h[8]*p+h[12])/x*.5+.5)*l,(.5-(h[1]*_+h[5]*g+h[9]*p+h[13])/x*.5)*c,e.projectionMatrix.elements[5]/x*c/2]},u=t/1e3,m=U(400);if(r.lineCap="round",this.pioggia>.01){let _=[new Path2D,new Path2D,new Path2D],g=[new Path2D,new Path2D],p=Math.round(this.gocce.length*Math.min(1,.25+.75*this.pioggia)),x=U(780),b=.05,v=1;for(let T=0;T<p;T++){let w=this.gocce[T],y=m*1.16,M=m-(w.fase*y+u*x*w.v)%y;if(M<0){if(!w.terra||w.min>0)continue;let C=d(w.x,0,w.z),z=-M/(m*.16);if(C){let V=U(2+9*z)*C[2];g[z<.5?0:1].moveTo(C[0]+V,C[1]),g[z<.5?0:1].ellipse(C[0],C[1],V,V*.62,0,0,7)}continue}if(M<w.min)continue;let P=M+U(24+20*w.r),R=d(w.x+M*b,M,w.z),I=d(w.x+P*b,P,w.z);if(!R||!I)continue;v=R[2];let O=w.via>.35||M>m*.8||!w.terra&&M<U(45),F=_[O?0:w.r<.55?1:2];F.moveTo(R[0],R[1]),F.lineTo(I[0],I[1])}r.lineWidth=Math.min(2.2,Math.max(1,U(1.3)*v))*Math.min(a,1.3),[.14,.3,.48].forEach((T,w)=>{r.strokeStyle=`rgba(190,212,235,${T*Math.min(1,this.pioggia*2)})`,r.stroke(_[w])}),r.lineWidth=a,[.5,.2].forEach((T,w)=>{r.strokeStyle=`rgba(200,220,240,${T*Math.min(1,this.pioggia*2)})`,r.stroke(g[w])})}if(this.neve>.01){let _=[new Path2D,new Path2D],g=Math.round(this.gocce.length*this.neve*.9),p=U(75);for(let x=this.gocce.length-g;x<this.gocce.length;x++){let b=this.gocce[x],v=m-(b.fase*m+u*p*b.v)%m;if(v<b.min)continue;let T=d(b.x+Math.sin(u*.9+b.fase*40)*U(9),v,b.z+Math.cos(u*.7+b.r*40)*U(9));if(!T)continue;let w=Math.min(4.5,Math.max(.9,U(1.5+1.6*b.r)*T[2]*.75))*Math.min(a,1.3),y=_[b.via>.35||v>m*.85||!b.terra&&v<U(45)?0:1];y.moveTo(T[0]+w,T[1]),y.arc(T[0],T[1],w,0,7)}[.32,.8].forEach((x,b)=>{r.fillStyle=`rgba(240,245,252,${x*Math.min(1,this.neve*1.5)})`,r.fill(_[b])})}}};var Ev="1.9.1",Js=[[-12,.3,10467071,.4,12109032,.2,16777215,.08],[-5,0,9413887,.46,8360672,.17,14212351,.1],[0,.55,16742972,.5,11117276,.16,16769744,.14],[6,1.35,16754268,.48,13880294,.15,16773344,.18],[18,1.6,16768948,.5,14674175,.16,16777215,.22],[35,1.7,16774370,.52,15002879,.17,16777215,.23]].map(([n,...t])=>({alt:n,v:t.map((e,i)=>[1,3,5].includes(i)?new Ft(e):e)}));function Av(n){let t=Math.max(1,Js.findIndex(r=>r.alt>=n)),[e,i]=n>=Js.at(-1).alt?[Js.at(-1),Js.at(-1)]:[Js[t-1],Js[t]],s=e===i?0:Math.min(1,Math.max(0,(n-e.alt)/(i.alt-e.alt)));return e.v.map((r,o)=>r.isColor?r.clone().lerp(i.v[o],s):r+(i.v[o]-r)*s)}var Rv=["Netflix","Prime Video","YouTube","Disney+","NOW","Jellyfin","RaiPlay","Canali TV"],Xd=[2500,3e3,3700,4700,6500],qd=[[255,138,40],[255,70,50],[255,80,160],[165,80,255],[70,110,255],[40,200,255],[50,225,140]],Cv=["Arancio","Rosso","Rosa","Viola","Blu","Azzurro","Verde"],Yd=n=>.2126*n.r+.7152*n.g+.0722*n.b>.27?"#1b1409":"#fff",Zd=([n,t,e])=>new Ft(n/255,t/255,e/255).getHSL({h:0,s:0,l:0},Hn);function xo(n,t,e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,a]=e[s],[l,c]=e[r];a>t!=c>t&&n<(l-o)*(t-a)/(c-a)+o&&(i=!i)}return i}var $d=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Jd(n){let t=n/100,e,i,s;t<=66?(e=255,i=99.47*Math.log(t)-161.12,s=t<=19?0:138.52*Math.log(t-10)-305.04):(e=329.7*Math.pow(t-60,-.1332),i=288.12*Math.pow(t-60,-.0755),s=255);let r=o=>Math.min(255,Math.max(0,o))/255;return new Ft().setRGB(r(e),r(i),r(s),Pe)}function Ks(n={}){return Array.isArray(n.rgb_color)?new Ft().setRGB(...n.rgb_color.map(t=>t/255),Pe):n.color_temp_kelvin?Jd(n.color_temp_kelvin):new Ft().setRGB(1,.85,.66,Pe)}var Pv=`
  :host { display: block; }
  ha-card {
    display: block;
    position: relative; overflow: hidden; height: var(--casa3d-h, 70vh); min-height: 320px;
    border: none; border-radius: 24px; box-shadow: none;
    background: radial-gradient(ellipse 49% 44% at 50% 52%, rgba(255,190,130,.075) 0%, rgba(255,190,130,0) 100%);
  }
  canvas { display: block; width: 100%; height: 100%; touch-action: none; outline: none; }
  canvas.meteo { position: absolute; inset: 0; pointer-events: none; }
  .hud { position: absolute; top: 18px; left: 22px; pointer-events: none; color: #fff; }
  .hud .t { font-size: 22px; font-weight: 600; letter-spacing: .3px; }
  .hud .s { margin-top: 2px; font-size: 14px; color: rgba(255,255,255,.6); }
  .btns { position: absolute; top: 14px; right: 14px; display: flex; gap: 8px; }
  .btns button {
    width: 42px; height: 42px; border-radius: 50%; border: none; cursor: pointer; display: grid; place-items: center;
    background: rgba(24,20,17,.62); color: rgba(255,255,255,.85); backdrop-filter: blur(8px);
  }
  .btns button:hover { background: rgba(58,48,40,.8); }
  .hs {
    position: absolute; left: 0; top: 0; display: flex; flex-direction: column; align-items: center; gap: 6px;
    pointer-events: none; will-change: transform; --c: rgb(255,183,77);
  }
  .hs .dot {
    pointer-events: auto; cursor: pointer; width: 42px; height: 42px; border-radius: 50%;
    display: grid; place-items: center; color: rgba(255,255,255,.82);
    background: rgba(22,18,15,.66); backdrop-filter: blur(6px);
    border: 1.5px solid rgba(255,255,255,.26); box-shadow: 0 2px 10px rgba(0,0,0,.35);
    transition: background .3s, box-shadow .3s, border-color .3s, transform .15s;
    -webkit-tap-highlight-color: transparent; user-select: none;
  }
  .hs .dot:active { transform: scale(.92); }
  .hs.on .dot {
    color: #fff; border-color: var(--c);
    background: color-mix(in srgb, var(--c) 38%, rgba(22,18,15,.7));
    box-shadow: 0 0 22px 4px color-mix(in srgb, var(--c) 70%, transparent), 0 0 0 7px color-mix(in srgb, var(--c) 22%, transparent);
  }
  .hs.na .dot { opacity: .45; }
  .hs .lab {
    font-size: 12px; line-height: 1; padding: 4px 9px; border-radius: 10px; white-space: nowrap;
    background: rgba(22,18,15,.86); color: #fff;
    opacity: 0; transform: translateY(-4px); transition: opacity .2s, transform .2s;
  }
  .hs .lab span { opacity: .7; margin-left: 5px; }
  /* solo icone: il nome compare al tocco (o passandoci sopra col mouse) */
  .hs.nome { z-index: 2; }
  .hs.nome .lab, .etichette .hs .lab { opacity: 1; transform: none; }
  @media (hover: hover) { .hs:hover { z-index: 2; } .hs:hover .lab { opacity: 1; transform: none; } }
  .scenes {
    position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); display: flex; gap: 4px;
    padding: 5px; border-radius: 24px; background: rgba(24,20,17,.62); backdrop-filter: blur(10px);
    max-width: calc(100% - 28px); overflow-x: auto; scrollbar-width: none;
  }
  .scenes button {
    display: flex; align-items: center; gap: 7px; height: 40px; padding: 0 15px; border: none; border-radius: 20px;
    background: transparent; color: rgba(255,255,255,.85); font: 500 14px/1 var(--paper-font-body1_-_font-family, inherit);
    cursor: pointer; white-space: nowrap; transition: background .25s, color .25s; -webkit-tap-highlight-color: transparent;
  }
  .scenes button:hover { background: rgba(255,255,255,.08); }
  .scenes button.armed { background: rgba(255,167,38,.38); color: #fff; }
  .scenes button.done { background: rgba(79,195,247,.38); color: #fff; }
  .scenes ha-icon { --mdc-icon-size: 20px; }
  .scenes button.colore { padding-left: 7px; }
  .scenes .palla { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; color: rgba(20,14,8,.82);
    background: radial-gradient(circle at 34% 28%, color-mix(in srgb, var(--s) 55%, #fff), var(--s) 68%); box-shadow: 0 0 12px -3px var(--s); }
  .scenes .palla ha-icon { --mdc-icon-size: 17px; }
  .hs.robot .dot { width: 36px; height: 36px; border-color: rgba(255,255,255,.4); box-shadow: none; }
  .hs.robot.attivo .dot { border-color: var(--c); color: #fff; background: color-mix(in srgb, var(--c) 42%, rgba(22,18,15,.75)); box-shadow: 0 0 16px 2px color-mix(in srgb, var(--c) 60%, transparent); }
  .hs.mini .dot { width: 32px; height: 32px; border: 1.5px solid rgba(255,255,255,.32); box-shadow: none; --mdc-icon-size: 18px; }
  .hs.mini.on .dot { border-color: var(--c); box-shadow: 0 0 14px 2px color-mix(in srgb, var(--c) 60%, transparent); }
  .hs.mini.wait .dot { animation: attesa 1s ease-in-out infinite alternate; }
  @keyframes attesa { to { border-color: #fff; box-shadow: 0 0 16px 3px rgba(255,255,255,.45); } }
  .toast {
    position: absolute; left: 50%; bottom: 74px; transform: translateX(-50%); z-index: 4; padding: 9px 16px; border-radius: 18px;
    background: rgba(24,20,17,.88); color: #fff; font: 500 14px/1.3 var(--paper-font-body1_-_font-family, inherit);
    pointer-events: none; opacity: 0; transition: opacity .25s; text-align: center; max-width: 80%;
  }
  .toast.su { opacity: 1; }
  .lampop.tv { width: 268px; }
  .lampop .riga { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .lampop .riga input[type=range] { margin: 0; flex: 1; min-width: 0; }
  .lampop .riga button { flex: none; width: 38px; height: 38px; border: none; border-radius: 50%; cursor: pointer; color: #fff;
    background: rgba(255,255,255,.12); display: grid; place-items: center; --mdc-icon-size: 20px; }
  .lampop .riga.centro { justify-content: center; gap: 14px; }
  .lampop .riga button.on { background: #ffb74d; color: #1b1409; }
  .lampop .app { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-bottom: 10px; }
  .lampop .app button { border: none; border-radius: 12px; padding: 9px 6px; cursor: pointer; color: #fff; background: rgba(255,255,255,.1);
    font: 500 13px/1.1 inherit; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .lampop .app button.on { background: #ffb74d; color: #1b1409; }
  .lampop select { width: 100%; padding: 9px 10px; border: none; border-radius: 12px; color: #fff; background: rgba(255,255,255,.1); font: inherit; }
  .lampop select option { color: #111; }
  .lampop.tv.spenta .riga, .lampop.tv.spenta .app, .lampop.tv.spenta select { opacity: .35; pointer-events: none; }
  .lampop .det { display: block; margin: 10px auto 0; border: none; background: none; color: rgba(255,255,255,.6); cursor: pointer; font: inherit; }
  .lampop .azioni { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .lampop .azioni button { border: none; border-radius: 14px; padding: 10px 12px; cursor: pointer; color: #fff; background: rgba(255,255,255,.12); font: inherit; }
  .lampop {
    position: absolute; left: 0; top: 0; z-index: 3; min-width: 210px; padding: 12px 14px 14px;
    border-radius: 18px; background: rgba(24,20,17,.84); backdrop-filter: blur(12px); color: #fff;
    box-shadow: 0 10px 30px rgba(0,0,0,.45); font: 14px/1.3 var(--paper-font-body1_-_font-family, inherit);
  }
  .lampop[hidden] { display: none; }
  .lampop .top { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .lampop .tit { flex: 1; font-weight: 600; }
  .lampop .x { border: none; background: none; color: rgba(255,255,255,.6); font-size: 20px; cursor: pointer; padding: 0 2px; }
  .lampop .all { border: none; border-radius: 14px; padding: 6px 12px; cursor: pointer; color: #fff;
    background: rgba(255,255,255,.12); font: inherit; }
  .lampop .all.on { background: var(--c); color: var(--t, #111); }
  .lampop input[type=range] { width: 100%; margin: 4px 0 12px; accent-color: var(--c); }
  .lampop .lum { position: relative; margin-bottom: 12px; }
  .lampop .lum input[type=range] { -webkit-appearance: none; appearance: none; display: block; height: 40px; margin: 0; border-radius: 13px; cursor: pointer;
    overflow: hidden; outline-offset: 2px; background: linear-gradient(90deg, var(--c) var(--v, 50%), rgba(255,255,255,.1) var(--v, 50%)); transition: opacity .3s; }
  .lampop .lum input::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 40px; background: transparent; border: none; }
  .lampop .lum input::-moz-range-thumb { width: 22px; height: 40px; background: transparent; border: none; }
  .lampop .lum span { position: absolute; left: 13px; top: 0; line-height: 40px; font-weight: 600; pointer-events: none; color: var(--t, #1b1409); }
  .lampop.spenta .lum input { opacity: .45; } .lampop.spenta .lum span { color: #fff; }
  .lampop.luce { width: 262px; box-sizing: border-box; }
  .lampop .tav { display: flex; justify-content: space-between; margin-bottom: 9px; }
  .lampop .tav button { width: 28px; height: 28px; padding: 0; border: none; border-radius: 50%; cursor: pointer; background: var(--s);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); transition: transform .15s, box-shadow .2s; -webkit-tap-highlight-color: transparent; }
  .lampop .tav button:active { transform: scale(.88); }
  .lampop .tav button.on { box-shadow: 0 0 0 2px #1b1613, 0 0 0 4px #fff; }
  .lampop .tav.bianchi { justify-content: flex-start; gap: 10px; }
  .lampop .bulbs:not(:empty) { margin-top: 13px; }
  .lampop .bulbs { display: flex; gap: 8px; flex-wrap: wrap; }
  .lampop .bulb { width: 38px; height: 38px; border-radius: 50%; border: 2px solid rgba(255,255,255,.25);
    background: rgba(255,255,255,.06); color: rgba(255,255,255,.75); cursor: pointer; font: 600 13px/1 inherit; }
  .lampop .bulb.on { background: var(--bc); border-color: var(--bc); color: var(--bt, #111); box-shadow: 0 0 12px var(--bc); }
  .lampop .bulb.na { opacity: .35; }
  .err { position: absolute; inset: 0; display: grid; place-items: center; color: #ff8a80; padding: 20px; text-align: center; }
  @media (max-width: 600px) {
    .hs .dot, .hs.robot .dot { width: 29px; height: 29px; --mdc-icon-size: 17px; } .hs.mini .dot { width: 25px; height: 25px; --mdc-icon-size: 15px; }
    .scenes button span { display: none; } .scenes button { padding: 0 12px; }
  }
`,ch=class extends HTMLElement{setConfig(t){this._config={height:"70vh",geometry:"/local/casa3d.json",textures:"/local/casa3d/",tv:{},...t},this._card&&this._card.style.setProperty("--casa3d-h",this._config.height)}set hass(t){this._hass=t,this._ready&&this._applyStates()}getCardSize(){return 10}static getStubConfig(){return{height:"70vh"}}connectedCallback(){if(this.shadowRoot)return this._start();this._initQueued||(this._initQueued=!0,setTimeout(()=>{this._config||this.setConfig({}),this._init()},0))}disconnectedCallback(){this._stop()}async _init(){let t=this.attachShadow({mode:"open"});t.innerHTML=`<style>${Pv}</style>
      <ha-card>
        <div class="hud"><div class="t">Casa</div><div class="s"></div></div>
        <div class="btns"><button class="reset" title="Ricentra"><ha-icon icon="mdi:crosshairs"></ha-icon></button></div>
      </ha-card>`,this._card=t.querySelector("ha-card"),this._card.style.setProperty("--casa3d-h",this._config.height),this._card.classList.toggle("etichette",this._config.labels==="sempre"),this._sub=t.querySelector(".hud .s"),t.querySelector(".reset").addEventListener("click",()=>this._resetView(!0)),this._buildScenes();let e;try{let i=await fetch(this._config.geometry,{cache:"no-cache"});if(!i.ok)throw new Error(`HTTP ${i.status}`);e=await i.json()}catch(i){this._card.insertAdjacentHTML("beforeend",`<div class="err">casa3d: geometria non trovata (${this._config.geometry}): ${i.message}</div>`);return}Rd(e.mm_per_unit||El),this._geo=e,this._build(e),this._ready=!0,this._hass&&this._applyStates(),this._start()}_build(t){let[e,i,s,r]=t.bounds;this._center=new L(e+s/2,0,i+r/2),this._radius=.5*Math.hypot(s,r);let o=this._config.quality!=="low";Id(o);let a=new fl({antialias:!o,alpha:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.shadowMap.enabled=!0,a.shadowMap.type=Zn,a.toneMapping=Jn,a.toneMappingExposure=o?.88:1.05,this._glowK=o?2.4:1,this._card.prepend(a.domElement);let l=document.createElement("canvas");l.className="meteo",a.domElement.after(l),this._renderer=a;let c=new Gn;this._scene=c;let h=new Xs(a);c.environment=h.fromScene(new xl,.04).texture,h.dispose(),c.environmentIntensity=.2;let f=new Ke(32,1,5,6e3);this._camera=f;let d=new _l(f,a.domElement);d.enableDamping=!0,d.dampingFactor=.08,d.minPolarAngle=.12,d.maxPolarAngle=1.2,d.screenSpacePanning=!0,d.target.copy(this._center),d.addEventListener("start",()=>{this._userMoved=!0,this._moving=!0}),d.addEventListener("end",()=>{this._moving=!1,this._dirty=!0}),d.addEventListener("change",()=>{let k=d.target;k.y=0,k.x=Math.min(e+s,Math.max(e,k.x)),k.z=Math.min(i+r,Math.max(i,k.z)),this._dirty=!0}),this._controls=d,this._hemi=new Ur(12374271,3813416,.5),this._amb=new zr(16777215,.2),c.add(this._hemi,this._amb);let u=new Br(16777215,.4);u.position.set(this._center.x-260,700,this._center.z+320),u.target.position.copy(this._center),u.castShadow=!0,u.shadow.mapSize.set(o?4096:2048,o?4096:2048);let m=u.shadow.camera;m.left=m.bottom=-this._radius*1.1,m.right=m.top=this._radius*1.1,m.near=100,m.far=2e3,u.shadow.bias=-4e-4,u.shadow.normalBias=.6,c.add(u,u.target),this._sun=u;let _=oh(36,7,69,"#8f8980",2);_.repeat.set(1/U(120),1/U(120));let g=oh(34,14,77,"#a69c8e",4,2);g.repeat.set(1/U(60),1/U(60));let p={floorTile:lt(16777215,.55,0,{map:_}),floorStone:lt(16777215,.85,0,{map:g}),slab:lt(1382426,1),wall:lt(15460062,.92),wallTop:lt(3422267,.9),white:lt(15657958,.6),fabric:lt(13616826,.97),fabricDark:lt(12432294,.97),cushion:lt(5197136,.97),blanket:lt(12595246,.95),pillow:lt(15855078,.95),black:lt(1843235,.5),metal:lt(10133670,.32,.7),steel:lt(12896460,.25,.85),stoneTop:lt(3420719,.35),ceramic:lt(16185076,.2),glass:lt(13625855,.05,0,{transparent:!0,opacity:.16,depthWrite:!1}),mirror:lt(13161692,.05,.9),tubChair:lt(11776170,.97,0,{side:Ve}),cloth:lt(16777215,.95,0,{map:Cd()}),mattressSide:lt(3815997,.95),mattressTop:lt(15987181,.95),rug:lt(10850182,1),deskLeg:lt(15855853,.45),bathGrey:lt(10132638,.55),bathAnthracite:lt(3816769,.5),rebecca:lt(10196880,.85),trunk:lt(5913122,.9),door:lt(15921129,.55),parapet:lt(12432809,.95),granite:lt(8025455,.5),railing:lt(3878180,.5,.4),alu:lt(15790060,.4,.2),lyra:lt(12895165,.97),ceramicTop:lt(11905696,.42),brown:lt(3878695,.5,.3),sling:lt(15921904,.8,0,{side:Ve})},x={},b=(k,tt,D,Pt,pt)=>{x[k]=x[k]||Al[k]();let{map:St,normalMap:it}=x[k];for(let Et of Pt){if(St){let At=St.clone();At.repeat.set(1/U(tt),1/U(tt)),At.needsUpdate=!0,Et.map||(Et.map=At)}let bt=it.clone();bt.repeat.set(1/U(tt),1/U(tt)),bt.needsUpdate=!0,Et.normalMap=bt,Et.normalScale=new nt(D,D),pt!=null&&(Et.roughness=pt(Et.roughness)),Et.needsUpdate=!0}};b("fabric",12,.7,[p.fabric,p.fabricDark,p.cushion,p.blanket,p.pillow,p.tubChair,p.lyra,p.mattressTop,p.mattressSide,p.sling]),b("fabric",12,.5,[p.cloth]),b("wood",90,.25,[p.trunk]),b("plaster",160,.35,[p.wall,p.parapet]),b("lacquer",60,.15,[p.white,p.bathGrey,p.door,p.deskLeg],k=>Math.min(k,.45)),b("stone",45,.3,[p.stoneTop,p.granite],k=>Math.min(k,.3)),b("brushed",40,.25,[p.steel,p.metal,p.alu]),b("rug",30,1,[p.rug]),b("concrete",80,.4,[p.rebecca]),p.floorTile.roughness=.34,p.floorStone.roughness=.7,Fd(p),this._M=p,this._val=new Map,this._pietra=p.floorStone.roughness,this._floorMats=[];let v=this._config.textures;if(v){let k=new Nr,tt=(Pt,pt,St)=>k.load(`${v}${Pt}`,it=>{it.wrapS=it.wrapT=je,it.colorSpace=Pe,it.anisotropy=8,it.repeat.set(1/U(pt),1/U(pt)),St(it),this._dirty=!0},void 0,()=>{}),D=(Pt,pt,St)=>{let it=Pt.image,Et=512,bt=document.createElement("canvas");bt.width=bt.height=Et;let At=bt.getContext("2d");At.drawImage(it,0,0,Et,Et);let A=At.getImageData(0,0,Et,Et).data,S=new Float32Array(Et*Et);for(let ot=0;ot<Et*Et;ot++)S[ot]=(A[ot*4]*.3+A[ot*4+1]*.59+A[ot*4+2]*.11)/255;let H=(ot,ht)=>S[(ht+Et)%Et*Et+(ot+Et)%Et],dt=At.createImageData(Et,Et);for(let ot=0;ot<Et;ot++)for(let ht=0;ht<Et;ht++){let Y=(H(ht+1,ot)-H(ht-1,ot))*St,Q=(H(ht,ot-1)-H(ht,ot+1))*St,ft=Math.hypot(Y,Q,1),N=(ot*Et+ht)*4;dt.data[N]=(-Y/ft*.5+.5)*255,dt.data[N+1]=(-Q/ft*.5+.5)*255,dt.data[N+2]=(1/ft*.5+.5)*255,dt.data[N+3]=255}At.putImageData(dt,0,0);let J=new Mn(bt);return J.wrapS=J.wrapT=je,J.colorSpace=vi,J.anisotropy=8,J.repeat.set(1/U(pt),1/U(pt)),J};tt("pavimento.jpg",120,Pt=>{let pt=o?D(Pt,120,4):null;for(let St of[p.floorTile,...this._floorMats])St.map=Pt,pt&&(St.normalMap=pt,St.normalScale=new nt(.6,.6)),St.needsUpdate=!0}),tt("terrazzo.jpg",60,Pt=>{p.floorStone.map=Pt,o&&(p.floorStone.normalMap=D(Pt,60,4),p.floorStone.normalScale=new nt(.7,.7)),p.floorStone.needsUpdate=!0})}let T=t.rooms.flatMap(k=>k.poly),w=Math.min(...T.map(k=>k[0]))-6,y=Math.max(...T.map(k=>k[0]))+6,M=Math.min(...T.map(k=>k[1]))-6,P=Math.max(...T.map(k=>k[1]))+6;c.add(Ue(w,M,y,P,-U(25),0,p.slab,!1)),this._rooms=[],this._floors=[];let R=(k,tt,D)=>{let Pt=new ki(k.map(([it,Et])=>new nt(it,-Et))),pt=new Pr(Pt);pt.rotateX(-Math.PI/2);let St=new ce(pt,tt);return St.position.y=D,St.receiveShadow=!0,pt.userData.wuv=!0,c.add(St),St};for(let k of t.rooms){let tt=p.floorTile.clone();tt.emissive=new Ft(0),this._floorMats.push(tt);let D=R(k.poly,tt,.4),Pt=k.poly.map(bt=>bt[0]),pt=k.poly.map(bt=>bt[1]),St=Math.hypot(Math.max(...Pt)-Math.min(...Pt),Math.max(...pt)-Math.min(...pt)),it=new Di(16767144,0,St*.95+70,0);it.position.set(k.label[0],U(215),k.label[1]),c.add(it);let Et={...k,mesh:D,mat:tt,light:it,glows:[],tv:[]};D.userData.room=Et,this._rooms.push(Et),this._floors.push(D)}for(let[k,tt,D,Pt]of t.holes)R([[k,tt],[D,tt],[D,Pt],[k,Pt]],p.floorTile,.3);let I=t.terrace.poly;R(I,p.floorStone,-U(4)),p.neve=lt(16054267,.95,0,{transparent:!0,opacity:0,depthWrite:!1}),this._neve=R(I,p.neve,-U(3.2)),c.add(Ue(Math.min(...I.map(k=>k[0])),Math.min(...I.map(k=>k[1])),Math.max(...I.map(k=>k[0])),Math.max(...I.map(k=>k[1])),-U(25),-U(7),p.slab,!1));let O=Math.min(...I.map(k=>k[0])),F=Math.max(...I.map(k=>k[0])),C=Math.min(...I.map(k=>k[1])),z=Math.max(...I.map(k=>k[1])),V=U(75),G=U(110),ct=U(18),X=[];((k,tt,D,Pt)=>{c.add(Ue(k,tt,D,Pt,-U(4),V,p.parapet)),c.add(Ue(k-1,tt-1,D+1,Pt+1,V,V+U(4),p.granite));let pt=D-k>Pt-tt,[St,it]=[(k+D)/2,(tt+Pt)/2];c.add(pt?Ue(k,it-.6,D,it+.6,G-U(4),G,p.railing):Ue(St-.6,tt,St+.6,Pt,G-U(4),G,p.railing));let Et=pt?D-k:Pt-tt,bt=Math.floor(Et/U(12));for(let At=1;At<bt;At++){let A=(pt?k:tt)+Et*At/bt;X.push(pt?[A,it]:[St,A])}})(F-ct/2,C,F+ct/2,z);let at=new Re(.8,G-V-U(4),.8),Ct=new mi(at,p.railing,X.length),Gt=new oe;X.forEach(([k,tt],D)=>Ct.setMatrixAt(D,Gt.makeTranslation(k,(V+G)/2,tt))),c.add(Ct),this._walls=[];let $=7,mt=U(260),_t=U(210),Lt=[p.wall,p.wall,p.wallTop,p.wall,p.wall,p.wall];this._wallItems=[];let vt=U(95);for(let[k,tt]of[[C,F+ct/2],[z,F-vt]]){let D=new Re(tt-O-4,1,ct);D.translate(0,.5,0),Ki(D,(O+4+tt)/2,0,k,mt);let Pt=new ce(D,[p.parapet,p.parapet,p.wallTop,p.parapet,p.parapet,p.parapet]);Pt.position.set((O+4+tt)/2,0,k),Pt.castShadow=Pt.receiveShadow=!0,c.add(Pt),this._walls.push({parts:[Pt],lintels:[],mx:Pt.position.x,mz:k,WALL_H:mt,DOOR_H:_t})}let Bt=Ue(F-vt,z-2,F+ct/2,z+2,0,mt,p.perf);c.add(Bt),this._wallItems.push({obj:Bt,x:F-vt/2,z});let ne=F-ct/2-2.5;c.add(lh([ne,C+14],[ne,z-6],108,p.ice,p.insert));let Ht=lh([O+40,z-ct/2-1.5],[ne,z-ct/2-1.5],150,p.ice,p.insert);c.add(Ht),this._wallItems.push({obj:Ht,x:(O+F)/2,z});let Z=new ce(new Re(U(40),U(120),z-C),new ai({visible:!1}));Z.position.set(ne,U(60),(C+z)/2),c.add(Z);let zt=new Di(16777215,0,U(520),0);zt.position.set(F-U(90),U(95),(C+z)/2),c.add(zt),this._ice={hit:Z,light:zt};let j=t.holes,ut=new Se,gt=(k,tt,D,Pt,pt)=>{let St=[[D,Pt]],it=[];for(let[J,ot,ht,Y]of j){let[Q,ft,N,rt]=k?[ot,Y,J,ht]:[J,ht,ot,Y];if(tt<Q-.5||tt>ft+.5)continue;let et=[];for(let[Mt,xt]of St)rt<=Mt||N>=xt?et.push([Mt,xt]):(N>Mt&&et.push([Mt,N]),rt<xt&&et.push([rt,xt]),it.push([Math.max(N,Mt),Math.min(rt,xt)]));St=et}let Et=(D+Pt)/2,bt=xo(k?Et:tt+5,k?tt+5:Et,pt.poly)?1:-1,At=Lt;pt.key==="bagno"&&(At=[...Lt],At[k?bt>0?4:5:bt>0?0:1]=p.bathWall);let A=(J,ot,ht)=>{let Y=ot-J,Q=(J+ot)/2,ft=k?new Re(Y,1,$):new Re($,1,Y);ft.translate(0,.5,0),Ki(ft,k?Q:tt,ht,k?tt:Q,mt);let N=new ce(ft,At);return pt.key==="bagno"&&!ht&&(N.userData.uv0=ft.attributes.uv.array.slice()),k?N.position.set(Q,ht,tt):N.position.set(tt,ht,Q),N.castShadow=!0,N.receiveShadow=!0,c.add(N),N},S=St.map(([J,ot])=>A(J-(J===D?$/2:0),ot+(ot===Pt?$/2:0),0)),H=it.map(([J,ot])=>A(J,ot,_t));if(pt.key!=="bagno"){let[J,ot]=bt>0?[tt+$/2,tt+$/2+U(1.2)]:[tt-$/2-U(1.2),tt-$/2];for(let[ht,Y]of St)ut.add(k?Ue(ht,J,Y,ot,0,U(7.5),p.door,!1):Ue(J,ht,ot,Y,0,U(7.5),p.door,!1))}let dt=(D+Pt)/2;this._walls.push({parts:S,lintels:H,mx:k?dt:tt,mz:k?tt:dt,WALL_H:mt,DOOR_H:_t})};for(let k of t.rooms){let tt=k.poly;for(let D=0;D<tt.length;D++){let[Pt,pt]=tt[D],[St,it]=tt[(D+1)%tt.length];pt===it?gt(!0,pt,Math.min(Pt,St),Math.max(Pt,St),k):Pt===St&&gt(!1,Pt,Math.min(pt,it),Math.max(pt,it),k)}}is([ut],c);let Dt=new Se;for(let[k,tt,D,Pt]of t.leaves){let pt=Math.hypot(D-k,Pt-tt),St=new Ui;St.g.position.set(k,0,tt),St.g.rotation.y=-Math.atan2(Pt-tt,D-k);let it=pt/U(1);St.b(0,-2,it,2,1,207,p.insert);for(let Y of[-1,1])St.disc(it-7,103,Y>0?2:-2.8,2.5,.8,p.satin),St.rod([it-7,103,Y*2.4],[it-7,103,Y*6],.8,p.satin),St.rod([it-7,103,Y*6],[it-18,103,Y*6],.8,p.satin),St.disc(it-7,93,Y>0?2:-2.6,2.2,.6,p.satin);St.p(it-.2,-.8,it+.1,.8,92,108,p.satin),Dt.add(St.g);let Et=j.find(([Y,Q,ft,N])=>k>Y-12&&k<ft+12&&tt>Q-12&&tt<N+12);if(!Et)continue;let[bt,At,A,S]=Et,H=U(3),dt=S-At>A-bt,[J,ot]=[(bt+A)/2,(At+S)/2],ht=$/2+2.6;dt?Dt.add(Ue(J-ht,At,J+ht,At+H,0,_t,p.insert),Ue(J-ht,S-H,J+ht,S,0,_t,p.insert)):Dt.add(Ue(bt,ot-ht,bt+H,ot+ht,0,_t,p.insert),Ue(A-H,ot-ht,A,ot+ht,0,_t,p.insert))}is([Dt],c);for(let[k,tt,D,Pt]of t.windows||[]){let pt=new Ui,St=208,it=(Pt-tt)/U(1),Et=it/2;pt.g.position.set((k+D)/2,0,(tt+Pt)/2),pt.g.rotation.y=-Math.PI/2,pt.b(-Et,-4,-Et+6,4,0,St,p.insert),pt.b(Et-6,-4,Et,4,0,St,p.insert),pt.b(-Et,-4,Et,4,St-6,St,p.insert),pt.b(-Et,-4,Et,4,0,5,p.insert);let bt=(it-12)/3;for(let A=0;A<3;A++){let S=-Et+6+A*bt,H=S+bt;pt.b(S,-2.5,S+5.5,3.5,5,St-6,p.insert),pt.b(H-5.5,-2.5,H,3.5,5,St-6,p.insert),pt.b(S+5.5,-2.5,H-5.5,3.5,5,11,p.insert),pt.b(S+5.5,-2.5,H-5.5,3.5,St-12,St-6,p.insert),pt.p(S+5.5,0,H-5.5,.8,11,St-12,p.winGlass),pt.p(S+5.5,-2,H-5.5,-1.2,St-24,St-12,p.satin),A!==1&&(pt.p(H-4,3.5,H-1.5,4.6,98,112,p.satin),pt.rod([H-2.7,105,6.5],[H-2.7,93,6.5],.8,p.satin),pt.rod([H-2.7,105,4],[H-2.7,105,6.5],.8,p.satin))}let At=new Se;is([pt.g],At),c.add(Ue(k,tt,D,Pt,-U(7),U(1),p.granite,!1)),At.userData.keep=!0,c.add(At),this._wallItems.push({obj:At,x:(k+D)/2,z:(tt+Pt)/2})}this._twinkle=[],this._lamps=[];let wt=[];for(let k of t.furniture){let[tt,D,Pt,pt]=k.rect,St=(tt+Pt)/2,it=(D+pt)/2,Et=this._rooms.find(At=>xo(St,it,At.poly)),bt=Hd(this,k,Et);c.add(bt),wt.push(bt)}this._buildRobot(),this._buildLamps(t),c.updateMatrixWorld(!0);let $t=new L;c.traverse(k=>{let tt=k.geometry;!k.isMesh||k.isInstancedMesh||!tt?.attributes.uv||tt.userData.wuv||(k.getWorldPosition($t),Ki(tt,$t.x,$t.y,$t.z))});for(let k of this._wallItems){let tt=new Se;c.add(tt),is([k.obj],tt),k.obj=tt}is(wt,c),this._hs=this._rooms.map(k=>{let tt=document.createElement("div");return tt.className="hs",tt.innerHTML=`<div class="dot"><ha-icon icon="${k.icon}"></ha-icon></div><div class="lab">${k.name}<span></span></div>`,this._card.appendChild(tt),tt.querySelector(".dot").setAttribute("aria-label",k.name),this._bindPress(tt.querySelector(".dot"),()=>this._toggle(k),()=>this._moreInfo(k.entity)),{el:tt,lab:tt.querySelector(".lab span"),room:k,pos:new L(k.label[0],U(70),k.label[1])}}),this._buildSmart();let Vt=new Gr,ee=k=>{let tt=a.domElement.getBoundingClientRect(),D=new nt((k.clientX-tt.left)/tt.width*2-1,-((k.clientY-tt.top)/tt.height)*2+1);if(Vt.setFromCamera(D,f),this._robot?.group.visible&&Vt.intersectObject(this._robot.group,!0).length)return"robot";let Pt=this._lamps.length?Vt.intersectObjects(this._lamps.map(it=>it.hit),!1)[0]:null;if(Pt)return{lamp:Pt.object.userData.lamp};let pt=Vt.intersectObjects(this._smart.filter(it=>it.hit).map(it=>it.hit),!1)[0];return pt?{smart:pt.object.userData.smart}:Vt.intersectObjects(this._floors,!1)[0]?.object.userData.room};this._bindPress(a.domElement,k=>{let tt=ee(k);if(this._openL||this._openT||!(this._rpop?.hidden??!0)){let D=this._openL;this._closePanels(),tt?.lamp&&tt.lamp!==D&&this._tapLamp(tt.lamp);return}if(tt?.lamp)return this._tapLamp(tt.lamp);if(tt?.smart)return this._tapSmart(tt.smart);tt==="robot"?this._openRobot(!0):tt&&this._toggle(tt)},k=>{let tt=ee(k);tt?.lamp?(this._closePanels(),this._tapLamp(tt.lamp)):tt?.smart?this._holdSmart(tt.smart):tt==="robot"?this._moreInfo(this._config.robot.vacuum):tt&&this._moreInfo(tt.entity)}),this._ro=new ResizeObserver(()=>this._resize()),this._ro.observe(this._card),this._io=new IntersectionObserver(k=>{this._visible=k[0].isIntersecting,this._visible&&(this._dirty=!0)}),this._io.observe(this._card),this._meteo=new Dl(l,{bounds:t.bounds,stanze:t.rooms.map(k=>k.poly),terrazzo:t.terrace.poly,dentro:xo,centro:this._center,raggio:this._radius}),o&&this._buildComposer(),this._resize(),this._resetView(!1)}_buildRobot(){let t=this._config.robot,e=this._geo.robot;if(!t?.vacuum||!t?.map||!e)return;let i=this._M,s=U(17.5),r=new Se,o=lt(15987697,.35),a=lt(1908772,.4),l=lt(1118481,.5,0,{emissive:new Ft(6732650),emissiveIntensity:.8});r.add(es(0,0,s,s,U(1.2),U(8.5),o,40)),r.add(es(0,0,s*1.01,s*1.01,U(3),U(5.5),a,40)),r.add(es(0,0,s*.97,s*.97,U(8.5),U(9),a,40)),r.add(es(0,s*.25,s*.3,s*.3,U(9),U(11.5),a,24));let c=es(0,s*.25,s*.31,s*.31,U(10.2),U(10.6),l,24);r.add(c);let h=es(0,s*.82,s*.08,s*.08,U(9),U(9.3),l,10);r.add(h),r.visible=!1,this._scene.add(r);let f=new Se;f.add(Ue(-U(17),-U(9),U(17),U(9),0,U(42),o)),f.add(Ue(-U(15),U(9),U(15),U(15),0,U(1.5),a,!1)),f.add(Ue(-U(5),-U(9.3),U(5),-U(9),U(30),U(32),l,!1)),f.visible=!1,this._scene.add(f);let d=g=>[e.x[0]*g.x+e.x[1]*g.y+e.x[2],e.z[0]*g.x+e.z[1]*g.y+e.z[2]],u=g=>{let p=g*Math.PI/180;return Math.atan2(e.x[0]*Math.cos(p)+e.x[1]*Math.sin(p),e.z[0]*Math.cos(p)+e.z[1]*Math.sin(p))},m=document.createElement("div");m.className="hs robot",m.innerHTML='<div class="dot"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div><div class="lab"></div>',m.style.display="none",this._card.appendChild(m),this._bindPress(m.querySelector(".dot"),()=>this._openRobot(this._rpop.hidden),()=>this._moreInfo(t.vacuum));let _=document.createElement("div");_.className="lampop",_.hidden=!0,_.innerHTML=`<div class="top"><span class="tit"></span><button class="x" aria-label="Chiudi">\xD7</button></div><div class="azioni">
      <button data-s="start">Pulisci</button><button data-s="pause">Pausa</button><button data-s="return_to_base">Alla base</button><button data-s="">Dettagli</button></div>`,_.addEventListener("pointerdown",g=>g.stopPropagation()),_.querySelector(".x").addEventListener("click",()=>this._openRobot(!1));for(let g of _.querySelectorAll(".azioni button"))g.addEventListener("click",()=>{if(this._openRobot(!1),!g.dataset.s)return this._moreInfo(t.vacuum);this._hass?.callService("vacuum",g.dataset.s,{entity_id:t.vacuum}),this._toast(`Robot: ${g.textContent.toLowerCase()}`)});this._card.appendChild(_),this._rpop=_,this._robot={group:r,dock:f,led:l,r:s,map:d,heading:u,el:m,lab:m.querySelector(".lab"),target:null,angle:0,placed:!1}}_applyRobot(t){let e=this._robot;if(!e)return;let i=this._config.robot,s=t[i.map]?.attributes||{},r=t[i.vacuum],o=s.vacuum_position,a=s.charger_position;if(a&&Number.isFinite(a.x)){let[m,_]=e.map(a),g=e.heading(a.a??0),p=e.r+U(6);e.dock.position.set(m-Math.sin(g)*p,0,_-Math.cos(g)*p),e.dock.rotation.y=g,e.dock.visible=!0}if(o&&Number.isFinite(o.x)){let[m,_]=e.map(o);e.target={x:m,z:_,a:e.heading(o.a??0)},e.placed||(e.group.position.set(m,0,_),e.group.rotation.y=e.target.a,e.placed=!0),e.group.visible=!0}else e.group.visible=!1;let l=r?.state,c={cleaning:"Pulisce",returning:"Torna alla base",paused:"In pausa",error:"Errore",idle:"Fermo",docked:"In base"},h={cleaning:6600182,returning:16757504,error:16727296,paused:16777215,idle:16777215,docked:6732650},f=new Ft(h[l]??8947848);e.led.emissive.copy(f),e.led.emissiveIntensity=l==="docked"?.6:1.4;let d=e.group.visible&&l&&l!=="docked"&&l!=="unavailable";e.el.style.display=d?"":"none",e.el.classList.toggle("attivo",d),e.el.style.setProperty("--c",f.getStyle());let u=r?.attributes?.battery_level;e.lab.textContent=[c[l]||l,u!=null?`${u}%`:null].filter(Boolean).join(" \xB7 ")}_stepRobot(t){let e=this._robot;if(!e?.target||!e.group.visible)return!1;let i=e.group,s=1-Math.exp(-t*2.5),r=e.target.x-i.position.x,o=e.target.z-i.position.z,a=e.target.a-i.rotation.y;return a=Math.atan2(Math.sin(a),Math.cos(a)),Math.abs(r)+Math.abs(o)<.05&&Math.abs(a)<.005?!1:(i.position.x+=r*s,i.position.z+=o*s,i.rotation.y+=a*Math.min(1,s*1.6),!0)}_buildLamps(t){this._lamps=[];let e=this._config.lamps||[];if(!e.length)return;let i=this._M;for(let s of e){let r=s.height??(s.style==="sospensione"?165:252),o=U(r),a=this._rooms.find(x=>x.key===s.room);if(!a||!s.entities?.length)continue;let l=a.poly.map(x=>x[0]),c=a.poly.map(x=>x[1]),h=a.label[0],f=a.label[1];if(s.at==="center")h=(Math.min(...l)+Math.max(...l))/2,f=(Math.min(...c)+Math.max(...c))/2;else if(Array.isArray(s.at)){let x=s.at.map(b=>t.furniture.find(v=>v.kind===b&&xo((v.rect[0]+v.rect[2])/2,(v.rect[1]+v.rect[3])/2,a.poly))).filter(Boolean).map(b=>[(b.rect[0]+b.rect[2])/2,(b.rect[1]+b.rect[3])/2]);x.length&&(h=x.reduce((b,v)=>b+v[0],0)/x.length,f=x.reduce((b,v)=>b+v[1],0)/x.length)}Array.isArray(s.pos)&&([h,f]=s.pos);let d=s.entities.map((x,b)=>({entity:x,n:b+1})),u=kd(s.style,i,r,d.length),m=new Se;m.position.set(h,0,f),is([u.group],m),m.add(u.glow);let _=new Di(16767144,0,U(520),0);_.position.set(0,Math.min(o,U(215))-U(10),0),m.add(_);let g=new ce(new Xn(U(u.R+14),10,8),new ai({visible:!1}));g.position.set(0,o,0),m.add(g),this._scene.add(m);let p={name:s.name||a.name,room:a,entities:s.entities,bulbs:d,light:_,hit:g,group:m,accendi:u.accendi};g.userData.lamp=p,this._lamps.push(p)}}_buildLampPanel(){let t=document.createElement("div");t.className="lampop luce",t.hidden=!0,t.innerHTML=`<div class="top"><span class="tit"></span><button class="all"></button><button class="x" aria-label="Chiudi">\xD7</button></div>
      <div class="lum"><input type="range" min="1" max="100" step="1" aria-label="Luminosit\xE0"><span></span></div>
      <div class="tav colori"></div><div class="tav bianchi"></div><div class="bulbs"></div><button class="det">Dettagli</button>`,t.addEventListener("pointerdown",r=>r.stopPropagation()),t.querySelector(".x").addEventListener("click",()=>this._openLamp(null)),t.querySelector(".det").addEventListener("click",()=>{let r=this._openL.entities[0];this._openLamp(null),this._moreInfo(r)}),t.querySelector(".all").addEventListener("click",()=>this._openL&&this._toggleLamp(this._openL));let e=t.querySelector("input"),i=t.querySelector(".lum span");this._lumUi=r=>{t.style.setProperty("--v",`${r}%`),i.textContent=`${r}%`},e.addEventListener("input",()=>{this._lumDrag=performance.now(),this._lumUi(+e.value)}),e.addEventListener("change",()=>this._setLamp({brightness_pct:+e.value}));let s=(r,o,a,l)=>{let c=document.createElement("button");c.style.setProperty("--s",o),c.title=a,c.setAttribute("aria-label",a),c.addEventListener("click",()=>this._setLamp(l)),t.querySelector(r).appendChild(c)};qd.forEach((r,o)=>s(".colori",`rgb(${r})`,Cv[o],{rgb_color:r})),Xd.forEach(r=>s(".bianchi",Jd(r).getStyle(),`Bianco ${r} K`,{color_temp_kelvin:r})),this._card.appendChild(t),this._pop=t}_setLamp(t){let e=this._openL,i=this._hass?.states||{};if(!e)return;let s=e.entities.filter(o=>i[o]&&i[o].state!=="unavailable"),r=s.filter(o=>i[o].state==="on");if(!s.length)return this._toast(`Luce ${e.name}: non raggiungibile. L'interruttore a muro \xE8 spento?`);this._hass.callService("light","turn_on",{entity_id:r.length?r:s,...t})}_buildSmart(){this._smart=[];let t=this._config,e=new ai({visible:!1}),i=(o,a)=>this._geo.furniture.find(l=>l.kind===o&&(!a||xo((l.rect[0]+l.rect[2])/2,(l.rect[1]+l.rect[3])/2,a.poly)))?.rect,s=([o,a,l,c],h)=>{let f=new ce(new Re(l-o,U(h),c-a),e);return f.position.set((o+l)/2,U(h)/2,(a+c)/2),this._scene.add(f),f},r=o=>{let a=document.createElement("div");a.className="hs mini",a.innerHTML='<div class="dot"><ha-icon></ha-icon></div><div class="lab"></div>',a.querySelector("ha-icon").setAttribute("icon",o.icon),a.querySelector(".lab").textContent=o.name,a.querySelector(".dot").setAttribute("aria-label",o.name),this._card.appendChild(a),o.el=a,o.hit&&(o.hit.userData.smart=o),this._bindPress(a.querySelector(".dot"),()=>this._tapSmart(o),()=>this._holdSmart(o)),this._smart.push(o)};for(let o of this._rooms){let a=t.tv?.[o.key],l=a&&(i("mobile_tv",o)||i("cassettiera_tv",o));l&&r({name:"TV",tv:!0,icon:"mdi:television",entity:a,color:"#ffb74d",hit:s(l,150),pos:new L((l[0]+l[2])/2,U(120),(l[1]+l[3])/2)})}if(t.tree&&this._tree){let o=this._tree.group.getWorldPosition(new L);r({name:"Albero di Natale",icon:"mdi:pine-tree",entity:t.tree,color:"#ffc46b",hit:this._tree.group.children[0],pos:o.setY(U(232))})}if(t.terrace_lights){let o=this._ice.hit.position.clone().setY(U(125));r({name:"Luci del terrazzo",icon:"mdi:string-lights",entity:t.terrace_lights,hit:this._ice.hit,pos:o})}for(let o of t.objects||[]){let a=o.kind&&i(o.kind);if(!a&&!o.pos)continue;let[l,c]=o.pos||[(a[0]+a[2])/2,(a[1]+a[3])/2],h=o.height??100;r({name:o.name,icon:o.icon||"mdi:power",entity:o.entity,color:"#64b5f6",hit:a&&s(a,h),pos:new L(l,U(h+15),c)})}for(let o of t.cameras||[]){let[a,l]=o.pos,c=o.height??235,h=this._M,f=new Ui;f.g.position.set(a,U(c),l),o.to&&(f.g.rotation.y=Math.atan2(o.to[0]-a,o.to[1]-l)),f.c(0,-4,3.5,3.5,5,8,h.white),f.c(0,0,1.4,1.4,1,6,h.white),f.soft(-4,-6,4,11,-7,1.5,3,h.white),f.disc(0,-2.8,10.6,3.1,.8,h.glassBlack),f.disc(0,-2.8,11.3,1.3,.4,h.chrome),this._scene.add(f.g),r({name:o.name||"Telecamera",icon:"mdi:cctv",entity:o.entity,camera:!0,color:"#64b5f6",pos:new L(a,U(c+14),l)})}this._smart.some(o=>o.tv)&&this._buildTv(),this._buildLampPanel(),this._toastEl=document.createElement("div"),this._toastEl.className="toast",this._card.appendChild(this._toastEl)}_closePanels(){this._openLamp(null),this._openTv(null),this._openRobot(!1)}_holdSmart(t){if(this._closePanels(),t.entity.startsWith("light."))return this._openLamp({name:t.name,entities:[t.entity],bulbs:[],pos:t.pos});if(!t.tv)return this._moreInfo(t.entity);this._openTv(t)}_toast(t){this._toastEl.textContent=t,this._toastEl.classList.add("su"),clearTimeout(this._toastT),this._toastT=setTimeout(()=>this._toastEl.classList.remove("su"),2600)}_isOn(t){return!["off","unavailable","unknown","standby",void 0].includes(this._hass?.states[t]?.state)}_tapSmart(t){let e=this._hass?.states[t.entity];if(t.camera)return this._moreInfo(t.entity);if(!e||e.state==="unavailable")return this._toast(`${t.name}: non raggiungibile`);let i=t.entity.split(".")[0],s=this._isOn(t.entity);if(!["light","switch","media_player","fan","input_boolean","climate","humidifier"].includes(i))return this._moreInfo(t.entity);this._hass.callService(i,s?"turn_off":"turn_on",{entity_id:t.entity}),this._toast(`${t.name}: ${s?"spengo":"accendo"}${i==="media_player"&&!s?" (ci mette qualche secondo)":""}`),t.wait=e.state,t.el.classList.add("wait"),clearTimeout(t.waitT),t.waitT=setTimeout(()=>{t.wait=null,t.el.classList.remove("wait")},25e3)}_tapLamp(t){this._openLamp(t);let e=this._hass?.states||{};t.entities.some(i=>e[i]&&e[i].state!=="unavailable")||this._toast(`Luce ${t.name}: non raggiungibile. L'interruttore a muro \xE8 spento?`)}_toggleLamp(t){let e=this._hass?.states||{},i=t.entities.filter(r=>e[r]&&e[r].state!=="unavailable");if(!i.length)return this._toast(`Luce ${t.name}: non raggiungibile. L'interruttore a muro \xE8 spento?`);let s=i.some(r=>e[r].state==="on");this._hass.callService("light",s?"turn_off":"turn_on",{entity_id:i})}_applySmart(t){for(let e of this._smart){let i=t[e.entity],s=!e.camera&&this._isOn(e.entity);e.el.classList.toggle("on",s),e.el.classList.toggle("na",!i||i.state==="unavailable"),e.el.style.setProperty("--c",e.color||Ks(i?.attributes).getStyle()),e.wait!=null&&i?.state!==e.wait&&(e.wait=null,clearTimeout(e.waitT),e.el.classList.remove("wait"))}}_buildTv(){let t=document.createElement("div");t.className="lampop tv",t.hidden=!0;let e=(s,r,o)=>`<button data-a="${r}" aria-label="${o}"><ha-icon icon="mdi:${s}"></ha-icon></button>`;t.innerHTML=`<div class="top"><span class="tit"></span><button class="all"></button><button class="x" aria-label="Chiudi">\xD7</button></div>
      <div class="riga">${e("volume-off","mute","Muto")}<input type="range" min="0" max="100" step="1" aria-label="Volume"><span class="vol"></span></div>
      <div class="riga centro">${e("skip-previous","media_previous_track","Precedente")}${e("play","media_play","Riproduci")}${e("pause","media_pause","Pausa")}${e("skip-next","media_next_track","Successivo")}</div>
      <div class="app"></div><select aria-label="Tutte le sorgenti"></select><button class="det">Dettagli</button>`,t.addEventListener("pointerdown",s=>s.stopPropagation());let i=(s,r={})=>this._hass?.callService("media_player",s,{entity_id:this._openT.entity,...r});t.querySelector(".x").addEventListener("click",()=>this._openTv(null)),t.querySelector(".all").addEventListener("click",()=>this._tapSmart(this._openT)),t.querySelector(".det").addEventListener("click",()=>{let s=this._openT.entity;this._openTv(null),this._moreInfo(s)}),t.querySelector("input").addEventListener("change",s=>i("volume_set",{volume_level:+s.target.value/100})),t.querySelector("select").addEventListener("change",s=>s.target.value&&i("select_source",{source:s.target.value})),t.querySelector(".app").addEventListener("click",s=>{let r=s.target.dataset?.s;r&&(i("select_source",{source:r}),this._toast(`TV: apro ${r}`))});for(let s of t.querySelectorAll("[data-a]"))s.addEventListener("click",()=>{s.dataset.a==="mute"?i("volume_mute",{is_volume_muted:!this._hass.states[this._openT.entity]?.attributes.is_volume_muted}):i(s.dataset.a)});this._card.appendChild(t),this._tvpop=t}_openTv(t){this._tvpop&&(this._openT=t,this._tvpop.hidden=!t,t&&this._fillTv(),this._dirty=!0)}_fillTv(){let t=this._tvpop,e=this._hass?.states[this._openT.entity],i=e?.attributes||{},s=this._isOn(this._openT.entity);t.classList.toggle("spenta",!s),t.querySelector(".tit").textContent=s?i.media_title||i.source||"TV":"TV spenta";let r=t.querySelector(".all");r.textContent=s?"Spegni":"Accendi";let o=Math.round((i.volume_level??0)*100),a=t.querySelector("input");(this.shadowRoot.activeElement!==a||!a.matches(":active"))&&(a.value=o),t.querySelector(".vol").textContent=i.volume_level!=null?`${o}%`:"",t.querySelector("[data-a=mute]").classList.toggle("on",!!i.is_volume_muted);let l=i.source_list||[],c=JSON.stringify(l);c!==this._tvList&&(this._tvList=c,t.querySelector(".app").replaceChildren(...(this._config.tv_apps||Rv).filter(h=>l.includes(h)).map(h=>{let f=document.createElement("button");return f.textContent=f.dataset.s=h,f})),t.querySelector("select").replaceChildren(new Option("Tutte le sorgenti\u2026",""),...l.map(h=>new Option(h,h)))),t.querySelector("select").value=l.includes(i.source)?i.source:"";for(let h of t.querySelectorAll(".app button"))h.classList.toggle("on",s&&h.dataset.s===i.source)}_openRobot(t){this._rpop&&(this._rpop.hidden=!t,t&&(this._rpop.querySelector(".tit").textContent=`Robot \xB7 ${this._robot.lab.textContent}`),this._dirty=!0)}_openLamp(t){this._pop&&(this._openL=t,this._pop.hidden=!t,t&&this._fillLamp(),this._dirty=!0)}_fillLamp(){let t=this._openL,e=this._hass?.states||{};if(!t||!this._pop)return;let i=this._pop,s=t.entities.filter(v=>e[v]?.state==="on"),r=e[s[0]]?.attributes,o=Ks(r);i.style.setProperty("--c",s.length?o.getStyle():"#9e9e9e"),i.style.setProperty("--t",Yd(o)),i.querySelector(".tit").textContent=t.name;let a=i.querySelector(".all");a.textContent=s.length?"Spegni":"Accendi",a.classList.toggle("on",!!s.length);let l=i.querySelector("input");i.classList.toggle("spenta",!s.length),!l.matches(":active")&&!(performance.now()-(this._lumDrag||0)<1200)&&(l.value=s.length?Math.max(1,Math.round((r?.brightness??255)/255*100)):50,this._lumUi(+l.value));let c=r||e[t.entities[0]]?.attributes||{},h=c.supported_color_modes||[],f=h.includes("color_temp"),d=h.some(v=>["xy","rgb","hs","rgbw","rgbww"].includes(v)),u=[i.querySelector(".colori"),i.querySelector(".bianchi")];u[0].hidden=!d,u[1].hidden=!f,u[0].style.display=d?"":"none",u[1].style.display=f?"":"none";let m=r?.color_mode==="color_temp"?r.color_temp_kelvin:null,_=r&&!m&&Array.isArray(r.rgb_color)?Zd(r.rgb_color):null,g=(v,T,w)=>{let y=-1,M=w;return v.forEach((P,R)=>{let I=T(P);I<M&&(M=I,y=R)}),y},p=m?g(Xd,v=>Math.abs(1e6/v-1e6/m),45):-1,x=_&&_.s>.4?g(qd,v=>{let T=Math.abs(Zd(v).h-_.h);return Math.min(T,1-T)},.05):-1;[...u[0].children].forEach((v,T)=>v.classList.toggle("on",T===x)),[...u[1].children].forEach((v,T)=>v.classList.toggle("on",T===p));let b=i.querySelector(".bulbs");b.innerHTML="";for(let v of t.bulbs){let T=e[v.entity],w=document.createElement("button");w.className="bulb"+(T?.state==="on"?" on":"")+(!T||T.state==="unavailable"?" na":""),w.textContent=v.n,w.title=T?.attributes?.friendly_name||v.entity;let y=Ks(T?.attributes);w.style.setProperty("--bc",y.getStyle()),w.style.setProperty("--bt",Yd(y)),this._bindPress(w,()=>this._hass?.callService("light","toggle",{entity_id:v.entity}),()=>this._moreInfo(v.entity)),b.appendChild(w)}}_anima(t,e,i=1,s=null){let r=this._val.get(t);if(!r){r={p:e,k:i,c:s?s.clone():new Ft(1,1,1),tp:e,tk:i,tc:s?s.clone():new Ft(1,1,1)},this._val.set(t,r);return}e>0&&r.p<.02&&(r.k=i,s&&r.c.copy(s)),r.tp=e,e>0&&(r.tk=i,s&&r.tc.copy(s))}_stepLights(t){let e=!1,i=1-Math.exp(-t*5.5);for(let s of this._val.values()){let r=Math.abs(s.tp-s.p)+Math.abs(s.tk-s.k)+Math.abs(s.tc.r-s.c.r)+Math.abs(s.tc.g-s.c.g)+Math.abs(s.tc.b-s.c.b);if(r!==0){if(e=!0,r<.012){s.p=s.tp,s.k=s.tk,s.c.copy(s.tc);continue}s.p+=(s.tp-s.p)*i,s.k+=(s.tk-s.k)*i,s.c.lerp(s.tc,i)}}return e}_paintLights(){let t=a=>this._val.get(a),e=this._glowK;for(let a of this._rooms){let l=t(`stanza:${a.key}`);if(!l)continue;a.light.color.copy(l.c),a.light.intensity=this._lamps.some(h=>h.room===a)?0:l.p*(.55+2.4*l.k),a.mat.emissive.copy(l.c),a.mat.emissiveIntensity=l.p*(.05+.2*l.k);for(let{m:h,k:f}of a.glows)h.emissive.copy(l.c),h.emissiveIntensity=e*f*l.p*(.4+.6*l.k);let c=t(`tv:${a.key}`)?.p??0;for(let h of a.tv)h.emissive.set(4880584),h.emissiveIntensity=.9*c}for(let a of this._lamps){let l=a.bulbs.map(u=>t(u.entity)),c=l.map(u=>`${u.p.toFixed(3)},${u.k.toFixed(3)},${u.c.getHex()}`).join();if(c===a.firma)continue;a.firma=c,a.accendi(l.map(u=>({color:u.c,k:u.p>.004?e*u.p*(.22+.55*u.k):0})));let h=0,f=0,d=new Ft(0,0,0);for(let u of l){let m=u.p*u.k;h+=m,f+=u.p,d.r+=u.c.r*u.p,d.g+=u.c.g*u.p,d.b+=u.c.b*u.p}f>0&&a.light.color.copy(d.multiplyScalar(1/f)),a.light.intensity=Math.min(1,f)*.4+1.1*h}let i=t("terrazzo");i&&(this._M.ice.emissive.copy(i.c),this._M.ice.emissiveIntensity=e*i.p*(.7+1.3*i.k),this._ice.light.color.copy(i.c),this._ice.light.intensity=i.p*(.3+.9*i.k));let s=t("sole")?.p??1,r=t("pioggia")?.p??0,o=t("neve")?.p??0;this._sun.intensity=this._sunK*s,this._hemi.intensity=this._hemiK*(.8+.2*s),this._M.floorStone.color.setScalar(1-.42*Math.min(1,r*1.6)),this._M.floorStone.roughness=this._pietra-(this._pietra-.3)*Math.min(1,r*1.6),this._M.neve.opacity=.82*o,this._neve.visible=o>.01,this._meteo.pioggia=r,this._meteo.neve=o}_buildScenes(){let t=this._config.scenes||[];if(!t.length)return;let e=document.createElement("div");e.className="scenes";for(let i of t){let s=document.createElement("button");s.innerHTML='<i class="palla"><ha-icon></ha-icon></i><span></span>',s.querySelector("ha-icon").setAttribute("icon",i.icon||"mdi:palette"),s.querySelector("span").textContent=i.name,s.setAttribute("aria-label",i.name),i.color?(s.classList.add("colore"),s.style.setProperty("--s",i.color)):s.querySelector("i").className="";let r=s.querySelector("span"),o=null;s.addEventListener("click",()=>{if(i.confirm&&!o){s.classList.add("armed"),r.textContent="Confermi?",o=setTimeout(()=>{o=null,s.classList.remove("armed"),r.textContent=i.name},3e3);return}clearTimeout(o),o=null,s.classList.remove("armed"),r.textContent=i.name,this._runScene(i.entity),s.classList.add("done"),setTimeout(()=>s.classList.remove("done"),1200)}),e.appendChild(s)}this._card.appendChild(e)}_runScene(t){if(!this._hass||!t)return;let e=t.split(".")[0],[i,s]=e==="script"?["script","turn_on"]:e==="scene"?["scene","turn_on"]:["homeassistant","turn_on"];this._hass.callService(i,s,{entity_id:t})}_bindPress(t,e,i){let s=0,r=null,o=null,a=!1,l=c=>c.pointerType==="touch"?14:6;t.addEventListener("pointerdown",c=>{s=performance.now(),r=[c.clientX,c.clientY],a=!1,clearTimeout(o),o=setTimeout(()=>{a=!0,i(c)},550)}),t.addEventListener("pointermove",c=>{r&&Math.hypot(c.clientX-r[0],c.clientY-r[1])>l(c)&&clearTimeout(o)}),t.addEventListener("pointerup",c=>{if(clearTimeout(o),!r||a)return;Math.hypot(c.clientX-r[0],c.clientY-r[1])<l(c)&&performance.now()-s<500&&e(c),r=null}),t.addEventListener("pointercancel",()=>clearTimeout(o)),t.addEventListener("contextmenu",c=>c.preventDefault())}_flash(t){t&&(t.classList.add("nome"),clearTimeout(t._nomeT),t._nomeT=setTimeout(()=>t.classList.remove("nome"),2600))}_toggle(t){!this._hass||!t.entity||(this._flash(this._hs.find(e=>e.room===t)?.el),this._hass.callService("light","toggle",{entity_id:t.entity}))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_applySky(t){let e=t?.attributes?.elevation??(t?.state==="above_horizon"?30:-20),i=t?.attributes?.azimuth??180,[s,r,o,a,l,c,h]=Av(e);this._sunK=s,this._sun.color.copy(r),this._hemiK=o,this._hemi.color.copy(a),this._amb.intensity=l,this._amb.color.copy(c),this._scene.environmentIntensity=h;let f=this._center;if(e>-5){let d=Qn.degToRad(Math.max(e,11)),u=Qn.degToRad(i-(this._config.north??0)),m=900;this._sun.position.set(f.x+Math.sin(u)*Math.cos(d)*m,Math.sin(d)*m,f.z-Math.cos(u)*Math.cos(d)*m)}else this._sun.position.set(f.x-260,700,f.z+320)}_applyStates(){let t=this._hass.states,e=this._config.tv||{},i=t["sun.sun"]?.state,s=JSON.stringify([i,Math.round(t["sun.sun"]?.attributes?.elevation),Math.round(t["sun.sun"]?.attributes?.azimuth),this._rooms.map(f=>{let d=t[f.entity];return[d?.state,d?.attributes.brightness,d?.attributes.rgb_color,d?.attributes.color_temp_kelvin]}),Object.values(e).map(f=>t[f]?.state),this._config.robot?[t[this._config.robot.vacuum]?.state,t[this._config.robot.vacuum]?.attributes?.battery_level,t[this._config.robot.map]?.attributes?.vacuum_position,t[this._config.robot.map]?.attributes?.charger_position]:null,this._config.weather?`${t[this._config.weather]?.attributes?.temperature} ${t[this._config.weather]?.state}`:null,(this._config.lamps||[]).flatMap(f=>f.entities.map(d=>{let u=t[d];return[u?.state,u?.attributes.brightness,u?.attributes.rgb_color,u?.attributes.color_temp_kelvin]})),this._smart.map(f=>{let d=t[f.entity];return[d?.state,d?.attributes.brightness,d?.attributes.rgb_color,d?.attributes.color_temp_kelvin,d?.attributes.volume_level,d?.attributes.is_volume_muted,d?.attributes.source,d?.attributes.media_title]})]);if(s===this._sig)return;this._sig=s,this._applySky(t["sun.sun"]);let r=0;for(let[f,d]of this._rooms.entries()){let u=t[d.entity],m=u?.state==="on",_=m?(u.attributes.brightness??255)/255:0,g=Ks(u?.attributes);m&&r++,this._anima(`stanza:${d.key}`,m?1:0,_,g),this._anima(`tv:${d.key}`,e[d.key]&&this._isOn(e[d.key])?1:0);let p=this._hs[f];p.el.classList.toggle("on",m),p.el.classList.toggle("na",!u||u.state==="unavailable"),p.el.style.setProperty("--c",g.getStyle()),p.lab.textContent=m?`${Math.round(_*100)}%`:u?.state==="unavailable"?"n/d":"spenta"}this._applyRobot(t);for(let f of this._lamps)for(let{entity:d}of f.bulbs){let u=t[d],m=u?.state==="on";this._anima(d,m?1:0,m?(u.attributes.brightness??255)/255:0,Ks(u?.attributes))}this._openL&&this._fillLamp(),this._applySmart(t),this._openT&&this._fillTv();let o=t[this._config.terrace_lights],a=o?.state==="on";this._anima("terrazzo",a?1:0,a?(o.attributes.brightness??255)/255:0,Ks(o?.attributes));let l=this._config.weather&&Wd[t[this._config.weather]?.state]||{},c=this._config.weather_effects!==!1;if(this._anima("sole",l.sole??1),this._anima("pioggia",c?l.pioggia??0:0),this._anima("neve",c?l.neve??0:0),this._paintLights(),this._tree&&this._config.tree){let f=t[this._config.tree];if(this._treeOn=f?f.state==="on":null,this._tree.pl.intensity=this._treeOn===!1?0:1,this._treeOn===!1)for(let d of this._twinkle)d.mat.emissiveIntensity=0}let h=this._config.weather?t[this._config.weather]?.attributes?.temperature:void 0;this._sub.textContent=[r===0?"Tutte le luci spente":r===1?"1 luce accesa":`${r} luci accese`,h!==void 0?`${String(h).replace(".",",")}\xB0 fuori`:null,l.testo].filter(Boolean).join(" \xB7 "),this._dirty=!0}_screenBox(t,e,i){t.position.copy(e).multiplyScalar(i).add(this._center),t.lookAt(this._center),t.updateMatrixWorld();let s=new L,r=[1/0,1/0,-1/0,-1/0],o=new L(e.x,0,e.z).normalize();for(let a of[...this._geo.rooms.map(l=>l.poly),this._geo.terrace.poly])for(let[l,c]of a){let h=((l-this._center.x)*o.x+(c-this._center.z)*o.z)/this._radius;for(let f of[0,h<-.2?U(260):U(85)]){if(s.set(l,f,c).project(t),s.z>=1)return null;r[0]=Math.min(r[0],s.x),r[1]=Math.min(r[1],s.y),r[2]=Math.max(r[2],s.x),r[3]=Math.max(r[3],s.y)}}return r}_fit(){let t=this._card.clientWidth||1,e=this._card.clientHeight||1,i=62,s=this._config.scenes?.length?74:14,r=2*.97,o=2*Math.max(.3,(e-i-s)/e),a=this._camera.clone();a.clearViewOffset();let l=-.22,c=null;for(let h of[.72,.64,.56]){let f=new L(Math.sin(h)*Math.sin(l),Math.cos(h),Math.sin(h)*Math.cos(l)),d=this._radius*.3,u=this._radius*8;for(let p=0;p<26;p++){let x=(d+u)/2,b=this._screenBox(a,f,x);b&&b[2]-b[0]<=r&&b[3]-b[1]<=o?u=x:d=x}let m=this._screenBox(a,f,u),_=(m[2]-m[0])*(m[3]-m[1]),g=[(m[0]+m[2])/4,(1-(m[1]+m[3])/2)/2-(i+e-s)/2/e];(!c||_>c.area*1.04)&&(c={dir:f,dist:u,area:_,shift:g})}return c}_applyShift(){let t=this._card.clientWidth,e=this._card.clientHeight,[i,s]=this._shift||[0,0];this._camera.setViewOffset(t,e,i*t,s*e,t,e)}_resetView(t){let{dir:e,dist:i,shift:s}=this._fit();this._shift=s,this._applyShift();let r=e.clone().multiplyScalar(i).add(this._center);if(this._controls.minDistance=i*.3,this._controls.maxDistance=i*1.7,!t)this._camera.position.copy(r),this._controls.target.copy(this._center),this._controls.update();else{let o=this._camera.position.clone(),a=this._controls.target.clone(),l=performance.now();this._anim=c=>{let h=Math.min(1,(c-l)/650),f=1-Math.pow(1-h,3);this._camera.position.lerpVectors(o,r,f),this._controls.target.lerpVectors(a,this._center,f),h>=1&&(this._anim=null)}}this._userMoved=!1,this._dirty=!0}_buildComposer(){let t=this._renderer,e=t.getDrawingBufferSize(new nt),i=new we(e.x,e.y,{type:Ce,samples:4}),s=new bl(t,i);s.addPass(new Sl(this._scene,this._camera));let r=new po(this._scene,this._camera,e.x,e.y);r.updateGtaoMaterial({radius:U(45),distanceExponent:1.6,thickness:U(30),scale:1,samples:16}),r.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16}),r.blendIntensity=.9,s.addPass(r);let o=new Zs(new nt(e.x,e.y),.5,.5,2);s.addPass(o),s.addPass(new Tl),this._composer=s,this._gtao=r,Object.assign(o.blendMaterial,{blending:zs,blendEquation:li,blendSrc:Hs,blendDst:Hs,blendSrcAlpha:hn,blendDstAlpha:Hs})}_resize(){let t=this._card.clientWidth,e=this._card.clientHeight;!t||!e||(this._renderer.setSize(t,e,!1),this._composer&&(this._composer.setPixelRatio(this._renderer.getPixelRatio()),this._composer.setSize(t,e)),this._camera.aspect=t/e,this._applyShift(),this._userMoved||this._resetView(!1),this._dirty=!0)}_updateCutaway(){let t=new L().subVectors(this._camera.position,this._controls.target);t.y=0,t.lengthSq()<1e-6&&t.set(0,0,1),t.normalize();let e=U(75);for(let i of this._walls){let s=((i.mx-this._center.x)*t.x+(i.mz-this._center.z)*t.z)/this._radius,r=i.WALL_H+(e-i.WALL_H)*$d(-.42,-.05,s);for(let o of i.parts){if(o.scale.y===r)continue;o.scale.y=r;let a=o.userData.uv0,l=o.geometry.attributes.uv;if(a){for(let c=0;c<l.count;c++)(c<8||c>15)&&l.setY(c,a[c*2+1]*(r/i.WALL_H));l.needsUpdate=!0}}for(let o of i.lintels)o.visible=r>i.DOOR_H+1,o.scale.y=Math.max(.01,r-i.DOOR_H)}for(let i of this._wallItems){let s=((i.x-this._center.x)*t.x+(i.z-this._center.z)*t.z)/this._radius;i.obj.visible=$d(-.42,-.05,s)<.5}}_updateHotspots(){let t=this._card.clientWidth,e=this._card.clientHeight,i=new L;for(let o of[...this._hs,...this._smart]){i.copy(o.pos).project(this._camera);let a=(i.x*.5+.5)*t,l=(-i.y*.5+.5)*e;o.el.style.transform=`translate(${a.toFixed(1)}px, ${l.toFixed(1)}px) translate(-50%, -22px)`,o.el.style.display=i.z<1?"":"none"}let s=o=>{let a=o.offsetWidth,l=o.offsetHeight,c=Math.min(Math.max((i.x*.5+.5)*t-a/2,8),t-a-8),h=Math.min(Math.max((-i.y*.5+.5)*e-l-18,8),e-l-8);o.style.transform=`translate(${c.toFixed(1)}px, ${h.toFixed(1)}px)`};this._openL&&((this._openL.pos?i.copy(this._openL.pos):i.copy(this._openL.group.position).setY(U(230))).project(this._camera),s(this._pop)),this._openT&&(i.copy(this._openT.pos).project(this._camera),s(this._tvpop)),this._rpop&&!this._rpop.hidden&&(i.copy(this._robot.group.position).setY(U(40)).project(this._camera),s(this._rpop));let r=this._robot;r&&r.el.style.display!=="none"&&(i.copy(r.group.position).setY(U(40)).project(this._camera),r.el.style.transform=`translate(${((i.x*.5+.5)*t).toFixed(1)}px, ${((-i.y*.5+.5)*e).toFixed(1)}px) translate(-50%, -36px)`)}_start(){if(!this._ready||this._raf)return;this._dirty=!0;let t=0,e=0,i=performance.now(),s=r=>{this._raf=requestAnimationFrame(s);let o=Math.min(.1,(r-i)/1e3);if(i=r,!(this._visible===!1||document.hidden)){if(this._anim&&this._anim(r),this._stepRobot(o)&&(this._dirty=!0),this._stepLights(o)&&(this._paintLights(),this._dirty=!0),(this._controls.update()||this._anim)&&(this._dirty=!0),this._twinkle.length&&this._treeOn!==!1&&r-t>450){t=r;for(let a of this._twinkle)a.mat.emissiveIntensity=this._glowK*(.5+.9*(.5+.5*Math.sin(r/500+a.phase*3)));this._dirty=!0}(this._dirty||this._meteo.attivo&&r-e>32)&&(e=r,this._camera.updateMatrixWorld(),this._meteo.disegna(r,this._camera,this._card.clientWidth,this._card.clientHeight)),this._dirty&&(this._dirty=!1,this._updateCutaway(),this._composer?(this._gtao.enabled=!this._moving,this._composer.render()):this._renderer.render(this._scene,this._camera),this._updateHotspots())}};this._raf=requestAnimationFrame(s)}_stop(){this._raf&&cancelAnimationFrame(this._raf),this._raf=null}};customElements.get("casa3d-card")||(customElements.define("casa3d-card",ch),window.customCards=window.customCards||[],window.customCards.push({type:"casa3d-card",name:"Casa 3D",description:"La casa in 3D con le luci vere"}),console.info(`%c casa3d-card %c ${Ev} `,"background:#4fc3f7;color:#000","background:#263238;color:#fff"));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
