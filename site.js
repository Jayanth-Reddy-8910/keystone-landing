(()=>{var lp=0,$u=1,cp=2;var fr=1,hp=2,Ma=3,Gs=0,Ui=1,mi=2,pr=0,xa=1,Yu=2,td=3,ed=4,up=5;var mr=100,dp=101,fp=102,pp=103,mp=104,gp=200,Sp=201,Mp=202,xp=203,id=204,nd=205,_p=206,yp=207,Ep=208,vp=209,Rp=210,Pp=211,Tp=212,bp=213,Ap=214,sc=0,rc=1,ac=2,Yr=3,oc=4,lc=5,cc=6,hc=7,Uc=0,wp=1,Cp=2,In=0,sd=1,rd=2,ad=3,od=4,ld=5,cd=6,hd=7;var ud=300,Rs=301,js=302,Fo=303,zo=304,ar=1e3,es=1001,ta=1002,hi=1003,Fc=1004;var dd=1005;var nn=1006,Ip=1007;var gr=1008;var un=1009,fd=1010,pd=1011,_a=1012,zc=1013,Bn=1014,rn=1015,Zn=1016,Hc=1017,Dc=1018,Sr=1020,md=35902,gd=35899,Sd=1021,Md=1022,Vn=1023,ns=1026,os=1027,Bc=1028,Zc=1029,Qs=1030,Vc=1031;var Gc=1033,Ho=33776,Do=33777,Bo=33778,Zo=33779,jc=35840,Qc=35841,qc=35842,kc=35843,Wc=36196,Kc=37492,Xc=37496,$c=37488,Yc=37489,Vo=37490,th=37491,eh=37808,ih=37809,nh=37810,sh=37811,rh=37812,ah=37813,oh=37814,lh=37815,ch=37816,hh=37817,uh=37818,dh=37819,fh=37820,ph=37821,mh=36492,gh=36494,Sh=36495,Mh=36283,xh=36284,Go=36285,_h=36286;var no=2300,uc=2301,ec=2302,Bu=2303,Zu=2400,Vu=2401,Gu=2402;var Np=3200;var jo=0,Lp=1,Ps="",Ri="srgb",so="srgb-linear",ro="linear",qe="srgb";var ic=7680;var Jp=519,Op=512,Up=513,Fp=514,xd=515,zp=516,Hp=517,_d=518,yd=519,Ed=35044;var vd="300 es",Tn=2e3,ea=2001;function x0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var _0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_0.Float16Array=Float16Array);function y0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dp(){let n=ia("canvas");return n.style.display="block",n}var yf={},na=null;function ao(...n){let t="THREE."+n.shift();na?na("log",t,...n):console.log(t,...n)}function Bp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function re(...n){n=Bp(n);let t="THREE."+n.shift();if(na)na("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function se(...n){n=Bp(n);let t="THREE."+n.shift();if(na)na("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function is(...n){let t=n.join(" ");t in yf||(yf[t]=!0,re(...n))}function Zp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vp={[sc]:sc,[ac]:cc,[oc]:oc,[Yr]:lc,[rc]:rc,[cc]:ac,[hc]:hc,[lc]:Yr},ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ji=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=1234567,Ya=Math.PI/180,sa=180/Math.PI;function Ts(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ji[n&255]+ji[n>>8&255]+ji[n>>16&255]+ji[n>>24&255]+"-"+ji[t&255]+ji[t>>8&255]+"-"+ji[t>>16&15|64]+ji[t>>24&255]+"-"+ji[e&63|128]+ji[e>>8&255]+"-"+ji[e>>16&255]+ji[e>>24&255]+ji[i&255]+ji[i>>8&255]+ji[i>>16&255]+ji[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function Rd(n,t){return(n%t+t)%t}function E0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function v0(n,t,e){return n!==t?(e-n)/(t-n):0}function to(n,t,e){return(1-e)*n+e*t}function R0(n,t,e,i){return to(n,t,1-Math.exp(-e*i))}function P0(n,t=1){return t-Math.abs(Rd(n,t*2)-t)}function T0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function b0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function A0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function w0(n,t){return n+Math.random()*(t-n)}function C0(n){return n*(.5-Math.random())}function I0(n){n!==void 0&&(Ef=n);let t=Ef+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function N0(n){return n*Ya}function L0(n){return n*sa}function J0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function O0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Qo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function U0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Td(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Eh={DEG2RAD:Ya,RAD2DEG:sa,generateUUID:Ts,clamp:me,euclideanModulo:Rd,mapLinear:E0,inverseLerp:v0,lerp:to,damp:R0,pingpong:P0,smoothstep:T0,smootherstep:b0,randInt:A0,randFloat:w0,randFloatSpread:C0,seededRandom:I0,degToRad:N0,radToDeg:L0,isPowerOfTwo:J0,ceilPowerOfTwo:O0,floorPowerOfTwo:Qo,setQuaternionFromProperEuler:U0,normalize:Td,denormalize:Pd},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pu.copy(this).projectOnVector(t),this.sub(pu)}reflect(t){return this.sub(pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pu=new C,vf=new Mn,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],A=s[4],R=s[7],b=s[2],T=s[5],S=s[8];return r[0]=a*x+o*v+l*b,r[3]=a*p+o*A+l*T,r[6]=a*m+o*R+l*S,r[1]=c*x+h*v+u*b,r[4]=c*p+h*A+u*T,r[7]=c*m+h*R+u*S,r[2]=d*x+f*v+g*b,r[5]=d*p+f*A+g*T,r[8]=d*m+f*R+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mu.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mu.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mu=new ge,Rf=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F0(){let n={enabled:!0,workingColorSpace:so,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qe&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qe&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[so]:{primaries:t,whitePoint:i,transfer:ro,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:t,whitePoint:i,transfer:qe,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),n}var we=F0();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,dc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ir===void 0&&(Ir=ia("canvas")),Ir.width=t.width,Ir.height=t.height;let s=Ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ir}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xs(e[i]/255)*255):e[i]=xs(e[i]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},z0=0,ra=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gu(s[a].image)):r.push(gu(s[a]))}else r=gu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var H0=0,Su=new C,ki=class n extends ss{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=es,s=es,r=nn,a=gr,o=Vn,l=un,c=n.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ts(),this.name="",this.source=new ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ki.DEFAULT_IMAGE=null;ki.DEFAULT_MAPPING=ud;ki.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,R=(f+1)/2,b=(m+1)/2,T=(h+d)/4,S=(u+x)/4,P=(g+p)/4;return A>R&&A>b?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=S/i):R>b?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=T/s,r=P/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=S/r,s=P/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends ss{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ki({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ra(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},oo=class extends ki{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends ki{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ce=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),a=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D0,t,B0)}lookAt(t,e,i){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ls.crossVectors(i,gn),Ls.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ls.crossVectors(i,gn)),Ls.normalize(),vl.crossVectors(gn,Ls),s[0]=Ls.x,s[4]=vl.x,s[8]=gn.x,s[1]=Ls.y,s[5]=vl.y,s[9]=gn.y,s[2]=Ls.z,s[6]=vl.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],A=i[7],R=i[11],b=i[15],T=s[0],S=s[4],P=s[8],F=s[12],I=s[1],D=s[5],X=s[9],O=s[13],q=s[2],W=s[6],tt=s[10],$=s[14],ut=s[3],st=s[7],ft=s[11],Tt=s[15];return r[0]=a*T+o*I+l*q+c*ut,r[4]=a*S+o*D+l*W+c*st,r[8]=a*P+o*X+l*tt+c*ft,r[12]=a*F+o*O+l*$+c*Tt,r[1]=h*T+u*I+d*q+f*ut,r[5]=h*S+u*D+d*W+f*st,r[9]=h*P+u*X+d*tt+f*ft,r[13]=h*F+u*O+d*$+f*Tt,r[2]=g*T+x*I+p*q+m*ut,r[6]=g*S+x*D+p*W+m*st,r[10]=g*P+x*X+p*tt+m*ft,r[14]=g*F+x*O+p*$+m*Tt,r[3]=v*T+A*I+R*q+b*ut,r[7]=v*S+A*D+R*W+b*st,r[11]=v*P+A*X+R*tt+b*ft,r[15]=v*F+A*O+R*$+b*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=l*f-c*d,A=o*f-c*u,R=o*d-l*u,b=a*f-c*h,T=a*d-l*h,S=a*u-o*h;return e*(x*v-p*A+m*R)-i*(g*v-p*b+m*T)+s*(g*A-x*b+m*S)-r*(g*R-x*T+p*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*o-i*a,A=e*l-s*a,R=e*c-r*a,b=i*l-s*o,T=i*c-r*o,S=s*c-r*l,P=h*x-u*g,F=h*p-d*g,I=h*m-f*g,D=u*p-d*x,X=u*m-f*x,O=d*m-f*p,q=v*O-A*X+R*D+b*I-T*F+S*P;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/q;return t[0]=(o*O-l*X+c*D)*W,t[1]=(s*X-i*O-r*D)*W,t[2]=(x*S-p*T+m*b)*W,t[3]=(d*T-u*S-f*b)*W,t[4]=(l*I-a*O-c*F)*W,t[5]=(e*O-s*I+r*F)*W,t[6]=(p*R-g*S-m*A)*W,t[7]=(h*S-d*R+f*A)*W,t[8]=(a*X-o*I+c*P)*W,t[9]=(i*I-e*X-r*P)*W,t[10]=(g*T-x*R+m*v)*W,t[11]=(u*R-h*T-f*v)*W,t[12]=(o*F-a*D-l*P)*W,t[13]=(e*D-i*F+s*P)*W,t[14]=(x*A-g*b-p*v)*W,t[15]=(h*b-u*A+d*v)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,p=a*u,m=o*u,v=l*c,A=l*h,R=l*u,b=i.x,T=i.y,S=i.z;return s[0]=(1-(x+m))*b,s[1]=(f+R)*b,s[2]=(g-A)*b,s[3]=0,s[4]=(f-R)*T,s[5]=(1-(d+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+A)*S,s[9]=(p-v)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),l=Nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,h=1/o,u=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Tn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ea)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Tn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ea)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Nr=new C,Fn=new Ce,D0=new C(0,0,0),B0=new C(1,1,1),Ls=new C,vl=new C,gn=new C,Tf=new Ce,bf=new Mn,rs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Z0=0,Af=new C,Lr=new Mn,ps=new Ce,Rl=new C,Va=new C,V0=new C,G0=new Mn,wf=new C(1,0,0),Cf=new C(0,1,0),If=new C(0,0,1),Nf={type:"added"},j0={type:"removed"},Jr={type:"childadded",child:null},Mu={type:"childremoved",child:null},xu=!0,_u=!0,Oi=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new C,e=new rs,i=new Mn,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ge}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=xu,this.matrixWorldAutoUpdate=_u,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(wf,t)}rotateY(t){return this.rotateOnAxis(Cf,t)}rotateZ(t){return this.rotateOnAxis(If,t)}translateOnAxis(t,e){return Af.copy(t).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wf,t)}translateY(t){return this.translateOnAxis(Cf,t)}translateZ(t){return this.translateOnAxis(If,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rl.copy(t):Rl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Va,Rl,this.up):ps.lookAt(Rl,Va,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(ps),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nf),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(j0),Mu.child=t,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nf),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,t,V0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,G0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_u}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_u=t}};Oi.DEFAULT_UP=new C(0,1,0);var He=class extends Oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function yu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var de=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=Rd(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yu(a,r,t+1/3),this.g=yu(a,r,t),this.b=yu(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Ri){function i(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ri){let i=Gp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ri){return we.workingToColorSpace(Qi.copy(this),t),Math.round(me(Qi.r*255,0,255))*65536+Math.round(me(Qi.g*255,0,255))*256+Math.round(me(Qi.b*255,0,255))}getHexString(t=Ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Qi.copy(this),e);let i=Qi.r,s=Qi.g,r=Qi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Qi.copy(this),e),t.r=Qi.r,t.g=Qi.g,t.b=Qi.b,t}getStyle(t=Ri){we.workingToColorSpace(Qi.copy(this),t);let e=Qi.r,i=Qi.g,s=Qi.b;return t!==Ri?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(tr),zn.s===0&&(zn.h=tr.h),tr.s===0&&(tr.h=zn.h);let i=to(zn.h,tr.h,e),s=to(zn.s,tr.s,e),r=to(zn.l,tr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qi=new de;de.NAMES=Gp;var co=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new de(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends Oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new C,ms=new C,Eu=new C,gs=new C,Or=new C,Ur=new C,Lf=new C,vu=new C,Ru=new C,Pu=new C,Tu=new De,bu=new De,Au=new De,oa=class n{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),ms.subVectors(i,e),Eu.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(ms),l=Hn.dot(Eu),c=ms.dot(ms),h=ms.dot(Eu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(a,gs.y),l.addScaledVector(o,gs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Tu.setScalar(0),bu.setScalar(0),Au.setScalar(0),Tu.fromBufferAttribute(t,e),bu.fromBufferAttribute(t,i),Au.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tu,r.x),a.addScaledVector(bu,r.y),a.addScaledVector(Au,r.z),a}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),ms.subVectors(t,e),Hn.cross(ms).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Hn.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,i),Ur.subVectors(r,i),vu.subVectors(t,i);let l=Or.dot(vu),c=Ur.dot(vu);if(l<=0&&c<=0)return e.copy(i);Ru.subVectors(t,s);let h=Or.dot(Ru),u=Ur.dot(Ru);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Or,a);Pu.subVectors(t,r);let f=Or.dot(Pu),g=Ur.dot(Pu);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ur,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Lf.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Lf,o);let m=1/(p+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(Or,a).addScaledVector(Ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(t.matrixWorld),this.union(Pl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ga),Tl.subVectors(this.max,Ga),Fr.subVectors(t.a,Ga),zr.subVectors(t.b,Ga),Hr.subVectors(t.c,Ga),!wu(q0,Fr,zr,Hr,Tl)))return!1;Js.subVectors(zr,Fr),Os.subVectors(Hr,zr),er.subVectors(Fr,Hr);let e=[0,-Js.z,Js.y,0,-Os.z,Os.y,0,-er.z,er.y,Js.z,0,-Js.x,Os.z,0,-Os.x,er.z,0,-er.x,-Js.y,Js.x,0,-Os.y,Os.x,0,-er.y,er.x,0];return wu(e,Fr,zr,Hr,Tl)?(bl.crossVectors(Js,Os),e=[bl.x,bl.y,bl.z],wu(e,Fr,zr,Hr,Tl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ss=[new C,new C,new C,new C,new C,new C,new C,new C],Dn=new C,Pl=new sn,Fr=new C,zr=new C,Hr=new C,Js=new C,Os=new C,er=new C,Ga=new C,Tl=new C,bl=new C,ir=new C,q0=[1,0,0,0,1,0,0,0,1];function wu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ir.fromArray(n,r);let o=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=t.dot(ir),c=e.dot(ir),h=i.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yi=new C,Al=new xt,k0=0,Ii=class extends ss{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ed,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?yh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Al.fromBufferAttribute(this,e),Al.applyMatrix3(t),this.setXY(e,Al.x,Al.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix3(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix4(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.applyNormalMatrix(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.transformDirection(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Td(t,this.array)}};var la=class extends Ii{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ca=class extends Ii{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ye=class extends Ii{constructor(t,e,i){super(new Float32Array(t),e,i)}},W0=new sn,ja=new C,Cu=new C,bn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):W0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ja.subVectors(t,this.center);let e=ja.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ja.copy(t.center).add(Cu)),this.expandByPoint(ja.copy(t.center).sub(Cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},K0=0,Pn=new Ce,Iu=new Oi,Dr=new C,Sn=new sn,Qa=new sn,Yn=new C,wl=new C,Cl=new C,ui=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(x0(t)?ca:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return Iu.lookAt(t),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(wl.addVectors(this.boundingBox.min,Sn.min),Cl.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(wl),this.boundingBox.expandByPoint(Cl)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qa.setFromBufferAttribute(o),this.morphTargetsRelative?(wl.addVectors(Sn.min,Qa.min),Cl.addVectors(Sn.max,Qa.max),Sn.expandByPoint(wl),Sn.expandByPoint(Cl)):(Sn.expandByPoint(Qa.min),Sn.expandByPoint(Qa.max))}Sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yn.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(t,c),Yn.add(Dr)),s=Math.max(s,i.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ii(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new C,l[F]=new C;let h=new C,u=new C,d=new C,f=new xt,g=new xt,x=new xt,p=new C,m=new C;function v(F,I,D){c[F]=c[I]=c[D]=1,h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,F),g.fromBufferAttribute(r,I),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let X=1/(g.x*x.y-x.x*g.y);isFinite(X)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(X),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(X),o[F].add(p),o[I].add(p),o[D].add(p),l[F].add(m),l[I].add(m),l[D].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let F=0,I=A.length;F<I;++F){let D=A[F],X=D.start,O=D.count;for(let q=X,W=Math.min(t.count,X+O);q<W;q+=3)v(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let R=new C,b=new C,T=new C,S=new C;function P(F){T.fromBufferAttribute(s,F),S.copy(T);let I=o[F];R.copy(I),R.sub(T.multiplyScalar(T.dot(I))).normalize(),R.lengthSq()===0&&(Math.abs(S.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(S,R).normalize()),b.crossVectors(S,I);let X=b.dot(l[F])<0?-1:1;a.setXYZW(F,R.x,R.y,R.z,X)}for(let F=0,I=i.count;F<I;++F)c[F]&&P(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ii(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Ii(d,h,u)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ed,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Jf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var en=new C,hn=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?yh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ii(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Td(t,this.data.array)}},Nu=new C,X0=new C,$0=new ge,oi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nu.subVectors(i,e).cross(X0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$0.getNormalMatrix(t),s=this.coplanarPoint(Nu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Y0=0,as=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=xa,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=id,this.blendDst=nd,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ic,this.stencilZFail=ic,this.stencilZPass=ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new de().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ua=class extends as{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Br,qa=new C,Zr=new C,Vr=new C,Gr=new xt,ka=new xt,jp=new Ce,Il=new C,Wa=new C,Nl=new C,Of=new xt,Lu=new xt,Uf=new xt,ho=class extends Oi{constructor(t=new ua){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new ui;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ha(e,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new hn(i,3,0,!1)),Br.setAttribute("uv",new hn(i,2,3,!1))}this.geometry=Br,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),jp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Vr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ll(Il.set(-.5,-.5,0),Vr,a,Zr,s,r),Ll(Wa.set(.5,-.5,0),Vr,a,Zr,s,r),Ll(Nl.set(.5,.5,0),Vr,a,Zr,s,r),Of.set(0,0),Lu.set(1,0),Uf.set(1,1);let o=t.ray.intersectTriangle(Il,Wa,Nl,!1,qa);if(o===null&&(Ll(Wa.set(-.5,.5,0),Vr,a,Zr,s,r),Lu.set(0,1),o=t.ray.intersectTriangle(Il,Nl,Wa,!1,qa),o===null))return;let l=t.ray.origin.distanceTo(qa);l<t.near||l>t.far||e.push({distance:l,point:qa.clone(),uv:oa.getInterpolation(qa,Il,Wa,Nl,Of,Lu,Uf,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ll(n,t,e,i,s,r){Gr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ka.x=r*Gr.x-s*Gr.y,ka.y=s*Gr.x+r*Gr.y):ka.copy(Gr),n.copy(t),n.x+=ka.x,n.y+=ka.y,n.applyMatrix4(jp)}var Ms=new C,Ju=new C,Jl=new C,Ol=new C,mc=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ms.copy(this.origin).addScaledVector(this.direction,e),Ms.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ju.copy(t).add(e).multiplyScalar(.5),Jl.copy(e).sub(t).normalize(),Ol.copy(this.origin).sub(Ju);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jl),o=Ol.dot(this.direction),l=-Ol.dot(Jl),c=Ol.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ju).addScaledVector(Jl,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ms.subVectors(t.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ms)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,A=i.z-a.z,R=Math.abs(l),b=Math.abs(c),T=Math.abs(h),S,P,F,I,D,X,O,q,W,tt,$,ut;if(R>=b&&R>=T?(F=l,X=u,W=g,ut=m,l>=0?(S=c,P=h,I=d,D=f,O=x,q=p,tt=v,$=A):(S=h,P=c,I=f,D=d,O=p,q=x,tt=A,$=v)):b>=T?(F=c,X=d,W=x,ut=v,c>=0?(S=h,P=l,I=f,D=u,O=p,q=g,tt=A,$=m):(S=l,P=h,I=u,D=f,O=g,q=p,tt=m,$=A)):(F=h,X=f,W=p,ut=A,h>=0?(S=l,P=c,I=u,D=d,O=g,q=x,tt=m,$=v):(S=c,P=l,I=d,D=u,O=x,q=g,tt=v,$=m)),F===0)return null;let st=S/F,ft=P/F,Tt=1/F,Lt=I-st*X,Dt=D-ft*X,ot=O-st*W,Ct=q-ft*W,Bt=tt-st*ut,Kt=$-ft*ut,Et=Bt*Ct-Kt*ot,Zt=Lt*Kt-Dt*Bt,Ne=ot*Dt-Ct*Lt;if(s){if(Et<0||Zt<0||Ne<0)return null}else if((Et<0||Zt<0||Ne<0)&&(Et>0||Zt>0||Ne>0))return null;let Xt=Et+Zt+Ne;if(Xt===0)return null;let ae=Tt*(Et*X+Zt*W+Ne*ut);return(Xt>0?ae<0:ae>0)?null:this.at(ae/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ff=new Ce,nr=new mc,Ul=new bn,zf=new C,Fl=new C,zl=new C,Hl=new C,Hf=new C,Df=new C,Bf=new C,Dl=new xt,Bl=new xt,Zl=new xt,Ou=new De,Vl=new De,Zf=new C,Gl=new C,ii=class extends Oi{constructor(t=new ui,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Vl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ou.fromBufferAttribute(a[c],e),o?Vl.addScaledVector(Ou,u):Vl.addScaledVector(Ou.sub(i),u))}i.add(Vl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(Ul.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Ul,zf)===null||nr.origin.distanceToSquared(zf)>(t.far-t.near)**2))&&(Ff.copy(r).invert(),nr.copy(t.ray).applyMatrix4(Ff),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let R=v,b=A;R<b;R+=3){let T=o.getX(R),S=o.getX(R+1),P=o.getX(R+2);s=jl(this,m,t,i,c,h,u,T,S,P),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),A=o.getX(p+1),R=o.getX(p+2);s=jl(this,a,t,i,c,h,u,v,A,R),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let R=v,b=A;R<b;R+=3){let T=R,S=R+1,P=R+2;s=jl(this,m,t,i,c,h,u,T,S,P),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,A=p+1,R=p+2;s=jl(this,a,t,i,c,h,u,v,A,R),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function tg(n,t,e,i,s,r,a,o){let l;if(t.side===Ui?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Gs,o),l===null)return null;Gl.copy(o),Gl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Gl);return c<e.near||c>e.far?null:{distance:c,point:Gl.clone(),object:n}}function jl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Fl),n.getVertexAttribute("position",l,zl),n.getVertexAttribute("position",c,Hl);let h=tg(n,t,e,i,Fl,zl,Hl,Zf);if(h){let u=new C;oa.getBarycoord(Zf,Fl,zl,Hl,u),s&&(n.getVertexAttribute("uv",o,Dl),n.getVertexAttribute("uv",l,Bl),n.getVertexAttribute("uv",c,Zl),h.uv=new xt().addScaledVector(Dl,u.x).addScaledVector(Bl,u.y).addScaledVector(Zl,u.z)),r&&(n.getVertexAttribute("uv1",o,Dl),n.getVertexAttribute("uv1",l,Bl),n.getVertexAttribute("uv1",c,Zl),h.uv1=new xt().addScaledVector(Dl,u.x).addScaledVector(Bl,u.y).addScaledVector(Zl,u.z)),a&&(n.getVertexAttribute("normal",o,Hf),n.getVertexAttribute("normal",l,Df),n.getVertexAttribute("normal",c,Bf),h.normal=new C().addScaledVector(Hf,u.x).addScaledVector(Df,u.y).addScaledVector(Bf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};oa.getNormal(Fl,zl,Hl,d.normal),h.face=d,h.barycoord=u}return h}var uo=class extends ki{constructor(t=null,e=1,i=1,s,r,a,o,l,c=hi,h=hi,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var da=class extends Ii{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new Ce,Vf=new Ce,Ql=[],Gf=new sn,eg=new Ce,Ka=new ii,Xa=new bn,fo=class extends ii{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),Gf.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(Gf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),Xa.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(i),t.ray.intersectsSphere(Xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),Vf.multiplyMatrices(i,jr),Ka.matrixWorld=Vf,Ka.raycast(t,Ql);for(let a=0,o=Ql.length;a<o;a++){let l=Ql[a];l.instanceId=r,l.object=this,e.push(l)}Ql.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,Bc,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new bn,ig=new xt(.5,.5),ql=new C,Fs=class{constructor(t=new oi,e=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Tn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],A=r[13],R=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-g,b-v).normalize(),s[1].setComponents(c+a,f+h,m+g,b+v).normalize(),s[2].setComponents(c+o,f+u,m+x,b+A).normalize(),s[3].setComponents(c-o,f-u,m-x,b-A).normalize(),i)s[4].setComponents(l,d,p,R).normalize(),s[5].setComponents(c-l,f-d,m-p,b-R).normalize();else if(s[4].setComponents(c-l,f-d,m-p,b-R).normalize(),e===Tn)s[5].setComponents(c+l,f+d,m+p,b+R).normalize();else if(e===ea)s[5].setComponents(l,d,p,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=ig.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ql.x=s.normal.x>0?t.max.x:t.min.x,ql.y=s.normal.y>0?t.max.y:t.min.y,ql.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jf=new Ce,gc=class n{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fs),i[s].setFromProjectionMatrix(jf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var po=class extends ki{constructor(t=[],e=Rs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},An=class extends ki{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _s=class extends ki{constructor(t,e,i=Bn,s,r,a,o=hi,l=hi,c,h=ns,u=1){if(h!==ns&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ra(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mo=class extends _s{constructor(t,e=Bn,i=Rs,s,r,a=hi,o=hi,l,c=ns){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},go=class extends ki{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class n extends ui{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function g(x,p,m,v,A,R,b,T,S,P,F){let I=R/S,D=b/P,X=R/2,O=b/2,q=T/2,W=S+1,tt=P+1,$=0,ut=0,st=new C;for(let ft=0;ft<tt;ft++){let Tt=ft*D-O;for(let Lt=0;Lt<W;Lt++){let Dt=Lt*I-X;st[x]=Dt*v,st[p]=Tt*A,st[m]=q,c.push(st.x,st.y,st.z),st[x]=0,st[p]=0,st[m]=T>0?1:-1,h.push(st.x,st.y,st.z),u.push(Lt/S),u.push(1-ft/P),$+=1}}for(let ft=0;ft<P;ft++)for(let Tt=0;Tt<S;Tt++){let Lt=d+Tt+W*ft,Dt=d+Tt+W*(ft+1),ot=d+(Tt+1)+W*(ft+1),Ct=d+(Tt+1)+W*ft;l.push(Lt,Dt,Ct),l.push(Dt,ot,Ct),ut+=6}o.addGroup(f,ut,F),f+=ut,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ys=class n extends ui{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ni=class n extends ui{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],p=i/2,m=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function v(){let R=new C,b=new C,T=0,S=(e-t)/i;for(let P=0;P<=r;P++){let F=[],I=P/r,D=I*(e-t)+t;for(let X=0;X<=s;X++){let O=X/s,q=O*l+o,W=Math.sin(q),tt=Math.cos(q);b.x=D*W,b.y=-I*i+p,b.z=D*tt,u.push(b.x,b.y,b.z),R.set(W,S,tt).normalize(),d.push(R.x,R.y,R.z),f.push(O,1-I),F.push(g++)}x.push(F)}for(let P=0;P<s;P++)for(let F=0;F<r;F++){let I=x[F][P],D=x[F+1][P],X=x[F+1][P+1],O=x[F][P+1];(t>0||F!==0)&&(h.push(I,D,O),T+=3),(e>0||F!==r-1)&&(h.push(D,X,O),T+=3)}c.addGroup(m,T,0),m+=T}function A(R){let b=g,T=new xt,S=new C,P=0,F=R===!0?t:e,I=R===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,p*I,0),d.push(0,I,0),f.push(.5,.5),g++;let D=g;for(let X=0;X<=s;X++){let q=X/s*l+o,W=Math.cos(q),tt=Math.sin(q);S.x=F*tt,S.y=p*I,S.z=F*W,u.push(S.x,S.y,S.z),d.push(0,I,0),T.x=W*.5+.5,T.y=tt*.5*I+.5,f.push(T.x,T.y),g++}for(let X=0;X<s;X++){let O=b+X,q=D+X;R===!0?h.push(q,q+1,O):h.push(q+1,q,O),P+=3}c.addGroup(m,P,R===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,s=[],r=[],a=[],o=new C,l=new Ce;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fa=class extends yn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sc=class extends fa{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Qf=new C,qf=new C,Uu=new bd,Fu=new bd,zu=new bd,lr=class extends yn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new C){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(qf.subVectors(s[0],s[1]).add(s[0]),c=qf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Uu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,p),Fu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,p),zu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),zu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Uu.calc(l),Fu.calc(l),zu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function ng(n,t){let e=1-n;return e*e*t}function sg(n,t){return 2*(1-n)*n*t}function rg(n,t){return n*n*t}function eo(n,t,e,i){return ng(n,t)+sg(n,e)+rg(n,i)}function ag(n,t){let e=1-n;return e*e*e*t}function og(n,t){let e=1-n;return 3*e*e*n*t}function lg(n,t){return 3*(1-n)*n*n*t}function cg(n,t){return n*n*n*t}function io(n,t,e,i,s){return ag(n,t)+og(n,e)+lg(n,i)+cg(n,s)}var So=class extends yn{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(io(t,s.x,r.x,a.x,o.x),io(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mc=class extends yn{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(io(t,s.x,r.x,a.x,o.x),io(t,s.y,r.y,a.y,o.y),io(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mo=class extends yn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends yn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends yn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(eo(t,s.x,r.x,a.x),eo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Es=class extends yn{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(eo(t,s.x,r.x,a.x),eo(t,s.y,r.y,a.y),eo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(kf(o,l.x,c.x,h.x,u.x),kf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},_c=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:lr,CubicBezierCurve:So,CubicBezierCurve3:Mc,EllipseCurve:fa,LineCurve:Mo,LineCurve3:xc,QuadraticBezierCurve:xo,QuadraticBezierCurve3:Es,SplineCurve:_o}),yc=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _c[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new _c[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yo=class extends yc{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Mo(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new xo(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new So(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new _o(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new fa(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vs=class extends yo{constructor(t){super(t),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new yo().fromJSON(s))}return this}};function hg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Qp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=mg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Eo(r,a,e,o,l,c,0),a}function Qp(n,t,e,i,s){let r;if(s===Tg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Wf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Wf(a/i|0,n[a],n[a+1],r);return r&&pa(r,r.next)&&(Ro(r),r=r.next),r}function cr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pa(e,e.next)||ci(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Eo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&_g(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?dg(n,i,s,r):ug(n)){t.push(l.i,n.i,c.i),Ro(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=fg(cr(n),t),Eo(n,t,e,i,s,r,2)):a===2&&pg(n,t,e,i,s,r):Eo(cr(n),t,e,i,s,r,1);break}}}function ug(n){let t=n.prev,e=n,i=n.next;if(ci(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&$a(s,o,r,l,a,c,g.x,g.y)&&ci(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ci(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),x=Math.max(o,l,c),p=Math.max(h,u,d),m=ju(f,g,t,e,i),v=ju(x,p,t,e,i),A=n.prevZ,R=n.nextZ;for(;A&&A.z>=m&&R&&R.z<=v;){if(A.x>=f&&A.x<=x&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&$a(o,h,l,u,c,d,A.x,A.y)&&ci(A.prev,A,A.next)>=0||(A=A.prevZ,R.x>=f&&R.x<=x&&R.y>=g&&R.y<=p&&R!==s&&R!==a&&$a(o,h,l,u,c,d,R.x,R.y)&&ci(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=x&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&$a(o,h,l,u,c,d,A.x,A.y)&&ci(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;R&&R.z<=v;){if(R.x>=f&&R.x<=x&&R.y>=g&&R.y<=p&&R!==s&&R!==a&&$a(o,h,l,u,c,d,R.x,R.y)&&ci(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function fg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!pa(i,s)&&kp(i,e,e.next,s)&&vo(i,s)&&vo(s,i)&&(t.push(i.i,e.i,s.i),Ro(e),Ro(e.next),e=n=s),e=e.next}while(e!==n);return cr(e)}function pg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vg(a,o)){let l=Wp(a,o);a=cr(a,a.next),l=cr(l,l.next),Eo(a,t,e,i,s,r,0),Eo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function mg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Qp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Eg(c))}s.sort(gg);for(let r=0;r<s.length;r++)e=Sg(s[r],e);return e}function gg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Sg(n,t){let e=Mg(n,t);if(!e)return t;let i=Wp(e,n);return cr(i,i.next),cr(e,e.next)}function Mg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(pa(n,e))return e;do{if(pa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&qp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);vo(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&xg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function xg(n,t){return ci(n.prev,n,t.prev)<0&&ci(t.next,n,n.next)<0}function _g(n,t,e,i){let s=n;do s.z===0&&(s.z=ju(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yg(s)}function yg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function ju(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Eg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function qp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function $a(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&qp(n,t,e,i,s,r,a,o)}function vg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Rg(n,t)&&(vo(n,t)&&vo(t,n)&&Pg(n,t)&&(ci(n.prev,n,t.prev)||ci(n,t.prev,t))||pa(n,t)&&ci(n.prev,n,n.next)>0&&ci(t.prev,t,t.next)>0)}function ci(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pa(n,t){return n.x===t.x&&n.y===t.y}function kp(n,t,e,i){let s=Wl(ci(n,t,e)),r=Wl(ci(n,t,i)),a=Wl(ci(e,i,n)),o=Wl(ci(e,i,t));return!!(s!==r&&a!==o||s===0&&kl(n,e,t)||r===0&&kl(n,i,t)||a===0&&kl(e,n,i)||o===0&&kl(e,t,i))}function kl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wl(n){return n>0?1:n<0?-1:0}function Rg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function vo(n,t){return ci(n.prev,n,n.next)<0?ci(n,t,n.next)>=0&&ci(n,n.prev,t)>=0:ci(n,t,n.prev)<0||ci(n,n.next,t)<0}function Pg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Wp(n,t){let e=Qu(n.i,n.x,n.y),i=Qu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wf(n,t,e,i){let s=Qu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ro(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var qu=class{static triangulate(t,e,i=2){return hg(t,e,i)}},rr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Kf(t),Xf(i,t);let a=t.length;e.forEach(Kf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Xf(i,e[l]);let o=qu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Kf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var zs=class n extends ui{constructor(t=new vs([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:bg,A,R=!1,b,T,S,P;if(m){A=m.getSpacedPoints(h),R=!0,d=!1;let ht=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,ht),T=new C,S=new C,P=new C}d||(p=0,f=0,g=0,x=0);let F=o.extractPoints(c),I=F.shape,D=F.holes;!rr.isClockWise(I)&&(I=I.reverse());for(let ht=0,Pt=D.length;ht<Pt;ht++){let yt=D[ht];rr.isClockWise(yt)&&(D[ht]=yt.reverse())}function O(ht){let yt=10000000000000001e-36,Jt=ht[0];for(let It=1;It<=ht.length;It++){let ne=It%ht.length,Gt=ht[ne],pe=Gt.x-Jt.x,Se=Gt.y-Jt.y,Re=pe*pe+Se*Se,z=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Jt.x),Math.abs(Jt.y)),Le=yt*z*z;if(Re<=Le){ht.splice(ne,1),It--;continue}Jt=Gt}}O(I),D.forEach(O);let q=D.length,W=I;for(let ht=0;ht<q;ht++){let Pt=D[ht];I=I.concat(Pt)}function tt(ht,Pt,yt){return Pt||se("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Pt,yt)}let $=I.length;function ut(ht,Pt,yt){let Jt,It,ne,Gt=ht.x-Pt.x,pe=ht.y-Pt.y,Se=yt.x-ht.x,Re=yt.y-ht.y,z=Gt*Gt+pe*pe,Le=Gt*Re-pe*Se;if(Math.abs(Le)>Number.EPSILON){let Me=Math.sqrt(z),ze=Math.sqrt(Se*Se+Re*Re),bt=Pt.x-pe/Me,ke=Pt.y+Gt/Me,Yt=yt.x-Re/ze,Z=yt.y+Se/ze,E=((Yt-bt)*Re-(Z-ke)*Se)/(Gt*Re-pe*Se);Jt=bt+Gt*E-ht.x,It=ke+pe*E-ht.y;let M=Jt*Jt+It*It;if(M<=2)return new xt(Jt,It);ne=Math.sqrt(M/2)}else{let Me=!1;Gt>Number.EPSILON?Se>Number.EPSILON&&(Me=!0):Gt<-Number.EPSILON?Se<-Number.EPSILON&&(Me=!0):Math.sign(pe)===Math.sign(Re)&&(Me=!0),Me?(Jt=-pe,It=Gt,ne=Math.sqrt(z)):(Jt=Gt,It=pe,ne=Math.sqrt(z/2))}return new xt(Jt/ne,It/ne)}let st=[];for(let ht=0,Pt=W.length,yt=Pt-1,Jt=ht+1;ht<Pt;ht++,yt++,Jt++)yt===Pt&&(yt=0),Jt===Pt&&(Jt=0),st[ht]=ut(W[ht],W[yt],W[Jt]);let ft=[],Tt,Lt=st.concat();for(let ht=0,Pt=q;ht<Pt;ht++){let yt=D[ht];Tt=[];for(let Jt=0,It=yt.length,ne=It-1,Gt=Jt+1;Jt<It;Jt++,ne++,Gt++)ne===It&&(ne=0),Gt===It&&(Gt=0),Tt[Jt]=ut(yt[Jt],yt[ne],yt[Gt]);ft.push(Tt),Lt=Lt.concat(Tt)}let Dt;if(p===0)Dt=rr.triangulateShape(W,D);else{let ht=[],Pt=[];for(let yt=0;yt<p;yt++){let Jt=yt/p,It=f*Math.cos(Jt*Math.PI/2),ne=g*Math.sin(Jt*Math.PI/2)+x;for(let Gt=0,pe=W.length;Gt<pe;Gt++){let Se=tt(W[Gt],st[Gt],ne);Zt(Se.x,Se.y,-It),Jt===0&&ht.push(Se)}for(let Gt=0,pe=q;Gt<pe;Gt++){let Se=D[Gt];Tt=ft[Gt];let Re=[];for(let z=0,Le=Se.length;z<Le;z++){let Me=tt(Se[z],Tt[z],ne);Zt(Me.x,Me.y,-It),Jt===0&&Re.push(Me)}Jt===0&&Pt.push(Re)}}Dt=rr.triangulateShape(ht,Pt)}let ot=Dt.length,Ct=g+x;for(let ht=0;ht<$;ht++){let Pt=d?tt(I[ht],Lt[ht],Ct):I[ht];R?(S.copy(b.normals[0]).multiplyScalar(Pt.x),T.copy(b.binormals[0]).multiplyScalar(Pt.y),P.copy(A[0]).add(S).add(T),Zt(P.x,P.y,P.z)):Zt(Pt.x,Pt.y,0)}for(let ht=1;ht<=h;ht++)for(let Pt=0;Pt<$;Pt++){let yt=d?tt(I[Pt],Lt[Pt],Ct):I[Pt];R?(S.copy(b.normals[ht]).multiplyScalar(yt.x),T.copy(b.binormals[ht]).multiplyScalar(yt.y),P.copy(A[ht]).add(S).add(T),Zt(P.x,P.y,P.z)):Zt(yt.x,yt.y,u/h*ht)}for(let ht=p-1;ht>=0;ht--){let Pt=ht/p,yt=f*Math.cos(Pt*Math.PI/2),Jt=g*Math.sin(Pt*Math.PI/2)+x;for(let It=0,ne=W.length;It<ne;It++){let Gt=tt(W[It],st[It],Jt);Zt(Gt.x,Gt.y,u+yt)}for(let It=0,ne=D.length;It<ne;It++){let Gt=D[It];Tt=ft[It];for(let pe=0,Se=Gt.length;pe<Se;pe++){let Re=tt(Gt[pe],Tt[pe],Jt);R?Zt(Re.x,Re.y+A[h-1].y,A[h-1].x+yt):Zt(Re.x,Re.y,u+yt)}}}Bt(),Kt();function Bt(){let ht=s.length/3;if(d){let Pt=0,yt=$*Pt;for(let Jt=0;Jt<ot;Jt++){let It=Dt[Jt];Ne(It[2]+yt,It[1]+yt,It[0]+yt)}Pt=h+p*2,yt=$*Pt;for(let Jt=0;Jt<ot;Jt++){let It=Dt[Jt];Ne(It[0]+yt,It[1]+yt,It[2]+yt)}}else{for(let Pt=0;Pt<ot;Pt++){let yt=Dt[Pt];Ne(yt[2],yt[1],yt[0])}for(let Pt=0;Pt<ot;Pt++){let yt=Dt[Pt];Ne(yt[0]+$*h,yt[1]+$*h,yt[2]+$*h)}}i.addGroup(ht,s.length/3-ht,0)}function Kt(){let ht=s.length/3,Pt=0;Et(W,Pt),Pt+=W.length;for(let yt=0,Jt=D.length;yt<Jt;yt++){let It=D[yt];Et(It,Pt),Pt+=It.length}i.addGroup(ht,s.length/3-ht,1)}function Et(ht,Pt){let yt=ht.length;for(;--yt>=0;){let Jt=yt,It=yt-1;It<0&&(It=ht.length-1);for(let ne=0,Gt=h+p*2;ne<Gt;ne++){let pe=$*ne,Se=$*(ne+1),Re=Pt+Jt+pe,z=Pt+It+pe,Le=Pt+It+Se,Me=Pt+Jt+Se;Xt(Re,z,Le,Me)}}}function Zt(ht,Pt,yt){l.push(ht),l.push(Pt),l.push(yt)}function Ne(ht,Pt,yt){ae(ht),ae(Pt),ae(yt);let Jt=s.length/3,It=v.generateTopUV(i,s,Jt-3,Jt-2,Jt-1);ce(It[0]),ce(It[1]),ce(It[2])}function Xt(ht,Pt,yt,Jt){ae(ht),ae(Pt),ae(Jt),ae(Pt),ae(yt),ae(Jt);let It=s.length/3,ne=v.generateSideWallUV(i,s,It-6,It-3,It-2,It-1);ce(ne[0]),ce(ne[1]),ce(ne[3]),ce(ne[1]),ce(ne[2]),ce(ne[3])}function ae(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function ce(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ag(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _c[s.type]().fromJSON(s)),new n(i,t.options)}},bg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,l),new xt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-u),new xt(d,1-g),new xt(x,1-m)]:[new xt(o,1-l),new xt(h,1-u),new xt(f,1-g),new xt(p,1-m)]}};function Ag(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hr=class n extends ui{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new C,d=new xt,f=new C,g=new C,x=new C,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let A=i+v*h*s,R=Math.sin(A),b=Math.cos(A);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*R,u.y=t[T].y,u.z=t[T].x*b,a.push(u.x,u.y,u.z),d.x=v/e,d.y=T/(t.length-1),o.push(d.x,d.y);let S=l[3*T+0]*R,P=l[3*T+1],F=l[3*T+0]*b;c.push(S,P,F)}}for(let v=0;v<e;v++)for(let A=0;A<t.length-1;A++){let R=A+v*t.length,b=R,T=R+t.length,S=R+t.length+1,P=R+1;r.push(b,T,P),r.push(S,P,T)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var wn=class n extends ui{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let A=0;A<c;A++){let R=A*u-r;g.push(R,-v,0),x.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let A=v+c*m,R=v+c*(m+1),b=v+1+c*(m+1),T=v+1+c*m;f.push(A,R,T),f.push(R,b,T)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class n extends ui{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let v=[],A=m/i,R=a+A*o,b=t*Math.cos(R),T=Math.sqrt(t*t-b*b),S=0;m===0&&a===0?S=.5/e:m===i&&l===Math.PI&&(S=-.5/e);for(let P=0;P<=e;P++){let F=P/e,I=s+F*r;u.x=-T*Math.cos(I),u.y=b,u.z=T*Math.sin(I),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(F+S,1-A),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let A=h[m][v+1],R=h[m][v],b=h[m+1][v],T=h[m+1][v+1];(m!==0||a>0)&&f.push(A,R,T),(m!==i-1||l<Math.PI)&&f.push(R,b,T)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hs=class n extends ui{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new C,f=new C,g=new C;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,A=(s+1)*(x-1)+p,R=(s+1)*x+p;l.push(m,v,R),l.push(v,A,R)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var dr=class n extends ui{constructor(t=new Es(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new xt,h=new C,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function x(){for(let A=0;A<e;A++)p(A);p(r===!1?e:0),v(),m()}function p(A){h=t.getPointAt(A/e,h);let R=a.normals[A],b=a.binormals[A];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,P=Math.sin(S),F=-Math.cos(S);l.x=F*R.x+P*b.x,l.y=F*R.y+P*b.y,l.z=F*R.z+P*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let R=1;R<=s;R++){let b=(s+1)*(A-1)+(R-1),T=(s+1)*A+(R-1),S=(s+1)*A+R,P=(s+1)*(A-1)+R;g.push(b,T,P),g.push(T,S,P)}}function v(){for(let A=0;A<=e;A++)for(let R=0;R<=s;R++)c.x=A/e,c.y=R/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new _c[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Po=class extends ui{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,s=new C,r=new C;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let g=d,x=Math.min(o.count,d+f);g<x;g+=3)for(let p=0;p<3;p++){let m=o.getX(g+p),v=o.getX(g+(p+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,v),$f(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),$f(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ye(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function $f(n,t,e){let i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Yf(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Yf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Wi(n){let t={};for(let e=0;e<n.length;e++){let i=Mr(n[e]);for(let s in i)t[s]=i[s]}return t}function Yf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ad(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var qo={clone:Mr,merge:Wi},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new de().setHex(s.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new De().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ec=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ni=class extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var To=class extends as{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vc=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Kl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ds=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends Ds{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vu:r=t,o=2*e-i;break;case Gu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vu:a=t,l=2*i-e;break;case Gu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,A=(-1-f)*p+(1.5+f)*x+.5*g,R=f*p-f*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+v*a[c+b]+A*a[l+b]+R*a[u+b];return r}},Tc=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},bc=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ac=class extends Ds{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=f*d+g*2,v=u[m],A=u[m+1],R=t*d+g*2,b=h[R],T=h[R+1],S=Lg(i,e,v,b,s);r[g]=Kp(S,x,A,T,p)}return r}};function Kp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ng(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Lg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Kp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ng(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Kl(t.settings)&&(i.settings={inTangents:Qr(t.settings.inTangents,Array),outTangents:Qr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case uc:e=this.InterpolantFactoryMethodLinear;break;case ec:e=this.InterpolantFactoryMethodSmooth;break;case Bu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return re("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return ec;case this.InterpolantFactoryMethodBezier:return Bu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Kl(this.settings)&&(tp(this.settings.inTangents,t),tp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Kl(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&y0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ec,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ep(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=uc;var Bs=class extends En{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=no;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};wc.prototype.ValueTypeName="color";var Cc=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};Cc.prototype.ValueTypeName="number";var Ic=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},bo=class extends En{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends En{constructor(t,e,i){super(t,e,i)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=no;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};Nc.prototype.ValueTypeName="vector";var nc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(ip(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!ip(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ip(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Lc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new Lc,ma=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=new WeakMap,Jc=class extends ma{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=nc.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=qr.get(a);u===void 0&&(u=[],qr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=ia("img");function l(){h(),e&&e(this);let u=qr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}qr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),nc.remove(`image:${t}`);let d=qr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}qr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nc.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ao=class extends ma{constructor(t){super(t)}load(t,e,i,s){let r=new ki,a=new Jc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},ga=class extends Oi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wo=class extends ga{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hu=new Ce,np=new C,sp=new C,Co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;np.setFromMatrixPosition(t.matrixWorld),e.position.copy(np),sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Hu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ea||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xl=new C,$l=new Mn,ts=new C,Io=class extends Oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xl,$l,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,$l,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Xl,$l,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,$l,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Us=new C,rp=new xt,ap=new xt,qi=class extends Io{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,rp,ap),e.subVectors(ap,rp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ya*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ku=class extends Co{constructor(){super(new qi(90,1,.5,500)),this.isPointLightShadow=!0}},No=class extends ga{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Lo=class extends Io{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wu=class extends Co{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jo=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oi.DEFAULT_UP),this.updateMatrix(),this.target=new Oi,this.shadow=new Wu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Oo=class extends ui{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Vs=class extends ha{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var kr=-90,Wr=1,Sa=class extends Oi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qi(kr,Wr,t,e);s.layers=this.layers,this.add(s);let r=new qi(kr,Wr,t,e);r.layers=this.layers,this.add(r);let a=new qi(kr,Wr,t,e);a.layers=this.layers,this.add(a);let o=new qi(kr,Wr,t,e);o.layers=this.layers,this.add(o);let l=new qi(kr,Wr,t,e);l.layers=this.layers,this.add(l);let c=new qi(kr,Wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oc=class extends qi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wd="\\[\\]\\.:\\/",Jg=new RegExp("["+wd+"]","g"),Cd="[^"+wd+"]",Og="[^"+wd.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",Cd),Fg=/(WCOD+)?/.source.replace("WCOD",Og),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cd),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cd),Dg=new RegExp("^"+Ug+Fg+zg+Hg+"$"),Bg=["material","materials","bones","map"],Yl=["__proto__","constructor","prototype"],Ku=class{constructor(t,e,i){let s=i||ei.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ei=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(t){let e=Dg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yl.includes(i)||Yl.includes(e.objectIndex)||Yl.includes(s)||Yl.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ei.Composite=Ku;ei.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ei.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ei.prototype.GetterByBindingType=[ei.prototype._getValue_direct,ei.prototype._getValue_array,ei.prototype._getValue_arrayElement,ei.prototype._getValue_toArray];ei.prototype.SetterByBindingTypeAndVersioning=[[ei.prototype._setValue_direct,ei.prototype._setValue_direct_setNeedsUpdate,ei.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ei.prototype._setValue_array,ei.prototype._setValue_array_setNeedsUpdate,ei.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ei.prototype._setValue_arrayElement,ei.prototype._setValue_arrayElement_setNeedsUpdate,ei.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ei.prototype._setValue_fromArray,ei.prototype._setValue_fromArray_setNeedsUpdate,ei.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);var Xu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var op=new C,tc=new C,Kr=new C,Xr=new C,Du=new C,Zg=new C,Vg=new C,Uo=class{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){op.subVectors(t,this.start),tc.subVectors(this.end,this.start);let i=tc.dot(tc);if(i===0)return 0;let r=tc.dot(op)/i;return e&&(r=me(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Zg,i=Vg){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;Kr.subVectors(c,o),Xr.subVectors(h,l),Du.subVectors(o,l);let u=Kr.dot(Kr),d=Xr.dot(Xr),f=Xr.dot(Du);if(u<=s&&d<=s)return e.copy(o),i.copy(l),e.distanceToSquared(i);if(u<=s)r=0,a=f/d,a=me(a,0,1);else{let g=Kr.dot(Du);if(d<=s)a=0,r=me(-g/u,0,1);else{let x=Kr.dot(Xr),p=u*d-x*x;p!==0?r=me((x*f-g*d)/p,0,1):r=0,a=(x*r+f)/d,a<0?(a=0,r=me(-g/u,0,1)):a>1&&(a=1,r=me((x-g)/u,0,1))}}return e.copy(o).addScaledVector(Kr,r),i.copy(l).addScaledVector(Xr,a),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Id(n,t,e,i){let s=Gg(i);switch(e){case Sd:return n*t;case Bc:return n*t/s.components*s.byteLength;case Zc:return n*t/s.components*s.byteLength;case Qs:return n*t*2/s.components*s.byteLength;case Vc:return n*t*2/s.components*s.byteLength;case Md:return n*t*3/s.components*s.byteLength;case Vn:return n*t*4/s.components*s.byteLength;case Gc:return n*t*4/s.components*s.byteLength;case Ho:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:case kc:return Math.max(n,16)*Math.max(t,8)/4;case jc:case qc:return Math.max(n,8)*Math.max(t,8)/2;case Wc:case Kc:case $c:case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xc:case Vo:case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case mh:case gh:case Sh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mh:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Go:case _h:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gg(n){switch(n){case un:case fd:return{byteLength:1,components:1};case _a:case pd:case Zn:return{byteLength:2,components:1};case Hc:case Dc:return{byteLength:2,components:4};case Bn:case zc:case rn:return{byteLength:4,components:1};case md:case gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wg(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let x=d[f],p=d[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let p=d[g];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,nS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sS=`#ifdef USE_BATCHING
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
#endif`,rS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cS=`#ifdef USE_IRIDESCENCE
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
#endif`,hS=`#ifdef USE_BUMPMAP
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
#endif`,uS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,SS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,MS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xS=`#define PI 3.141592653589793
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
} // validated`,_S=`vec3 transformedNormal = objectNormal;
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
#endif`,yS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ES=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PS="gl_FragColor = linearToOutputTexel( gl_FragColor );",TS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bS=`#ifdef USE_ENVMAP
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
#endif`,AS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IS=`#ifdef USE_ENVMAP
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
#endif`,NS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,US=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,FS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,DS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,BS=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ZS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,QS=`PhysicalMaterial material;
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
#endif`,qS=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,kS=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,WS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,KS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,XS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,$S=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,YS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rM=`#if defined( USE_POINTS_UV )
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
#endif`,aM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cM=`#if defined( USE_MORPHCOLORS )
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
#endif`,hM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uM=`#ifdef USE_MORPHTARGETS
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
#endif`,dM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,MM=`#ifdef USE_NORMALMAP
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
#endif`,xM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,NM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,JM=`float getShadowMask() {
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
}`,OM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UM=`#ifdef USE_SKINNING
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
#endif`,FM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zM=`#ifdef USE_SKINNING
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
#endif`,HM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ZM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VM=`#ifdef USE_TRANSMISSION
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
#endif`,GM=`#ifdef USE_TRANSMISSION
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
#endif`,jM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KM=`uniform sampler2D t2D;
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
}`,XM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$M=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,Ex=`#define TOON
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
}`,vx=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,bx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:Kg,alphahash_pars_fragment:Xg,alphamap_fragment:$g,alphamap_pars_fragment:Yg,alphatest_fragment:tS,alphatest_pars_fragment:eS,aomap_fragment:iS,aomap_pars_fragment:nS,batching_pars_vertex:sS,batching_vertex:rS,begin_vertex:aS,beginnormal_vertex:oS,bsdfs:lS,iridescence_fragment:cS,bumpmap_pars_fragment:hS,clipping_planes_fragment:uS,clipping_planes_pars_fragment:dS,clipping_planes_pars_vertex:fS,clipping_planes_vertex:pS,color_fragment:mS,color_pars_fragment:gS,color_pars_vertex:SS,color_vertex:MS,common:xS,defaultnormal_vertex:_S,displacementmap_pars_vertex:yS,displacementmap_vertex:ES,emissivemap_fragment:vS,emissivemap_pars_fragment:RS,colorspace_fragment:PS,colorspace_pars_fragment:TS,envmap_fragment:bS,envmap_common_pars_fragment:AS,envmap_pars_fragment:wS,envmap_pars_vertex:CS,envmap_physical_pars_fragment:BS,envmap_vertex:IS,fog_vertex:NS,fog_pars_vertex:LS,fog_fragment:JS,fog_pars_fragment:OS,gradientmap_pars_fragment:US,lightmap_pars_fragment:FS,lights_lambert_fragment:zS,lights_lambert_pars_fragment:HS,lights_pars_begin:DS,lights_toon_fragment:ZS,lights_toon_pars_fragment:VS,lights_phong_fragment:GS,lights_phong_pars_fragment:jS,lights_physical_fragment:QS,lights_physical_pars_fragment:qS,lights_fragment_begin:kS,lights_fragment_maps:WS,lights_fragment_end:KS,lightprobes_pars_fragment:XS,logdepthbuf_fragment:$S,logdepthbuf_pars_fragment:YS,logdepthbuf_pars_vertex:tM,logdepthbuf_vertex:eM,map_fragment:iM,map_pars_fragment:nM,map_particle_fragment:sM,map_particle_pars_fragment:rM,metalnessmap_fragment:aM,metalnessmap_pars_fragment:oM,morphinstance_vertex:lM,morphcolor_vertex:cM,morphnormal_vertex:hM,morphtarget_pars_vertex:uM,morphtarget_vertex:dM,normal_fragment_begin:fM,normal_fragment_maps:pM,normal_pars_fragment:mM,normal_pars_vertex:gM,normal_vertex:SM,normalmap_pars_fragment:MM,clearcoat_normal_fragment_begin:xM,clearcoat_normal_fragment_maps:_M,clearcoat_pars_fragment:yM,iridescence_pars_fragment:EM,opaque_fragment:vM,packing:RM,premultiplied_alpha_fragment:PM,project_vertex:TM,dithering_fragment:bM,dithering_pars_fragment:AM,roughnessmap_fragment:wM,roughnessmap_pars_fragment:CM,shadowmap_pars_fragment:IM,shadowmap_pars_vertex:NM,shadowmap_vertex:LM,shadowmask_pars_fragment:JM,skinbase_vertex:OM,skinning_pars_vertex:UM,skinning_vertex:FM,skinnormal_vertex:zM,specularmap_fragment:HM,specularmap_pars_fragment:DM,tonemapping_fragment:BM,tonemapping_pars_fragment:ZM,transmission_fragment:VM,transmission_pars_fragment:GM,uv_pars_fragment:jM,uv_pars_vertex:QM,uv_vertex:qM,worldpos_vertex:kM,background_vert:WM,background_frag:KM,backgroundCube_vert:XM,backgroundCube_frag:$M,cube_vert:YM,cube_frag:tx,depth_vert:ex,depth_frag:ix,distance_vert:nx,distance_frag:sx,equirect_vert:rx,equirect_frag:ax,linedashed_vert:ox,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:dx,meshmatcap_vert:fx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:Sx,meshphong_frag:Mx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:yx,meshtoon_frag:Ex,points_vert:vx,points_frag:Rx,shadow_vert:Px,shadow_frag:Tx,sprite_vert:bx,sprite_frag:Ax},Ko=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ui,blending:pr});r.uniforms.tEquirect.value=e;let a=new ii(s,r),o=e.minFilter;return e.minFilter===gr&&(e.minFilter=nn),new Sa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ph=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new ii(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rs||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$p(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Th(n,t,e){return new Ko(n,{minFilter:gr,generateMipmaps:t,type:Zn,colorSpace:so,depthBuffer:e})}function va(n,t,e){return new Cn({name:n,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:Ui,blending:pr,depthTest:!1,depthWrite:!1})}function $p(n){return va(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yp(n){return va(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wx=256,tm=256,Cx=512,Jd=class{constructor(t){this._cubeMapGenerator=new Ph(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qo(6/r),16),wx),o=Math.min(2*a,tm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Th(a,!1,!1),i.texture.minFilter=nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ix());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rs||t.mapping===js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qo(s),tm),Cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Th(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ix(){return va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ut={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},an={basic:{uniforms:Wi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Wi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Wi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Wi([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Wi([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Wi([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Wi([Ut.points,Ut.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Wi([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Wi([Ut.common,Ut.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Wi([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Wi([Ut.sprite,Ut.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Wi([Ut.common,Ut.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Wi([Ut.lights,Ut.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};an.physical={uniforms:Wi([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var vh={r:0,b:0,g:0},Nx=new Ce,_m=new ge;_m.set(-1,0,0,0,1,0,0,0,1);function Lx(n,t,e,i,s,r){let a=new de(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function x(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let S=T.mapping;(S===Rs||S===js||S===Fo||S===zo)&&b.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(b):T=t.get(T)}return T}function p(b){let T=b.background,S=f.get(b);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},f.set(b,S));let P=b.backgroundBlurriness;if(S.texture!==T||S.version!==T.pmremVersion||S.blurriness!==P){let F=T.image;if(!(F&&(T.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;g===null&&(g=new Jd(n)),S.renderTarget=g.fromTexture(T,P,S.renderTarget),S.texture!==T&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),T.addEventListener("dispose",S.onTextureDispose),S.texture=T),S.version=T.pmremVersion,S.blurriness=P}return S.renderTarget.texture}function m(b){let T=!1,S=x(b);S===null?A(a,o):S&&S.isColor&&(A(S,1),T=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,T){let S=x(T);S&&S.isCubeTexture?(c===void 0&&(c=new ii(new Ye(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Mr(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_m),c.material.toneMapped=we.getTransfer(S.colorSpace)!==qe,(h!==S||u!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ii(new wn(2,2),new Cn({name:"BackgroundMaterial",uniforms:Mr(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=we.getTransfer(S.colorSpace)!==qe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function A(b,T){b.getRGB(vh,Ad(n)),e.buffers.color.setClear(vh.r,vh.g,vh.b,T,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,A(a,o)},render:m,addToRenderList:v,dispose:R}}function Jx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,X,O,q,W){let tt=!1,$=u(D,q,O,X);r!==$&&(r=$,c(r.object)),tt=f(D,q,O,W),tt&&g(D,q,O,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,R(D,X,O,q),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,X,O,q){let W=q.wireframe===!0,tt=i[X.id];tt===void 0&&(tt={},i[X.id]=tt);let $=D.isInstancedMesh===!0?D.id:0,ut=tt[$];ut===void 0&&(ut={},tt[$]=ut);let st=ut[O.id];st===void 0&&(st={},ut[O.id]=st);let ft=st[W];return ft===void 0&&(ft=d(l()),st[W]=ft),ft}function d(D){let X=[],O=[],q=[];for(let W=0;W<e;W++)X[W]=0,O[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:O,attributeDivisors:q,object:D,attributes:{},index:null}}function f(D,X,O,q){let W=r.attributes,tt=X.attributes,$=0,ut=O.getAttributes();for(let st in ut)if(ut[st].location>=0){let Tt=W[st],Lt=tt[st];if(Lt===void 0&&(st==="instanceMatrix"&&D.instanceMatrix&&(Lt=D.instanceMatrix),st==="instanceColor"&&D.instanceColor&&(Lt=D.instanceColor)),Tt===void 0||Tt.attribute!==Lt||Lt&&Tt.data!==Lt.data)return!0;$++}return r.attributesNum!==$||r.index!==q}function g(D,X,O,q){let W={},tt=X.attributes,$=0,ut=O.getAttributes();for(let st in ut)if(ut[st].location>=0){let Tt=tt[st];Tt===void 0&&(st==="instanceMatrix"&&D.instanceMatrix&&(Tt=D.instanceMatrix),st==="instanceColor"&&D.instanceColor&&(Tt=D.instanceColor));let Lt={};Lt.attribute=Tt,Tt&&Tt.data&&(Lt.data=Tt.data),W[st]=Lt,$++}r.attributes=W,r.attributesNum=$,r.index=q}function x(){let D=r.newAttributes;for(let X=0,O=D.length;X<O;X++)D[X]=0}function p(D){m(D,0)}function m(D,X){let O=r.newAttributes,q=r.enabledAttributes,W=r.attributeDivisors;O[D]=1,q[D]===0&&(n.enableVertexAttribArray(D),q[D]=1),W[D]!==X&&(n.vertexAttribDivisor(D,X),W[D]=X)}function v(){let D=r.newAttributes,X=r.enabledAttributes;for(let O=0,q=X.length;O<q;O++)X[O]!==D[O]&&(n.disableVertexAttribArray(O),X[O]=0)}function A(D,X,O,q,W,tt,$){$===!0?n.vertexAttribIPointer(D,X,O,W,tt):n.vertexAttribPointer(D,X,O,q,W,tt)}function R(D,X,O,q){x();let W=q.attributes,tt=O.getAttributes(),$=X.defaultAttributeValues;for(let ut in tt){let st=tt[ut];if(st.location>=0){let ft=W[ut];if(ft===void 0&&(ut==="instanceMatrix"&&D.instanceMatrix&&(ft=D.instanceMatrix),ut==="instanceColor"&&D.instanceColor&&(ft=D.instanceColor)),ft!==void 0){let Tt=ft.normalized,Lt=ft.itemSize,Dt=t.get(ft);if(Dt===void 0)continue;let ot=Dt.buffer,Ct=Dt.type,Bt=Dt.bytesPerElement,Kt=Ct===n.INT||Ct===n.UNSIGNED_INT||ft.gpuType===zc;if(ft.isInterleavedBufferAttribute){let Et=ft.data,Zt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ne=ft.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Xt=0;Xt<st.locationSize;Xt++)m(st.location+Xt,Et.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Xt=0;Xt<st.locationSize;Xt++)p(st.location+Xt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Xt=0;Xt<st.locationSize;Xt++)A(st.location+Xt,Lt/st.locationSize,Ct,Tt,Zt*Bt,(Ne+Lt/st.locationSize*Xt)*Bt,Kt)}else{if(ft.isInstancedBufferAttribute){for(let Et=0;Et<st.locationSize;Et++)m(st.location+Et,ft.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Et=0;Et<st.locationSize;Et++)p(st.location+Et);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Et=0;Et<st.locationSize;Et++)A(st.location+Et,Lt/st.locationSize,Ct,Tt,Lt*Bt,Lt/st.locationSize*Et*Bt,Kt)}}else if($!==void 0){let Tt=$[ut];if(Tt!==void 0)switch(Tt.length){case 2:n.vertexAttrib2fv(st.location,Tt);break;case 3:n.vertexAttrib3fv(st.location,Tt);break;case 4:n.vertexAttrib4fv(st.location,Tt);break;default:n.vertexAttrib1fv(st.location,Tt)}}}}v()}function b(){F();for(let D in i){let X=i[D];for(let O in X){let q=X[O];for(let W in q){let tt=q[W];for(let $ in tt)h(tt[$].object),delete tt[$];delete q[W]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let X=i[D.id];for(let O in X){let q=X[O];for(let W in q){let tt=q[W];for(let $ in tt)h(tt[$].object),delete tt[$];delete q[W]}}delete i[D.id]}function S(D){for(let X in i){let O=i[X];for(let q in O){let W=O[q];if(W[D.id]===void 0)continue;let tt=W[D.id];for(let $ in tt)h(tt[$].object),delete tt[$];delete W[D.id]}}}function P(D){for(let X in i){let O=i[X],q=D.isInstancedMesh===!0?D.id:0,W=O[q];if(W!==void 0){for(let tt in W){let $=W[tt];for(let ut in $)h($[ut].object),delete $[ut];delete W[tt]}delete O[q],Object.keys(O).length===0&&delete i[X]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:P,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Ox(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ux(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Vn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let P=S===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==un&&S!==rn&&!P&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:R,maxSamples:b,samples:T}}function Fx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new oi,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,A=v*4,R=m.clippingState||null;l.value=R,R=h(g,d,A,f);for(let b=0;b!==A;++b)R[b]=e[b];m.clippingState=R,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,R=f;A!==x;++A,R+=4)a.copy(u[A]).applyMatrix4(v,o),a.normal.toArray(p,R),p[R+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var em=256,zx=3,Hx=20,ym=256,Em=16,Dx=3,Bx=new C,Zx=new de,Ea=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ph(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Bx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Zx));let p=new Sa(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(em,Qo(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===js?this._setSize(t.image.length===0?em:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Th(t,!1,!1),i=Math.log2(t)-zx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Th(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vx(),this._integrationMaterial=Gx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Em);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Dx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ym*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Vx(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ym}u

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
	`)}function Gx(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Em}},`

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
	`)}function jx(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hx}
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
	`)}function Qx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Fo||f===zo)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Ko(g.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Fo||f===zo,x=f===Rs||f===js;if(g||x){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ea(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Ea(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Fo?d.mapping=Rs:f===zo&&(d.mapping=js),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function qx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&is("WebGLRenderer: "+i+" extension not supported."),s}}}function kx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,A=p.count>=65535?ca:la,R=new A(Math.ceil(v/3)*6,1),b=R.array;if(x!==null){let S=x.array;m=x.version;for(let P=0,F=0;P<v;P+=3){let I=S[P+0],D=S[P+1],X=S[P+2];b[F++]=I,b[F++]=D,b[F++]=D,b[F++]=X,b[F++]=X,b[F++]=I}}else{m=p.version;for(let S=0,P=0;S<v;S+=3){let F=S+0,I=S+1,D=S+2;b[P++]=F,b[P++]=I,b[P++]=I,b[P++]=D,b[P++]=D,b[P++]=F}}R.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,R)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Wx(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xx(n,t,e){let i=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let F=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let R=o.attributes.position.count*A,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let T=new Float32Array(R*b*4*u),S=new oo(T,R,b,u);S.type=rn,S.needsUpdate=!0;let P=A*4;for(let I=0;I<u;I++){let D=p[I],X=m[I],O=v[I],q=R*b*4*I;for(let W=0;W<D.count;W++){let tt=W*P;f===!0&&(s.fromBufferAttribute(D,W),T[q+tt+0]=s.x,T[q+tt+1]=s.y,T[q+tt+2]=s.z,T[q+tt+3]=0),g===!0&&(s.fromBufferAttribute(X,W),T[q+tt+4]=s.x,T[q+tt+5]=s.y,T[q+tt+6]=s.z,T[q+tt+7]=0),x===!0&&(s.fromBufferAttribute(O,W),T[q+tt+8]=s.x,T[q+tt+9]=s.y,T[q+tt+10]=s.z,T[q+tt+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new xt(R,b)},i.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function $x(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Yx={[sd]:"LINEAR_TONE_MAPPING",[rd]:"REINHARD_TONE_MAPPING",[ad]:"CINEON_TONE_MAPPING",[od]:"ACES_FILMIC_TONE_MAPPING",[cd]:"AGX_TONE_MAPPING",[hd]:"NEUTRAL_TONE_MAPPING",[ld]:"CUSTOM_TONE_MAPPING"};function t_(n,t,e,i,s,r){let a=new xn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ui;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let u=new Ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ii(h,u),f=new Lo(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,A=[],R=!1,b=performance.now();this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),l!==null&&l.setSize(T,S);for(let P=0;P<A.length;P++){let F=A[P];F.setSize&&F.setSize(T,S)}},this.setEffects=function(T){A=T,R=A.length>0&&A[0].isRenderPass===!0;let S=a.width,P=a.height;A.length>0&&o===null&&(o=new xn(S,P,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(S,P,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&A.some(I=>I.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new _s(S,P),r===!0&&(c.format=os,c.type=Sr)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let I=0;I<A.length;I++){let D=A[I];D.setSize&&D.setSize(S,P),F&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(T,S){if(p||T.toneMapping===In&&A.length===0)return!1;if(v=S,S!==null){let P=S.width,F=S.height;(a.width!==P||a.height!==F)&&this.setSize(P,F)}return R===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=In,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=m,p=!0;let S=performance.now(),P=(S-b)/1e3;b=S;let F=a,I=o;for(let D=0;D<A.length;D++){let X=A[D];X.enabled!==!1&&(X.render(T,I,F,P),X.needsSwap!==!1&&(F=I,I=I===o?l:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,u.defines={},we.getTransfer(g)===qe&&(u.defines.SRGB_TRANSFER="");let D=Yx[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,T.setRenderTarget(v),T.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var vm=new ki,Rm=new _s(1,1),Pm=new mo(1),Tm=new oo,bm=new pc,Am=new po,im=[],nm=[],sm=new Float32Array(16),rm=new Float32Array(9),am=new Float32Array(4);function Ra(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Pi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ti(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ah(n,t){let e=nm[t];e===void 0&&(e=new Int32Array(t),nm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function e_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;n.uniform2fv(this.addr,t),Ti(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pi(e,t))return;n.uniform3fv(this.addr,t),Ti(e,t)}}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;n.uniform4fv(this.addr,t),Ti(e,t)}}function r_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ti(e,t)}else{if(Pi(e,i))return;am.set(i),n.uniformMatrix2fv(this.addr,!1,am),Ti(e,i)}}function a_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ti(e,t)}else{if(Pi(e,i))return;rm.set(i),n.uniformMatrix3fv(this.addr,!1,rm),Ti(e,i)}}function o_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ti(e,t)}else{if(Pi(e,i))return;sm.set(i),n.uniformMatrix4fv(this.addr,!1,sm),Ti(e,i)}}function l_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;n.uniform2iv(this.addr,t),Ti(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pi(e,t))return;n.uniform3iv(this.addr,t),Ti(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;n.uniform4iv(this.addr,t),Ti(e,t)}}function d_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;n.uniform2uiv(this.addr,t),Ti(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pi(e,t))return;n.uniform3uiv(this.addr,t),Ti(e,t)}}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;n.uniform4uiv(this.addr,t),Ti(e,t)}}function wh(n){return n.version===0&&(n.compareFunction=yd,n.needsUpdate=!0),n}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wh(Rm):r=vm,e.setTexture2D(t||r,s)}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bm,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wh(Pm):r=Am,e.setTextureCube(t||r,s)}function x_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tm,s)}function __(n){switch(n){case 5126:return e_;case 35664:return i_;case 35665:return n_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return x_}}function y_(n,t){n.uniform1fv(this.addr,t)}function E_(n,t){let e=Ra(t,this.size,2);n.uniform2fv(this.addr,e)}function v_(n,t){let e=Ra(t,this.size,3);n.uniform3fv(this.addr,e)}function R_(n,t){let e=Ra(t,this.size,4);n.uniform4fv(this.addr,e)}function P_(n,t){let e=Ra(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function T_(n,t){let e=Ra(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b_(n,t){let e=Ra(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function A_(n,t){n.uniform1iv(this.addr,t)}function w_(n,t){n.uniform2iv(this.addr,t)}function C_(n,t){n.uniform3iv(this.addr,t)}function I_(n,t){n.uniform4iv(this.addr,t)}function N_(n,t){n.uniform1uiv(this.addr,t)}function L_(n,t){n.uniform2uiv(this.addr,t)}function J_(n,t){n.uniform3uiv(this.addr,t)}function O_(n,t){n.uniform4uiv(this.addr,t)}function U_(n,t,e){let i=this.cache,s=t.length,r=Ah(e,s);Pi(i,r)||(n.uniform1iv(this.addr,r),Ti(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=wh(Rm):a=vm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function F_(n,t,e){let i=this.cache,s=t.length,r=Ah(e,s);Pi(i,r)||(n.uniform1iv(this.addr,r),Ti(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bm,r[a])}function z_(n,t,e){let i=this.cache,s=t.length,r=Ah(e,s);Pi(i,r)||(n.uniform1iv(this.addr,r),Ti(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wh(Pm):a=Am;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function H_(n,t,e){let i=this.cache,s=t.length,r=Ah(e,s);Pi(i,r)||(n.uniform1iv(this.addr,r),Ti(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tm,r[a])}function D_(n){switch(n){case 5126:return y_;case 35664:return E_;case 35665:return v_;case 35666:return R_;case 35674:return P_;case 35675:return T_;case 35676:return b_;case 5124:case 35670:return A_;case 35667:case 35671:return w_;case 35668:case 35672:return C_;case 35669:case 35673:return I_;case 5125:return N_;case 36294:return L_;case 36295:return J_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return H_}}var Od=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},Ud=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},Fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Nd=/(\w+)(\])?(\[|\.)?/g;function om(n,t){n.seq.push(t),n.map[t.id]=t}function B_(n,t,e){let i=n.name,s=i.length;for(Nd.lastIndex=0;;){let r=Nd.exec(i),a=Nd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){om(e,c===void 0?new Od(o,n,t):new Ud(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Fd(o),om(e,u)),e=u}}}var ya=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);B_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function lm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z_=37297,V_=0;function G_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var cm=new ge;function j_(n){we._getMatrix(cm,we.workingColorSpace,n);let t=`mat3( ${cm.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case ro:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+G_(n.getShaderSource(t),o)}else return r}function Q_(n,t){let e=j_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q_={[sd]:"Linear",[rd]:"Reinhard",[ad]:"Cineon",[od]:"ACESFilmic",[cd]:"AgX",[hd]:"Neutral",[ld]:"Custom"};function k_(n,t){let e=q_[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rh=new C;function W_(){we.getLuminanceCoefficients(Rh);let n=Rh.x.toFixed(4),t=Rh.y.toFixed(4),e=Rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function X_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Wo(n){return n!==""}function um(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(n){return n.replace(Y_,ty)}function ty(n,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zd(e)}var ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(n){return n.replace(ey,iy)}function iy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ny={[fr]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function sy(n){return ny[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ry={[js]:"ENVMAP_MODE_REFRACTION"};function ay(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ry[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oy={[Uc]:"ENVMAP_BLENDING_MULTIPLY",[wp]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function ly(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oy[n.combine]||"ENVMAP_BLENDING_NONE"}function cy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ay(e),u=ly(e),d=K_(e),f=X_(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(x=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Ee.tonemapping_pars_fragment:"",e.toneMapping!==In?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),W_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),a=zd(a),a=um(a,e),a=dm(a,e),o=zd(o),o=um(o,e),o=dm(o,e),a=fm(a),o=fm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,A=m+p+o,R=lm(s,s.VERTEX_SHADER,v),b=lm(s,s.FRAGMENT_SHADER,A);s.attachShader(g,R),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(I){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(R)||"",O=s.getShaderInfoLog(b)||"",q=D.trim(),W=X.trim(),tt=O.trim(),$=!0,ut=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,R,b);else{let st=hm(s,R,"vertex"),ft=hm(s,b,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+st+`
`+ft)}else q!==""?re("WebGLProgram: Program Info Log:",q):(W===""||tt==="")&&(ut=!1);ut&&(I.diagnostics={runnable:$,programLog:q,vertexShader:{log:W,prefix:x},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(R),s.deleteShader(b),S=new ya(s,g),P=$_(s,g)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let P;this.getAttributes=function(){return P===void 0&&T(this),P};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,Z_)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=b,this}var hy=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Dd(t),e.set(t,i)),i}},Dd=class{constructor(t){this.id=hy++,this.code=t,this.usedTimes=0}};function uy(n){return n===Qs||n===Vo||n===Go}function dy(n,t,e,i,s,r){let a=new lo,o=new Hd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,P,F,I,D,X){let O=I.fog,q=D.geometry,W=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,tt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,$=t.get(S.envMap||W,tt),ut=d[S.type],st=i.precision;S.precision!==null&&(st=i.getMaxPrecision(S.precision),st!==S.precision&&re("WebGLProgram.getParameters:",S.precision,"not supported, using",st,"instead."));let ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tt=ft!==void 0?ft.length:0,Lt=0;q.morphAttributes.position!==void 0&&(Lt=1),q.morphAttributes.normal!==void 0&&(Lt=2),q.morphAttributes.color!==void 0&&(Lt=3);let Dt,ot,Ct,Bt;if(ut){let _t=an[ut];Dt=_t.vertexShader,ot=_t.fragmentShader}else{Dt=S.vertexShader,ot=S.fragmentShader;let _t=o.getVertexShaderStage(S),at=o.getFragmentShaderStage(S);o.update(S,_t,at),Ct=_t.id,Bt=at.id}let Kt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Zt=D.isInstancedMesh===!0,Ne=D.isBatchedMesh===!0,Xt=!!S.map,ae=!!S.matcap,ce=!!$,ht=ce&&$.isPMREMTexture===!0,Pt=!!S.aoMap,yt=!!S.lightMap,Jt=!!S.bumpMap&&S.wireframe===!1,It=!!S.normalMap,ne=!!S.displacementMap,Gt=!!S.emissiveMap,pe=!!S.metalnessMap,Se=!!S.roughnessMap,Re=S.anisotropy>0,z=S.clearcoat>0,Le=S.diffuseRoughness>0,Me=S.dispersion>0,ze=S.retroreflectivity>0,bt=S.iridescence>0,ke=S.sheen>0,Yt=S.transmission>0,Z=Re&&!!S.anisotropyMap,E=z&&!!S.clearcoatMap,M=z&&!!S.clearcoatNormalMap,N=z&&!!S.clearcoatRoughnessMap,it=Le&&!!S.diffuseRoughnessMap,B=bt&&!!S.iridescenceMap,Q=bt&&!!S.iridescenceThicknessMap,dt=ke&&!!S.sheenColorMap,j=ke&&!!S.sheenRoughnessMap,Y=!!S.specularMap,G=!!S.specularColorMap,vt=!!S.specularIntensityMap,w=Yt&&!!S.transmissionMap,nt=Yt&&!!S.thicknessMap,ct=!!S.gradientMap,gt=!!S.alphaMap,St=S.alphaTest>0,Mt=!!S.alphaHash,Qt=!!S.extensions,pt=In;S.toneMapped&&(Kt===null||Kt.isXRRenderTarget===!0)&&(pt=n.toneMapping);let te=ht?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ft={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:ot,defines:S.defines,customVertexShaderID:Ct,customFragmentShaderID:Bt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:st,batching:Ne,batchingColor:Ne&&D._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&D.instanceColor!==null,instancingMorph:Zt&&D.morphTexture!==null,outputColorSpace:Kt===null?n.outputColorSpace:Kt.isXRRenderTarget===!0?Kt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Xt,matcap:ae,envMap:ce,envMapMode:ce&&$.mapping,envMapPMREM:ht,envMapMaxLod:ht?te.length-1:null,envMapSize:ht?te[0].width:null,aoMap:Pt,lightMap:yt,bumpMap:Jt,normalMap:It,displacementMap:ne,emissiveMap:Gt,normalMapObjectSpace:It&&S.normalMapType===Lp,normalMapTangentSpace:It&&S.normalMapType===jo,packedNormalMap:It&&S.normalMapType===jo&&uy(S.normalMap.format),metalnessMap:pe,roughnessMap:Se,anisotropy:Re,anisotropyMap:Z,clearcoat:z,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:N,diffuseRoughness:Le,diffuseRoughnessMap:it,dispersion:Me,retroreflection:ze,iridescence:bt,iridescenceMap:B,iridescenceThicknessMap:Q,sheen:ke,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:Y,specularColorMap:G,specularIntensityMap:vt,transmission:Yt,transmissionMap:w,thicknessMap:nt,gradientMap:ct,opaque:S.transparent===!1&&S.blending===xa&&S.alphaToCoverage===!1,alphaMap:gt,alphaTest:St,alphaHash:Mt,combine:S.combine,mapUv:Xt&&f(S.map.channel),aoMapUv:Pt&&f(S.aoMap.channel),lightMapUv:yt&&f(S.lightMap.channel),bumpMapUv:Jt&&f(S.bumpMap.channel),normalMapUv:It&&f(S.normalMap.channel),displacementMapUv:ne&&f(S.displacementMap.channel),emissiveMapUv:Gt&&f(S.emissiveMap.channel),metalnessMapUv:pe&&f(S.metalnessMap.channel),roughnessMapUv:Se&&f(S.roughnessMap.channel),anisotropyMapUv:Z&&f(S.anisotropyMap.channel),clearcoatMapUv:E&&f(S.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(S.diffuseRoughnessMap.channel),iridescenceMapUv:B&&f(S.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&f(S.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(S.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(S.sheenRoughnessMap.channel),specularMapUv:Y&&f(S.specularMap.channel),specularColorMapUv:G&&f(S.specularColorMap.channel),specularIntensityMapUv:vt&&f(S.specularIntensityMap.channel),transmissionMapUv:w&&f(S.transmissionMap.channel),thicknessMapUv:nt&&f(S.thicknessMap.channel),alphaMapUv:gt&&f(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(It||Re),vertexNormals:!!q.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(Xt||gt),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||q.attributes.normal===void 0&&It===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Lt,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:Xt&&S.map.isVideoTexture===!0&&we.getTransfer(S.map.colorSpace)===qe,decodeVideoTextureEmissive:Gt&&S.emissiveMap.isVideoTexture===!0&&we.getTransfer(S.emissiveMap.colorSpace)===qe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mi,flipSided:S.side===Ui,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Qt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&S.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function x(S){let P=[];if(S.shaderID?P.push(S.shaderID):(P.push(S.customVertexShaderID),P.push(S.customFragmentShaderID)),S.defines!==void 0)for(let F in S.defines)P.push(F),P.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(p(P,S),m(P,S)),P.push(S.customProgramCacheKey),P.join()}function p(S,P){S.push(P.precision),S.push(P.outputColorSpace),S.push(P.envMapMode),S.push(P.envMapPMREM),S.push(P.envMapMaxLod),S.push(P.envMapSize),S.push(P.mapUv),S.push(P.alphaMapUv),S.push(P.lightMapUv),S.push(P.aoMapUv),S.push(P.bumpMapUv),S.push(P.normalMapUv),S.push(P.displacementMapUv),S.push(P.emissiveMapUv),S.push(P.metalnessMapUv),S.push(P.roughnessMapUv),S.push(P.anisotropyMapUv),S.push(P.clearcoatMapUv),S.push(P.clearcoatNormalMapUv),S.push(P.clearcoatRoughnessMapUv),S.push(P.diffuseRoughnessMapUv),S.push(P.iridescenceMapUv),S.push(P.iridescenceThicknessMapUv),S.push(P.sheenColorMapUv),S.push(P.sheenRoughnessMapUv),S.push(P.specularMapUv),S.push(P.specularColorMapUv),S.push(P.specularIntensityMapUv),S.push(P.transmissionMapUv),S.push(P.thicknessMapUv),S.push(P.combine),S.push(P.fogExp2),S.push(P.sizeAttenuation),S.push(P.morphTargetsCount),S.push(P.numSunLights),S.push(P.numDirLights),S.push(P.numPointLights),S.push(P.numSpotLights),S.push(P.numSpotLightMaps),S.push(P.numHemiLights),S.push(P.numRectAreaLights),S.push(P.numSunLightShadows),S.push(P.numDirLightShadows),S.push(P.numPointLightShadows),S.push(P.numSpotLightShadows),S.push(P.numSpotLightShadowsWithMaps),S.push(P.numLightProbeGrids),S.push(P.shadowMapType),S.push(P.toneMapping),S.push(P.numClippingPlanes),S.push(P.numClipIntersection),S.push(P.depthPacking)}function m(S,P){a.disableAll(),P.instancing&&a.enable(0),P.instancingColor&&a.enable(1),P.instancingMorph&&a.enable(2),P.matcap&&a.enable(3),P.envMap&&a.enable(4),P.normalMapObjectSpace&&a.enable(5),P.normalMapTangentSpace&&a.enable(6),P.clearcoat&&a.enable(7),P.iridescence&&a.enable(8),P.alphaTest&&a.enable(9),P.vertexColors&&a.enable(10),P.vertexAlphas&&a.enable(11),P.vertexUv1s&&a.enable(12),P.vertexUv2s&&a.enable(13),P.vertexUv3s&&a.enable(14),P.vertexTangents&&a.enable(15),P.anisotropy&&a.enable(16),P.alphaHash&&a.enable(17),P.batching&&a.enable(18),P.dispersion&&a.enable(19),P.retroreflection&&a.enable(24),P.diffuseRoughness&&a.enable(25),P.batchingColor&&a.enable(20),P.gradientMap&&a.enable(21),P.packedNormalMap&&a.enable(22),P.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),P.numLightProbeGrids>0&&a.enable(22),P.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function v(S){let P=d[S.type],F;if(P){let I=an[P];F=qo.clone(I.uniforms)}else F=S.uniforms;return F}function A(S,P){let F=h.get(P);return F!==void 0?++F.usedTimes:(F=new cy(n,P,S,s),c.push(F),h.set(P,F)),F}function R(S){if(--S.usedTimes===0){let P=c.indexOf(S);c[P]=c[c.length-1],c.pop(),h.delete(S.cacheKey),S.destroy()}}function b(S){o.remove(S)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:A,releaseProgram:R,releaseShaderCache:b,programs:c,dispose:T}}function fy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function py(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function mm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,p,m){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let A=o(d,f,g,x,p,m);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(d,f,g,x,p,m){let v=o(d,f,g,x,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||py),i.length>1&&i.sort(f||mm),s.length>1&&s.sort(f||mm)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function my(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new gm,n.set(i,[a])):s>=r.length?(a=new gm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function gy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new de};break;case"SpotLight":e={position:new C,direction:new C,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function Sy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var My=0;function xy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _y(n){let t=new gy,e=Sy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new Ce,a=new Ce;function o(c){let h=0,u=0,d=0,f=0,g=0,x=0,p=0,m=0,v=0,A=0,R=0,b=0,T=0,S=0,P=0,F=0;c.sort(xy);for(let D=0,X=c.length;D<X;D++){let O=c[D],q=O.color,W=O.intensity,tt=O.distance,$=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Qs?$=O.shadow.map.texture:$=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=q.r*W,u+=q.g*W,d+=q.b*W;else if(O.isSunLight){let ut=t.get(O);if(ut.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let st=O.shadow,ft=e.get(O);ft.shadowIntensity=st.intensity,ft.shadowBias=st.bias,ft.shadowNormalBias=st.normalBias,ft.shadowRadius=st.radius,ft.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[g]=ft,i.sunShadowMap[g]=$;let Tt=st.getViewportCount();for(let Lt=0;Lt<Tt;Lt++)i.sunShadowMatrix[x+Lt]=st.getMatrix(Lt),i.sunShadowCascade[x+Lt]=st._cascadeData[Lt];x+=Tt,g++}i.sun[f]=ut,f++}else if(O.isDirectionalLight){let ut=t.get(O);if(ut.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let st=O.shadow,ft=e.get(O);ft.shadowIntensity=st.intensity,ft.shadowBias=st.bias,ft.shadowNormalBias=st.normalBias,ft.shadowRadius=st.radius,ft.shadowMapSize=st.mapSize,i.directionalShadow[p]=ft,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=O.shadow.matrix,b++}i.directional[p]=ut,p++}else if(O.isSpotLight){let ut=t.get(O);ut.position.setFromMatrixPosition(O.matrixWorld),ut.color.copy(q).multiplyScalar(W),ut.distance=tt,ut.coneCos=Math.cos(O.angle),ut.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ut.decay=O.decay,i.spot[v]=ut;let st=O.shadow;if(O.map&&(i.spotLightMap[P]=O.map,P++,st.updateMatrices(O),O.castShadow&&F++),i.spotLightMatrix[v]=st.matrix,O.castShadow){let ft=e.get(O);ft.shadowIntensity=st.intensity,ft.shadowBias=st.bias,ft.shadowNormalBias=st.normalBias,ft.shadowRadius=st.radius,ft.shadowMapSize=st.mapSize,i.spotShadow[v]=ft,i.spotShadowMap[v]=$,S++}v++}else if(O.isRectAreaLight){let ut=t.get(O);ut.color.copy(q).multiplyScalar(W),ut.halfWidth.set(O.width*.5,0,0),ut.halfHeight.set(0,O.height*.5,0),i.rectArea[A]=ut,A++}else if(O.isPointLight){let ut=t.get(O);if(ut.color.copy(O.color).multiplyScalar(O.intensity),ut.distance=O.distance,ut.decay=O.decay,O.castShadow){let st=O.shadow,ft=e.get(O);ft.shadowIntensity=st.intensity,ft.shadowBias=st.bias,ft.shadowNormalBias=st.normalBias,ft.shadowRadius=st.radius,ft.shadowMapSize=st.mapSize,ft.shadowCameraNear=st.camera.near,ft.shadowCameraFar=st.camera.far,i.pointShadow[m]=ft,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=O.shadow.matrix,T++}i.point[m]=ut,m++}else if(O.isHemisphereLight){let ut=t.get(O);ut.skyColor.copy(O.color).multiplyScalar(W),ut.groundColor.copy(O.groundColor).multiplyScalar(W),i.hemi[R]=ut,R++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==A||I.hemiLength!==R||I.numSunShadows!==g||I.numDirectionalShadows!==b||I.numPointShadows!==T||I.numSpotShadows!==S||I.numSpotMaps!==P)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=A,i.point.length=m,i.hemi.length=R,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+P-F,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=F,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=v,I.rectAreaLength=A,I.hemiLength=R,I.numSunShadows=g,I.numDirectionalShadows=b,I.numPointShadows=T,I.numSpotShadows=S,I.numSpotMaps=P,i.version=My++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let R=c[v];if(R.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(m),u++}else if(R.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(R.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(R.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(R.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(R.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),f++}else if(R.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Sm(n){let t=new _y(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Sm(n),t.set(s,[o])):r>=a.length?(o=new Sm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ry=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Py=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Mm=new Ce,ko=new C,Ld=new C;function Ty(n,t,e){let i=new Fs,s=new xt,r=new xt,a=new De,o=new vc,l=new Rc,c={},h=e.maxTextureSize,u={[Gs]:Ui,[Ui]:Gs,[mi]:mi},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Ey,fragmentShader:vy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ui;g.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ii(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let m=this.type;this.render=function(T,S,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===hp&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let F=n.getRenderTarget(),I=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),X=n.state;X.setBlending(pr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let O=m!==this.type;O&&S.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(W=>W.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,W=T.length;q<W;q++){let tt=T[q],$=tt.shadow;if($===void 0){re("WebGLShadowMap:",tt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ut=$.getFrameExtents();s.multiply(ut),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,$.mapSize.y=r.y));let st=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=st,$.map===null||O===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ma){if(tt.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new xn(s.x,s.y,{format:Qs,type:Zn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),$.map.texture.name=tt.name+".shadowMap",$.map.depthTexture=new _s(s.x,s.y,rn),$.map.depthTexture.name=tt.name+".shadowMapDepth",$.map.depthTexture.format=ns,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=hi,$.map.depthTexture.magFilter=hi}else tt.isPointLight?($.map=new Ko(s.x),$.map.depthTexture=new mo(s.x,Bn)):($.map=new xn(s.x,s.y),$.map.depthTexture=new _s(s.x,s.y,Bn)),$.map.depthTexture.name=tt.name+".shadowMap",$.map.depthTexture.format=ns,this.type===fr?($.map.depthTexture.compareFunction=st?_d:xd,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=hi,$.map.depthTexture.magFilter=hi);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ft=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();tt.isPointLight!==!0&&$.updateMatrices(tt,P);let Tt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:P.layers;for(let Lt=0;Lt<ft;Lt++){let Dt=$.getCamera(Lt);if(tt.isPointLight){let ot=$.camera,Ct=$.matrix,Bt=tt.distance||ot.far;Bt!==ot.far&&(ot.far=Bt,ot.updateProjectionMatrix()),ko.setFromMatrixPosition(tt.matrixWorld),ot.position.copy(ko),Ld.copy(ot.position),Ld.add(Ry[Lt]),ot.up.copy(Py[Lt]),ot.lookAt(Ld),ot.updateMatrixWorld(),Ct.makeTranslation(-ko.x,-ko.y,-ko.z),Mm.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Mm,ot.coordinateSystem,ot.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Lt),n.clear();else{Lt===0&&(n.setRenderTarget($.map),n.clear());let ot=$.getViewport(Lt);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),X.viewport(a)}i=$.getFrustum(Lt),R(S,P,Dt,tt,Tt,this.type)}$.isPointLightShadow!==!0&&this.type===Ma&&v($,P),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(F,I,D)};function v(T,S){let P=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new xn(s.x,s.y,{format:Qs,type:Zn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,P,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,P,f,x,null)}function A(T,S,P,F){let I=null,D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)I=D;else if(I=P.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let X=I.uuid,O=S.uuid,q=c[X];q===void 0&&(q={},c[X]=q);let W=q[O];W===void 0&&(W=I.clone(),q[O]=W,S.addEventListener("dispose",b)),I=W}if(I.visible=S.visible,I.wireframe=S.wireframe,F===Ma?I.side=S.shadowSide!==null?S.shadowSide:S.side:I.side=S.shadowSide!==null?S.shadowSide:u[S.side],I.alphaMap=S.alphaMap,I.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,I.map=S.map,I.clipShadows=S.clipShadows,I.clippingPlanes=S.clippingPlanes,I.clipIntersection=S.clipIntersection,I.displacementMap=S.displacementMap,I.displacementScale=S.displacementScale,I.displacementBias=S.displacementBias,I.wireframeLinewidth=S.wireframeLinewidth,I.linewidth=S.linewidth,P.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let X=n.properties.get(I);X.light=P}return I}function R(T,S,P,F,I,D){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Ma)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let q=t.update(T),W=T.material;if(Array.isArray(W)){let tt=q.groups;for(let $=0,ut=tt.length;$<ut;$++){let st=tt[$],ft=W[st.materialIndex];if(ft&&ft.visible){let Tt=A(T,ft,F,D);T.onBeforeShadow(n,T,S,P,q,Tt,st),n.renderBufferDirect(P,null,q,Tt,T,st),T.onAfterShadow(n,T,S,P,q,Tt,st)}}}else if(W.visible){let tt=A(T,W,F,D);T.onBeforeShadow(n,T,S,P,q,tt,null),n.renderBufferDirect(P,null,q,tt,T,null),T.onAfterShadow(n,T,S,P,q,tt,null)}}let O=T.children;for(let q=0,W=O.length;q<W;q++)R(O[q],S,P,F,I,D)}function b(T){T.target.removeEventListener("dispose",b);for(let P in c){let F=c[P],I=T.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function by(n,t){function e(){let w=!1,nt=new De,ct=null,gt=new De(0,0,0,0);return{setMask:function(St){ct!==St&&!w&&(n.colorMask(St,St,St,St),ct=St)},setLocked:function(St){w=St},setClear:function(St,Mt,Qt,pt,te){te===!0&&(St*=pt,Mt*=pt,Qt*=pt),nt.set(St,Mt,Qt,pt),gt.equals(nt)===!1&&(n.clearColor(St,Mt,Qt,pt),gt.copy(nt))},reset:function(){w=!1,ct=null,gt.set(-1,0,0,0)}}}function i(){let w=!1,nt=!1,ct=null,gt=null,St=null;return{setReversed:function(Mt){if(nt!==Mt){let Qt=t.get("EXT_clip_control");Mt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),nt=Mt;let pt=St;St=null,this.setClear(pt)}},getReversed:function(){return nt},setTest:function(Mt){Mt?Et(n.DEPTH_TEST):Zt(n.DEPTH_TEST)},setMask:function(Mt){ct!==Mt&&!w&&(n.depthMask(Mt),ct=Mt)},setFunc:function(Mt){if(nt&&(Mt=Vp[Mt]),gt!==Mt){switch(Mt){case sc:n.depthFunc(n.NEVER);break;case rc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case oc:n.depthFunc(n.EQUAL);break;case lc:n.depthFunc(n.GEQUAL);break;case cc:n.depthFunc(n.GREATER);break;case hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=Mt}},setLocked:function(Mt){w=Mt},setClear:function(Mt){St!==Mt&&(St=Mt,nt&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){w=!1,ct=null,gt=null,St=null,nt=!1}}}function s(){let w=!1,nt=null,ct=null,gt=null,St=null,Mt=null,Qt=null,pt=null,te=null;return{setTest:function(Ft){w||(Ft?Et(n.STENCIL_TEST):Zt(n.STENCIL_TEST))},setMask:function(Ft){nt!==Ft&&!w&&(n.stencilMask(Ft),nt=Ft)},setFunc:function(Ft,_t,at){(ct!==Ft||gt!==_t||St!==at)&&(n.stencilFunc(Ft,_t,at),ct=Ft,gt=_t,St=at)},setOp:function(Ft,_t,at){(Mt!==Ft||Qt!==_t||pt!==at)&&(n.stencilOp(Ft,_t,at),Mt=Ft,Qt=_t,pt=at)},setLocked:function(Ft){w=Ft},setClear:function(Ft){te!==Ft&&(n.clearStencil(Ft),te=Ft)},reset:function(){w=!1,nt=null,ct=null,gt=null,St=null,Mt=null,Qt=null,pt=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,A=null,R=null,b=null,T=null,S=null,P=new de(0,0,0),F=0,I=!1,D=null,X=null,O=null,q=null,W=null,tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ut=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(st)[1]),$=ut>=1):st.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),$=ut>=2);let ft=null,Tt={},Lt=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),ot=new De().fromArray(Lt),Ct=new De().fromArray(Dt);function Bt(w,nt,ct,gt){let St=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(w,Mt),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<ct;Qt++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(nt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Mt}let Kt={};Kt[n.TEXTURE_2D]=Bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Kt[n.TEXTURE_CUBE_MAP]=Bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Kt[n.TEXTURE_2D_ARRAY]=Bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Kt[n.TEXTURE_3D]=Bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(n.DEPTH_TEST),a.setFunc(Yr),It(!1),ne($u),Et(n.CULL_FACE),yt(pr);function Et(w){h[w]!==!0&&(n.enable(w),h[w]=!0)}function Zt(w){h[w]!==!1&&(n.disable(w),h[w]=!1)}function Ne(w,nt){return w===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===nt&&d[n.READ_FRAMEBUFFER]===nt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,nt),d[n.DRAW_FRAMEBUFFER]=nt,d[n.READ_FRAMEBUFFER]=nt,!0):d[w]===nt?!1:(n.bindFramebuffer(w,nt),d[w]=nt,!0)}function Xt(w){return w===n.FRAMEBUFFER&&(w=n.DRAW_FRAMEBUFFER),d[w]||null}function ae(w,nt){let ct=g,gt=!1;if(w){ct=f.get(nt),ct===void 0&&(ct=[],f.set(nt,ct));let St=w.textures;if(ct.length!==St.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Qt=St.length;Mt<Qt;Mt++)ct[Mt]=n.COLOR_ATTACHMENT0+Mt;ct.length=St.length,gt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,gt=!0);gt&&n.drawBuffers(ct)}function ce(w){return x!==w?(n.useProgram(w),x=w,!0):!1}let ht={[mr]:n.FUNC_ADD,[dp]:n.FUNC_SUBTRACT,[fp]:n.FUNC_REVERSE_SUBTRACT};ht[pp]=n.MIN,ht[mp]=n.MAX;let Pt={[gp]:n.ZERO,[Sp]:n.ONE,[Mp]:n.SRC_COLOR,[id]:n.SRC_ALPHA,[Rp]:n.SRC_ALPHA_SATURATE,[Ep]:n.DST_COLOR,[_p]:n.DST_ALPHA,[xp]:n.ONE_MINUS_SRC_COLOR,[nd]:n.ONE_MINUS_SRC_ALPHA,[vp]:n.ONE_MINUS_DST_COLOR,[yp]:n.ONE_MINUS_DST_ALPHA,[Pp]:n.CONSTANT_COLOR,[Tp]:n.ONE_MINUS_CONSTANT_COLOR,[bp]:n.CONSTANT_ALPHA,[Ap]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(w,nt,ct,gt,St,Mt,Qt,pt,te,Ft){if(w===pr){p===!0&&(Zt(n.BLEND),p=!1);return}if(p===!1&&(Et(n.BLEND),p=!0),w!==up){if(w!==m||Ft!==I){if((v!==mr||b!==mr)&&(n.blendEquation(n.FUNC_ADD),v=mr,b=mr),Ft)switch(w){case xa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yu:n.blendFunc(n.ONE,n.ONE);break;case td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ed:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:se("WebGLState: Invalid blending: ",w);break}else switch(w){case xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case td:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ed:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",w);break}A=null,R=null,T=null,S=null,P.set(0,0,0),F=0,m=w,I=Ft}return}St=St||nt,Mt=Mt||ct,Qt=Qt||gt,(nt!==v||St!==b)&&(n.blendEquationSeparate(ht[nt],ht[St]),v=nt,b=St),(ct!==A||gt!==R||Mt!==T||Qt!==S)&&(n.blendFuncSeparate(Pt[ct],Pt[gt],Pt[Mt],Pt[Qt]),A=ct,R=gt,T=Mt,S=Qt),(pt.equals(P)===!1||te!==F)&&(n.blendColor(pt.r,pt.g,pt.b,te),P.copy(pt),F=te),m=w,I=!1}function Jt(w,nt){w.side===mi?Zt(n.CULL_FACE):Et(n.CULL_FACE);let ct=w.side===Ui;nt&&(ct=!ct),It(ct),w.blending===xa&&w.transparent===!1?yt(pr):yt(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let gt=w.stencilWrite;o.setTest(gt),gt&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),pe(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):Zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(w){D!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),D=w)}function ne(w){w!==lp?(Et(n.CULL_FACE),w!==X&&(w===$u?n.cullFace(n.BACK):w===cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Zt(n.CULL_FACE),X=w}function Gt(w){w!==O&&($&&n.lineWidth(w),O=w)}function pe(w,nt,ct){w?(Et(n.POLYGON_OFFSET_FILL),(q!==nt||W!==ct)&&(q=nt,W=ct,a.getReversed()&&(nt=-nt,ct=-ct),n.polygonOffset(nt,ct))):Zt(n.POLYGON_OFFSET_FILL)}function Se(w){w?Et(n.SCISSOR_TEST):Zt(n.SCISSOR_TEST)}function Re(w){w===void 0&&(w=n.TEXTURE0+tt-1),ft!==w&&(n.activeTexture(w),ft=w)}function z(w,nt,ct){ct===void 0&&(ft===null?ct=n.TEXTURE0+tt-1:ct=ft);let gt=Tt[ct];gt===void 0&&(gt={type:void 0,texture:void 0},Tt[ct]=gt),(gt.type!==w||gt.texture!==nt)&&(ft!==ct&&(n.activeTexture(ct),ft=ct),n.bindTexture(w,nt||Kt[w]),gt.type=w,gt.texture=nt)}function Le(){let w=Tt[ft];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Me(){try{n.compressedTexImage2D(...arguments)}catch(w){se("WebGLState:",w)}}function ze(){try{n.compressedTexImage3D(...arguments)}catch(w){se("WebGLState:",w)}}function bt(){try{n.texSubImage2D(...arguments)}catch(w){se("WebGLState:",w)}}function ke(){try{n.texSubImage3D(...arguments)}catch(w){se("WebGLState:",w)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(w){se("WebGLState:",w)}}function Z(){try{n.compressedTexSubImage3D(...arguments)}catch(w){se("WebGLState:",w)}}function E(){try{n.texStorage2D(...arguments)}catch(w){se("WebGLState:",w)}}function M(){try{n.texStorage3D(...arguments)}catch(w){se("WebGLState:",w)}}function N(){try{n.texImage2D(...arguments)}catch(w){se("WebGLState:",w)}}function it(){try{n.texImage3D(...arguments)}catch(w){se("WebGLState:",w)}}function B(w){return u[w]!==void 0?u[w]:n.getParameter(w)}function Q(w,nt){u[w]!==nt&&(n.pixelStorei(w,nt),u[w]=nt)}function dt(w){ot.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),ot.copy(w))}function j(w){Ct.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),Ct.copy(w))}function Y(w,nt){let ct=c.get(nt);ct===void 0&&(ct=new WeakMap,c.set(nt,ct));let gt=ct.get(w);gt===void 0&&(gt=n.getUniformBlockIndex(nt,w.name),n.uniformBlockBinding(nt,gt,gt),ct.set(w,gt))}function G(w,nt,ct){let St=c.get(nt).get(w);l[St]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,ct),l[St]=ct)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ft=null,Tt={},d={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,A=null,R=null,b=null,T=null,S=null,P=new de(0,0,0),F=0,I=!1,D=null,X=null,O=null,q=null,W=null,ot.set(0,0,n.canvas.width,n.canvas.height),Ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Zt,bindFramebuffer:Ne,getBoundFramebuffer:Xt,drawBuffers:ae,useProgram:ce,setBlending:yt,setMaterial:Jt,setFlipSided:It,setCullFace:ne,setLineWidth:Gt,setPolygonOffset:pe,setScissorTest:Se,activeTexture:Re,bindTexture:z,unbindTexture:Le,compressedTexImage2D:Me,compressedTexImage3D:ze,texImage2D:N,texImage3D:it,pixelStorei:Q,getParameter:B,updateUBOMapping:Y,uniformBlockBinding:G,texStorage2D:E,texStorage3D:M,texSubImage2D:bt,texSubImage3D:ke,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Z,scissor:dt,viewport:j,reset:vt}}function Ay(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return p?new OffscreenCanvas(E,M):ia("canvas")}function v(E,M,N){let it=1,B=Z(E);if((B.width>N||B.height>N)&&(it=N/Math.max(B.width,B.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(it*B.width),dt=Math.floor(it*B.height);d===void 0&&(d=m(Q,dt));let j=M?m(Q,dt):d;return j.width=Q,j.height=dt,j.getContext("2d").drawImage(E,0,0,Q,dt),re("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+Q+"x"+dt+")."),j}else return"data"in E&&re("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),E;return E}function A(E){return E.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function R(E){n.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,M,N,it,B,Q=!1){if(E!==null){if(n[E]!==void 0)return n[E];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===n.RED&&(N===n.FLOAT&&(j=n.R32F),N===n.HALF_FLOAT&&(j=n.R16F),N===n.UNSIGNED_BYTE&&(j=n.R8),N===n.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),N===n.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(j=n.R8UI),N===n.UNSIGNED_SHORT&&(j=n.R16UI),N===n.UNSIGNED_INT&&(j=n.R32UI),N===n.BYTE&&(j=n.R8I),N===n.SHORT&&(j=n.R16I),N===n.INT&&(j=n.R32I)),M===n.RG&&(N===n.FLOAT&&(j=n.RG32F),N===n.HALF_FLOAT&&(j=n.RG16F),N===n.UNSIGNED_BYTE&&(j=n.RG8),N===n.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),N===n.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(j=n.RG8UI),N===n.UNSIGNED_SHORT&&(j=n.RG16UI),N===n.UNSIGNED_INT&&(j=n.RG32UI),N===n.BYTE&&(j=n.RG8I),N===n.SHORT&&(j=n.RG16I),N===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(j=n.RGB8UI),N===n.UNSIGNED_SHORT&&(j=n.RGB16UI),N===n.UNSIGNED_INT&&(j=n.RGB32UI),N===n.BYTE&&(j=n.RGB8I),N===n.SHORT&&(j=n.RGB16I),N===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),N===n.UNSIGNED_INT&&(j=n.RGBA32UI),N===n.BYTE&&(j=n.RGBA8I),N===n.SHORT&&(j=n.RGBA16I),N===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(N===n.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),N===n.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),N===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){let Y=Q?ro:we.getTransfer(B);N===n.FLOAT&&(j=n.RGBA32F),N===n.HALF_FLOAT&&(j=n.RGBA16F),N===n.UNSIGNED_BYTE&&(j=Y===qe?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),N===n.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),N===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function S(E,M){let N;return E?M===null||M===Bn||M===Sr?N=n.DEPTH24_STENCIL8:M===rn?N=n.DEPTH32F_STENCIL8:M===_a&&(N=n.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bn||M===Sr?N=n.DEPTH_COMPONENT24:M===rn?N=n.DEPTH_COMPONENT32F:M===_a&&(N=n.DEPTH_COMPONENT16),N}function P(E,M){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==hi&&E.minFilter!==nn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function F(E){let M=new WeakRef(E);i.get(E).__ref=M,g.add(M),x.register(E,M,M)}function I(E){let M=i.get(E).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function D(E){O(E.target)}function X(E){q(E.target)}function O(E){E.removeEventListener("dispose",D),I(E),tt(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function q(E){E.removeEventListener("dispose",X),I(E),ut(E)}function W(){for(let E of g){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?q(M):O(M))}g.clear(),u.clear()}function tt(E){let M=i.get(E);if(M.__webglInit===void 0)return;let N=E.source,it=f.get(N);if(it){let B=it[M.__cacheKey];B.usedTimes--,B.usedTimes===0&&$(E),Object.keys(it).length===0&&f.delete(N)}i.remove(E)}function $(E){let M=i.get(E);n.deleteTexture(M.__webglTexture);let N=E.source,it=f.get(N);delete it[M.__cacheKey],a.memory.textures--}function ut(E){let M=i.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let N=E.depthTexture;if(N&&N.renderTarget===E&&O(N),E.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(M.__webglFramebuffer[B]))for(let Q=0;Q<M.__webglFramebuffer[B].length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[B][Q]);else n.deleteFramebuffer(M.__webglFramebuffer[B]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[B])}else{if(Array.isArray(M.__webglFramebuffer))for(let B=0;B<M.__webglFramebuffer.length;B++)n.deleteFramebuffer(M.__webglFramebuffer[B]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let B=0;B<M.__webglColorRenderbuffer.length;B++)M.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[B]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let it=E.textures;for(let B=0,Q=it.length;B<Q;B++){let dt=i.get(it[B]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(it[B])}i.remove(E)}let st=0;function ft(){st=0}function Tt(){return st}function Lt(E){st=E}function Dt(){let E=st;return E>=s.maxTextures&&re("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,E}function ot(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Ct(E,M){let N=i.get(E);if(E.isVideoTexture&&ke(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let it=E.image;if(it===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(N,E,M);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+M)}function Bt(E,M){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){yt(N,E,M);return}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+M)}function Kt(E,M){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){yt(N,E,M);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+M)}function Et(E,M){let N=i.get(E);if(E.version>0&&N.__version!==E.version){Jt(N,E,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+M)}let Zt={[ar]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[ta]:n.MIRRORED_REPEAT},Ne={[hi]:n.NEAREST,[Fc]:n.NEAREST_MIPMAP_NEAREST,[dd]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[Ip]:n.LINEAR_MIPMAP_NEAREST,[gr]:n.LINEAR_MIPMAP_LINEAR},Xt={[Op]:n.NEVER,[yd]:n.ALWAYS,[Up]:n.LESS,[xd]:n.LEQUAL,[Fp]:n.EQUAL,[_d]:n.GEQUAL,[zp]:n.GREATER,[Hp]:n.NOTEQUAL};function ae(E,M){let N=M.magFilter,it=M.minFilter;if(M.type===rn&&M.format!==ns&&M.format!==os&&t.has("OES_texture_float_linear")===!1&&((N!==hi||it!==hi&&it!==Fc)&&is("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=hi,it=it!==hi&&it!==nn&&M.mipmaps.length>0?Fc:hi),n.texParameteri(E,n.TEXTURE_WRAP_S,Zt[M.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Zt[M.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Zt[M.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Ne[N]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Ne[it]),M.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Xt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hi||M.minFilter!==dd&&M.minFilter!==gr||M.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ce(E,M){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",D),F(M));let it=M.source,B=f.get(it);B===void 0&&(B={},f.set(it,B));let Q=ot(M);if(Q!==E.__cacheKey){B[Q]===void 0&&(B[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),B[Q].usedTimes++;let dt=B[E.__cacheKey];dt!==void 0&&(B[E.__cacheKey].usedTimes--,dt.usedTimes===0&&$(M)),E.__cacheKey=Q,E.__webglTexture=B[Q].texture}return N}function ht(E,M,N){return Math.floor(Math.floor(E/N)/M)}function Pt(E,M,N,it){let Q=E.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,N,it,M.data);else{Q.sort((vt,w)=>vt.start-w.start);let dt=0;for(let vt=1;vt<Q.length;vt++){let w=Q[dt],nt=Q[vt],ct=w.start+w.count,gt=ht(nt.start,M.width,4),St=ht(w.start,M.width,4);nt.start<=ct+1&&gt===St&&ht(nt.start+nt.count-1,M.width,4)===gt?w.count=Math.max(w.count,nt.start+nt.count-w.start):(++dt,Q[dt]=nt)}Q.length=dt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Y=e.getParameter(n.UNPACK_SKIP_PIXELS),G=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let vt=0,w=Q.length;vt<w;vt++){let nt=Q[vt],ct=Math.floor(nt.start/4),gt=Math.ceil(nt.count/4),St=ct%M.width,Mt=Math.floor(ct/M.width),Qt=gt,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,St,Mt,Qt,pt,N,it,M.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function yt(E,M,N){let it=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=n.TEXTURE_3D);let B=ce(E,M),Q=M.source;e.bindTexture(it,E.__webglTexture,n.TEXTURE0+N);let dt=i.get(Q);if(Q.version!==dt.__version||B===!0){if(e.activeTexture(n.TEXTURE0+N),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let pt=we.getPrimaries(we.workingColorSpace),te=M.colorSpace===Ps?null:we.getPrimaries(M.colorSpace),Ft=M.colorSpace===Ps||pt===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Y=v(M.image,!1,s.maxTextureSize);Y=Yt(M,Y);let G=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),w=T(M.internalFormat,G,vt,M.normalized,M.colorSpace,M.isVideoTexture);ae(it,M);let nt,ct=M.mipmaps,gt=M.isVideoTexture!==!0,St=dt.__version===void 0||B===!0,Mt=Q.dataReady,Qt=P(M,Y);if(M.isDepthTexture)w=S(M.format===os,M.type),St&&(gt?e.texStorage2D(n.TEXTURE_2D,1,w,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,w,Y.width,Y.height,0,G,vt,null));else if(M.isDataTexture)if(ct.length>0){gt&&St&&e.texStorage2D(n.TEXTURE_2D,Qt,w,ct[0].width,ct[0].height);for(let pt=0,te=ct.length;pt<te;pt++)nt=ct[pt],gt?Mt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,nt.width,nt.height,G,vt,nt.data):e.texImage2D(n.TEXTURE_2D,pt,w,nt.width,nt.height,0,G,vt,nt.data);M.generateMipmaps=!1}else gt?(St&&e.texStorage2D(n.TEXTURE_2D,Qt,w,Y.width,Y.height),Mt&&Pt(M,Y,G,vt)):e.texImage2D(n.TEXTURE_2D,0,w,Y.width,Y.height,0,G,vt,Y.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){gt&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,w,ct[0].width,ct[0].height,Y.depth);for(let pt=0,te=ct.length;pt<te;pt++)if(nt=ct[pt],M.format!==Vn)if(G!==null)if(gt){if(Mt)if(M.layerUpdates.size>0){let Ft=Id(nt.width,nt.height,M.format,M.type);for(let _t of M.layerUpdates){let at=nt.data.subarray(_t*Ft/nt.data.BYTES_PER_ELEMENT,(_t+1)*Ft/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,_t,nt.width,nt.height,1,G,at)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,Y.depth,G,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,w,nt.width,nt.height,Y.depth,0,nt.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,Y.depth,G,vt,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,w,nt.width,nt.height,Y.depth,0,G,vt,nt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{gt&&St&&e.texStorage2D(n.TEXTURE_2D,Qt,w,ct[0].width,ct[0].height);for(let pt=0,te=ct.length;pt<te;pt++)nt=ct[pt],M.format!==Vn?G!==null?gt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,nt.width,nt.height,G,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,w,nt.width,nt.height,0,nt.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Mt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,nt.width,nt.height,G,vt,nt.data):e.texImage2D(n.TEXTURE_2D,pt,w,nt.width,nt.height,0,G,vt,nt.data)}else if(M.isDataArrayTexture)if(gt){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,w,Y.width,Y.height,Y.depth),Mt)if(M.layerUpdates.size>0){let pt=Id(Y.width,Y.height,M.format,M.type);for(let te of M.layerUpdates){let Ft=Y.data.subarray(te*pt/Y.data.BYTES_PER_ELEMENT,(te+1)*pt/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,Y.width,Y.height,1,G,vt,Ft)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,G,vt,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,w,Y.width,Y.height,Y.depth,0,G,vt,Y.data);else if(M.isData3DTexture)gt?(St&&e.texStorage3D(n.TEXTURE_3D,Qt,w,Y.width,Y.height,Y.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,G,vt,Y.data)):e.texImage3D(n.TEXTURE_3D,0,w,Y.width,Y.height,Y.depth,0,G,vt,Y.data);else if(M.isFramebufferTexture){if(St)if(gt)e.texStorage2D(n.TEXTURE_2D,Qt,w,Y.width,Y.height);else{let pt=Y.width,te=Y.height;for(let Ft=0;Ft<Qt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,w,pt,te,0,G,vt,null),pt>>=1,te>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let pt=n.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==pt){pt.appendChild(Y),u.add(M),pt.onpaint=at=>{let Ot=at.changedElements;for(let kt of u)Ot.includes(kt.image)&&(kt.needsUpdate=!0)},pt.requestPaint();return}let te;try{te=pt.getElementImageDefaultSize(Y)}catch(at){if(at.name!=="InvalidStateError")throw at;pt.requestPaint();return}let Ft=Math.ceil(te.width),_t=Math.ceil(te.height);if(Ft===0||_t===0)return;(St||E.__width!==Ft||E.__height!==_t)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,_t,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Ft,E.__height=_t),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:Ft,height:_t}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(gt&&St){let pt=Z(ct[0]);e.texStorage2D(n.TEXTURE_2D,Qt,w,pt.width,pt.height)}for(let pt=0,te=ct.length;pt<te;pt++)nt=ct[pt],gt?Mt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,G,vt,nt):e.texImage2D(n.TEXTURE_2D,pt,w,G,vt,nt);M.generateMipmaps=!1}else if(gt){if(St){let pt=Z(Y);e.texStorage2D(n.TEXTURE_2D,Qt,w,pt.width,pt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,G,vt,Y)}else e.texImage2D(n.TEXTURE_2D,0,w,G,vt,Y);A(M)&&M.mipmapsAutoUpdate===!0&&R(it),dt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Jt(E,M,N){if(M.image.length!==6)return;let it=ce(E,M),B=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+N);let Q=i.get(B);if(B.version!==Q.__version||it===!0){e.activeTexture(n.TEXTURE0+N);let dt=we.getPrimaries(we.workingColorSpace),j=M.colorSpace===Ps?null:we.getPrimaries(M.colorSpace),Y=M.colorSpace===Ps||dt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let G=M.isCompressedTexture||M.image[0].isCompressedTexture,vt=M.image[0]&&M.image[0].isDataTexture,w=[];for(let _t=0;_t<6;_t++)!G&&!vt?w[_t]=v(M.image[_t],!0,s.maxCubemapSize):w[_t]=vt?M.image[_t].image:M.image[_t],w[_t]=Yt(M,w[_t]);let nt=w[0],ct=r.convert(M.format,M.colorSpace),gt=r.convert(M.type),St=T(M.internalFormat,ct,gt,M.normalized,M.colorSpace),Mt=M.isVideoTexture!==!0,Qt=Q.__version===void 0||it===!0,pt=B.dataReady,te=P(M,nt);ae(n.TEXTURE_CUBE_MAP,M);let Ft;if(M.isDepthTexture){if(St=S(M.format===os,M.type),Qt)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,nt.width,nt.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,St,nt.width,nt.height,0,ct,gt,null)}else if(G){Mt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,St,nt.width,nt.height);for(let _t=0;_t<6;_t++){Ft=w[_t].mipmaps;for(let at=0;at<Ft.length;at++){let Ot=Ft[at];M.format!==Vn?ct!==null?Mt?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,at,0,0,Ot.width,Ot.height,ct,Ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,at,St,Ot.width,Ot.height,0,Ot.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,at,0,0,Ot.width,Ot.height,ct,gt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,at,St,Ot.width,Ot.height,0,ct,gt,Ot.data)}}}else{if(Ft=M.mipmaps,Mt&&Qt){Ft.length>0&&te++;let _t=Z(w[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,St,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(vt){Mt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,w[_t].width,w[_t].height,ct,gt,w[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,St,w[_t].width,w[_t].height,0,ct,gt,w[_t].data);for(let at=0;at<Ft.length;at++){let kt=Ft[at].image[_t].image;Mt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,at+1,0,0,kt.width,kt.height,ct,gt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,at+1,St,kt.width,kt.height,0,ct,gt,kt.data)}}else{Mt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ct,gt,w[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,St,ct,gt,w[_t]);for(let at=0;at<Ft.length;at++){let Ot=Ft[at];Mt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,at+1,0,0,ct,gt,Ot.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,at+1,St,ct,gt,Ot.image[_t])}}}A(M)&&M.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),Q.__version=B.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function It(E,M,N,it,B,Q){let dt=r.convert(N.format,N.colorSpace),j=r.convert(N.type),Y=T(N.internalFormat,dt,j,N.normalized,N.colorSpace),G=i.get(M),vt=i.get(N);if(vt.__renderTarget=M,!G.__hasExternalTextures){let w=Math.max(1,M.width>>Q),nt=Math.max(1,M.height>>Q);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?e.texImage3D(B,Q,Y,w,nt,M.depth,0,dt,j,null):e.texImage2D(B,Q,Y,w,nt,0,dt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),bt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,B,vt.__webglTexture,0,ze(M)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,B,vt.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(E,M,N){if(n.bindRenderbuffer(n.RENDERBUFFER,E),M.depthBuffer){let it=M.depthTexture,B=it&&it.isDepthTexture?it.type:null,Q=S(M.stencilBuffer,B),dt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(M),Q,M.width,M.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(M),Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,E)}else{let it=M.textures;for(let B=0;B<it.length;B++){let Q=it[B],dt=r.convert(Q.format,Q.colorSpace),j=r.convert(Q.type),Y=T(Q.internalFormat,dt,j,Q.normalized,Q.colorSpace);bt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(M),Y,M.width,M.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(M),Y,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Y,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(E,M,N){let it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=i.get(M.depthTexture);B.__renderTarget=M;let Q=it?M.depthTexture.image[0]:M.depthTexture.image;(!B.__webglTexture||Q.width!==M.width||Q.height!==M.height)&&(Q.width=M.width,Q.height=M.height,M.depthTexture.needsUpdate=!0),it?Et(M.depthTexture,0):Ct(M.depthTexture,0);let dt=B.__webglTexture,j=ze(M),Y=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+N:n.TEXTURE_2D,G=M.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ns)bt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,Y,dt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,G,Y,dt,0);else if(M.depthTexture.format===os)bt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,Y,dt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,G,Y,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(E){let M=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let B=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",B)};it.addEventListener("dispose",B),M.__depthDisposeCallback=B}M.__boundDepthTexture=it}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(N)for(let it=0;it<6;it++)Gt(M.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?Gt(M.__webglFramebuffer[0],E,0):Gt(M.__webglFramebuffer,E,0);else if(N){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=n.createRenderbuffer(),ne(M.__webglDepthbuffer[it],E,!1);else{let B=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,Q)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ne(M.__webglDepthbuffer,E,!1);else{let B=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(E,M,N){let it=i.get(E);M!==void 0&&It(it.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&pe(E)}function Re(E){let M=E.texture,N=i.get(E),it=i.get(M);E.addEventListener("dispose",X),F(E);let B=E.textures,Q=E.isWebGLCubeRenderTarget===!0,dt=B.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=M.version,a.memory.textures++),Q){N.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){N.__webglFramebuffer[j]=[];for(let Y=0;Y<M.mipmaps.length;Y++)N.__webglFramebuffer[j][Y]=n.createFramebuffer()}else N.__webglFramebuffer[j]=n.createFramebuffer()}else{if(M.mipmaps.length>0){N.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)N.__webglFramebuffer[j]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(dt)for(let j=0,Y=B.length;j<Y;j++){let G=i.get(B[j]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&bt(E)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let j=0;j<B.length;j++){let Y=B[j];N.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[j]);let G=r.convert(Y.format,Y.colorSpace),vt=r.convert(Y.type),w=T(Y.internalFormat,G,vt,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),nt=ze(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,w,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,N.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),ae(n.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)It(N.__webglFramebuffer[j][Y],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Y);else It(N.__webglFramebuffer[j],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(M)?R(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,Y=B.length;j<Y;j++){let G=B[j],vt=i.get(G),w=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(w=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(w,vt.__webglTexture),ae(w,G),It(N.__webglFramebuffer,E,G,n.COLOR_ATTACHMENT0+j,w,0),A(G)&&R(w)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),ae(j,M),M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)It(N.__webglFramebuffer[Y],E,M,n.COLOR_ATTACHMENT0,j,Y);else It(N.__webglFramebuffer,E,M,n.COLOR_ATTACHMENT0,j,0);A(M)?R(j):M.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&pe(E)}function z(E){let M=E.textures;for(let N=0,it=M.length;N<it;N++){let B=M[N];if(A(B)&&B.mipmapsAutoUpdate===!0){let Q=b(E),dt=i.get(B).__webglTexture;e.bindTexture(Q,dt),R(Q),e.unbindTexture()}}}let Le=[];function Me(E){if(E.samples>0){if(bt(E)===!1){let M=E.textures,N=E.width,it=E.height,B=n.COLOR_BUFFER_BIT,Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(E),j=M.length>1;if(j)for(let G=0;G<M.length;G++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let G=0;G<M.length;G++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[G]);let vt=i.get(M[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,N,it,0,0,N,it,B,n.NEAREST),l===!0&&(Le.length=0,Le.push(n.COLOR_ATTACHMENT0+G),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Le.push(Q),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let G=0;G<M.length;G++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,dt.__webglColorRenderbuffer[G]);let vt=i.get(M[G]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ze(E){return Math.min(s.maxSamples,E.samples)}function bt(E){let M=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Yt(E,M){let N=E.colorSpace,it=E.format,B=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==so&&N!==Ps&&(we.getTransfer(N)===qe?(it!==Vn||B!==un)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",N)),M}function Z(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=ft,this.getTextureUnits=Tt,this.setTextureUnits=Lt,this.setTexture2D=Ct,this.setTexture2DArray=Bt,this.setTexture3D=Kt,this.setTextureCube=Et,this.rebindTextures=Se,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=It,this.useMultisampledRTT=bt,this.dispose=W}function wy(n,t){function e(i,s=Ps){let r,a=we.getTransfer(s);if(i===un)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===md)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fd)return n.BYTE;if(i===pd)return n.SHORT;if(i===_a)return n.UNSIGNED_SHORT;if(i===zc)return n.INT;if(i===Bn)return n.UNSIGNED_INT;if(i===rn)return n.FLOAT;if(i===Zn)return n.HALF_FLOAT;if(i===Sd)return n.ALPHA;if(i===Md)return n.RGB;if(i===Vn)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Bc)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===Vc)return n.RG_INTEGER;if(i===Gc)return n.RGBA_INTEGER;if(i===Ho||i===Do||i===Bo||i===Zo)if(a===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Qc||i===qc||i===kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===Kc||i===Xc||i===$c||i===Yc||i===Vo||i===th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wc||i===Kc)return a===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$c)return r.COMPRESSED_R11_EAC;if(i===Yc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return r.COMPRESSED_RG11_EAC;if(i===th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eh||i===ih||i===nh||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ah)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ch)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ph)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mh||i===gh||i===Sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===mh)return a===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mh||i===xh||i===Go||i===_h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iy=`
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

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Cn({vertexShader:Cy,fragmentShader:Iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ii(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends ss{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Bd,m={},v=e.getContextAttributes(),A=null,R=null,b=[],T=[],S=new xt,P=null,F=null,I=new qi;I.viewport=new De;let D=new qi;D.viewport=new De;let X=[I,D],O=new Oc,q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Ct=b[ot];return Ct===void 0&&(Ct=new aa,b[ot]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(ot){let Ct=b[ot];return Ct===void 0&&(Ct=new aa,b[ot]=Ct),Ct.getGripSpace()},this.getHand=function(ot){let Ct=b[ot];return Ct===void 0&&(Ct=new aa,b[ot]=Ct),Ct.getHandSpace()};function tt(ot){let Ct=T.indexOf(ot.inputSource);if(Ct===-1)return;let Bt=b[Ct];Bt!==void 0&&(Bt.update(ot.inputSource,ot.frame,c||a),Bt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function $(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ut);for(let ot=0;ot<b.length;ot++){let Ct=T[ot];Ct!==null&&(T[ot]=null,b[ot].disconnect(Ct))}q=null,W=null,p.reset();for(let ot in m)delete m[ot];if(t.setRenderTarget(A),f=null,d=null,u=null,s=null,R=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(S.width,S.height,!1),F!==null){let ot=F.camera;ot.fov=F.fov,ot.zoom=F.zoom,ot.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,i.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,i.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ut),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Kt=null,Et=null;v.depth&&(Et=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=v.stencil?os:ns,Kt=v.stencil?Sr:Bn);let Zt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new xn(d.textureWidth,d.textureHeight,{format:Vn,type:un,depthTexture:new _s(d.textureWidth,d.textureHeight,Kt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new xn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ut(ot){for(let Ct=0;Ct<ot.removed.length;Ct++){let Bt=ot.removed[Ct],Kt=T.indexOf(Bt);Kt>=0&&(T[Kt]=null,b[Kt].disconnect(Bt))}for(let Ct=0;Ct<ot.added.length;Ct++){let Bt=ot.added[Ct],Kt=T.indexOf(Bt);if(Kt===-1){for(let Zt=0;Zt<b.length;Zt++)if(Zt>=T.length){T.push(Bt),Kt=Zt;break}else if(T[Zt]===null){T[Zt]=Bt,Kt=Zt;break}if(Kt===-1)break}let Et=b[Kt];Et&&Et.connect(Bt)}}function st(ot,Ct){Ct===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Ct.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Ct=ot.near,Bt=ot.far;p.texture!==null&&(p.depthNear>0&&(Ct=p.depthNear),p.depthFar>0&&(Bt=p.depthFar)),O.near=D.near=I.near=Ct,O.far=D.far=I.far=Bt,(q!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),q=O.near,W=O.far),O.layers.mask=ot.layers.mask|6,I.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let Kt=ot.parent,Et=O.cameras;st(O,Kt);for(let Zt=0;Zt<Et.length;Zt++)st(Et[Zt],Kt);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&ot.isPerspectiveCamera&&(F={camera:ot,fov:ot.fov,zoom:ot.zoom}),ft(ot,O,Kt)};function ft(ot,Ct,Bt){Bt===null?ot.matrix.copy(Ct.matrixWorld):(ot.matrix.copy(Bt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Ct.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Ct.projectionMatrix),ot.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=sa*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ot){l=ot,d!==null&&(d.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(ot){return m[ot]};let Tt=null;function Lt(ot,Ct){if(h=Ct.getViewerPose(c||a),g=Ct,h!==null){let Bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(R,f.framebuffer),t.setRenderTarget(R));let Kt=!1;Bt.length!==O.cameras.length&&(O.cameras.length=0,Kt=!0);for(let Xt=0;Xt<Bt.length;Xt++){let ae=Bt[Xt],ce=null;if(f!==null)ce=f.getViewport(ae);else{let Pt=u.getViewSubImage(d,ae);ce=Pt.viewport,Xt===0&&(t.setRenderTargetTextures(R,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(R))}let ht=X[Xt];ht===void 0&&(ht=new qi,ht.layers.enable(Xt),ht.viewport=new De,X[Xt]=ht),ht.matrix.fromArray(ae.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ae.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ce.x,ce.y,ce.width,ce.height),Xt===0&&(O.matrix.copy(ht.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Kt===!0&&O.cameras.push(ht)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Xt=u.getDepthInformation(Bt[0]);Xt&&Xt.isValid&&Xt.texture&&p.init(Xt,s.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Xt=0;Xt<Bt.length;Xt++){let ae=Bt[Xt].camera;if(ae){let ce=m[ae];ce||(ce=new go,m[ae]=ce);let ht=u.getCameraImage(ae);ce.sourceTexture=ht}}}}for(let Bt=0;Bt<b.length;Bt++){let Kt=T[Bt],Et=b[Bt];Kt!==null&&Et!==void 0&&Et.update(Kt,Ct,c||a)}Tt&&Tt(ot,Ct),Ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ct}),g=null}let Dt=new xm;Dt.setAnimationLoop(Lt),this.setAnimationLoop=function(ot){Tt=ot},this.dispose=function(){}}},Ny=new Ce,wm=new ge;wm.set(-1,0,0,0,1,0,0,0,1);function Ly(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Ad(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,A,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,R)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ui&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ui&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),A=v.envMap,R=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(R)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ui&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jy(n,t,e,i){let s={},r={};function a(v,A){let R=A.program;i.uniformBlockBinding(v,R,s[v.id])}function o(v,A){let R=s[v.id];R===void 0&&(g(v),R=l(v),s[v.id]=R,v.addEventListener("dispose",p));let b=A.program;i.updateUBOMapping(v,b);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=n.createBuffer(),R=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],R=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,S=R.length;T<S;T++){let P=R[T];if(Array.isArray(P))for(let F=0,I=P.length;F<I;F++)h(P[F],T,F,b);else h(P,T,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,A,R,b){if(d(v,A,R,b)===!0){let T=v.__offset,S=v.value;if(Array.isArray(S)){let P=0;for(let F=0;F<S.length;F++){let I=S[F],D=x(I,!0);u(I,v.__data,P),P+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(S,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function u(v,A,R){typeof v=="number"||typeof v=="boolean"?A[R]=v:v.isMatrix3?(A[R]=v.elements[0],A[R+1]=v.elements[1],A[R+2]=v.elements[2],A[R+3]=0,A[R+4]=v.elements[3],A[R+5]=v.elements[4],A[R+6]=v.elements[5],A[R+7]=0,A[R+8]=v.elements[6],A[R+9]=v.elements[7],A[R+10]=v.elements[8],A[R+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-R),R):v.toArray(A,R)}function d(v,A,R,b){let T=v.value,S=A+"_"+R;if(Array.isArray(T)){b[S]===void 0&&(b[S]=[]);let P=b[S],F=!1;for(let I=0;I<T.length;I++)f(T[I],P,I)===!0&&(F=!0);return F}return f(T,b,S)}function f(v,A,R){if(A[R]===void 0)return typeof v=="number"||typeof v=="boolean"?A[R]=v:ArrayBuffer.isView(v)?A[R]=v.slice():A[R]=v.clone(),!0;{let b=A[R];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return A[R]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let A=v.uniforms,R=0,b=16;for(let S=0,P=A.length;S<P;S++){let F=Array.isArray(A[S])?A[S]:[A[S]];for(let I=0,D=F.length;I<D;I++){let X=F[I],O=Array.isArray(X.value)?X.value:[X.value],q=Array.isArray(A[S])||Array.isArray(X.value),W=R;for(let $=0,ut=O.length;$<ut;$++){let st=O[$],ft=x(st,q),Tt=R%b,Lt=Tt%ft.boundary,Dt=Tt+Lt;R+=Lt,Dt!==0&&b-Dt<ft.storage&&(R+=b-Dt),$===0&&(W=R),R+=ft.storage}let tt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new tt((R-W)/Float32Array.BYTES_PER_ELEMENT),X.__offset=W}}let T=R%b;return T>0&&(R+=b-T),v.__size=R,v.__cache={},this}function x(v,A){let R={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(R.boundary=4,R.storage=4):v.isVector2?(R.boundary=8,R.storage=8):v.isVector3||v.isColor?(R.boundary=16,R.storage=12):v.isVector4?(R.boundary=16,R.storage=16):v.isMatrix3?(R.boundary=16,R.storage=48):v.isMatrix4?(R.boundary=16,R.storage=64):v.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(R.boundary=16,R.storage=v.byteLength):re("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function p(v){let A=v.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function Uy(){return ls===null&&(ls=new uo(Oy,16,16,Qs,Zn),ls.name="DFG_LUT",ls.minFilter=nn,ls.magFilter=nn,ls.wrapS=es,ls.wrapT=es,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var bh=class{constructor(t={}){let{canvas:e=Dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=un}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=f,p=new Set([Gc,Vc,Zc]),m=new Set([un,Bn,_a,Sr,Hc,Dc]),v=new Uint32Array(4),A=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,T=null,S=[],P=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,X=null,O=null,q=null,W=null;this._outputColorSpace=Ri;let tt=0,$=0,ut=null,st=-1,ft=null,Tt=new De,Lt=new De,Dt=null,ot=new de(0),Ct=0,Bt=e.width,Kt=e.height,Et=1,Zt=null,Ne=null,Xt=new De(0,0,Bt,Kt),ae=new De(0,0,Bt,Kt),ce=!1,ht=new Fs,Pt=new gc,yt=!1,Jt=!1,It=new Ce,ne=new C,Gt=new De,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Re(){return ut===null?Et:1}let z=i;function Le(_,U){return e.getContext(_,U)}let Me,ze,bt,ke,Yt,Z,E,M,N,it,B,Q,dt,j,Y,G,vt,w,nt,ct,gt,St,Mt;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",_t,!1),z===null){let U="webgl2";if(z=Le(U,_),z===null)throw Le(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(_){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),se("WebGLRenderer: "+_.message),_}function Qt(){Me=new qx(z),Me.init(),gt=new wy(z,Me),ze=new Ux(z,Me,t,gt),bt=new by(z,Me),ze.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),O=z.createFramebuffer(),q=z.createFramebuffer(),W=z.createFramebuffer(),ke=new Kx(z),Yt=new fy,Z=new Ay(z,Me,bt,Yt,ze,gt,ke),E=new Qx(I),M=new Wg(z),St=new Jx(z,M),N=new kx(z,M,ke,St),it=new $x(z,N,M,St,ke),w=new Xx(z,ze,Z),Y=new Fx(Yt),B=new dy(I,E,Me,ze,St,Y),Q=new Ly(I,Yt),dt=new my,j=new yy(Me),vt=new Lx(I,E,bt,it,g,l),G=new Ty(I,it,ze),Mt=new Jy(z,ke,ze,bt),nt=new Ox(z,Me,ke),ct=new Wx(z,Me,ke),ke.programs=B.programs,I.capabilities=ze,I.extensions=Me,I.properties=Yt,I.renderLists=dt,I.shadowMap=G,I.state=bt,I.info=ke}x!==un&&(F=new t_(x,e.width,e.height,o,s,r));let pt=new Zd(I,z);this.xr=pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=Me.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Me.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(_){_===void 0||_===Et||(Et=_,this.setSize(Bt,Kt,!1))},this.getSize=function(_){return _.set(Bt,Kt)},this.setSize=function(_,U,et=!0){if(pt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=_,Kt=U,e.width=Math.floor(_*Et),e.height=Math.floor(U*Et),et===!0&&(e.style.width=_+"px",e.style.height=U+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,_,U)},this.getDrawingBufferSize=function(_){return _.set(Bt*Et,Kt*Et).floor()},this.setDrawingBufferSize=function(_,U,et){Bt=_,Kt=U,Et=et,e.width=Math.floor(_*et),e.height=Math.floor(U*et),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,_,U)},this.setEffects=function(_){if(x===un){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let U=0;U<_.length;U++)if(_[U].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Tt)},this.getViewport=function(_){return _.copy(Xt)},this.setViewport=function(_,U,et,k){_.isVector4?Xt.set(_.x,_.y,_.z,_.w):Xt.set(_,U,et,k),bt.viewport(Tt.copy(Xt).multiplyScalar(Re()).round())},this.getScissor=function(_){return _.copy(ae)},this.setScissor=function(_,U,et,k){_.isVector4?ae.set(_.x,_.y,_.z,_.w):ae.set(_,U,et,k),bt.scissor(Lt.copy(ae).multiplyScalar(Re()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(_){bt.setScissorTest(ce=_)},this.setOpaqueSort=function(_){Zt=_},this.setTransparentSort=function(_){Ne=_},this.getClearColor=function(_){return _.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(_=!0,U=!0,et=!0){let k=0;if(_){let K=!1;if(ut!==null){let wt=ut.texture.format;K=p.has(wt)}if(K){let wt=ut.texture.type,Ht=m.has(wt),At=vt.getClearColor(),zt=vt.getClearAlpha(),Wt=At.r,ee=At.g,xe=At.b;Ht?(v[0]=Wt,v[1]=ee,v[2]=xe,v[3]=zt,z.clearBufferuiv(z.COLOR,0,v)):(A[0]=Wt,A[1]=ee,A[2]=xe,A[3]=zt,z.clearBufferiv(z.COLOR,0,A))}else k|=z.COLOR_BUFFER_BIT}U&&(k|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(k|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&z.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),X=_},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),F!==null&&F.dispose(),vt.dispose(),dt.dispose(),j.dispose(),Z.dispose(),Yt.dispose(),E.dispose(),it.dispose(),N.dispose(),St.dispose(),Mt.dispose(),B.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",fi),pt.removeEventListener("sessionend",si),Mi.stop()};function te(_){_.preventDefault(),ao("WebGLRenderer: Context Lost."),D=!0}function Ft(){ao("WebGLRenderer: Context Restored."),D=!1;let _=ke.autoReset,U=G.enabled,et=G.autoUpdate,k=G.needsUpdate,K=G.type;Qt(),ke.autoReset=_,G.enabled=U,G.autoUpdate=et,G.needsUpdate=k,G.type=K}function _t(_){se("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function at(_){let U=_.target;U.removeEventListener("dispose",at),Ot(U)}function Ot(_){kt(_),Yt.remove(_)}function kt(_){let U=Yt.get(_).programs;U!==void 0&&(U.forEach(function(et){B.releaseProgram(et)}),(_.isShaderMaterial||_.isNodeMaterial)&&B.releaseShaderCache(_))}this.renderBufferDirect=function(_,U,et,k,K,wt){U===null&&(U=pe);let Ht=K.isMesh&&K.matrixWorld.determinantAffine()<0,At=jt(_,U,et,k,K);bt.setMaterial(k,Ht);let zt=et.index,Wt=1;if(k.wireframe===!0){if(zt=N.getWireframeAttribute(et),zt===void 0)return;Wt=2}let ee=et.drawRange,xe=et.attributes.position,$t=ee.start*Wt,_e=(ee.start+ee.count)*Wt;wt!==null&&($t=Math.max($t,wt.start*Wt),_e=Math.min(_e,(wt.start+wt.count)*Wt)),zt!==null?($t=Math.max($t,0),_e=Math.min(_e,zt.count)):xe!=null&&($t=Math.max($t,0),_e=Math.min(_e,xe.count));let ri=_e-$t;if(ri<0||ri===1/0)return;St.setup(K,k,At,et,zt);let Ke,Ge=nt;if(zt!==null&&(Ke=M.get(zt),Ge=ct,Ge.setIndex(Ke)),K.isMesh)k.wireframe===!0?(bt.setLineWidth(k.wireframeLinewidth*Re()),Ge.setMode(z.LINES)):Ge.setMode(z.TRIANGLES);else if(K.isLine){let gi=k.linewidth;gi===void 0&&(gi=1),bt.setLineWidth(gi*Re()),K.isLineSegments?Ge.setMode(z.LINES):K.isLineLoop?Ge.setMode(z.LINE_LOOP):Ge.setMode(z.LINE_STRIP)}else K.isPoints?Ge.setMode(z.POINTS):K.isSprite&&Ge.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Ge.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let gi=K._multiDrawStarts,Vt=K._multiDrawCounts,xi=K._multiDrawCount,Ue=zt?M.get(zt).bytesPerElement:1,Rn=Yt.get(k).currentProgram.getUniforms();for(let wi=0;wi<xi;wi++)Rn.setValue(z,"_gl_DrawID",wi),Ge.render(gi[wi]/Ue,Vt[wi])}else if(K.isInstancedMesh)Ge.renderInstances($t,ri,K.count);else if(et.isInstancedBufferGeometry){let gi=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Vt=Math.min(et.instanceCount,gi);Ge.renderInstances($t,ri,Vt)}else Ge.render($t,ri)};function oe(_,U,et,k){X!==null&&_.isNodeMaterial&&X.setObject(k,_),yt===!0&&Y.setState(_,et,!1),_.transparent===!0&&_.side===mi&&_.forceSinglePass===!1?(_.side=Ui,_.needsUpdate=!0,ti(_,U,k),_.side=Gs,_.needsUpdate=!0,ti(_,U,k),_.side=mi):ti(_,U,k)}this.compile=function(_,U,et=null){et===null&&(et=_),X!==null&&X.renderStart(_,U,et),T=j.get(et),T.init(U),P.push(T),et.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),_!==et&&_.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),Jt=this.localClippingEnabled,yt=Y.init(this.clippingPlanes,Jt),yt===!0&&Y.setGlobalState(this.clippingPlanes,U),X!==null&&G.render(T.state.shadowsArray,et,U);let k=new Set;return _.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let wt=K.material;if(wt)if(Array.isArray(wt))for(let Ht=0;Ht<wt.length;Ht++){let At=wt[Ht];oe(At,et,U,K),k.add(At)}else oe(wt,et,U,K),k.add(wt)}),T=P.pop(),X!==null&&X.renderEnd(),k},this.compileAsync=function(_,U,et=null){let k=this.compile(_,U,et);return new Promise(K=>{function wt(){if(k.forEach(function(Ht){let zt=Yt.get(Ht).currentProgram;(zt===void 0||zt.isReady())&&k.delete(Ht)}),k.size===0){K(_);return}setTimeout(wt,10)}Me.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Oe=null;function Ei(_){Oe&&Oe(_)}function fi(){Mi.stop()}function si(){Mi.start()}let Mi=new xm;Mi.setAnimationLoop(Ei),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(_){Oe=_,pt.setAnimationLoop(_),_===null?Mi.stop():Mi.start()},pt.addEventListener("sessionstart",fi),pt.addEventListener("sessionend",si),this.render=function(_,U){if(U!==void 0&&U.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;X!==null&&X.renderStart(_,U);let et=pt.enabled===!0&&pt.isPresenting===!0,k=F!==null&&(ut===null||et)&&F.begin(I,ut);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(U),U=pt.getCamera()),_.isScene===!0&&_.onBeforeRender(I,_,U,ut),T=j.get(_,P.length),T.init(U),T.state.textureUnits=Z.getTextureUnits(),P.push(T),It.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Pt.setFromArrayCamera(U):ht.setFromProjectionMatrix(It,Tn,U.reversedDepth),Jt=this.localClippingEnabled,yt=Y.init(this.clippingPlanes,Jt),b=dt.get(_,S.length),b.init(),S.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Ht=I.xr.getDepthSensingMesh();Ht!==null&&Nt(Ht,U,-1/0,I.sortObjects)}Nt(_,U,0,I.sortObjects),b.finish(),X!==null&&X.updateLights(T.state.lightsArray),I.sortObjects===!0&&b.sort(Zt,Ne),Se=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Se&&vt.addToRenderList(b,_),this.info.autoReset===!0&&this.info.reset(),yt===!0&&Y.beginShadows();let K=T.state.shadowsArray;if(G.render(K,_,U),yt===!0&&Y.endShadows(),(k&&F.hasRenderPass())===!1){let Ht=b.opaque,At=b.transmissive;if(T.setupLights(),U.isArrayCamera){let zt=U.cameras;if(At.length>0)for(let Wt=0,ee=zt.length;Wt<ee;Wt++){let xe=zt[Wt];ve(Ht,At,_,xe)}Se&&vt.render(_);for(let Wt=0,ee=zt.length;Wt<ee;Wt++){let xe=zt[Wt];he(b,_,xe,xe.viewport)}}else At.length>0&&ve(Ht,At,_,U),Se&&vt.render(_),he(b,_,U)}ut!==null&&$===0&&(Z.updateMultisampleRenderTarget(ut),Z.updateRenderTargetMipmap(ut)),k&&F.end(I),_.isScene===!0&&_.onAfterRender(I,_,U),St.resetDefaultState(),st=-1,ft=null,P.pop(),P.length>0?(T=P[P.length-1],Z.setTextureUnits(T.state.textureUnits),yt===!0&&Y.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,S.pop(),S.length>0?b=S[S.length-1]:b=null,X!==null&&X.renderEnd()};function Nt(_,U,et,k){if(_.visible===!1)return;if(_.layers.test(U.layers)){if(_.isGroup)et=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(U);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let Ht=U.isArrayCamera?Pt:ht;if(!_.frustumCulled||_.intersectsFrustum(Ht)){k&&Gt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(It);let At=it.update(_),zt=_.material;zt.visible&&b.push(_,At,zt,et,Gt.z,null,U)}}else if(_.isMesh||_.isLine||_.isPoints){let Ht=U.isArrayCamera?Pt:ht;if(!_.frustumCulled||_.intersectsFrustum(Ht)){let At=it.update(_),zt=_.material;if(k&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Gt.copy(_.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Gt.copy(At.boundingSphere.center)),Gt.applyMatrix4(_.matrixWorld).applyMatrix4(It)),Array.isArray(zt)){let Wt=At.groups;for(let ee=0,xe=Wt.length;ee<xe;ee++){let $t=Wt[ee],_e=zt[$t.materialIndex];_e&&_e.visible&&b.push(_,At,_e,et,Gt.z,$t,U)}}else zt.visible&&b.push(_,At,zt,et,Gt.z,null,U)}}}let wt=_.children;for(let Ht=0,At=wt.length;Ht<At;Ht++)Nt(wt[Ht],U,et,k)}function he(_,U,et,k){let{opaque:K,transmissive:wt,transparent:Ht}=_;T.setupLightsView(et),yt===!0&&Y.setGlobalState(I.clippingPlanes,et),k&&bt.viewport(Tt.copy(k)),K.length>0&&Je(K,U,et),wt.length>0&&Je(wt,U,et),Ht.length>0&&Je(Ht,U,et),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function ve(_,U,et,k){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let $t=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new xn(1,1,{generateMipmaps:!0,type:$t?Zn:un,minFilter:gr,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let wt=T.state.transmissionRenderTarget[k.id],Ht=k.viewport||Tt;wt.setSize(Ht.z*I.transmissionResolutionScale,Ht.w*I.transmissionResolutionScale);let At=I.getRenderTarget(),zt=I.getActiveCubeFace(),Wt=I.getActiveMipmapLevel();I.setRenderTarget(wt),I.getClearColor(ot),Ct=I.getClearAlpha(),Ct<1&&I.setClearColor(16777215,.5),I.clear(),Se&&vt.render(et);let ee=I.toneMapping;I.toneMapping=In;let xe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),yt===!0&&Y.setGlobalState(I.clippingPlanes,k),Je(_,et,k),Z.updateMultisampleRenderTarget(wt),Z.updateRenderTargetMipmap(wt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let _e=0,ri=U.length;_e<ri;_e++){let Ke=U[_e],{object:Ge,geometry:gi,material:Vt,group:xi}=Ke;if(Vt.side===mi&&Ge.layers.test(k.layers)){let Ue=Vt.side;Vt.side=Ui,Vt.needsUpdate=!0,Ve(Ge,et,k,gi,Vt,xi),Vt.side=Ue,Vt.needsUpdate=!0,$t=!0}}$t===!0&&(Z.updateMultisampleRenderTarget(wt),Z.updateRenderTargetMipmap(wt))}I.setRenderTarget(At,zt,Wt),I.setClearColor(ot,Ct),xe!==void 0&&(k.viewport=xe),I.toneMapping=ee}function Je(_,U,et){let k=U.isScene===!0?U.overrideMaterial:null;for(let K=0,wt=_.length;K<wt;K++){let Ht=_[K],{object:At,geometry:zt,group:Wt}=Ht,ee=Ht.material;ee.allowOverride===!0&&k!==null&&(ee=k),At.layers.test(et.layers)&&Ve(At,U,et,zt,ee,Wt)}}function Ve(_,U,et,k,K,wt){X!==null&&K.isNodeMaterial&&X.setObject(_,K),_.onBeforeRender(I,U,et,k,K,wt),_.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),K.onBeforeRender(I,U,et,k,_,wt),K.transparent===!0&&K.side===mi&&K.forceSinglePass===!1?(K.side=Ui,K.needsUpdate=!0,I.renderBufferDirect(et,U,k,K,_,wt),K.side=Gs,K.needsUpdate=!0,I.renderBufferDirect(et,U,k,K,_,wt),K.side=mi):I.renderBufferDirect(et,U,k,K,_,wt),_.onAfterRender(I,U,et,k,K,wt)}function Ai(_){let U=0;for(let et of _)et.texture!==null&&U++;return U}function ti(_,U,et){U.isScene!==!0&&(U=pe);let k=Yt.get(_),K=T.state.lights,wt=T.state.shadowsArray,Ht=K.state.version,At=B.getParameters(_,K.state,wt,U,et,T.state.lightProbeGridArray),zt=B.getProgramCacheKey(At),Wt=k.programs;k.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;k.envMap=E.get(_.envMap||k.environment,ee),k.envMapRotation=k.environment!==null&&_.envMap===null?U.environmentRotation:_.envMapRotation,Wt===void 0&&(_.addEventListener("dispose",at),Wt=new Map,k.programs=Wt,k.programVariants=new Map);let xe=Wt.get(zt);if(xe!==void 0){if(k.currentProgram===xe&&k.lightsStateVersion===Ht)return kn(_,At),xe}else At.uniforms=B.getUniforms(_),X!==null&&_.isNodeMaterial&&X.build(_,et,At),_.onBeforeCompile(At,I),xe=B.acquireProgram(At,zt),Wt.set(zt,xe),k.uniforms=At.uniforms;let $t=k.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&($t.clippingPlanes=Y.uniform),kn(_,At),k.needsLights=le(_),k.lightsStateVersion=Ht,k.needsLights&&($t.ambientLightColor.value=K.state.ambient,$t.sunLights.value=K.state.sun,$t.sunLightShadows.value=K.state.sunShadow,$t.directionalLights.value=K.state.directional,$t.directionalLightShadows.value=K.state.directionalShadow,$t.spotLights.value=K.state.spot,$t.spotLightShadows.value=K.state.spotShadow,$t.rectAreaLights.value=K.state.rectArea,$t.ltc_1.value=K.state.rectAreaLTC1,$t.ltc_2.value=K.state.rectAreaLTC2,$t.pointLights.value=K.state.point,$t.pointLightShadows.value=K.state.pointShadow,$t.hemisphereLights.value=K.state.hemi,$t.sunShadowMatrix.value=K.state.sunShadowMatrix,$t.sunShadowCascade.value=K.state.sunShadowCascade,$t.directionalShadowMatrix.value=K.state.directionalShadowMatrix,$t.spotLightMatrix.value=K.state.spotLightMatrix,$t.spotLightMap.value=K.state.spotLightMap,$t.pointShadowMatrix.value=K.state.pointShadowMatrix),k.numLightProbeGrids=Ai(T.state.lightProbeGridArray),k.currentProgram=xe,k.uniformsList=null,xe}function je(_,U,et,k,K){let wt=Yt.get(_),Ht=wt.currentProgram.id+","+k+","+K,At=wt.programVariants.get(Ht);return At===void 0?(At=ti(_,U,et),wt.programVariants.set(Ht,At)):(wt.currentProgram=At,wt.uniformsList=null,wt.outputColorSpace=k,wt.toneMapping=K),At}function vn(_){if(_.uniformsList===null){let U=_.currentProgram.getUniforms();_.uniformsList=ya.seqWithValue(U.seq,_.uniforms)}return _.uniformsList}function kn(_,U){let et=Yt.get(_);et.outputColorSpace=U.outputColorSpace,et.batching=U.batching,et.batchingColor=U.batchingColor,et.instancing=U.instancing,et.instancingColor=U.instancingColor,et.instancingMorph=U.instancingMorph,et.skinning=U.skinning,et.morphTargets=U.morphTargets,et.morphNormals=U.morphNormals,et.morphColors=U.morphColors,et.morphTargetsCount=U.morphTargetsCount,et.numClippingPlanes=U.numClippingPlanes,et.numIntersection=U.numClipIntersection,et.vertexAlphas=U.vertexAlphas,et.vertexTangents=U.vertexTangents,et.toneMapping=U.toneMapping}function jt(_,U,et,k,K){U.isScene!==!0&&(U=pe),Z.resetTextureUnits();let wt=U.fog,Ht=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,At=ut===null?I.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:we.workingColorSpace,zt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Wt=E.get(k.envMap||Ht,zt),ee=k.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),$t=!!et.morphAttributes.position,_e=!!et.morphAttributes.normal,ri=!!et.morphAttributes.color,Ke=In;k.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ke=I.toneMapping);let Ge=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,gi=Ge!==void 0?Ge.length:0,Vt=Yt.get(k),xi=T.state.lights;if(yt===!0&&(Jt===!0||_!==ft)){let We=_===ft&&k.id===st;Y.setState(k,_,We)}let Ue=!1,Rn=!1;k.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==xi.state.version||K.isBatchedMesh&&Vt.batching===!1||!K.isBatchedMesh&&Vt.batching===!0||K.isBatchedMesh&&Vt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Vt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Vt.instancing===!1||!K.isInstancedMesh&&Vt.instancing===!0||K.isSkinnedMesh&&Vt.skinning===!1||!K.isSkinnedMesh&&Vt.skinning===!0||K.isInstancedMesh&&Vt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Vt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Vt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Vt.instancingMorph===!1&&K.morphTexture!==null||Vt.envMap!==Wt||k.fog===!0&&Vt.fog!==wt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Y.numPlanes||Vt.numIntersection!==Y.numIntersection)||Vt.vertexAlphas!==ee||Vt.vertexTangents!==xe||Vt.morphTargets!==$t||Vt.morphNormals!==_e||Vt.morphColors!==ri||Vt.morphTargetsCount!==gi||Vt.numLightProbeGrids!==Ai(T.state.lightProbeGridArray)?Ue=!0:(Vt.outputColorSpace!==At||Vt.toneMapping!==Ke)&&(Rn=!0):(Ue=!0,Vt.__version=k.version);let wi=Vt.currentProgram;(Ue===!0||Rn===!0)&&(wi=Rn===!0?je(k,U,K,At,Ke):ti(k,U,K),X&&k.isNodeMaterial&&X.onUpdateProgram(k,wi,Vt));let yr=!1,ln=!1,fn=!1,Ae=wi.getUniforms(),Si=Vt.uniforms;if(bt.useProgram(wi.program)&&(yr=!0,ln=!0,fn=!0),k.id!==st&&(st=k.id,ln=!0),yr||ft!==_){bt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Ae.setValue(z,"projectionMatrix",_.projectionMatrix),Ae.setValue(z,"viewMatrix",_.matrixWorldInverse);let li=Ae.map.cameraPosition;li!==void 0&&li.setValue(z,ne.setFromMatrixPosition(_.matrixWorld)),ze.logarithmicDepthBuffer&&Ae.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Ae.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),ft!==_&&(ft=_,ln=!0,fn=!0)}if(Vt.needsLights&&(xi.state.sunShadowMap.length>0&&Ae.setValue(z,"sunShadowMap",xi.state.sunShadowMap,Z),xi.state.directionalShadowMap.length>0&&Ae.setValue(z,"directionalShadowMap",xi.state.directionalShadowMap,Z),xi.state.spotShadowMap.length>0&&Ae.setValue(z,"spotShadowMap",xi.state.spotShadowMap,Z),xi.state.pointShadowMap.length>0&&Ae.setValue(z,"pointShadowMap",xi.state.pointShadowMap,Z)),K.isSkinnedMesh){Ae.setOptional(z,K,"bindMatrix"),Ae.setOptional(z,K,"bindMatrixInverse");let We=K.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ae.setValue(z,"boneTexture",We.boneTexture,Z))}K.isBatchedMesh&&(Ae.setOptional(z,K,"batchingTexture"),Ae.setValue(z,"batchingTexture",K._matricesTexture,Z),Ae.setOptional(z,K,"batchingIdTexture"),Ae.setValue(z,"batchingIdTexture",K._indirectTexture,Z),Ae.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&Ae.setValue(z,"batchingColorTexture",K._colorsTexture,Z));let Ki=et.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&w.update(K,et,wi),(ln||Vt.receiveShadow!==K.receiveShadow)&&(Vt.receiveShadow=K.receiveShadow,Ae.setValue(z,"receiveShadow",K.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(Si.envMapIntensity.value=U.environmentIntensity),Si.dfgLUT!==void 0&&(Si.dfgLUT.value=Uy()),ln){if(Ae.setValue(z,"toneMappingExposure",I.toneMappingExposure),Vt.needsLights&&Pe(Si,fn),wt&&k.fog===!0&&Q.refreshFogUniforms(Si,wt),Q.refreshMaterialUniforms(Si,k,Et,Kt,T.state.transmissionRenderTarget[_.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let We=R,li=0;for(let Li of T.state.lightProbeGridArray)Li.texture!==null&&(We.textures[li]=Li.texture,We.min[li]=Li.boundingBox.min,We.max[li]=Li.boundingBox.max,We.resolution[li]=Li.resolution,We.intensity[li]=Li.intensity,li++);for(let Li in We)We[Li].length=li;Si.probesSH.value=We.textures,Si.probesMin.value=We.min,Si.probesMax.value=We.max,Si.probesResolution.value=We.resolution,Si.probesIntensity.value=We.intensity}ya.upload(z,vn(Vt),Si,Z)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ya.upload(z,vn(Vt),Si,Z),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Ae.setValue(z,"center",K.center),Ae.setValue(z,"modelViewMatrix",K.modelViewMatrix),Ae.setValue(z,"normalMatrix",K.normalMatrix),Ae.setValue(z,"modelMatrix",K.matrixWorld),k.uniformsGroups!==void 0){let We=k.uniformsGroups;for(let li=0,Li=We.length;li<Li;li++){let Er=We[li];Mt.update(Er,wi),Mt.bind(Er,wi)}}return wi}function Pe(_,U){_.ambientLightColor.needsUpdate=U,_.sunLights.needsUpdate=U,_.sunLightShadows.needsUpdate=U,_.directionalLights.needsUpdate=U,_.directionalLightShadows.needsUpdate=U,_.pointLights.needsUpdate=U,_.pointLightShadows.needsUpdate=U,_.spotLights.needsUpdate=U,_.spotLightShadows.needsUpdate=U,_.rectAreaLights.needsUpdate=U,_.hemisphereLights.needsUpdate=U}function le(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(_,U,et){let k=Yt.get(_);k.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Yt.get(_.texture).__webglTexture=U,Yt.get(_.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:et,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,U){let et=Yt.get(_);et.__webglFramebuffer=U,et.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(_,U=0,et=0){ut=_,tt=U,$=et;let k=null,K=!1,wt=!1;if(_){let At=Yt.get(_);if(At.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(z.FRAMEBUFFER,At.__webglFramebuffer),Tt.copy(_.viewport),Lt.copy(_.scissor),Dt=_.scissorTest,bt.viewport(Tt),bt.scissor(Lt),bt.setScissorTest(Dt),st=-1;return}else if(At.__webglFramebuffer===void 0)Z.setupRenderTarget(_);else if(At.__hasExternalTextures)Z.rebindTextures(_,Yt.get(_.texture).__webglTexture,Yt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ee=_.depthTexture;if(At.__boundDepthTexture!==ee){if(ee!==null&&Yt.has(ee)&&(_.width!==ee.image.width||_.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(_)}}let zt=_.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(wt=!0);let Wt=Yt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?k=Wt[U][et]:k=Wt[U],K=!0):_.samples>0&&Z.useMultisampledRTT(_)===!1?k=Yt.get(_).__webglMultisampledFramebuffer:Array.isArray(Wt)?k=Wt[et]:k=Wt,Tt.copy(_.viewport),Lt.copy(_.scissor),Dt=_.scissorTest}else Tt.copy(Xt).multiplyScalar(Et).round(),Lt.copy(ae).multiplyScalar(Et).round(),Dt=ce;if(et!==0&&(k=O),bt.bindFramebuffer(z.FRAMEBUFFER,k)&&bt.drawBuffers(_,k),bt.viewport(Tt),bt.scissor(Lt),bt.setScissorTest(Dt),K){let At=Yt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,At.__webglTexture,et)}else if(wt){let At=U;for(let zt=0;zt<_.textures.length;zt++){let Wt=Yt.get(_.textures[zt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+zt,Wt.__webglTexture,et,At)}}else if(_!==null&&et!==0){let At=Yt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,et)}st=-1};function ue(_){let U=Yt.get(_);return(U.__readFormat!==_.format||U.__readType!==_.type)&&(U.__readFormat=_.format,U.__readType=_.type,U.__formatReadable=ze.textureFormatReadable(_.format),U.__typeReadable=ze.textureTypeReadable(_.type)),U}this.readRenderTargetPixels=function(_,U,et,k,K,wt,Ht,At=0){if(!(_&&_.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),Array.isArray(zt)&&(zt=zt[0]),zt){let Wt=bt.getBoundFramebuffer(z.READ_FRAMEBUFFER);bt.bindFramebuffer(z.READ_FRAMEBUFFER,zt);try{let ee=_.textures[At],xe=ee.format,$t=ee.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let _e=ue(ee);if(_e.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=_.width-k&&et>=0&&et<=_.height-K&&z.readPixels(U,et,k,K,gt.convert(xe),gt.convert($t),wt)}finally{bt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(_,U,et,k,K,wt,Ht,At=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),Array.isArray(zt)&&(zt=zt[0]),zt)if(U>=0&&U<=_.width-k&&et>=0&&et<=_.height-K){let Wt=bt.getBoundFramebuffer(z.READ_FRAMEBUFFER);bt.bindFramebuffer(z.READ_FRAMEBUFFER,zt);let ee=_.textures[At],xe=ee.format,$t=ee.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let _e=ue(ee);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ri=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ri),z.bufferData(z.PIXEL_PACK_BUFFER,wt.byteLength,z.STREAM_READ),z.readPixels(U,et,k,K,gt.convert(xe),gt.convert($t),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt);let Ke=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Zp(z,Ke,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ri),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,wt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ri),z.deleteSync(Ke),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,U=null,et=0){let k=Math.pow(2,-et),K=Math.floor(_.image.width*k),wt=Math.floor(_.image.height*k),Ht=U!==null?U.x:0,At=U!==null?U.y:0;Z.setTexture2D(_,0),bt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,et,0,0,Ht,At,K,wt),bt.unbindTexture()},this.copyTextureToTexture=function(_,U,et=null,k=null,K=0,wt=0){let Ht,At,zt,Wt,ee,xe,$t,_e,ri,Ke=_.isCompressedTexture?_.mipmaps[wt]:_.image;if(et!==null)Ht=et.max.x-et.min.x,At=et.max.y-et.min.y,zt=et.isBox3?et.max.z-et.min.z:1,Wt=et.min.x,ee=et.min.y,xe=et.isBox3?et.min.z:0;else{let Ae=Math.pow(2,-K);Ht=Math.floor(_.width*Ae),At=Math.floor(_.height*Ae),_.isDataArrayTexture?zt=Ke.depth:_.isData3DTexture?zt=Math.floor(Ke.depth*Ae):zt=1,Wt=0,ee=0,xe=0}k!==null?($t=k.x,_e=k.y,ri=k.z):($t=0,_e=0,ri=0);let Ge=gt.convert(U.format),gi=gt.convert(U.type),Vt;U.isData3DTexture?(Z.setTexture3D(U,0),Vt=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Z.setTexture2DArray(U,0),Vt=z.TEXTURE_2D_ARRAY):(Z.setTexture2D(U,0),Vt=z.TEXTURE_2D),bt.activeTexture(z.TEXTURE0),bt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),bt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),bt.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let xi=bt.getParameter(z.UNPACK_ROW_LENGTH),Ue=bt.getParameter(z.UNPACK_IMAGE_HEIGHT),Rn=bt.getParameter(z.UNPACK_SKIP_PIXELS),wi=bt.getParameter(z.UNPACK_SKIP_ROWS),yr=bt.getParameter(z.UNPACK_SKIP_IMAGES);bt.pixelStorei(z.UNPACK_ROW_LENGTH,Ke.width),bt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ke.height),bt.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),bt.pixelStorei(z.UNPACK_SKIP_ROWS,ee),bt.pixelStorei(z.UNPACK_SKIP_IMAGES,xe);let ln=_.isDataArrayTexture||_.isData3DTexture,fn=U.isDataArrayTexture||U.isData3DTexture;if(_.isDepthTexture){let Ae=Yt.get(_),Si=Yt.get(U),Ki=Yt.get(Ae.__renderTarget),We=Yt.get(Si.__renderTarget);bt.bindFramebuffer(z.READ_FRAMEBUFFER,Ki.__webglFramebuffer),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let li=0;li<zt;li++)ln&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(_).__webglTexture,K,xe+li),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(U).__webglTexture,wt,ri+li)),z.blitFramebuffer(Wt,ee,Wt+Ht,ee+At,$t,_e,$t+Ht,_e+At,z.DEPTH_BUFFER_BIT,z.NEAREST);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||_.isRenderTargetTexture||Yt.has(_)){let Ae=Yt.get(_),Si=Yt.get(U);bt.bindFramebuffer(z.READ_FRAMEBUFFER,q),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let Ki=0;Ki<zt;Ki++)ln?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.__webglTexture,K,xe+Ki):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ae.__webglTexture,K),fn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Si.__webglTexture,wt,ri+Ki):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Si.__webglTexture,wt),K!==0?z.blitFramebuffer(Wt,ee,Wt+Ht,ee+At,$t,_e,$t+Ht,_e+At,z.COLOR_BUFFER_BIT,z.NEAREST):fn?z.copyTexSubImage3D(Vt,wt,$t,_e,ri+Ki,Wt,ee,Ht,At):z.copyTexSubImage2D(Vt,wt,$t,_e,Wt,ee,Ht,At);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else fn?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(Vt,wt,$t,_e,ri,Ht,At,zt,Ge,gi,Ke.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Vt,wt,$t,_e,ri,Ke.width,Ke.height,zt,Ge,Ke.data):z.texSubImage3D(Vt,wt,$t,_e,ri,Ht,At,zt,Ge,gi,Ke):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,wt,$t,_e,Ht,At,Ge,gi,Ke.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,wt,$t,_e,Ke.width,Ke.height,Ge,Ke.data):z.texSubImage2D(z.TEXTURE_2D,wt,$t,_e,Ht,At,Ge,gi,Ke);bt.pixelStorei(z.UNPACK_ROW_LENGTH,xi),bt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ue),bt.pixelStorei(z.UNPACK_SKIP_PIXELS,Rn),bt.pixelStorei(z.UNPACK_SKIP_ROWS,wi),bt.pixelStorei(z.UNPACK_SKIP_IMAGES,yr),wt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Vt),bt.unbindTexture()},this.initRenderTarget=function(_){Yt.get(_).__webglFramebuffer===void 0&&Z.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Z.setTextureCube(_,0):_.isData3DTexture?Z.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Z.setTexture2DArray(_,0):Z.setTexture2D(_,0),bt.unbindTexture()},this.resetState=function(){tt=0,$=0,ut=null,bt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Im=new sn,Ch=new C,Pa=class extends Oo{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ye(t,3)),this.setAttribute("uv",new ye(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new Vs(e,6,1);this.setAttribute("instanceStart",new hn(s,3,0)),this.setAttribute("instanceEnd",new hn(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceColorStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new Vs(e,6,1);this.setAttribute("instanceColorStart",new hn(s,3,0)),this.setAttribute("instanceColorEnd",new hn(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Po(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Im.setFromBufferAttribute(e),this.boundingBox.union(Im))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ch.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ch)),Ch.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ch));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Ut.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new xt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};an.line={uniforms:qo.merge([Ut.common,Ut.fog,Ut.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Ta=class extends Cn{constructor(t){super({type:"LineMaterial",uniforms:qo.clone(an.line.uniforms),vertexShader:an.line.vertexShader,fragmentShader:an.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Vd=new De,Nm=new C,Lm=new C,Fi=new De,zi=new De,cs=new De,Gd=new C,jd=new Ce,Hi=new Uo,Jm=new C,Ih=new sn,Nh=new bn,hs=new De,us,xr;function Om(n,t,e){return hs.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),hs.multiplyScalar(1/hs.w),hs.x=xr/e.width,hs.y=xr/e.height,hs.applyMatrix4(n.projectionMatrixInverse),hs.multiplyScalar(1/hs.w),Math.abs(Math.max(hs.x,hs.y))}function Fy(n,t){let e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,a=Math.min(i.instanceCount,s.count);for(let o=0,l=a;o<l;o++){Hi.start.fromBufferAttribute(s,o),Hi.end.fromBufferAttribute(r,o),Hi.applyMatrix4(e);let c=new C,h=new C;us.distanceSqToSegment(Hi.start,Hi.end,h,c),h.distanceTo(c)<xr*.5&&t.push({point:h,pointOnLine:c,distance:us.origin.distanceTo(h),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function zy(n,t,e){let i=t.projectionMatrix,r=n.material.resolution,a=n.matrixWorld,o=n.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-t.near;us.at(1,cs),cs.w=1,cs.applyMatrix4(t.matrixWorldInverse),cs.applyMatrix4(i),cs.multiplyScalar(1/cs.w),cs.x*=r.x/2,cs.y*=r.y/2,cs.z=0,Gd.copy(cs),jd.multiplyMatrices(t.matrixWorldInverse,a);for(let d=0,f=h;d<f;d++){if(Fi.fromBufferAttribute(l,d),zi.fromBufferAttribute(c,d),Fi.w=1,zi.w=1,Fi.applyMatrix4(jd),zi.applyMatrix4(jd),Fi.z>u&&zi.z>u)continue;if(Fi.z>u){let A=Fi.z-zi.z,R=(Fi.z-u)/A;Fi.lerp(zi,R)}else if(zi.z>u){let A=zi.z-Fi.z,R=(zi.z-u)/A;zi.lerp(Fi,R)}Fi.applyMatrix4(i),zi.applyMatrix4(i),Fi.multiplyScalar(1/Fi.w),zi.multiplyScalar(1/zi.w),Fi.x*=r.x/2,Fi.y*=r.y/2,zi.x*=r.x/2,zi.y*=r.y/2,Hi.start.copy(Fi),Hi.start.z=0,Hi.end.copy(zi),Hi.end.z=0;let x=Hi.closestPointToPointParameter(Gd,!0);Hi.at(x,Jm);let p=Eh.lerp(Fi.z,zi.z,x),m=p>=-1&&p<=1,v=Gd.distanceTo(Jm)<xr*.5;if(m&&v){Hi.start.fromBufferAttribute(l,d),Hi.end.fromBufferAttribute(c,d),Hi.start.applyMatrix4(a),Hi.end.applyMatrix4(a);let A=new C,R=new C;us.distanceSqToSegment(Hi.start,Hi.end,R,A),e.push({point:R,pointOnLine:A,distance:us.origin.distanceTo(R),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}var Lh=class extends ii{constructor(t=new Pa,e=new Ta({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)Nm.fromBufferAttribute(e,a),Lm.fromBufferAttribute(i,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Nm.distanceTo(Lm);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new Vs(s,2,1);t.setAttribute("instanceDistanceStart",new hn(a,1,0)),t.setAttribute("instanceDistanceEnd",new hn(a,1,1))}return this}raycast(t,e){let i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;us=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;xr=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Nh.copy(o.boundingSphere).applyMatrix4(a);let c;if(i)c=xr*.5;else{let u=Math.max(s.near,Nh.distanceToPoint(us.origin));c=Om(s,u,l.resolution)}if(Nh.radius+=c,us.intersectsSphere(Nh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Ih.copy(o.boundingBox).applyMatrix4(a);let h;if(i)h=xr*.5;else{let u=Math.max(s.near,Ih.distanceToPoint(us.origin));h=Om(s,u,l.resolution)}Ih.expandByScalar(h),us.intersectsBox(Ih)!==!1&&(i?Fy(this,e):zy(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Vd),this.material.uniforms.resolution.value.set(Vd.z,Vd.w))}};var Xo=new C;function Nn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Xo.copy(t),Xo[i]=0,Xo.normalize();let c=.5*a/(a+o),h=1-Xo.angleTo(n)/l;return Math.sign(Xo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var di=class n extends Ye{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new C,c=new C,h=new C(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new C,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[v+0]=Nn(x,c,"z","y",r,i),f[v+1]=1-Nn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Nn(x,c,"z","y",r,i),f[v+1]=1-Nn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-Nn(x,c,"x","z",r,t),f[v+1]=Nn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[v+0]=1-Nn(x,c,"x","z",r,t),f[v+1]=1-Nn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[v+0]=1-Nn(x,c,"x","y",r,t),f[v+1]=1-Nn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=Nn(x,c,"x","y",r,t),f[v+1]=1-Nn(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Jh=class extends or{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ye;t.deleteAttribute("uv");let e=new ni({side:Ui}),i=new ni,s=new No(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ii(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new fo(t,i,6),o=new Oi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ii(t,ba(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ii(t,ba(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ii(t,ba(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ii(t,ba(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ii(t,ba(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ii(t,ba(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ba(n){return new To({color:0,emissive:16777215,emissiveIntensity:n})}function $o(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ui;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Um(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=Um(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Um(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?rn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ii(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Hy=new Float64Array(1),s1=new Int32Array(Hy.buffer);function Fm(n){let{scene:t,add:e,slab:i,lines:s,rod:r,concrete:a,text:o,label:l,place:c,screen:h,aim:u,beamMat:d,station:f,size:g,clamp:x,lerp:p,ease:m,keys:v,during:A,rnd:R,NAVY:b,RUST:T,BLUE:S,flexible:P,mats:{shell:F,trim:I,metal:D,steel:X,glass:O,water:q,tar:W}}=n,tt=(...Z)=>new C(...Z),$=tt(0,1,0),ut=new oi(tt(0,-1,0),0),st=new oi(tt(0,1,0),0),ft=new oi(tt(0,-1,0),0),Tt=new oi(tt(0,-1,0),0),Lt={clippingPlanes:[ut],clipShadows:!0},Dt={clippingPlanes:[st,ft],clipping:!0},ot=a({vertexColors:!0,side:mi}),Ct=new de(T).multiplyScalar(1.5),Bt=new de(b).multiplyScalar(2),Kt=(Z,E=1,M=1)=>{Z=Z.index?Z.toNonIndexed():Z;let N=Z.attributes.position.count,it=Z.attributes.uv;if(E!==1||M!==1)for(let B=0;B<N;B++)it.setXY(B,it.getX(B)*E,it.getY(B)*M);return Z.attributes.color||Z.setAttribute("color",new Ii(new Float32Array(N*3).fill(.96),3)),Z},Et=Z=>$o(Z.map(E=>Kt(E))),Zt=(Z,E,M,N,it,B,Q,dt)=>{Z.push(i(M,N,it,B,Q,dt)),E?.push(...n.boxEdges(B-M/2,B+M/2,Q-N/2,Q+N/2,dt-it/2,dt+it/2))},Ne=(Z,E,M,N,it,B)=>{let Q=tt(...M),dt=tt(...N),j=Q.distanceTo(dt),Y=new Ce().compose(Q.clone().lerp(dt,.5),new Mn().setFromUnitVectors($,dt.clone().sub(Q).normalize()),tt(1,1,1));Z.push(i(it,j,B,0,0,0).applyMatrix4(Y)),E?.push(...n.boxEdges(-it/2,it/2,-j/2,j/2,-B/2,B/2).map(G=>G.map(vt=>tt(...vt).applyMatrix4(Y).toArray())))},Xt=(Z,E,M=48)=>Array.from({length:M},(N,it)=>[it,it+1].map(B=>E(Math.cos(B/M*Math.PI*2)*Z,Math.sin(B/M*Math.PI*2)*Z))),ae=(Z,E,M,N,it)=>{let B=new vs;return B.absarc(0,0,E,M,N,!1),B.absarc(0,0,Z,N,M,!0),B.closePath(),new zs(B,{depth:it,bevelEnabled:!1,curveSegments:14})},ce=(Z,E=.012)=>{let M=e(Z,new Ni(E,E,1,8),d);return M.castShadow=M.receiveShadow=!1,M},ht=(Z,E)=>{let M=f.clone();return M.visible=!0,M.scale.setScalar(E),Z.add(M),M},Pt=(Z,[E,M,N],it,B,Q)=>B.map((dt,j)=>{let Y=s(dt,j?T:b,j?2.2:2.6);return Y.position.set(E+(j-1)*it,M,N),Z.add(Y),{l:Y,el:l(Q[j],j>0),home:[E+(j-1)*it,M,N],mid:E}}),yt=(Z,E,M)=>{let N=new He;Z.add(N),N.add(s(E,b,1));for(let[it,B,Q,dt,j=.55]of M){let Y=o(it,j);Y.position.set(B,Q,dt),N.add(Y)}return N},Jt=(Z,E,M)=>{let N=(it,B)=>it.map((Q,dt)=>Q+M[dt]*B);return[[Z,E],[N(Z,-1),N(Z,1)],[N(E,-1),N(E,1)]]},pe={bridge:Z=>{let E=[],M=[],N=[],it=[],B=[],Q=[];Zt(E,M,26,.34,3.6,0,2.8,0);for(let jt of[-1.3,1.3])Zt(E,null,26,.26,.3,0,2.8-.28,jt);for(let jt of[-1,1]){Ne(E,M,[0,.5,jt*2.5],[0,8,jt*.32],.62,.5),Zt(E,M,.7,2.3,2.6,jt*13,1.3,0),Zt(N,it,34,.34,3.6,jt*30,2.8,0);for(let Pe of[20,27,34,41])Zt(N,it,.6,2.5,2.4,jt*Pe,1.35,0)}Zt(E,M,.72,4.1,.86,0,9.85,0),Zt(E,M,.55,.4,3.9,0,2.35,0),Zt(E,M,2,.55,6.4,0,.27,0);let j=(jt,Pe,le)=>[[Pe*(1.6+jt*1.4),2.8+.2,le*1.62],[Pe*.3,7.9+jt*.42,le*.24]],Y=(jt,Pe,le)=>{let ue=tt(...jt),_=tt(...Pe);return new Ni(le,le,ue.distanceTo(_),8).applyMatrix4(new Ce().compose(ue.clone().lerp(_,.5),new Mn().setFromUnitVectors($,_.clone().sub(ue).normalize()),tt(1,1,1)))};for(let jt of[-1,1])for(let Pe of[-1,1])for(let le=1;le<=8;le++)if(!(jt>0&&Pe>0&&le===7)){let[ue,_]=j(le,jt,Pe);Q.push(Y(ue,_,.038)),B.push([ue,_])}let[G,vt]=j(7,1,1),w=new ni({color:"#f1ece1",roughness:.45,...Lt}),nt=Et(E),ct=Et(Q);e(Z,nt,a({vertexColors:!0,side:mi,...Lt})),e(Z,Et(N),a({vertexColors:!0,...Lt})),e(Z,ct,w);let gt=new He;gt.position.set(...vt),gt.quaternion.setFromUnitVectors($,tt(...G).sub(tt(...vt)).normalize()),Z.add(gt);let St=tt(...G).distanceTo(tt(...vt)),Mt=new ni({color:"#f1ece1",roughness:.45,...Lt}),Qt=new Ni(.06,.06,St,12);Qt.translate(0,St/2,0);let pt=e(gt,Qt,Mt),te=jt=>{let Pe=s(Array.from({length:40},(le,ue)=>[ue,ue+1].map(_=>[0,_/40*St,Math.sin(_/40*Math.PI)*.62])),S,jt);return gt.add(Pe),Pe},Ft=te(2.4),_t=te(1),at=te(1);at.scale.z=-1;let Ot=jt=>tt(...G).lerp(tt(...vt),jt).toArray(),kt=Ot(.3),oe=new He;Z.add(oe),e(oe,new di(.95,.66,.3,4,.08),F),h(oe,.66,.44,"294","tonnes").position.set(0,0,.156);let Oe=e(oe,new Hs(.17,.045,12,28),D,0,0,-.24);Oe.rotation.y=.6;let Ei=Object.assign(document.createElement("canvas"),{width:4,height:128}),fi=Ei.getContext("2d"),si=fi.createLinearGradient(0,0,0,128);si.addColorStop(0,"#000"),si.addColorStop(.25,"#fff"),si.addColorStop(.75,"#fff"),si.addColorStop(1,"#000"),fi.fillStyle=si,fi.fillRect(0,0,4,128);let Mi=q.clone();Mi.alphaMap=new An(Ei),Mi.depthWrite=!1;let Nt=new wn(18,110);Nt.rotateX(-Math.PI/2);let he=e(Z,Nt,Mi,0,.025,0);he.castShadow=!1;let ve=new ni({color:"#8d8474",roughness:.95,...Lt});e(Z,new Ye(94,.03,3),ve,0,2.8+.18,0);let Je=[[0,.7,1.35,.5,F],[9,.7,.55,.26,I],[15,-.7,.55,.26,D],[24,-.7,1.35,.5,I],[31,.7,.55,.26,F],[40,-.7,.55,.26,I]].map(([jt,Pe,le,ue,_])=>{let U=new He;return e(U,new di(le,ue,.42,3,.07),_,0,ue/2+.05),e(U,new di(le*.86,ue*.34,.43,2,.03),O,0,ue*.72+.05),U.userData={x:jt,z:Pe},Z.add(U),U}),Ve=Array.from({length:6},(jt,Pe)=>{let le=new He;return e(le,new di(1.05,.62,.5,3,.04),Pe%2?F:I,0,.42),e(le,new di(.34,.5,.48,3,.05),Pe%2?I:F,-.72,.36),le.position.set(0,2.8+.18,Pe%2?.55:-.55),Z.add(le),le}),Ai=ht(Z,1.7),ti=ce(Z),je=[6.4,2.8-.12,1.82],vn=s([[[1,je[1],1.9],[12,je[1],1.9]],...Array.from({length:23},(jt,Pe)=>[[1+Pe/2,je[1],1.9],[1+Pe/2,je[1]-(Pe%5?.12:.3),1.9]])],S,1.6);Z.add(vn);let kn=jt=>{let Pe=Xt(1.42,(le,ue)=>[le,ue,0],40);for(let le=-3;le<=3;le++)for(let ue=-3;ue<=3;ue++){let _=-le-ue,U=Math.max(Math.abs(le),Math.abs(ue),Math.abs(_));U>3||jt===31&&U===3&&[le,ue,_].includes(0)||Pe.push(...Xt(.165,(et,k)=>[et+(le+ue/2)*.37,k+ue*.32,0],12))}return Pe};return{top:12,seg:[...M,...it,...B],fault:[[G,vt]],bad:Mt,good:new de("#f1ece1"),twinAt:[-6.4,11.4,0],bend:([jt,Pe,le])=>[jt,Pe<3.3&&Math.abs(jt)<13?Pe-1.1*Math.sin(Math.abs(jt)/13*Math.PI)*(jt>0?1:-.25):Pe,le],me:"Cable 7",tint:1,tag:"Cable 7 does not match",tagAt:[7.6,9.2,1.6],tagUp:.9,versions:Pt(Z,[2.6,6.2,6],3.5,[kn(37),kn(31),kn(31)],["Design sheet, 37 strands","Model, 31","Quantities, 31"]),under:1.95,sheet:yt(Z,[...Jt([.4,12.7,0],[13,12.7,0],[0,.25,0]),...Jt([-13,12.7,0],[-.4,12.7,0],[0,.25,0])],[["104 m",6.7,13.25,0,.8],["104 m",-6.7,13.25,0,.8]]),copy:{geo:nt,more:[[ct,w]],extra:[[Nt,Mi]],top:11.5},cam:[[13,3.6,25],[4,6.4,34],[18,5,34],[16,8,56],[11,6,56],[16,5,52],[11,5.2,20],[18,4.2,37],[15,7,54]],aim:[[5.6,6.6,0],[2.6,5.9,0],[4.6,5.8,0],[2.6,5.8,0],[2.6,5.8,0],[1.5,5.6,0],[7.4,5.6,0],[7,3.9,3],[.5,5.4,0]],box:(jt=>[[-.4,2.3,-1,12.4,11.3,1.7],[-2.6,3.9,5.8,7.8,7.9,6.2],[-2.5,0,-2,13.2,12.2,2],jt,[-13.4,0,-2,13.4,13.9,2],jt,[3,2.2,0,13,9.2,2],[-.5,0,0,15.4,9,12],jt,jt,jt])([-13.4,0,-2,13.4,13.6,2]),near:[-2.6,0,-2,13.6,12.3,2],shots:[[17,8,58],[10,6,56],[11,5.6,33],[9,5.8,32]],shotAim:[[2.6,5.8,0],[2.6,5.8,0],[5,6,0],[5,6,0]],labels:[l("294 tonnes"),l("12 mm lower")],set(jt,Pe){pt.scale.y=1-.72*jt.lost;let le=x(jt.a*5)*(1-x(jt.a*5-4))*jt.inA;for(let ue of[Ft,_t,at])ue.visible=le>.01,ue.material.opacity=le*(ue===Ft?1:.45);Ft.scale.z=Math.cos(jt.a*42)||.01,oe.visible=jt.inA>.01,oe.position.set(kt[0]+(1-jt.inA)*3,kt[1]+(1-jt.inA)*1.5,kt[2]+.3+(1-jt.inA)*5),oe.rotation.y=.35-(1-jt.inA),c(this.labels[0],kt[0]-1.2,kt[1]-.75,kt[2]+.3,x(jt.a*5-4)*jt.inA),Je.forEach(ue=>{let{x:_,z:U}=ue.userData,et=U>0?1:-1;ue.position.set(((_+Pe*1.5*et)%46+69)%46-23,2.8+.18,U),ue.visible=jt.solid>.97&&jt.what<.4&&ue.position.x<jt.cx}),Ve.forEach((ue,_)=>{let U=m(x(jt.what*2-.4-_*.05));ue.visible=U>.01,ue.position.x=2+_*1.75+(1-U)*7,ue.scale.setScalar(Math.max(.01,U))}),Ai.visible=jt.inB>.01,Ai.position.set(13.5+(1-jt.inB)*4,0,11+(1-jt.inB)*3),Ai.children.forEach(ue=>{ue.isGroup&&(ue.rotation.y=Math.atan2(je[0]-13.5,je[2]-11))}),u(ti,[13.5,2.6,11],je,x(jt.b*2)*jt.inB),vn.material.opacity=x(jt.b*3-1.6)*jt.inB,vn.visible=vn.material.opacity>.01,c(this.labels[1],je[0],je[1]-.85,1.9,vn.material.opacity),Mi.opacity=.9*jt.life}}},tank:Z=>{let E=[],M=[],B=(at,Ot,kt)=>Xt(at,(oe,Oe)=>[oe,Ot,Oe],kt),Q=(at,Ot,kt)=>[Math.cos((at+.5)/8*Math.PI*2)*Ot,kt,Math.sin((at+.5)/8*Math.PI*2)*Ot];for(let at=0;at<8;at++){Ne(E,M,Q(at,1.9,0),Q(at,1.9,6.1),.3,.3);for(let Ot of[2,4,5.95])Ne(E,M,Q(at,1.9,Ot),Q(at+1,1.9,Ot),.2,.26)}let dt=at=>Kt(new hr(at.map(Ot=>new xt(...Ot)),64),8,1.6);E.push(dt([[0,6.3],[1.2,6.18],[1.95,6.05],[2.05,6.05],[2.66,6.62],[3.05,6.66],[3.05,6.76],[2.5,6.76]]),dt([[2.62,9.1],[2.72,9.12],[2.72,9.24],[2.6,9.28],[2.1,9.62],[1.4,9.88],[.7,10],[0,10.04]]),dt([[0,10.3],[.42,10.3],[.42,10.38],[0,10.44]]),dt([[.3,9.9],[.3,10.3]])),M.push(...B(2.05,6.05),...B(3.05,6.7),...B(2.5+.1,9.1),...B(2.1,9.62),...B(1.2,9.93));for(let at=0;at<16;at++){let Ot=at/16*Math.PI*2,kt=(oe,Oe)=>[Math.cos(Ot)*oe,Oe,Math.sin(Ot)*oe];M.push([kt(2.05,6.05),kt(2.66,6.62)],[kt(2.5+.1,9.1),kt(2.1,9.62)],[kt(2.1,9.62),kt(1.2,9.93)])}Zt(E,null,4.9,.14,4.9,0,.07,0);let j=Et(E),Y=a({vertexColors:!0,side:mi,...Lt});e(Z,j,Y);let G=new He;Z.add(G);let vt=D.clone();vt.clippingPlanes=[ut];for(let at=0;at<32;at++){let Ot=at/32*Math.PI*2,kt=(at+1)/32*Math.PI*2,oe=(Oe,Ei)=>[Math.cos(Oe)*3,Ei,Math.sin(Oe)*3];r(G,oe(Ot,6.76),oe(Ot,7.2),.012,vt),r(G,oe(Ot,7.2),oe(kt,7.2),.014,vt)}for(let at of[-.14,.14])r(G,[at,.1,2.35],[at,7.2,3.05],.022,vt);for(let at=.3;at<7;at+=.22){let Ot=2.35+(at-.1)/7.1*.7;r(G,[-.14,at,Ot],[.14,at,Ot],.012,vt)}r(G,[0,.1,0],[0,6.2,0],.13,vt);let w=a({vertexColors:!0,side:mi,...Lt}),nt=Array.from({length:12},(at,Ot)=>{let kt=Ot/12*Math.PI*2,oe=Kt(ae(2.5,2.5+.12,kt,kt+Math.PI/6,2.4),.6,.6);oe.rotateX(-Math.PI/2),oe.translate(0,6.72,0);let Oe=e(Z,oe,w);return Oe.userData.a=-(kt+Math.PI/12)+0,Oe}),ct=e(Z,new Ni(2.5-.03,2.5-.03,2.2,64),new ni({color:"#5f93b5",roughness:.12,transparent:!0,opacity:.82}),0,6.8,0);ct.geometry.translate(0,1.1,0),ct.castShadow=!1;let gt=s([[[-2.9,6.8,1.2],[-2.9,9.05,1.2]],...Array.from({length:12},(at,Ot)=>[[-2.9,6.8+Ot*.2,1.2],[-3.05-(Ot%5?0:.14),6.8+Ot*.2,1.2]]),...B(2.5+.14,9)],S,2);Z.add(gt);let St=ht(Z,1),Mt=[4.6,0,6.4],Qt=ce(Z,.009),pt=ce(Z,.009),te=s([[[2.75,0,.6],[2.75,9.1,.6]],...Array.from({length:24},(at,Ot)=>[[2.75,Ot*.38,.6],[2.75+(Ot%5?.1:.22),Ot*.38,.6]])],S,2);Z.add(te);let Ft=at=>{let Ot=n.boxEdges(-at/2,at/2,-1.7,1.7,0,.01);for(let kt of[-at/2+.16,at/2-.16])Ot.push([[kt,-1.7,0],[kt,1.95,0]]);for(let kt=-1.45;kt<1.7;kt+=.32)Ot.push([[-at/2+.16,kt,0],[at/2-.16,kt,0]]);return Ot},_t=[...B(2.5+.12,6.75,72),...B(2.5+.12,9.08,72),...B(2.5-.02,9.08,72)];for(let at=0;at<16;at++){let Ot=at/16*Math.PI*2;_t.push([6.75,9.08].map(kt=>[Math.cos(Ot)*(2.5+.12),kt,Math.sin(Ot)*(2.5+.12)]))}return{top:10.6,seg:M,fault:_t,bad:w,good:w.color.clone(),twinAt:[4.3,9.7,0],bend:([at,Ot,kt])=>[at+.0125*Ot*Ot,Ot,kt],me:"My wall",tint:0,tag:"The wall does not match",tagAt:[0,12.5,0],tagUp:0,versions:Pt(Z,[.4,5,4],2.3,[Ft(1.36),Ft(1.02),Ft(1.02)],["Design sheet, 200 mm","Model, 150","Quantities, 150"]),under:2.3,sheet:yt(Z,[...Jt([-4.2,0,0],[-4.2,9.1,0],[.18,0,0]),...Jt([-2.6,11,0],[2.6,11,0],[0,.18,0])],[["18.2 m",-5.2,4.6,0],["10 m inside",0,11.45,0]]),copy:{geo:j,more:[[Et(nt.map(at=>at.geometry.clone())),ot]],top:10.4},cam:[[6,2.2,21],[2,5.4,22],[8,5.6,21],[11,7,34],[7,6,33],[12,4,33],[10,3.4,30],[6,11.5,19],[9,6,34]],aim:[[0,6.2,0],[.4,4.7,0],[0,6.6,0],[0,5.3,0],[0,5.3,0],[0,5.2,0],[1.6,4.7,0],[0,7.4,0],[0,5.2,0]],box:(at=>[at,[-2.9,2.35,3.9,3.7,7.2,4.1],[-3.8,3.4,-3,3.8,10.7,3],at,[-5.7,0,-2,4,12.9,2],at,[-3,0,-2.4,5.3,10.5,7],[-4.4,5.2,-3,3.1,10.5,3],at,[-3.2,0,-2.6,4.5,11.8,2.6],[-3.2,0,-2.6,4.5,11.8,2.6]])([-3.2,0,-2.6,3.2,11.8,2.6]),near:[-3,0,-2.4,5.3,10.5,7],shots:[[12,7,35],[7,6,34],[10,4,32],[8.4,4,32]],shotAim:[[0,5.4,0],[0,5.4,0],[1.4,4.9,0],[1.4,4.9,0]],labels:[l("Lean 4 mm"),l("6 mm in 7 days")],set(at){G.visible=at.solid>.02;let Ot=at.inB;w.transparent=Ot>0,w.opacity=1-.78*Ot,w.depthWrite=Ot<.05,nt.forEach((oe,Oe)=>{let Ei=oe.userData.a,fi=at.lost*(.7+Oe%3*.3);oe.position.set(Math.cos(Ei)*fi,-.5*fi*fi,Math.sin(Ei)*fi),oe.visible=at.solid>0}),ct.visible=Ot>.01,ct.scale.y=Math.max(.01,x(at.b*1.3)),gt.material.opacity=x(at.b*4-2.8)*Ot,gt.visible=gt.material.opacity>.01,c(this.labels[1],-3.4,9.55,1.2,gt.material.opacity),St.visible=at.inA>.01,St.position.set(Mt[0]+(1-at.inA)*3,0,Mt[2]+(1-at.inA)*2),St.children.forEach(oe=>{oe.isGroup&&(oe.rotation.y=Math.atan2(-Mt[0],-Mt[2]))});let kt=[Mt[0],1.52,Mt[2]];u(Qt,kt,[2.6,.15,.6],x(at.a*3)*at.inA),u(pt,kt,[2.6,9.1,.6],x(at.a*3-1)*at.inA),te.material.opacity=x(at.a*4-2.6)*at.inA,te.visible=te.material.opacity>.01,c(this.labels[0],4.7,7.6,.6,te.material.opacity)}}},tunnel:Z=>{let dt=[],j=Nt=>2-(Nt+1)*1.4,Y=[],G=(Nt,he,ve=60)=>Xt(Nt,(Je,Ve)=>[Je,Ve+3.45,he],ve),vt=Nt=>Array.from({length:6},(he,ve)=>{let Je=ve*Math.PI/3+Nt%2*.35+.012,Ve=Kt(ae(2.9,3.2,Je,Je+Math.PI/3-.024,1.4-.05),.5,.5);return Ve.translate(0,3.45,j(Nt)),Ve.userData={a:Je+Math.PI/6},Ve});for(let Nt=0;Nt<12;Nt++){Nt!==2&&Y.push(...vt(Nt)),dt.push(...G(3.2,j(Nt)),...G(2.9,j(Nt),40)),Nt||dt.push(...G(3.2,2),...G(2.9,2));for(let he=0;he<6;he++){let ve=he*Math.PI/3+Nt%2*.35,Je=Ve=>[Math.cos(ve)*Ve,3.45+Math.sin(ve)*Ve];dt.push([[...Je(3.2),j(Nt)],[...Je(3.2),j(Nt)+1.4]]),Nt||dt.push([[...Je(2.9),2],[...Je(3.2),2]])}}let w=12*1.4,nt=2-w/2;Zt(Y,dt,3.6,.62,w,0,.92,nt),Zt(Y,dt,4.6,.5,w+.4,0,.25,nt);let ct=Et(Y),gt=a({vertexColors:!0,side:mi,...Lt});e(Z,ct,gt);let St=D.clone();St.clippingPlanes=[ut];for(let Nt of[-.72,.72])e(Z,new Ye(.07,.14,w),St,Nt,1.3,nt);for(let Nt=1.6;Nt>2-w;Nt-=.6)e(Z,new Ye(2.2,.06,.24),Object.assign(W.clone(),{transparent:!1,clippingPlanes:[ut]}),0,1.25,Nt);let Mt=a({vertexColors:!0,side:mi,...Lt}),Qt=vt(2).map(Nt=>{let he=e(Z,Nt,Mt);return he.userData=Nt.userData,he}),pt=new He;Z.add(pt),e(pt,new di(2.7,3.1,9,6,.45),I,0,3.05,-4.5),e(pt,new di(2.1,1.15,.12,4,.05),O,0,3.65,-.02),e(pt,new Ye(2.72,.34,8),F,0,2.35,-4.6),e(pt,new di(2.2,.16,.1,2,.03),F,0,2.55,0);let te=new _n({color:"#fff6da"});for(let Nt of[-.85,.85]){let he=e(pt,new ys(.13,20),te,Nt,2.15,.012);he.castShadow=!1}let Ft=ht(Z,1.35),_t=[0,1.25+1.52*1.35,1.2],at=Math.sqrt(2.9*2.9-(_t[1]-3.45)**2),Ot=ce(Z),kt=ce(Z),oe=s([...Jt([-at,_t[1]+.55,1.4],[at,_t[1]+.55,1.4],[0,.18,0])],S,2.4);Z.add(oe);let Oe=Array.from({length:12},(Nt,he)=>{let ve=s([...G(3.23,j(he)+.7,60),...G(3.23,j(he)+.27999999999999997,60),...G(3.23,j(he)+1.1199999999999999,60)],he===2?T:S,he===2?3:1.7);return Z.add(ve),ve}),Ei=Nt=>{let he=[],ve=Math.PI*.408,Je=Math.PI*.592,Ve=4,Ai=(ti,je)=>{let vn=p(ve,Je,je);return[Math.cos(vn)*ti,Math.sin(vn)*ti-3.9,0]};for(let ti of[Ve,Ve+Nt])for(let je=0;je<16;je++)he.push([Ai(ti,je/16),Ai(ti,(je+1)/16)]);for(let ti of[0,1])he.push([Ai(Ve,ti),Ai(Ve+Nt,ti)]);for(let ti=1;ti<16;ti++)he.push([Ai(Ve+.14,ti/16),Ai(Ve+Nt-.14,ti/16)]);return he},fi=Nt=>{let he=Ei(Nt);for(let ve=0;ve<16;ve++){let Je=Ve=>{let Ai=p(Math.PI*.408,Math.PI*.592,Ve/16);return[Math.cos(Ai)*5.5,Math.sin(Ai)*5.5-3.9,0]};ve%2&&he.push([Je(ve),Je(ve+1)])}return he},si=j(2),Mi=[...G(3.2+.02,si+.02,72),...G(3.2+.02,si+1.4-.05,72),...G(2.9,si+1.4-.05,60)];for(let Nt=0;Nt<24;Nt++){let he=Nt/24*Math.PI*2;Mi.push([[Math.cos(he)*(3.2+.02),3.45+Math.sin(he)*(3.2+.02),si],[Math.cos(he)*(3.2+.02),3.45+Math.sin(he)*(3.2+.02),si+1.4-.05]])}return{top:7,seg:dt,fault:Mi,bad:Mt,good:Mt.color.clone(),twinAt:[-3.2,7.4,1],bend:([Nt,he,ve])=>he>.8?[Nt*1.12,3.45+(he-3.45)*.87,ve]:[Nt,he,ve],me:"Ring 214",tint:.55,tag:"Ring 214 does not match",tagAt:[.9,3.45+3.2,si+.6],tagUp:.75,versions:Pt(Z,[1.2,3.7,6],3.5,[Ei(1.5),fi(1.22),fi(1.22)],["Design sheet, 300 mm","Model, 275","Quantities, 275"]),under:1.1,sheet:yt(Z,[...Jt([4.6,.02,2],[4.6,.02,2-w],[.2,0,0])],[["12 rings",5.9,.4,-6,.5]]),copy:{geo:ct,more:[[Et(Qt.map(Nt=>Nt.geometry.clone())),ot]],top:6.7},cam:[[14,5.4,17],[2,4.6,32],[16,7,19],[17,8.5,27],[14,7,27],[10,4.4,27],[3.5,4,24],[19,9.5,21],[15,7.5,27]],aim:[[.6,3.5,-2.4],[.8,3.6,0],[.6,3.6,-2.2],[.4,3.7,-4],[.4,3.7,-4],[0,3.5,-3],[0,3.6,0],[0,3.4,-4.4],[0,3.5,-4]],box:(Nt=>[[-3.4,0,-8,3.4,7.4,2],[-4.2,2.3,5.9,6.6,5.7,6.1],[-4.3,0,-6,4.3,7.8,2],Nt,[-3.4,0,-14.8,6.3,7.6,2],Nt,[-3.4,0,-4,3.4,7.5,2],[-3.4,0,-14.8,3.4,7.8,2],Nt,Nt,Nt])([-3.6,0,-14.8,3.6,8,2]),near:[-3.4,0,-4,3.4,7.5,2],shots:[[18,9,28],[13,7,28],[6,4.6,26],[4.6,4.4,25]],shotAim:[[.4,3.8,-4],[.4,3.8,-4],[0,3.6,0],[0,3.6,0]],labels:[l("5,791 mm"),l("Ring 214, check again",!0)],set(Nt){let he=m(x(Nt.solid*4-3));pt.visible=he>.001&&Nt.cx>3.9,pt.position.z=p(-26,-3.4,he)-4*Nt.lost,Qt.forEach(Je=>{let Ve=Je.userData.a;Je.position.set(Math.cos(Ve)*Nt.lost*1.15,Math.max(-.25,Math.sin(Ve)*Nt.lost*1.15),0),Je.visible=Nt.solid>0}),Ft.visible=Math.max(Nt.inA,Nt.inB)>.01;let ve=Math.max(Nt.inA,Nt.inB);Ft.position.set(0,1.25,_t[2]+(1-ve)*7),Ft.children.forEach(Je=>{Je.isGroup&&(Je.rotation.y=Math.PI/2+Nt.b*12)}),u(Ot,_t,[at,_t[1],_t[2]],x(Nt.a*2.5)*Nt.inA),u(kt,_t,[-at,_t[1],_t[2]],x(Nt.a*2.5)*Nt.inA),oe.material.opacity=x(Nt.a*4-2)*Nt.inA,oe.visible=oe.material.opacity>.01,c(this.labels[0],0,3.45+3.2+.6,1.4,oe.material.opacity),Oe.forEach((Je,Ve)=>{Je.material.opacity=x(Nt.b*14-Ve)*Nt.inB,Je.visible=Je.material.opacity>.01}),c(this.labels[1],1.5,3.45+3.2+.8,si+.6,x(Nt.b*14-12)*Nt.inB)}}}},Se={},Re=[[-26,-20,.5],[-6,-46,-.4],[26,-34,.9],[46,-4,-.7],[30,25,.25],[-32,14,-.35],[2,36,1.2]],z=new _n({color:b}),Le=Z=>{if(Se[Z])return Se[Z];let E=new He,M=new He;E.add(M),t.add(E),E.visible=!1;let N=pe[Z](M);return N.all=E,N.g=M,N.drawn=s(N.seg,b,1.25,Dt),N.faulty=s(N.fault,T,4,Dt),N.scanner=s(n.boxEdges(-6,6,0,.001,Z==="tunnel"?-15.5:-4,Z==="tunnel"?3:4),b,2),N.twin=s([...N.seg,...N.fault],S,1.7,{clippingPlanes:[Tt],clipping:!0,depthTest:!1}),N.bent=P([...N.seg,...N.fault],N.bend,2),N.years=[.33,.66].map(it=>{let B=P([...N.seg,...N.fault],N.bend,1);return B.bend(it),M.add(B),B}),N.twin.renderOrder=5,N.realEl=l("The real one"),N.laterEl=l("In 2030, at this pace"),N.laterEl.className="live",N.beamer=s(n.boxEdges(-6,6,0,.001,Z==="tunnel"?-15.5:-4,Z==="tunnel"?3:4),S,2.4),M.add(N.drawn,N.faulty,N.scanner,N.twin,N.bent,N.beamer),N.tagEl=l(N.tag,!0),N.meEl=l(N.me),N.twinEl=l("Digital twin"),N.twinEl.className="live",N.others=Re.map(([it,B,Q])=>{let dt=new He;dt.position.set(it,0,B),dt.rotation.y=Q;let j=Z==="bridge"?.62:.85;dt.scale.setScalar(j),E.add(dt),e(dt,N.copy.geo,ot);for(let[St,Mt]of N.copy.more)e(dt,St,Mt);let Y=(N.copy.extra??[]).map(([St,Mt])=>{let Qt=e(dt,St,Mt,0,.03);return Qt.castShadow=!1,Qt.scale.z=.5,Qt}),G=tt(0,N.copy.top,0),vt=tt(it,N.copy.top*j,B),w=Math.hypot(it,B),nt=new Es(G,tt(it/2,N.copy.top+w*.3,B/2),vt),ct=e(E,new dr(nt,60,.08,6),z);ct.castShadow=ct.receiveShadow=!1;let gt=e(E,new ur(.5,20,14),z,...vt.toArray());return gt.castShadow=!1,{o:dt,k:j,t:ct,end:gt,flat:Y,n:ct.geometry.index.count}}),Se[Z]=N},Me=Z=>({scan:v(Z,[[.1,0],[2.4,1],[17.2,1],[17.3,0]]),pass:v(Z,[[.1,0],[2.4,1]]),solid:v(Z,[[5.2,0],[7,1],[16.2,1],[17.2,0]]),me:0,bad:v(Z,[[2.1,0],[2.7,1],[4.4,1],[4.9,0]]),tag:v(Z,[[2.4,0],[2.8,1],[4.2,1],[4.6,0]]),sheet:v(Z,[[1.9,0],[2.6,1],[5,1],[5.6,0]]),apart:0,lost:0,inA:v(Z,[[6.4,0],[7.2,1],[10.3,1],[10.9,0]]),a:v(Z,[[7.2,0],[9.2,1]]),inB:0,b:0,split:9,meet:0,ahead:0,crowd:v(Z,[[11,0],[13.2,1],[16.1,1],[17.2,0]]),sync:0,sweep:0,what:0,thread:v(Z,[[12.4,0],[14.6,1],[16,1],[16.6,0]]),end:0}),ze=Z=>({scan:1,pass:1,split:Z>2.88&&Z<4?p(1.05,-1.05,v(Z,[[2.9,0],[3.2,.5],[3.56,.5],[3.92,1]])):9,meet:A(Z,2.84,4.14,.14),solid:v(Z,[[.45,1],[.95,0],[1.55,0],[1.95,1],[3.99,1],[4,0],[4.72,0],[5.3,1]]),me:1-v(Z,[[.4,0],[.62,1]]),bad:v(Z,[[.6,0],[.95,1],[2.5,1],[2.8,0],[3.8,0],[4,1],[4.45,1],[4.7,0]]),tag:A(Z,3.85,4.62,.14),sheet:v(Z,[[3.6,0],[3.95,1],[4.72,1],[5.1,0]]),apart:v(Z,[[.66,0],[1.02,1],[1.45,1],[1.72,0]]),lost:v(Z,[[2.02,0],[2.36,1],[2.5,1],[2.78,0]]),inA:A(Z,5.68,6.72),a:v(Z,[[5.95,0],[6.4,1]]),inB:A(Z,6.7,7.72),b:v(Z,[[6.95,0],[7.4,1]]),sync:A(Z,7.78,8.72),sweep:v(Z,[[7.95,0],[8.42,1]]),what:A(Z,8.95,9.66,.2),ahead:A(Z,9.92,10.66,.2),crowd:v(Z,[[10.42,0],[11,1],[11.45,1],[11.75,0]]),thread:v(Z,[[10.85,0],[11.35,1],[11.5,1],[11.65,0]]),end:v(Z,[[11.5,0],[11.95,1]])}),bt=[-21,0,-16,21,10,20],ke=[-17,0,25,11,9.6,28],Yt={fog:[...Array(11).fill([50,150]),[95,200],[75,175]],sun:[[.58,.42,.7],[.55,.6,.62],[.58,.42,.7],[.5,.7,.6],[.5,.7,.6],[.55,.6,.62],[.5,.55,.7],[.55,.55,.66],[.5,.6,.62],[.5,.6,.62],[.5,.6,.62],[.62,.5,.45],[.6,.34,.66]],reach:[16,16,16,18,18,18,16,18,18,18,18,78,62]};return{make:Le,hide(){for(let Z in Se)Se[Z].all.visible=!1},beats:Z=>{let E=Le(Z);return[[...E.cam,E.cam[5],E.cam[5],[52,46,84],[4,6.5,74]],[...E.aim,E.aim[5],E.aim[5],[0,0,-2],[-3,5.2,27]],[...E.box,bt,ke],Yt.fog,Yt.sun,Yt.reach]},shots:Z=>{let E=Le(Z),M=(it,B,Q)=>[it,E.shots[B],E.shotAim[B],B>1?E.near:E.box[B?3:4],[50,150],Q,18],N=[[50,42,88],[0,1,-2],bt,[105,215],[.62,.46,.5],78];return[M(0,0,[.5,.7,.6]),M(5.2,1,[.55,.55,.65]),M(7.6,2,[.6,.5,.66]),M(10,3,[.6,.48,.66]),[14.2,...N],[16,[46,40,90],...N.slice(1)],M(19,0,[.5,.7,.6])]},draw(Z,E,M,N,it,B){let Q=Le(Z),dt=E<0?Me(M):null,j=ze(Math.max(0,E)),Y=m(N),G=dt?Object.fromEntries(Object.keys(j).map(at=>[at,p(dt[at],j[at],Y)])):j;B&&Object.assign(G,B),G.life=1-G.end,Q.all.visible=G.end<.999,Q.g.scale.y=Math.max(.001,1-G.end);let vt=G.solid*(Q.top+.5)-.05,w=G.split<5,nt=Z==="bridge"?48:4,ct=w?Math.abs(G.split)>.9?G.split*nt:G.split*(Z==="bridge"?13:4):1e3;G.cx=ct,ut.normal.set(w?-1:0,w?0:-1,0),ut.constant=w?ct:vt,st.constant=w?1e3:-vt,ft.constant=G.scan*(Q.top+.4);let gt=G.solid<.995;Q.drawn.visible=gt&&G.scan>0,Q.drawn.material.opacity=(1-.82*G.apart)*(w?0:1),Q.faulty.material.opacity=G.bad*(1-G.apart),Q.faulty.visible=gt&&Q.faulty.material.opacity>.01,Q.scanner.visible=G.pass>.001&&G.pass<.999&&G.solid<.02,Q.scanner.position.y=G.pass*Q.top,G.meet>.001?(Tt.normal.set(1,0,0),Tt.constant=w?-ct:1e3):(Tt.normal.set(0,-1,0),Tt.constant=G.sweep*(Q.top+.4)),Q.twin.material.opacity=.9*Math.max(G.sync,G.meet),Q.twin.visible=Q.twin.material.opacity>.01,Q.beamer.visible=G.sync>.3&&G.sweep>.001&&G.sweep<.999,Q.beamer.position.y=G.sweep*Q.top;let St=G.ahead>.001,Mt=w&&Math.abs(G.split)<(B?.8:.12)?G.meet:0,[Qt,pt,te]=Q.twinAt,Ft=Z==="tank"?5:Math.max(3,Math.abs(Qt)*.85);Q.bent.bend(G.flex??(St?1:G.what)),Q.bent.material.color.set(G.past?T:S),Q.bent.material.opacity=.95*(G.show??Math.max(G.what,G.ahead)),Q.bent.visible=Q.bent.material.opacity>.01,Q.years.forEach((at,Ot)=>{G.flex!==void 0&&at.bend(G.flex*(Ot+1)/3),at.material.opacity=.42*x(G.ahead*2-Ot*.5),at.visible=St});let _t=Q.top+(Z==="bridge"?1.3:Z==="tank"?.9:.7);return c(Q.twinEl,Mt?Ft:0,Mt?pt:_t,Mt?te:0,Math.max(G.sync*x(G.sweep*4-3),G.what,Mt)),c(Q.realEl,-Ft,pt,te,Mt),G.caption&&Q.laterEl.textContent!==G.caption&&(Q.laterEl.textContent=G.caption,Q.laterEl.wide=void 0),c(Q.laterEl,0,_t,0,G.ahead),Q.bad.color.copy(Q.good).lerp(Bt,G.me*Q.tint).lerp(Ct,G.bad),Q.versions.forEach(({l:at,el:Ot,home:kt,mid:oe},Oe)=>{at.visible=G.apart>.01,at.material.opacity=G.apart;let Ei=1;at.position.x=p(oe,oe+(kt[0]-oe)*Ei,G.apart),c(Ot,at.position.x,kt[1]-Q.under-(g.w<560?Oe*.45:0),kt[2],x(G.apart*2-1))}),Q.sheet.visible=G.sheet>.01,Q.sheet.children.forEach(at=>{at.material.opacity=G.sheet}),c(Q.tagEl,Q.tagAt[0],Q.tagAt[1]+Q.tagUp,Q.tagAt[2],G.tag*(1-Y*(dt?1:0))),c(Q.meEl,Q.tagAt[0],Q.tagAt[1]+Q.tagUp,Q.tagAt[2],x(G.me*2-1)),Q.others.forEach(({o:at,k:Ot,t:kt,end:oe,n:Oe},Ei)=>{let fi=m(x(G.crowd*1.7-Ei*.1)),si=x(G.thread*2-Ei*.14);at.visible=fi>.001,at.scale.set(Ot,Math.max(.001,Ot*fi),Ot),kt.visible=si>0,kt.geometry.setDrawRange(0,Math.floor(Oe*si/18)*18),oe.visible=si>.97}),Q.set(G,it),G}}}var _r=[["bridge","Cable bridge",'<path d="M2 21h44M24 21V3M24 5 6 21M24 5l18 16M24 9l-11 12M24 9l11 12"/>'],["building","Building",'<path d="M11 23V3h26v20M11 10h26M11 16.500h26M24 3v20M4 23h40"/>'],["tank","Water tank",'<path d="M13 13V6q11-5 22 0v7l-4 3H17zM18 16v7M30 16v7M24 16v7M4 23h40"/>'],["tunnel","Metro tunnel",'<path d="M12 23a12 11 0 1 1 24 0M16 23a8 8 0 1 1 16 0M4 23h40"/>']],zm={bridge:["A living copy that caught a mistake in cable 7.","Feel how hard each cable pulls.","Pass on what this bridge taught."],building:["A living copy that caught a mistake in column C4.","Measure what was really built.","Pass on what this building taught."],tank:["A living copy that caught a mistake in the wall.","Check that it stands straight.","Pass on what this tank taught."],tunnel:["A living copy that caught a mistake in ring 214.","Measure the ring from wall to wall.","Pass on what this tunnel taught."]},Dy={bridge:{whatif:["What if forty loaded trucks stop on me?","Nobody has to find out the hard way. Engineers send the trucks across my twin first, and see where I bend and which cable works hardest.",[["Sag today","12 mm"],["With forty trucks","38 mm"],["Works hardest","Cable 7"]]],start:["I am cable 7.","Every bus that crosses this bridge pulls on me. Three files describe me, and they don\u2019t agree."],problem:["Six strands are missing.","I am a bundle of steel strands. The design sheet gives me 37. The model and the quantities say 31. Each file looks fine on its own."],cost:["Up there, a mistake closes the bridge.","Found after I am hung, I have to come down and be replaced. Traffic stops, and the steel is bought twice."],twin:["Meet my digital twin.","Half of what you see is me. The blue half is my digital twin, a living copy of me on a screen. It knows every cable, keeps up with every visit, and answers questions before anyone touches me."],ahead:["Where will I be in four years?","One reading is a fact. A few readings show a direction. My twin draws the line ahead, so a repair is planned and never a surprise.",[["Lower today","12 mm"],["In four years","21 mm"],["Look again by","June 2028"]]],check:["First, it checks what it was told.","A twin built on wrong drawings is a wrong twin. Keystone lays the model, the design sheet and the quantities over each other, cable by cable.",{name:"Cable 7",cols:["Strands","Length"],rows:[["37","111 m"],["31","111 m"],["31","108 m"]]}],decide:"Only then do the cables go up.",tools:["Pluck a cable, and it tells you its pull.","A small sensor feels me sway, about once a second. A tighter cable sways faster, so the timing gives the pull.",[["Planned pull","300 tonnes"],["Measured","294 tonnes"],["Difference","\u22126 tonnes"]]],tool2:["Is the road still level?","A total station sights the same point on the deck, visit after visit. A slow drop is a reason to look at the cables.",[["Planned height","22.400 m"],["Measured","22.388 m"],["Difference","\u221212 mm"]]],record:["37 strands, from the design sheet","The model said 31","37 strands, by a named engineer","Pull 294 tonnes, by cable sensor"],community:["What one bridge learned can reach the next.","Bridge engineers ask, answer and share what went wrong and how it was solved. Firm and project names stay private."]},tank:{whatif:["What if the ground shakes?","My twin can stand through an earthquake a hundred times in one afternoon. Engineers see how far I sway, full and empty, before it ever happens.",[["Sway when empty","9 mm"],["Sway when full","21 mm"],["Works hardest","The columns"]]],start:["I hold a town\u2019s water.","Full, I carry about 400 tonnes, as heavy as 100 elephants. Three files describe my wall, and they don\u2019t agree."],problem:["My wall is too thin in two of them.","The design sheet makes it 200 mm thick. The model and the quantities say 150. Each file looks fine on its own."],cost:["Full of water, a mistake is hard to reach.","Found after I am built, I am emptied, broken open and cast again. The town waits for its water."],twin:["Meet my digital twin.","Half of what you see is me. The blue half is my digital twin, a living copy of me on a screen. It knows every column, keeps up with every visit, and lets engineers test a bad day before it comes."],ahead:["Which way am I leaning?","A few millimetres mean little. The same few every year mean a lot. My twin draws the line ahead, so someone looks at the ground in time.",[["Lean today","4 mm"],["In four years","10 mm"],["Look again by","June 2028"]]],check:["First, it checks what it was told.","A twin built on wrong drawings is a wrong twin. Keystone lays the model, the design sheet and the quantities over each other, from the ground to the dome.",{name:"Tank wall",cols:["Thickness","Concrete"],rows:[["200 mm","M30"],["150 mm","M30"],["150 mm","M25"]]}],decide:"Only then is the tank built.",tools:["Am I standing straight?","A total station sights my foot and my rim from the same spot, then works out how far I lean.",[["Height sighted","18.2 m"],["Lean","4 mm"]]],tool2:["Fill me, wait, and watch the level.","Before a town depends on me, I am filled and left to stand. A falling level means water is finding a way out.",[["Level on day 1","5,000 mm"],["Level on day 7","4,994 mm"],["Drop","6 mm"]]],record:["200 mm wall, from the design sheet","The model said 150 mm","200 mm, by a named engineer","Lean 4 mm, by total station"],community:["What one town learned can reach the next.","Engineers ask, answer and share what went wrong and how it was solved. Firm and project names stay private."]},tunnel:{whatif:["What if a tower is built above me?","Its weight would press the ground, and the ground would press me. Engineers put the tower on my twin first, and see which ring feels it most.",[["Width today","5,791 mm"],["With the tower","5,795 mm"],["Feels it most","Ring 214"]]],start:["I am ring 214.","Hundreds of rings like me hold up the city above the metro. Three files describe me, and they don\u2019t agree."],problem:["25 millimetres are missing.","The design sheet makes me 300 mm thick. The model and the quantities say 275. Each file looks fine on its own."],cost:["Underground, there is no easy second try.","Found after I am in place, I have to be strengthened from inside. The trains wait, and so does the city."],twin:["Meet my digital twin.","Half of what you see is me. The blue half is my digital twin, a living copy of me on a screen. It knows every ring, keeps up with every visit, and notices a small change long before a passenger could."],ahead:["How round will I stay?","The ground pushes a little every year. My twin draws the line ahead, so a ring is strengthened on a quiet night and not in a hurry.",[["Narrower today","9 mm"],["In four years","17 mm"],["Look again by","June 2028"]]],check:["First, it checks what it was told.","A twin built on wrong drawings is a wrong twin. Keystone lays the model, the design sheet and the quantities over each other, ring by ring.",{name:"Ring 214",cols:["Thickness","Concrete"],rows:[["300 mm","M50"],["275 mm","M50"],["275 mm","M45"]]}],decide:"Only then does the first train come through.",tools:["Am I still round?","A laser measures me from wall to wall. If the ground squeezes me, one side gets shorter before anyone can see it.",[["Planned width","5,800 mm"],["Measured","5,791 mm"],["Difference","\u22129 mm"]]],tool2:["Scan every ring, not just one.","A laser scanner turns on its stand and draws the whole tunnel as it was built. Then each ring is compared with the drawing.",[["Rings scanned","12"],["Within the limit","11"],["To check again","1"]]],record:["300 mm thick, from the design sheet","The model said 275 mm","300 mm, by a named engineer","Width 5,791 mm, by laser"],community:["What one ring taught can reach the next city.","Tunnel engineers ask, answer and share what went wrong and how it was solved. Firm and project names stay private."]}},Ln=(n,t)=>`<section class="beat" data-part="${n}"><div class="words">
${t}
</div></section>`,ds=([n,t])=>`  <h2>${n}</h2>
  <p>${t}</p>`,Oh=n=>`  <dl class="reading">${n.map(([t,e])=>`<div><dt>${t}</dt><dd>${e}</dd></div>`).join("")}</dl>
  <p class="note">Demo data</p>`,By=({name:n,cols:t,rows:e})=>`  <table class="facts"><caption>${n} <span>Demo data</span></caption>
    <thead><tr><td></td>${t.map(i=>`<th scope="col">${i}</th>`).join("")}</tr></thead>
    <tbody>${e.map((i,s)=>`<tr${s?' class="wrong"':""}><th scope="row">${["Design sheet","Model","Quantities"][s]}</th>${i.map(r=>`<td>${r}</td>`).join("")}</tr>`).join("")}</tbody></table>`,Qd=n=>`  <p class="phase">${["Phase 1: Digital Twin","Phase 2: Tools on site","Phase 3: Community"][n]}</p>
`,Yo=n=>`  <ol class="alive" aria-label="What a digital twin does">${["Is born","Checks","Learns","Answers","Warns"].map((t,e)=>`<li${e===n?' aria-current="step"':""}>${t}</li>`).join("")}</ol>
`,Zy=n=>[Ln("whatif",Yo(3)+ds(n.whatif)+`
`+Oh(n.whatif[2])),Ln("ahead",Yo(4)+ds(n.ahead)+`
`+Oh(n.ahead[2]))].join(`
`);var c1=Object.entries(Dy).map(([n,t])=>`<div class="story" data-example="${n}"${n==="bridge"?"":" hidden"}>
${[Ln("start",ds(t.start)),Ln("problem",ds(t.problem)),Ln("cost",ds(t.cost)),Ln("twin",Qd(0)+Yo(0)+ds(t.twin)+`
  <p><a class="ask" href="digital-twin/what-is-it/index.html">What is a digital twin?</a></p>`),Ln("check",Yo(1)+ds(t.check)+`
`+By(t.check[2])),Ln("decide",`  <h2>Keystone flags. An engineer decides.</h2>
  <p>A named engineer marks each mismatch as fixed or accepted, and says why. The reason stays with me for life.</p>
  <p>${t.decide}</p>`),Ln("tools",Qd(1)+ds(t.tools)+`
`+Oh(t.tools[2])),Ln("tool2",ds(t.tool2)+`
`+Oh(t.tool2[2])),Ln("record",Yo(2)+`  <h2>Every visit keeps my twin alive.</h2>
  <p>Each reading goes back to the twin, so it shows me as I am today and not as I was drawn. It also remembers who measured, when and with what.</p>
  <ol class="life">${t.record.map((e,i)=>`<li><b>${["Planned","Questioned","Decided","Built"][i]}</b> ${e}</li>`).join("")}</ol>
  <p class="note">Demo data</p>`),Zy(t),Ln("community",Qd(2)+ds(t.community))].join(`
`)}
</div>`).join(`
`),h1=`<div class="pick" role="group" aria-label="Choose a structure">${_r.map(([n,t,e],i)=>`<button type="button" data-pick="${n}" aria-pressed="${!i}"><svg viewBox="0 0 48 26" aria-hidden="true">${e}</svg>${t}</button>`).join("")}</div>`;var Hm="./concrete-color.jpg";var Dm="./concrete-height.jpg";var Bm="#ddd0ba",Gn="#152a4a",tl="#a0461f",jn="#2f6fd6",Jn=.6,Be=.3,Ze=3,Qn=document.getElementById("scene"),jy=document.currentScript?.src??location.href,Ia=document.querySelector("[data-lab]"),fe=null,qn=[],el=document.getElementById("labels"),bi=matchMedia("(prefers-reduced-motion: reduce)"),be=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Di=n=>n*n*n*(n*(6*n-15)+10),dn=(n,t,e)=>n+(t-n)*e,Ie=(n,t)=>{if(n<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(n<t[e][0]){let[i,s]=t[e-1],[r,a]=t[e];return dn(s,a,Di((n-i)/(r-i)))}return t[t.length-1][1]},Uh=(n,t)=>{let e=be(Math.floor(n),0,t.length-1),i=Math.min(e+1,t.length-1),s=Di(be((n-e-.4)/.6));return Array.isArray(t[e])?t[e].map((r,a)=>dn(r,t[i][a],s)):dn(t[e],t[i],s)},qs=(n,t,e,i=.3)=>Di(be((n-t)/i))*Di(be((e-n)/i)),qd=4,$e=(n=0,t=1)=>(qd=qd*16807%2147483647,n+(t-n)*(qd/2147483647));function Qy(){Qn.addEventListener("webglcontextlost",()=>bs.classList.add("still"));let n=new bh({canvas:Qn,antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=fr,n.toneMapping=In,n.localClippingEnabled=!0;let t=new or;t.background=new de(Bm),t.fog=new co(Bm,20,60);let e=new Ea(n);t.environment=e.fromScene(new Jh,.04).texture,t.environmentIntensity=.28;let i=new qi(25.4,1,.1,400),s=new Jo("#fff7ec",2.2);s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.radius=5,s.shadow.normalBias=.02,t.add(s,s.target);let r=new wo("#e9eefb","#cfc3ac",1);t.add(r);let a=new Ao,o=[],l=(y,J)=>{let L;return o.push(new Promise(V=>{L=a.load(new URL(y,jy).href,V,void 0,V)})),L.wrapS=L.wrapT=ta,L.anisotropy=8,J&&(L.colorSpace=Ri),L},c=l(Hm,!0),h=l(Dm),u=({lift:y=1.32,...J}={})=>{let L=new ni({map:c,bumpMap:h,bumpScale:2.6,roughness:.86,...J});return L.color.setRGB(y,y*.985,y*.95),L},d=Object.assign(document.createElement("canvas"),{width:64,height:64}),f=d.getContext("2d");f.fillStyle="#444",f.fillRect(0,0,64,64),f.strokeStyle="#fff",f.lineWidth=15;for(let y of[-32,32,96])f.beginPath(),f.moveTo(-4,y+20),f.lineTo(68,y-12),f.stroke();let g=new An(d);g.wrapS=g.wrapT=ar,g.anisotropy=4;let x=new ni({color:"#6a6056",metalness:.6,roughness:.52,bumpMap:g,bumpScale:1.6}),p=new ni({color:"#23344f",roughness:.42,metalness:.05}),m=new ni({color:"#e8e2d6",roughness:.5}),v=new ni({color:"#c9ccd0",metalness:.95,roughness:.24}),A=new ni({color:"#0f1a2c",roughness:.08,metalness:.2}),R=new ni({color:"#dccfb9",roughness:1}),b=(y,J,L,V=0,H=0,rt=0)=>{let lt=new ii(J,L);return lt.position.set(V,H,rt),lt.castShadow=lt.receiveShadow=!0,y.add(lt),lt},T=(y,J,L,V,H,rt,lt=0)=>{let mt=J>y&&J>L,Rt=$e(.2,5),ie=$e(.2,5),qt=lt?new di(y,J,L,3,lt):new Ye(y,J,L,y>1?24:1,mt?24:1,L>1?24:1);if(!lt){let Qe=qt.attributes.position,Vi=qt.attributes.normal,Ci=new Float32Array(Qe.count*3);for(let ai=0;ai<Qe.count;ai++){let pi=Vi.getY(ai)<-.5?.74:1;mt?pi*=1-.42*Math.exp(-(J/2-Math.abs(Qe.getY(ai)))/.2):J>.2&&Math.abs(Vi.getY(ai))<.5&&(pi*=1-.3*Math.exp(-(Math.max(y,L)/2-Math.abs(y>L?Qe.getX(ai):Qe.getZ(ai)))/.22)-(Qe.getY(ai)>0?.12:0)),Ci.fill(pi,ai*3,ai*3+3)}qt.setAttribute("color",new Ii(Ci,3))}qt.translate(V,H,rt);let Te=qt.attributes.position,Xe=qt.attributes.normal,vi=qt.attributes.uv,pn=J>=y&&J>=L;for(let Qe=0;Qe<Te.count;Qe++){let Vi=Math.abs(Xe.getX(Qe)),Ci=Math.abs(Xe.getY(Qe)),ai=Math.abs(Xe.getZ(Qe)),pi=Te.getX(Qe),Gi=Te.getY(Qe),Ji=Te.getZ(Qe),mn,Yi;Ci>Vi&&Ci>ai?(mn=pi,Yi=Ji):(mn=ai>Vi?pi:Ji,Yi=Gi),pn||([mn,Yi]=[Yi,mn]),vi.setXY(Qe,mn/1.5+Rt,Yi/1.5+ie)}return qt},S=(y,J,L)=>{let V=F(y,jn,L,{depthTest:!1}),H=Float32Array.from(y.flat(2)),rt=Float32Array.from(y.flatMap(Rt=>Rt.flatMap(J))),lt=V.geometry.attributes.instanceStart.data,mt=0;return V.bend=Rt=>{if(Rt!==mt){mt=Rt;for(let ie=0;ie<H.length;ie++)lt.array[ie]=H[ie]+(rt[ie]-H[ie])*Rt;lt.needsUpdate=!0}},V.renderOrder=5,V},P=[],F=(y,J,L,V={})=>{let H=new Pa;H.setPositions(y.flat(2));let rt=new Ta({color:J,linewidth:L,transparent:!0,...V});P.push(rt);let lt=new Lh(H,rt);return lt.frustumCulled=!1,lt},I=(y,J,L,V,H,rt)=>{let lt=(Rt,ie,qt)=>[Rt,ie,qt],mt=[];for(let Rt of[L,V])mt.push([lt(y,Rt,H),lt(J,Rt,H)],[lt(y,Rt,rt),lt(J,Rt,rt)],[lt(y,Rt,H),lt(y,Rt,rt)],[lt(J,Rt,H),lt(J,Rt,rt)]);for(let Rt of[y,J])for(let ie of[H,rt])mt.push([lt(Rt,L,ie),lt(Rt,V,ie)]);return mt},D=(y,J,L,V,H)=>{let rt=new C(...J),lt=new C(...L),mt=rt.distanceTo(lt),Rt=new Ni(V,V,mt,12),ie=Rt.attributes.uv;for(let Te=0;Te<ie.count;Te++)ie.setY(Te,ie.getY(Te)*mt/.024);let qt=b(y,Rt,H);return qt.position.copy(rt).lerp(lt,.5),qt.quaternion.setFromUnitVectors(new C(0,1,0),lt.sub(rt).normalize()),qt},X=b(t,new wn(600,600),R);X.rotation.x=-Math.PI/2,X.castShadow=!1;let O=new He;t.add(O);let q=b(O,new Ye(60,12,.3),R,0,6,-3.15);q.castShadow=!1;let W=new oi(new C(0,1,0),0),tt=new oi(new C(0,-1,0),0),$=u({clippingPlanes:[W],clipShadows:!0}),ut=b(O,T(Jn,Ze,Be,0,Ze/2,0,.008),$),st=x.clone();st.clippingPlanes=[W],st.clipShadows=!0;let ft=new He;O.add(ft);let Tt=[];for(let y of[-.25,0,.25])for(let J of[-.1,.1])Tt.push([y,J]),D(ft,[y,.03,J],[y,Ze,J],.01,st),D(ft,[y,Ze,J],[y+$e(-.03,.03),Ze+.55,J+$e(-.03,.03)],.01,st);for(let y=.15;y<3.4;y+=.2){if(y>2.98&&y<3.1)continue;let J=[[-.262,-.112],[.262,-.112],[.262,.112],[-.262,.112]];J.forEach((L,V)=>{let H=J[(V+1)%4];D(ft,[L[0],y,L[1]],[H[0],y,H[1]],.004,st)})}let Lt=Object.assign(document.createElement("canvas"),{width:512,height:512}),Dt=Lt.getContext("2d");Dt.strokeStyle="#fff",Dt.lineWidth=27,Dt.lineCap="round",Dt.lineJoin="round",Dt.beginPath(),Dt.ellipse(150,205,88,140,.06,-.85,-5.35,!0),Dt.stroke(),Dt.beginPath(),Dt.moveTo(405,62),Dt.lineTo(296,252),Dt.lineTo(482,240),Dt.stroke(),Dt.beginPath(),Dt.moveTo(420,150),Dt.lineTo(408,362),Dt.stroke(),Dt.lineWidth=19,Dt.beginPath(),Dt.moveTo(40,442),Dt.quadraticCurveTo(260,420,482,446),Dt.stroke();let ot=Dt.getImageData(0,0,512,512);for(let y=3;y<ot.data.length;y+=4)ot.data[y]&&(ot.data[y]*=$e()<.32?$e(0,.4):$e(.75,1));Dt.putImageData(ot,0,0);let Ct=new An(Lt);Ct.anisotropy=8,Ct.colorSpace=Ri;let Bt=new ni({map:Ct,transparent:!0,roughness:1,color:"#f6f1e6",clippingPlanes:[W],polygonOffset:!0,polygonOffsetFactor:-2}),Kt=b(O,new wn(.44,.44),Bt,0,1.82,Be/2+.002);Kt.castShadow=!1;let Et=-Jn/2,Zt=Jn/2,Ne=Et+.45,Xt={clippingPlanes:[tt],clipping:!0},ae=F(I(Et,Zt,0,Ze,-Be/2,Be/2),Gn,2.6,Xt),ce=F(I(Et,Ne,0,Ze,-Be/2,Be/2),tl,2.6,Xt),ht=F(I(Et,Ne,0,Ze,-Be/2,Be/2),tl,1.6,Xt),Pt=F(I(Ne,Zt,0,Ze,-Be/2,Be/2),tl,3.4,Xt),yt=F([...Tt.map(([y,J])=>[[y,.03,J],[y,Ze+.55,J]])],"#7d786c",1,Xt);O.add(ae,ce,ht,Pt,yt);let Jt=new He;O.add(Jt);{let V=[];for(let lt=0;lt<=3;lt++)for(let mt=0;mt<=13;mt++)for(let Rt=0;Rt<=2;Rt++){let ie=lt%3?$e(-.06,.06):0,qt=mt%13?$e(-.075,.075):0,Te=Rt%2?$e(-.05,.05):0;V.push([Et+Jn*lt/3+ie,Ze*mt/13+qt,-Be/2+Be*Rt/2+Te])}let H=(lt,mt,Rt)=>V[(lt*14+mt)*3+Rt],rt=u();for(let lt=0;lt<3;lt++)for(let mt=0;mt<13;mt++)for(let Rt=0;Rt<2;Rt++){let ie=[H(lt,mt,Rt),H(lt+1,mt,Rt),H(lt+1,mt+1,Rt),H(lt,mt+1,Rt),H(lt,mt,Rt+1),H(lt+1,mt,Rt+1),H(lt+1,mt+1,Rt+1),H(lt,mt+1,Rt+1)],qt=ie.reduce((ai,pi)=>ai.map((Gi,Ji)=>Gi+pi[Ji]/8),[0,0,0]),Te=[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]],Xe=[],vi=[];Te.forEach((ai,pi)=>[0,1,2,0,2,3].forEach(Gi=>{let Ji=ie[ai[Gi]];Xe.push(Ji[0]-qt[0],Ji[1]-qt[1],Ji[2]-qt[2]),vi.push((pi===2||pi===3?Ji[2]:Ji[0])/1.5,(pi>3?Ji[2]:Ji[1])/1.5)}));let pn=new ui;pn.setAttribute("position",new ye(Xe,3)),pn.setAttribute("uv",new ye(vi,2)),pn.computeVertexNormals();let Qe=b(Jt,pn,rt),Vi=Math.sign(qt[0]||$e(-1,1)),Ci=mt<2;Qe.userData={c:qt,low:Ci,v:[Vi*$e(.15,.95)+$e(-.2,.2),$e(-.1,.5),$e(.1,1.1)],spin:[$e(-4,4),$e(-3,3),$e(-4,4)],wait:$e(0,.12)+Math.abs(qt[1]-1.1)*.08,rest:$e(.05,.1)+mt%4*.045}}}let It=y=>{for(let J of Jt.children){let{c:L,v:V,spin:H,wait:rt,rest:lt,low:mt}=J.userData;if(mt){J.position.set(...L),J.rotation.set(0,0,0);continue}let Rt=Math.max(0,y*1.25-rt)*1.25,ie=L[1]-lt,qt=(V[1]+Math.sqrt(V[1]*V[1]+4*4.9*ie))/9.8,Te=Math.min(Rt,qt),Xe=1-Math.exp(-3*Math.max(0,Rt-qt));J.position.set(L[0]+V[0]*(Te+Xe*.12),L[1]+V[1]*Te-4.9*Te*Te,L[2]+V[2]*(Te+Xe*.12)),J.rotation.set(H[0]*Te,H[1]*Te,H[2]*Te)}},ne=[-3.2,0,3.2],Gt=[0,-3.6],pe=3,Se=[],Re=[],z=(y,J,L,V,H,rt)=>{Se.push(T(y,J,L,V,H,rt)),Re.push(...I(V-y/2,V+y/2,H-J/2,H+J/2,rt-L/2,rt+L/2))};for(let y=0;y<pe;y++){for(let L of ne)for(let V of Gt)(y||L||V)&&z(Jn,Ze-.4,Be,L,y*Ze+1.3,V);let J=(y+1)*Ze-.2;for(let L of Gt)for(let V of[-1.6,1.6])z(2.6,.4,Be,V,J,L);for(let L of ne)z(Be,.4,3.3,L,J,-1.8),(y||L)&&z(Jn,.4,Be,L,J,0),z(Jn,.4,Be,L,J,-3.6);z(7.6,.14,4.5,0,J+.27,-1.8)}let Le=new oi(new C(0,-1,0),0),Me=new oi(new C(0,1,0),0),ze=new oi(new C(0,-1,0),0),bt=b(O,$o(Se),u({clippingPlanes:[Le],clipShadows:!0,side:mi,vertexColors:!0})),ke=F(Re,Gn,1.25,{clippingPlanes:[Me,ze],clipping:!0});O.add(ke);let Yt=new oi(new C(0,-1,0),0),Z=[...Re,...I(-Jn/2,Jn/2,0,Ze-.4,-Be/2,Be/2)],E=F(Z,jn,1.6,{clippingPlanes:[Yt],clipping:!0,depthTest:!1}),M=S(Z,([y,J,L])=>[y,J-.75*(y+3.5)/7,L],2),N=[];{let y=pe*Ze,J=(L,V,H,rt,lt,mt)=>N.push(...I(rt-L/2,rt+L/2,lt-V/2,lt+V/2,mt-H/2,mt+H/2));for(let L of ne)for(let V of Gt)J(Jn,Ze-.4,Be,L,y+1.3,V);J(7.6,.14,4.5,0,y+Ze+.07,-1.8);for(let L of Gt)J(7,.4,Be,0,y+Ze-.2,L)}let it=F(N,jn,2.4,{depthTest:!1}),B=F(Gt.flatMap(y=>I(-Jn/2,Jn/2,0,Ze-.4,y-Be/2,y+Be/2)),jn,4.5,{depthTest:!1});for(let y of[E,M,it,B])y.renderOrder=5,O.add(y);let Q=F(I(-4.3,4.3,0,.001,-4.6,1),Gn,2);O.add(Q);let dt={clippingPlanes:[Me,ze],clipping:!0},j=[];for(let y=0;y<pe;y++){let J=y*Ze;for(let V of ne)for(let H of Gt){for(let[rt,lt]of Tt)j.push([[V+rt,J,H+lt],[V+rt,J+Ze,H+lt]]);for(let rt=J+.1;rt<J+Ze-.4;rt+=.2)j.push([[V-.26,rt,H+.11],[V+.26,rt,H+.11]],[[V+.26,rt,H+.11],[V+.26,rt,H-.11]])}let L=J+Ze-.2;for(let V of Gt){for(let H of[-.15,.15])for(let rt of[-.1,.1])j.push([[-3.45,L+H,V+rt],[3.45,L+H,V+rt]]);for(let H=-2.8;H<=2.8;H+=.2)j.push([[H,L-.16,V+.11],[H,L+.16,V+.11]])}for(let V of ne)for(let H of[-.15,.15])j.push([[V,L+H,.1],[V,L+H,-3.7]])}let Y=F(j,"#5f6f86",.7,dt);Y.material.opacity=.62,O.add(Y);let G=(y,J,{ring:L=!1,colour:V=Gn}={})=>{let H=Object.assign(document.createElement("canvas"),{width:L?128:40+y.length*34,height:128}),rt=H.getContext("2d");rt.fillStyle=rt.strokeStyle=V,rt.textAlign="center",rt.textBaseline="middle",rt.font='600 62px "Bricolage Grotesque", system-ui',L&&(rt.lineWidth=5,rt.beginPath(),rt.arc(64,64,58,0,7),rt.stroke()),rt.fillText(y,H.width/2,68);let lt=new An(H);lt.colorSpace=Ri;let mt=new ho(new ua({map:lt,transparent:!0,depthWrite:!1,toneMapped:!1}));return mt.scale.set(J*H.width/128,J,1),mt},vt=new He;O.add(vt);let w=[],nt=(y,J,L,V=.13)=>w.push([[y-V,J-V,L],[y+V,J+V,L]]),ct=(y,J,L,V,H,rt)=>{let lt=G(y,J,rt);lt.position.set(L,V,H),lt.userData.ring=!!rt?.ring,vt.add(lt)},gt=(y,J,L=.42,V=.16)=>{let H=new C(...y),rt=new C(...J),lt=H.distanceTo(rt);for(let mt=0;mt<lt;mt+=L+V)w.push([H.clone().lerp(rt,mt/lt).toArray(),H.clone().lerp(rt,Math.min(1,(mt+L)/lt)).toArray()])};ne.forEach((y,J)=>{gt([y,.01,3.3],[y,.01,-5]),ct("ABC"[J],.62,y,.34,3.7,{ring:!0})}),Gt.forEach((y,J)=>{gt([-4.6,.01,y],[4.4,.01,y]),ct("12"[J],.62,-5,.34,y,{ring:!0})});let St=pe*Ze;w.push([[-3.2,St+1,0],[3.2,St+1,0]]);for(let y of ne)nt(y,St+1,0),w.push([[y,St+.35,0],[y,St+1.2,0]]);ct("3,200",.42,-1.6,St+1.32,0),ct("3,200",.42,1.6,St+1.32,0),w.push([[4.9,0,0],[4.9,St,0]]);for(let y=0;y<=pe;y++)nt(4.9,y*Ze,0),w.push([[3.9,y*Ze,0],[5.1,y*Ze,0]]),y&&ct("3,000",.42,5.55,y*Ze-1.5,0);let Mt=F(w,Gn,1);vt.add(Mt);let Qt=y=>{vt.visible=y>.01,vt.children.forEach(J=>{J.material.opacity=y,J.userData.ring&&(J.visible=!0)})},pt=Object.assign(document.createElement("canvas"),{width:128,height:128}),te=pt.getContext("2d"),Ft=te.createRadialGradient(64,64,8,64,64,62);Ft.addColorStop(0,"rgba(58,46,30,.62)"),Ft.addColorStop(.45,"rgba(58,46,30,.24)"),Ft.addColorStop(1,"rgba(58,46,30,0)"),te.fillStyle=Ft,te.fillRect(0,0,128,128);let _t=new An(pt),at=(y,J)=>{let L=new ii(new wn(1.25,.9),new _n({map:_t,transparent:!0,depthWrite:!1}));return L.rotation.x=-Math.PI/2,L.position.set(y,.006,J),O.add(L),L},Ot=at(0,0),kt=[];for(let y of ne)for(let J of Gt)(y||J)&&kt.push(at(y,J));let oe=new _n({colorWrite:!1,depthWrite:!1}),Oe=new He;O.add(Oe);for(let y of[-2.1,2.1])b(Oe,new Ye(.22,5.35,.22),oe,y,2.675,0);b(Oe,new Ye(.22,1.8,.22),oe,0,4.45,0),b(Oe,new Ye(4.42,.24,.22),oe,0,5.35,0),b(Oe,new Ye(1.8,.24,.22),oe,-1.2,2.88,0),b(Oe,new Ye(1.35,.24,.22),oe,1.42,2.88,0);let Ei=(y,J)=>{let L=Object.assign(document.createElement("canvas"),{width:256,height:192}),V=L.getContext("2d");V.fillStyle="#cdd6c6",V.fillRect(0,0,256,192),V.fillStyle="#17233a",V.textAlign="right",V.font="600 76px system-ui",V.fillText(y,238,122),V.font="500 30px system-ui",V.fillText(J,238,168);let H=new An(L);return H.colorSpace=Ri,H.anisotropy=8,H},fi=(y,J,L,V,H)=>b(y,new wn(J,L),new ni({map:Ei(V,H),roughness:.25})),si=new _n({color:"#2f6fd0",transparent:!0,opacity:.85,toneMapped:!1}),Mi=(y=.004)=>{let J=b(O,new Ni(y,y,1,8),si);return J.castShadow=J.receiveShadow=!1,J},Nt=new C(0,1,0),he=(y,J,L,V=1)=>{let H=new C(...J),rt=new C(...L).sub(H).multiplyScalar(V);y.visible=V>.002,y.scale.y=Math.max(rt.length(),1e-4),y.position.copy(H).addScaledVector(rt,.5),y.quaternion.setFromUnitVectors(Nt,rt.normalize())},ve=new He;O.add(ve),b(ve,new di(.3,.13,.07,4,.02),p),b(ve,new di(.02,.134,.074,3,.008),m,-.145),fi(ve,.115,.086,"2598","mm").position.set(.07,0,.0365);for(let[y,J]of[[-.03,.03],[-.03,-.03],[-.08,.03],[-.08,-.03]]){let L=b(ve,new Ni(.014,.014,.012,24),m,y,J,.036);L.rotation.x=Math.PI/2}let Je=b(ve,new Ni(.02,.02,.012,24),A,.152);Je.rotation.z=Math.PI/2;for(let y of[-.066,.066])b(ve,new di(.2,.008,.05,2,.003),m,.02,y,0);for(let y=0;y<9;y++)for(let J of[-.067,.067])b(ve,new Ye(.004,.007,.052),p,-.06+y*.02,J,0);let Ve=F([[[.3,1.5,.02],[.3,1.74,.02]],[[2.9,1.5,.02],[2.9,1.74,.02]],...Array.from({length:27},(y,J)=>[[.3+J*.1,1.62,.02],[.3+J*.1,1.62-(J%5?.025:.055),.02]])],jn,1.5);O.add(Ve);let Ai=Mi(),ti=b(O,new ys(.022,24),si,2.898,1.62,.02);ti.rotation.y=-Math.PI/2,ti.castShadow=!1;let je=new He;O.add(je),b(je,new di(.2,.3,.075,4,.025),p,0,0,.05),fi(je,.14,.105,"41","mm cover").position.set(0,.065,.0885),b(je,new Hs(.062,.013,12,32,Math.PI),m,0,-.07,.085).rotation.set(-Math.PI/2,0,0);for(let y of[-.085,.085])for(let J of[-.11,.11]){let L=b(je,new Ni(.02,.02,.022,20),x,y*1.25,J,.02);L.rotation.z=Math.PI/2}let kn=F(Tt.filter(y=>y[1]>0).map(([y,J])=>[[y,.05,J+.012],[y,Ze-.05,J+.012]]),"#2f6fd0",5);O.add(kn);let jt=[];for(let y of[-1,1])for(let J=1;J<=6;J++){let L;for(let V=0;V<=28;V++){let H=Math.PI*2*V/28,rt=[y*J*.03*(1-Math.cos(H))/1,0,-.01-J*.027*(1-Math.cos(H))*.5-Math.sin(H)*J*.022];L&&rt[2]<.03&&jt.push([L,rt]),L=rt}}let Pe=F(jt,jn,1.2);Pe.rotation.x=.55,je.add(Pe),b(je,new di(.05,.02,.012,2,.004),m,-.035,-.005,.088),b(je,new di(.05,.02,.012,2,.004),m,.035,-.005,.088);let le=new He;O.add(le);let ue=y=>{let J=new hr(y.map(L=>new xt(...L)),48);return J.rotateX(Math.PI/2),J};b(le,ue([[0,0],[.018,0],[.026,.02],[.03,.05],[.03,.23],[.034,.235],[.034,.27],[.028,.285],[0,.29]]),v,0,0,.075),b(le,new di(.012,.012,.13,2,.003),m,0,.029,.21);let _=F(Array.from({length:21},(y,J)=>[[-.005,.0355,.155+J*.0055],[J%5?0:.005,.0355,.155+J*.0055]]),Gn,1);le.add(_);for(let y=0;y<14;y++)b(le,new Hs(.0302,9e-4,6,40),x,0,0,.1+y*.0032);let U=F([.4,.7,1].flatMap(y=>Array.from({length:40},(J,L)=>[L,L+1].map(V=>[Math.cos(V*Math.PI/20)*y,Math.sin(V*Math.PI/20)*y,0]))),jn,1.6);O.add(U);let et=b(le,new Ye(.014,.014,.006),p,0,.031,.17),k=b(le,ue([[0,0],[.008,.003],[.0085,.09],[0,.09]]),v),K=new He;O.add(K);let wt=new _n({color:Gn,transparent:!0});for(let y=0;y<9;y++){let J=b(K,new ys(.011,20),wt,-.09+y%3*.09,1.27-Math.floor(y/3)*.09,Be/2+.003);J.castShadow=!1}let Ht=new He;O.add(Ht);let At=2.5,zt=3.4,Wt=1.5;for(let y of[.5,2.6,4.7])D(Ht,[Math.cos(y)*.06,Wt-.2,Math.sin(y)*.06],[Math.cos(y)*.55,0,Math.sin(y)*.55],.018,m);b(Ht,new Ni(.1,.1,.035,32),x,0,Wt-.19),b(Ht,new Ni(.075,.085,.05,32),p,0,Wt-.15);let ee=new He;ee.position.y=Wt,Ht.add(ee),b(ee,new di(.22,.07,.13,3,.02),p,0,-.09);for(let y of[-.09,.09])b(ee,new di(.045,.23,.11,3,.018),m,y,.02);b(ee,new di(.22,.03,.05,3,.012),p,0,.15);let xe=new He;xe.position.y=.02,ee.add(xe),b(xe,ue([[0,-.1],[.024,-.1],[.024,-.05],[.04,-.03],[.04,.11],[.034,.115],[.034,.1],[0,.1]]),p),fi(ee,.09,.05,"3.0","mm").position.set(0,-.09,-.066),ee.children[ee.children.length-1].rotation.y=Math.PI;for(let y of[-.118,.118]){let J=b(ee,new Ni(.02,.02,.024,28),v,y,.02);J.rotation.z=Math.PI/2}let $t=b(xe,new ys(.033,32),A,0,0,.101);$t.castShadow=!1;for(let y of[.4,2.5,4.6])b(Ht,new Ni(.014,.014,.03,20),v,Math.cos(y)*.07,Wt-.17,Math.sin(y)*.07);let _e=[],ri=new C(0,.06,Be/2),Ke=new C(0,2.95,Be/2),Ge=new C(At,Wt+.02,zt);{let y=ri.clone().sub(Ge).normalize(),J=Ke.clone().sub(Ge).normalize(),L=(V,H)=>y.clone().lerp(J,V).normalize().multiplyScalar(H).add(Ge).toArray();for(let V=0;V<30;V++)_e.push([L(V/30,1.1),L((V+1)/30,1.1)]),V%3===0&&_e.push([L(V/30,1.1),L(V/30,V%15?1.04:.98)])}let gi=F(_e,jn,1.6);O.add(gi);let Vt=[],xi=(y,J,L,V)=>{Vt.push([y,J]);for(let H=0;H<=L;H++){let rt=y.map((mt,Rt)=>mt+(J[Rt]-mt)*H/L),lt=H%5?.09:.2;Vt.push([rt,rt.map((mt,Rt)=>mt+V[Rt]*lt)])}};xi([-3.62,0,.2],[-3.62,9,.2],45,[-1,0,0]),xi([-2.9,2.45,.17],[-.3,2.45,.17],13,[0,-1,0]),xi([.3,2.45,.17],[2.9,2.45,.17],13,[0,-1,0]),xi([-3.5,.03,.75],[3.5,.03,.75],35,[0,0,1]);for(let y of ne)for(let J=1;J<=3;J++){let L=[y,J*Ze-.2,.17];Vt.push([[L[0]-.13,L[1],L[2]],[L[0]+.13,L[1],L[2]]],[[L[0],L[1]-.13,L[2]],[L[0],L[1]+.13,L[2]]]);for(let V=0;V<20;V++)Vt.push([V,V+1].map(H=>[L[0]+Math.cos(H*Math.PI/10)*.085,L[1]+Math.sin(H*Math.PI/10)*.085,L[2]]))}let Ue=new oi(new C(0,-1,0),0),Rn=F(Vt,jn,1.5,{clippingPlanes:[Ue],clipping:!0});O.add(Rn);let wi=Mi(.0035),yr=Mi(.0035),ln=F([[[Et-.05,0,Be/2],[Et-.05,Ze,Be/2]]],"#2f6fd0",2);O.add(ln);let fn=new He;t.add(fn);let Ae=new lr([[-130,0,-46],[-62,0,-22],[-30,0,6],[-4,0,27],[8,0,60],[6,0,130]].map(y=>new C(...y))),Si=(y,J,L,V,H=90)=>{let rt=[],lt=[];for(let ie=0;ie<=H;ie++){let qt=y.getPoint(ie/H),Te=y.getTangent(ie/H),Xe=[Te.z*J/2,-Te.x*J/2];if(rt.push(qt.x+Xe[0],L,qt.z+Xe[1],qt.x-Xe[0],L,qt.z-Xe[1]),ie<H){let vi=ie*2;lt.push(vi,vi+2,vi+1,vi+1,vi+2,vi+3)}}let mt=new ui;mt.setAttribute("position",new ye(rt,3)),mt.setIndex(lt),mt.computeVertexNormals();let Rt=b(fn,mt,V);return Rt.castShadow=!1,Rt},Ki=new ni({color:"#7f95a3",roughness:.18,metalness:.1,transparent:!0,side:mi}),We=new ni({color:"#8d8474",roughness:.95,transparent:!0,side:mi});Si(Ae,21,.03,Ki);let li=(...y)=>Si(new lr(y.map(J=>new C(J[0],0,J[1]))),5,.05,We,40),Li=27,Er=-3;li([Er+33,Li],[50,Li],[90,20],[150,26]),li([Er-33,Li],[-60,29],[-140,40]),li([42,Li],[30,14],[12,9],[-6,8],[-14,-6],[-10,-40],[-16,-110]);let $d=Object.assign(document.createElement("canvas"),{width:128,height:128}),vr=$d.getContext("2d");vr.fillStyle="#e6dcc9",vr.fillRect(0,0,128,128),vr.fillStyle="#a99c86",vr.fillRect(34,34,60,62),vr.fillStyle="#c9bca5",vr.fillRect(0,122,128,6);let Na=new An($d);Na.wrapS=Na.wrapT=ar,Na.colorSpace=Ri,Na.anisotropy=8;let rl=new ni({map:Na,roughness:.95}),jm=Ae.getPoints(80),Yd=[],Fh=[[],[],[],[]],Qm=[[42,27],[30,14],[12,9],[-6,8],[-14,-6],[-10,-40],[21,11.5],[36,20],[3,8.5],[-10,1],[-13,-23]];for(let y=-8;y<=9;y++)for(let J=-9;J<=5;J++){let L=y*9+$e(-1.6,1.6),V=J*9+$e(-1.6,1.6),H=$e(4.5,7),rt=$e(4.5,7);if(Math.hypot(L,V+1.8)<9.5||$e()<.24||Math.abs(V-Li)<7||jm.some(qt=>Math.hypot(qt.x-L,qt.z-V)<16)||Qm.some(qt=>Math.hypot(qt[0]-L,qt[1]-V)<7))continue;let lt=3*Math.round($e(1,4.4)),mt=new Ye(H,lt,rt);mt.translate(L,lt/2,V);let Rt=mt.attributes.uv,ie=mt.attributes.normal;for(let qt=0;qt<Rt.count;qt++){let Te=Math.abs(ie.getX(qt))>.5?rt:H;Math.abs(ie.getY(qt))>.5?Rt.setXY(qt,.05,.1):Rt.setXY(qt,Math.round(Rt.getX(qt)*Math.round(Te/2.2)),Rt.getY(qt)*lt/3)}Fh[Math.floor($e(0,4))%4].push(mt),Yd.push([L,lt,V])}let qm=Fh.map(y=>b(fn,$o(y),rl));rl.polygonOffset=!0,rl.polygonOffsetFactor=1,rl.polygonOffsetUnits=1;let km=Fh.map(y=>{let J=[];for(let V of y){V.computeBoundingBox();let{min:H,max:rt}=V.boundingBox;J.push(...I(H.x,rt.x,0,rt.y,H.z,rt.z));for(let lt=3;lt<rt.y;lt+=3)J.push([[H.x,lt,rt.z],[rt.x,lt,rt.z]],[[rt.x,lt,H.z],[rt.x,lt,rt.z]])}let L=F(J,"#6f6a5f",.8);return L.material.opacity=.55,fn.add(L),L}),tf=[];for(let[y,J,L,V]of[[46,-62,7,9],[-66,34,6,8],[78,30,5,7]])for(let H=0;H<V;H++){let rt=lt=>{let mt=lt*Math.PI/36,Rt=(L+H*6.5)*(1+.13*Math.sin(mt*2+y)+.07*Math.sin(mt*3+H*.35));return[y+Math.cos(mt)*Rt*1.25,.02,J+Math.sin(mt)*Rt]};for(let lt=0;lt<72;lt++)tf.push([rt(lt),rt(lt+1)])}let ks=F(tf,"#9b8a6b",.9);ks.material.opacity=.55,t.add(ks);let ef=new _n({color:Gn}),Wm=Yd.filter(y=>Math.hypot(y[0],y[2])<46&&y[2]<20).sort((y,J)=>Math.atan2(y[2],y[0])-Math.atan2(J[2],J[0])).filter((y,J,L)=>J%Math.max(1,Math.floor(L.length/9))===0).slice(0,9).map(y=>{let L=Math.hypot(y[0],y[2]),V=new Es(new C(0,9.2,0),new C(y[0]/2,Math.max(9.2,y[1])+L*.26,y[2]/2),new C(...y)),H=b(O,new dr(V,60,.06,6),ef);H.castShadow=H.receiveShadow=!1;let rt=b(O,new ur(.42,20,14),ef,...y);return rt.castShadow=!1,{m:H,end:rt,n:H.geometry.index.count}}),Ws=new He;Ws.position.set(Er,0,Li),t.add(Ws);let La=13,al=6.2,Ks=(La*La+al*al)/(2*al),zh=al-Ks,ol=Math.asin(La/Ks),As=new vs;As.moveTo(-34,.02),As.lineTo(-La,.02);for(let y=0;y<=48;y++){let J=-ol+2*ol*y/48;As.lineTo(Math.sin(J)*Ks,zh+Math.cos(J)*Ks)}As.lineTo(La,.02),As.lineTo(34,.02),As.bezierCurveTo(24,3.4,17,8.2,0,8.4),As.bezierCurveTo(-17,8.2,-24,3.4,-34,.02);let Hh=new zs(As,{depth:5,bevelEnabled:!1,curveSegments:40});Hh.translate(0,0,-2.5);let ll=Hh.attributes.uv;for(let y=0;y<ll.count;y++)ll.setXY(y,ll.getX(y)/6,ll.getY(y)/6);b(Ws,Hh,u({side:mi,bumpScale:1}));let Km=u({lift:1.5}),Xm=new ni({color:Gn,roughness:.7,bumpMap:h,bumpScale:2}),Dh,Bh=17,cl=2*ol/Bh;for(let y=0;y<Bh;y++){let J=y-(Bh>>1),L=J===0,V=J*cl-cl/2+.003,H=J*cl+cl/2-.003,rt=Ks-(L?.35:.1),lt=Ks+(L?1.65:1.15),mt=new vs,Rt=(Xe,vi)=>[Math.sin(vi)*Xe,zh+Math.cos(vi)*Xe];mt.moveTo(...Rt(rt,V)),mt.lineTo(...Rt(lt,V)),mt.lineTo(...Rt(lt,H)),mt.lineTo(...Rt(rt,H)),mt.closePath();let ie=new zs(mt,{depth:L?5.6:5.4,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});ie.translate(0,0,L?-2.8:-2.7);let qt=ie.attributes.uv;for(let Xe=0;Xe<qt.count;Xe++)qt.setXY(Xe,qt.getX(Xe)/3+y*.37,qt.getY(Xe)/3);let Te=b(Ws,ie,L?Xm:Km);L&&(Dh=Te)}let Zh=[];for(let y of[-1,1])for(let J=1;J<=9;J++){let L=y*J*ol/9.6,V=Ks+.52,H=Math.cos(L)*y,rt=-Math.sin(L)*y,lt=Math.sin(L)*V,mt=zh+Math.cos(L)*V,Rt=2.86,ie=.36;Zh.push([[lt-H*ie,mt-rt*ie,Rt],[lt+H*ie,mt+rt*ie,Rt]]);for(let qt of[-1,1])Zh.push([[lt+H*ie,mt+rt*ie,Rt],[lt+H*ie*.3-rt*.2*qt,mt+rt*ie*.3+H*.2*qt,Rt]])}let Vh=F(Zh,Gn,2.2);Ws.add(Vh);let Wn=(y,J)=>{let L=document.createElement("span");return L.textContent=y,J&&(L.className="bad"),el.append(L),L},nf=[[Wn("Design sheet, 600 wide"),ae,Zt],[Wn("Model, 450 wide",!0),ce,Ne],[Wn("Quantities, 450 wide",!0),ht,Ne]],$m=Wn("C4 does not match",!0),sf=Wn("Digital twin"),Ym=Wn("The real one"),rf=Wn("The new floor"),Ja=Wn("In 2030, at this pace"),t0=Wn("2,598 mm"),hl=new C,ws=(y,J,L,V,H)=>{if(H<.01){y.style.opacity=0;return}hl.set(J,L,V).project(i),y.style.opacity=H;let rt=(y.wide??=y.offsetWidth)/2+4,[lt,mt,Rt,ie]=Fe.room,qt=be((hl.x+1)/2*Fe.w,lt+rt,Math.max(lt+rt,Rt-rt)),Te=be((1-hl.y)/2*Fe.h,mt+10,ie-8);y.style.transform=`translate(${qt}px,${Te}px) translate(-50%,-50%)`},Fe={w:1,h:1,room:[0,0,1,1]},cn={x:0,y:0,tx:0,ty:0},Kn=Fm({flexible:S,scene:t,add:b,slab:T,lines:F,boxEdges:I,rod:D,concrete:u,text:G,label:Wn,place:ws,screen:fi,aim:he,beamMat:si,station:Ht,size:Fe,clamp:be,lerp:dn,ease:Di,keys:Ie,during:qs,rnd:$e,NAVY:Gn,RUST:tl,BLUE:jn,mats:{shell:p,trim:m,metal:v,steel:x,glass:A,water:Ki,tar:We}}),Gh=[-3.9,0,-4,3.9,9.2,.3],af=[-3.9,0,-4,3.9,10.3,.3],jh=[-21,0,-16,21,10,20],e0=[-17,0,25,11,9.6,28],ul=[-6.1,-1.2,-3.8,7.2,11,3.6],i0=[[3.6,1.25,8.3],[4.6,2.7,10.8],[2.6,1,9.2],[15,7.5,27],[15,8,27],[11,5.5,29],[2.3,1.85,11.2],[-1.5,1.75,5],[1.9,1.5,2.9],[5.4,2.2,13],[13,7,28],[13,8,28],[11,6.4,29],[52,46,84],[4,6.5,74]],n0=[[0,1.72,0],[.1,1.6,0],[0,1.35,0],[0,4.4,-1.8],[0,4.4,-1.8],[0,4.4,-1.8],[1.45,1.5,0],[0,1.5,.1],[0,1.2,.2],[.9,1.45,1],[0,4.4,-1.8],[0,5,-1.8],[0,4.4,-1.8],[0,0,-2],[-3,5.2,27]],s0=[[-1.5,0,-.2,1.5,3.65,.2],[-.6,-.42,-.2,2.6,3.6,.7],[-1.5,0,-.2,1.7,3.6,1],af,ul,Gh,[-.9,0,-.2,3.6,3,.2],[-1,.7,0,1,2.35,.3],[-.75,.6,0,.75,1.85,.4],[-1.2,0,-.2,3.4,3.1,4],af,[-3.9,0,-4,3.9,13.3,.3],[-4.1,-.7,-4,4.1,10.3,.3],jh,e0],r0=[[20,70],[20,70],[20,70],[40,130],[40,130],[40,130],[22,70],[20,60],[20,60],[22,70],[40,130],[40,130],[40,130],[95,200],[75,175]],a0=[[.58,.3,.76],[.58,.32,.76],[.58,.36,.76],[.5,.6,.7],[.5,.7,.6],[.55,.6,.62],[.42,.62,.74],[-.3,.6,.8],[.5,.6,.7],[.55,.55,.66],[.6,.5,.66],[.6,.5,.66],[.6,.5,.66],[.62,.5,.45],[.6,.34,.66]],o0=[7,7,7,13,13,13,7,5,4,8,13,15,13,78,62],Oa=[0,5.6,10.8],dl=[5.3,9.6,15.3],fl=[[0,3.62],[2.1,4.14],[2.9,4.42],[3.4,4.7],[5.2,5.36],[5.6,5.4],[5.6,8.6],[7.2,9.02],[8.6,9.46],[9.9,9.5],[10.8,9.9],[10.8,10.35],[13,11],[14.4,11.46],[16,11.46],[17.3,10.36],[17.3,5.35],[19,3.62]],l0=y=>{for(let J=1;J<fl.length;J++)if(y<fl[J][0]){let[L,V]=fl[J-1],[H,rt]=fl[J];return dn(V,rt,(y-L)/(H-L))}return 3.62},c0=[[0,[15,6,27],[0,4.6,-1.8],ul,[45,140],[.5,.7,.6],13],[5.4,[10,4.4,28],[0,4.6,-1.8],ul,[45,140],[.55,.55,.65],13],[7.6,[8.4,2.8,27],[.3,4.4,0],Gh,[40,130],[.6,.5,.66],13],[9.9,[6.8,3.1,27],[.3,4.4,0],Gh,[40,130],[.6,.48,.66],13],[14.2,[50,42,88],[0,1,-2],jh,[105,215],[.62,.46,.5],78],[16,[46,40,90],[0,1,-2],jh,[105,215],[.62,.46,.5],78],[19,[15,6,27],[0,4.6,-1.8],ul,[45,140],[.5,.7,.6],13]],pl=(y,J,L)=>Array.isArray(y)?y.map((V,H)=>dn(V,J[H],L)):dn(y,J,L),of=(y,J=c0)=>{let L=1;for(;L<J.length-1&&y>=J[L][0];)L++;let V=J[L-1],H=J[L],rt=Di(be((y-V[0])/(H[0]-V[0])));return V.slice(1).map((lt,mt)=>pl(lt,H[mt+1],rt))},Qh=y=>[i0,n0,s0,r0,a0,o0].map(J=>Uh(y,J)),Cs=!0,Bi=0,Xi=-1,Xn=0,qh=matchMedia("(max-width:820px),(max-aspect-ratio:1/1)"),Rr=[[0,0,1,1]],h0=()=>{let y=document.querySelector(".pick").getBoundingClientRect(),J=document.querySelector("header").getBoundingClientRect().height,{w:L,h:V}=Fe;Rr=Yh.map(H=>{let rt=H.getBoundingClientRect(),lt=Math.min(...[...H.children].map(mt=>mt.getBoundingClientRect().top))-rt.top;return qh.matches?[16,y.bottom+14,L-16,Math.max(y.bottom+150,lt-18)]:[rt.right+14,J+4,L-Math.max(20,L*.028),Math.max(J+180,V-y.height-30)]})},u0=Math.tan(25.4/2*Math.PI/180),Ua=new C,ml=new C,kh=new C,$i=new C,Fa=new C,Wh=new C,d0=new Ce,lf=Array.from({length:8},()=>new C);function za(y,J,L,V,H,rt,lt,mt,Rt,ie){let qt=Fe.room=J?pl(Rr[0],Rr[1]??Rr[0],Di(L)):Uh(y+1,Rr),[Te,Xe,vi,pn]=qt,Qe=Fe.h/2/u0,Vi=Math.round(qh.matches?pn:Te);!Ia&&Vi!==za.edge&&(za.edge=Vi,bs.style.setProperty("--cut",Vi+"px")),$i.set(V[0]-H[0],V[1]-H[1],V[2]-H[2]);let Ci=$i.length();$i.divideScalar(Ci),$i.addScaledVector(Fa.set($i.z,0,-$i.x),cn.x*.03),$i.y+=cn.y*.015,$i.normalize();let ai=Math.asin($i.y),pi=Di(be((Math.abs(ai)*180/Math.PI-16)/12)),Gi=ai*pi,Ji=Math.hypot($i.x,$i.z);Ua.set($i.x/Ji*Math.cos(Gi),Math.sin(Gi),$i.z/Ji*Math.cos(Gi)),ml.set(0,1,0).cross(Ua).normalize(),kh.copy(Ua).cross(ml),Wh.set((rt[0]+rt[3])/2,(rt[1]+rt[4])/2,(rt[2]+rt[5])/2),lf.forEach((Ns,Un)=>Ns.set(rt[Un&1?3:0],rt[Un&2?4:1],rt[Un&4?5:2]).sub(Wh));let mn=Ci,Yi,On,fs,Is;for(let Ns=0;Ns<7;Ns++){Yi=fs=1e9,On=Is=-1e9;for(let Un of lf){Fa.copy(Un).addScaledVector($i,-mn);let Ar=Math.max(.2,-Fa.dot(Ua)),Ba=Fa.dot(ml)/Ar,$s=Fa.dot(kh)/Ar;Yi=Math.min(Yi,Ba),On=Math.max(On,Ba),fs=Math.min(fs,$s),Is=Math.max(Is,$s)}Ns<6&&(mn*=Math.max(Qe*(On-Yi)/(vi-Te),Qe*(Is-fs)/(pn-Xe)))}i.position.copy(Wh).addScaledVector($i,mn),i.quaternion.setFromRotationMatrix(d0.makeBasis(ml,kh,Ua)),i.setViewOffset(Fe.w,Fe.h,Fe.w/2+Qe*(Yi+On)/2-(Te+vi)/2,Fe.h/2-Qe*(fs+Is)/2-(Xe+pn)/2,Fe.w,Fe.h),i.updateProjectionMatrix(),i.updateMatrixWorld();let Xs=mn/Ci;t.fog.near=lt[0]*Xs,t.fog.far=lt[1]*Xs,s.target.position.set(H[0],0,Math.min(H[2],27)-ie),s.position.copy(s.target.position).add(hl.set(...mt).normalize().multiplyScalar(Rt*2+14));let $n=s.shadow.camera;$n.left=$n.bottom=-Rt,$n.right=$n.top=Rt,$n.near=.5,$n.far=Rt*4+40,$n.updateProjectionMatrix(),s.shadow.normalBias=Rt/350}function Kh(y,J,L,V){fn.visible=Ws.visible=y>0,Ws.scale.y=Math.max(.001,Di(be(y*1.4-.4))),Ki.opacity=We.opacity=y,qm.forEach((H,rt)=>{H.scale.y=Math.max(.001,Di(be(y*1.6-rt*.2))),km[rt].scale.y=H.scale.y}),Dh.position.set(0,1.2*J,15*J),Dh.visible=V,Vh.material.opacity=L,Vh.visible=L>.01}function f0(y,J){let L=y<0,V=L?be((y+.64)/.6):1,H=Kn.beats(on),rt=ie=>H.map(qt=>Uh(ie,qt)),lt=L?of(J,Kn.shots(on)).map((ie,qt)=>pl(ie,rt(0)[qt],Di(V))):rt(y);za(y,L,V,...lt,0);let mt=Kn.draw(on,y,J,V,Xh),Rt=mt.end;ks.visible=Math.max(Rt,mt.crowd)>.01,ks.material.opacity=.55*Math.max(Rt,mt.crowd),Kh(Rt,1-Ie(y,[[11.75,0],[12.14,1]]),Ie(y,[[12.12,0],[12.34,1]]),y>11.6),n.render(t,i)}let Xh=0;function $h(y,J){if(on!=="building")return f0(y,J);let L=y<0,V=L?be((y+.64)/.6):1,H=L?l0(J):y<10.3?y:y<12.35?10.3:y-2,rt=L?Di(be(V*1.8)):0,lt=L?Di(be(V*2-1)):1,mt=1-rt,[Rt,ie,qt,Te,Xe,vi]=L?of(J).map((_i,tn)=>pl(_i,Qh(0)[tn],Di(V))):fe?cf(Qh(10.2)):Qh(y);za(y,L,V,Rt,ie,qt,Te,Xe,vi,L?1.5*V:Ie(y,[[2.3,1.5],[3,0]]));let pn=L?lt:1-Ie(y,[[2.62,0],[2.84,1]]);q.position.y=6-12.4*(1-pn),q.visible=pn>.001;let Qe=Ie(H,[[4.6,0],[5.3,1]]),Vi=!L&&H<3.5,Ci=Ie(H,[[.4,-.1],[1,3.7],[1.45,3.7],[1.95,-.1],[2.86,-.1],[3.02,3.7]]);if(Vi)W.normal.y=1,W.constant=-Ci,tt.normal.y=-1,tt.constant=Ci;else{let _i=Math.max(Qe*9.8,L?Di(be(V*2.2))*4:0)-.05;W.normal.y=-1,W.constant=_i,tt.normal.y=1,tt.constant=-_i}let ai=Ie(H,[[2.02,0],[2.42,1],[2.55,1],[2.86,0]]);Jt.visible=ai>.001,Jt.visible&&It(Ie(H,[[2.02,0],[2.42,1],[2.55,1],[2.86,0]])),ut.visible=!Jt.visible&&(Vi?Ci<3:Qe>0||V>0&&L),ft.visible=Vi?Ci<3.6:Qe>0||L&&V>0,Ot.material.opacity=be(Vi?1-Ci*2:L?Math.max(Qe*9,V*5):Qe*9);let pi=qs(H,6.65,7.85,.3);$.transparent=pi>0,$.opacity=1-.8*pi,$.depthWrite=pi<.05,ut.castShadow=!0,Kt.visible=!Jt.visible,Bt.opacity=1-.6*pi;let Gi=Ie(H,[[.62,0],[1.02,1],[2.9,1],[3.12,1],[3.6,0]]);ce.position.set(Gi*1,0,Gi*.25),ae.position.set(-Gi*.12,0,0),ht.position.set(Gi*1.95,0,Gi*.5),yt.position.copy(ae.position);let Ji=Ie(H,[[4.42,0],[4.7,1]]),mn=Ie(H,[[3.3,0],[3.6,1]])*(1-Ji);ce.material.opacity=ht.material.opacity=1-Ie(H,[[3.35,0],[3.6,1]]),Pt.material.opacity=mn*mt,Pt.visible=mn*mt>.01,Pt.material.linewidth=dn(3,4.5,Ie(H,[[3.6,0],[4,1]])),ce.visible=ht.visible=H>.4&&H<3.6,ae.visible=yt.visible=H>.35&&H<5.4,nf.forEach(([_i,tn,uu],du)=>ws(_i,tn.position.x+(Et+uu)/2,-.2-(qh.matches?du*.24:0),tn.position.z,be(Gi*2-1)*(Ci>3.6?1:0))),ws($m,0,-1.1,.3,qs(H,3.95,4.6,.12)*mt);let Yi=L?Ie(H,[[3.5,-.1],[4.12,9.6]]):9.6,On=Math.min(Qe,mt)*9.8-.05;ze.constant=Yi,Me.constant=-On,Le.constant=On,ke.visible=Y.visible=(L||H>3.7)&&H<5.35&&mt>.02,bt.visible=On>0,ke.material.opacity=mt,Y.material.opacity=.62*mt,Qt(Ie(H,[[3.95,0],[4.16,1],[4.75,1],[5.2,0]])*mt),kt.forEach(_i=>{_i.material.opacity=be((On+.05)*4)}),Q.visible=L&&H>3.5&&H<4.13&&mt>.5,Q.position.y=Yi,Q.material.opacity=1-be((Yi-8.6)/1),Oe.visible=y<3&&V>.35,Oe.scale.y=L?Math.max(.01,Di(be((V-.35)/.65))):1,Oe.rotation.z=-.07*ai,Oe.position.y=-.35*ai;let fs=fe?dn(-4.2,4.2,fe.cut):dn(4.2,-4.2,Ie(y,[[2.98,0],[3.22,.5],[3.56,.5],[3.92,1]])),Is=fe?+(fe.cut<1):L?0:qs(y,2.95,4.12,.14),Xs=fe?fe.cut<1:!L&&y>2.74&&y<3.96,$n=L||fe?0:qs(y,9.8,10.72),Ns=Ie(y,[[9.95,0],[10.42,1]]),Un=fe?fe.load:L?0:qs(y,10.95,11.68,.2),Ar=fe?fe.show:L?0:qs(y,11.92,12.68,.2);if(Xs){let _i=Ie(y,[[2.76,0],[2.96,1]]);bt.visible=!0,y<2.97?(Le.normal.set(0,-1,0),Le.constant=_i*9.8):(Le.normal.set(-1,0,0),Le.constant=fs),W.normal.copy(Le.normal),W.constant=y<2.97?Math.max(3.2,Le.constant):fs,ut.visible=ft.visible=Kt.visible=!0,ae.visible=yt.visible=Pt.visible=ce.visible=ht.visible=!1,kt.forEach(tn=>{tn.material.opacity=_i*.8}),Jt.visible=!1,nf.forEach(([tn])=>{tn.style.opacity=0})}else Le.normal.set(0,-1,0),W.normal.x=W.normal.z=0;Xs||Is>.01?(Yt.normal.set(1,0,0),Yt.constant=-fs):(Yt.normal.set(0,-1,0),Yt.constant=Ns*9.6),ke.material.opacity*=Xs?Ie(y,[[3.7,0],[3.95,1]]):1,Y.material.opacity*=Xs?0:L?1:Ie(y,[[3.96,0],[4.15,1]]),E.material.opacity=Math.max(Is,$n,Un*.55),E.visible=E.material.opacity>.01,it.material.opacity=B.material.opacity=Un,it.visible=B.visible=Un>.01,it.position.y=(1-Un)*1.6,M.material.opacity=Ar,M.visible=Ar>.01,M.bend(fe?fe.flex:Ie(y,[[12,0],[12.4,1]])),M.material.color.set(fe?.past?tl:jn),fe?.caption&&Ja.textContent!==fe.caption&&(Ja.textContent=fe.caption,Ja.wide=void 0);let Ba=fe?+(fe.cut>.1&&fe.cut<.9):be((y-3.12)*12)*be((3.66-y)*12);ws(Ym,-2.4,10,0,Ba),ws(sf,2.4,10,0,fe||y<4.2?Ba:$n*be(Ns*4-3)),ws(rf,0,13,0,Un),ws(Ja,0,10,0,fe?fe.ahead:Ar);for(let _i of[sf,rf,Ja])_i.className="live";let $s=(_i,tn)=>qs(H,_i,tn,.28)*mt,wr=$s(5.72,6.78);ve.visible=wr>.01,ve.position.set(.452+(1-wr)*.9,1.62+(1-wr)*.5,.02+(1-wr)*1.6),ve.rotation.set(0,(1-wr)*-1,(1-wr)*.5);let Za=Ie(H,[[6,0],[6.22,1],[6.5,1],[6.62,0]]);he(Ai,[.61,1.62,.02],[2.9,1.62,.02],Za),ti.visible=Za>.98,Ve.material.opacity=Za,Ve.visible=Za>.01,ws(t0,1.75,1.76,.02,be(Za*6-5));let xl=$s(6.72,7.8),g0=Ie(H,[[6.9,.05],[7.35,1],[7.7,.35]]);je.visible=xl>.01,je.position.set(-.1+(1-xl)*-1.2,dn(2.2,1.12,g0),Be/2+(1-xl)*1.3),je.rotation.y=(1-xl)*.9,kn.material.opacity=pi*.9,kn.visible=pi>.01,Pe.material.opacity=pi*(.55+.45*Math.cos(H*60)),Pe.scale.setScalar(.9+.1*Math.sin(H*60));let Ys=$s(7.72,8.8);le.visible=Ys>.01;let Cr=be((H-7.98)/.52)*9,_l=be(Math.floor(Cr),0,8),ou=Cr>=9?1:Cr%1,lu=Math.sin(Math.PI*be(ou*1.4)),yl=K.children[_l].position,Mf=K.children[Math.min(8,_l+1)].position,xf=Di(be((ou-.72)/.28));le.position.set(dn(yl.x,Mf.x,xf)+(1-Ys)*.8,dn(yl.y,Mf.y,xf)-(1-Ys)*.3,Be/2+.004+(1-Ys)*1.2-0),le.rotation.y=(1-Ys)*.7,k.position.z=0,le.children[0].position.z=.075-lu*.045,le.children[1].position.z=.21-lu*.045,et.position.z=.17+_l%3*.012-lu*.045;let El=be(ou*1.6-.55);U.visible=Ys>.95&&Cr>0&&Cr<9&&El>0&&El<1,U.position.set(yl.x,yl.y,Be/2+.004),U.scale.setScalar(.02+El*.13),U.material.opacity=(1-El)*.9,K.visible=H>7.6&&H<8.95,wt.opacity=Ys,K.children.forEach((_i,tn)=>_i.scale.setScalar(tn<=_l&&Cr>tn+.3?1.35:.6));let cu=$s(8.62,9.85);Ht.visible=cu>.01,Ht.position.set(At+(1-cu)*2.5,0,zt+(1-cu)*1.5);let S0=Ie(H,[[9.02,-.42],[9.2,-.42],[9.42,.42]]);ee.rotation.y=Math.atan2(-At,-zt),xe.rotation.x=S0*-1,he(wi,[At,Wt+.02,zt],[0,.06,Be/2],Ie(H,[[8.95,0],[9.1,1],[9.6,1],[9.75,0]])*mt),he(yr,[At,Wt+.02,zt],[0,2.95,Be/2],Ie(H,[[9.18,0],[9.36,1],[9.6,1],[9.75,0]])*mt),ln.material.opacity=Ie(H,[[9.3,0],[9.42,1],[9.6,1],[9.75,0]]),ln.visible=ln.material.opacity*mt>.01,gi.material.opacity=ln.material.opacity*mt,gi.visible=gi.material.opacity>.01;let _f=L?Ie(J,[[6.4,0],[8.8,1]]):0;Ue.constant=Math.min(_f*9.4,On+.12),Rn.material.opacity=(L?1-Ie(J,[[9.9,0],[10.7,1]]):0)*mt,Rn.visible=_f>0&&Rn.material.opacity>.01;let hu=Ie(H,[[10.35,0],[11,1]])*mt;ks.visible=hu>0,ks.material.opacity=.55*hu,Wm.forEach(({m:_i,end:tn,n:uu},du)=>{let fu=be(Ie(H,[[10.85,0],[11.4,1]])*2.2-du*.13)*(1-Ie(H,[[11.6,0],[11.85,1]]))*(rt>.02?0:1);_i.visible=fu>0,_i.geometry.setDrawRange(0,Math.floor(uu*fu/18)*18),tn.visible=fu>.97});let M0=L?1-Ie(J,[[12.6,0],[14,1]]):1-Ie(H,[[11.7,0],[12.14,1]]);Kh(hu,M0,L?0:Ie(H,[[12.12,0],[12.34,1]]),L?J>12.4&&J<17.3:H>11.55),n.render(t,i)}function cf(y){let[J,L]=y,V=J[0]-L[0],H=J[2]-L[2],rt=Math.cos(fe.turn),lt=Math.sin(fe.turn),mt=fe.name==="building"?[-3.9,0,-4,3.9,dn(10.3,14.2,Math.min(1,fe.load*4)),.3]:y[2];return[[L[0]+V*rt+H*lt,J[1],L[2]+H*rt-V*lt],L,mt,...y.slice(3)]}if(Ia){fe={name:"",turn:0,cut:1,flex:0,show:0,load:0,ahead:0,past:!1,caption:""};let y=!1,J=!1,L=()=>{if(y=!1,!J)return;if(fe.name==="building")return $h(5.36,0);let lt=5.36,mt=Kn.beats(fe.name);za(lt,!1,1,...cf(mt.map(Rt=>Uh(8.2,Rt))),0),ks.visible=!1,Kh(0,0,0,!1),Kn.draw(fe.name,lt,0,1,0,{split:fe.cut<1?fe.cut*2-1:9,meet:+(fe.cut<1),what:fe.load,flex:fe.flex,show:fe.show,ahead:fe.ahead,past:fe.past,caption:fe.caption}),n.render(t,i)},V=()=>{y||(y=!0,requestAnimationFrame(L))},H=()=>{Fe.w=Qn.clientWidth,Fe.h=Qn.clientHeight,Fe.w&&(n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setSize(Fe.w,Fe.h,!1),P.forEach(lt=>lt.resolution.set(Fe.w,Fe.h)),Rr=Array(18).fill([14,14,Fe.w-14,Fe.h-16]),V())},rt=lt=>{let mt=lt.name&&lt.name!==fe.name;Object.assign(fe,lt),mt&&([...el.children].forEach(Rt=>{Rt.style.opacity=0}),Kn.hide(),O.visible=fe.name==="building",fe.name!=="building"&&Kn.make(fe.name),P.forEach(Rt=>Rt.resolution.set(Fe.w,Fe.h))),V()};return new ResizeObserver(H).observe(Qn),H(),document.fonts?.ready.then(()=>{for(let lt of el.children)lt.wide=void 0;V()}),Promise.race([Promise.all(o),new Promise(lt=>setTimeout(lt,4e3))]).then(()=>{J=!0,Qn.classList.add("ready"),V()}),{show:rt,turn:lt=>{fe.turn+=lt,V()}}}let Yh=[],gl=0,tu=()=>{for(let y=qn.length-1;y>=0;y--){let J=qn[y].getBoundingClientRect();if(J.top<=1){let L=y-1+be(-J.top/J.height);return bi.matches?Math.min(gl,Math.round(L))+(L<-.5?0:.36):Math.min(L,gl+.4)}}return-1},eu=()=>Yh.forEach((y,J)=>{let L=y.getBoundingClientRect(),V=Math.abs(L.top)/Fe.h;if(V<1.1){let H=be(1-(V-.04)/.34);y.style.opacity=H,y.style.visibility=H<.02?"hidden":"visible"}});function Ha(){Fe.w=Qn.clientWidth,Fe.h=Qn.clientHeight,n.setPixelRatio(Math.min(devicePixelRatio,Fe.w<820?1.5:2)*iu),n.setSize(Fe.w,Fe.h,!1);for(let y of el.children)y.wide=void 0;P.forEach(y=>y.resolution.set(Fe.w,Fe.h)),h0(),Bi=tu(),eu(),Cs=!0}let iu=1,Pr=0,hf=null,uf=new URLSearchParams(location.search),Tr=uf.get("t"),br=uf.get("sec"),Zi=br!==null?+br:bi.matches?dl[0]:0,nu=br!==null,df=()=>{hf&&([...el.children].forEach(y=>{y.style.opacity=0}),Zi=bi.matches?dl[0]:0),hf=on,Yh=qn.map(y=>y.querySelector(".words")),gl=qn.length-2,O.visible=on==="building",Kn.hide(),on!=="building"&&Kn.make(on),Ha(),Xi=Bi,Xn=0,Da()};if(Tr!==null){let y=be(Math.floor(+Tr)+1,0,gl+1);scrollTo(0,qn[y].offsetTop+(+Tr+1-y)*qn[y].offsetHeight)}let ff=[...document.querySelectorAll(".phases button")],Sl=document.querySelector(".pause"),Da=()=>{let y=Zi>=17.3?0:Zi>=Oa[2]?2:Zi>=Oa[1]?1:0;ff.forEach((J,L)=>{J.getAttribute("aria-pressed")==="true"!=(L===y)&&J.setAttribute("aria-pressed",L===y),J.style.setProperty("--p",L===y&&Zi<17.3?be((Zi-Oa[L])/([5.6,10.8,16][L]-Oa[L])).toFixed(3):0)})},su=y=>{nu=y,Sl.textContent=y?"Play animation":"Pause animation"};ff.forEach((y,J)=>y.addEventListener("click",()=>Gm(()=>{Zi=bi.matches?dl[J]:Oa[J]+(J?.2:0),bi.matches||su(!1),Da(),Cs=!0}))),Sl.addEventListener("click",()=>su(!nu)),Sl.hidden=bi.matches,addEventListener("scroll",()=>{let y=tu();Math.abs(y-Bi)>.9&&(Xi=y,Xn=0),Bi=y,eu(),Cs=!0},{passive:!0}),addEventListener("resize",Ha),bi.addEventListener("change",()=>{Sl.hidden=bi.matches,bi.matches&&(Zi=dl[0]),Ha()}),matchMedia("(hover: hover) and (pointer: fine)").matches&&addEventListener("pointermove",y=>{cn.tx=y.clientX/Fe.w*2-1,cn.ty=1-y.clientY/Fe.h*2},{passive:!0});let ru=performance.now(),pf=!1,Ml=!1;df();let p0=document.querySelector(".ground");n.setAnimationLoop(y=>{let J=(y-ru)/1e3,L=Math.min(.05,J);if(ru=y,!pf||p0.getBoundingClientRect().top<0)return;if(bi.matches||Tr!==null)Xi!==Bi&&(Cs=!0),Xi=Bi,Xn=0;else{let mt=Ml?5.5:11;for(let Rt=0;Rt<4;Rt++){let ie=L/4;Xn+=(mt*mt*(Bi-Xi)-2*mt*Xn)*ie,Xi+=Xn*ie}Math.abs(Bi-Xi)<2e-4&&Math.abs(Xn)<.002&&(Xi=Bi,Xn=0,Ml=!1)}let V=Xi<-.64&&!bi.matches;Xi>.4&&Zi&&br===null&&!bi.matches&&(Zi=0,Da());let H=!1;V&&!nu&&!wa&&(Zi+=L,H=!0,Zi>=16&&(Zi=16,Ca(sl?on:_r[(_r.findIndex(mt=>mt[0]===on)+1)%_r.length][0]))),H?(Da(),Xh+=L):Math.abs(Bi-Xi)>.001&&(Xh+=L);let rt=1-Math.exp(-L*3),lt=!1;if(bi.matches||(lt=Math.abs(cn.tx-cn.x)+Math.abs(cn.ty-cn.y)>.002,lt&&(cn.x+=(cn.tx-cn.x)*rt,cn.y+=(cn.ty-cn.y)*rt)),!Cs&&!H&&!lt&&Xi===Bi&&Xn===0){Pr=0;return}Cs=!1,Qn.at=[Xi,Zi],$h(Xi,Zi),Pr=J>.024&&J<.2?Pr+1:Math.max(0,Pr-.5),Pr>24&&iu>.55&&Tr===null&&(iu-=.15,Pr=0,Ha())});let mf=[[-1,2.6],[-1,8.8],[-1,14.4],[.1,0],[1,0],[2.4,0],[6.3,0],[7.3,0],[9.9,0]],gf=()=>{let y=_r.map(J=>J[0]).find(J=>J!=="building"&&!Sf.has(J));y&&(Sf.add(y),Kn.make(y),n.compileAsync(t,i).then(()=>setTimeout(gf,400)))},Sf=new Set([on]),m0=()=>{pf=!0,Cs=!0,ru=performance.now(),Qn.classList.toggle("at-once",Tr!==null||br!==null),Qn.classList.add("ready"),setTimeout(gf,1500)},au=()=>{if(!mf.length)return m0();$h(...mf.shift()),requestAnimationFrame(au)};return Promise.race([Promise.all([n.compileAsync(t,i),...o]),new Promise(y=>setTimeout(y,4e3))]).then(au,au),document.fonts?.ready.then(Ha),{stage:df,jump:y=>{Bi=tu(),Xn=0,eu(),Cs=!0,Ml=!!y&&Bi>0&&!bi.matches,Xi=Ml?Bi-.4:Bi,Bi<-.64&&!bi.matches&&br===null&&(Zi=0,su(!1),Da())}}}var bs=document.documentElement,Vm=[...document.querySelectorAll("[data-pick]")],il=document.querySelector(".every"),kd=new URLSearchParams(location.search).get("example"),Wd=n=>_r.some(t=>t[0]===n),Zm=()=>{try{return localStorage.getItem("keystone-structure")}catch{return null}},on=Wd(kd)?kd:Wd(Zm())?Zm():"bridge",sl=Wd(kd),wa=!1,nl=null;function Kd(n){let t=qn.findIndex((s,r)=>r&&s.getBoundingClientRect().top<=1&&s.getBoundingClientRect().bottom>1),e=t>0?qn[t]:null,i=e?-e.getBoundingClientRect().top/e.offsetHeight:0;on=n,bs.dataset.example=n;for(let s of document.querySelectorAll(".story")){s.hidden=s.dataset.example!==n;for(let r of s.querySelectorAll("[data-part]"))s.hidden?r.removeAttribute("id"):r.id=r.dataset.part}if(qn=[...document.querySelectorAll(".beat")].filter(s=>!s.closest("[hidden]")),document.querySelectorAll(".phases span").forEach((s,r)=>{s.textContent=zm[n][r]}),Vm.forEach(s=>s.setAttribute("aria-pressed",s.dataset.pick===n)),il.hidden=!sl||bi.matches,e){let s=e.dataset.part,r=qn.find(a=>a.dataset.part===s)??qn.find(a=>a.dataset.part==="record");scrollTo(0,r.offsetTop+i*r.offsetHeight)}}function Ca(n){if(wa){Ca.next=n;return}if(il.hidden=!sl||bi.matches,!nl)return Kd(n);Gm(()=>{Kd(n),nl.stage()})}function Gm(n){wa||(wa=!0,bs.classList.add("changing"),setTimeout(()=>{n(),requestAnimationFrame(()=>{bs.classList.remove("changing"),wa=!1;let t=Ca.next;Ca.next=null,t&&t!==on&&Ca(t)})},bi.matches?0:380))}var Aa=n=>history.replaceState({y:n},""),Xd=n=>{bs.classList.add("cut"),nl?.jump(n),requestAnimationFrame(()=>requestAnimationFrame(()=>bs.classList.remove("cut")))},qy=n=>{let t=document.getElementById(n);t&&(Aa(scrollY),history.pushState({y:t.offsetTop},"","#"+n),scrollTo(0,t.offsetTop),Xd(!0),t.tabIndex=-1,t.focus({preventScroll:!0}))};Ia||(history.scrollRestoration="manual",addEventListener("pagehide",()=>Aa(scrollY)),document.addEventListener("click",n=>{let t=n.target.closest?.('a[href*="#"]');if(!t||t.pathname!==location.pathname||n.metaKey||n.ctrlKey||t.classList.contains("skip"))return;n.preventDefault();let e=t.closest("details");e&&(e.open=!1),qy(t.hash.slice(1))}),addEventListener("scroll",()=>{clearTimeout(Aa.t),Aa.t=setTimeout(()=>Aa(scrollY),160)},{passive:!0}),addEventListener("keydown",n=>{n.key!=="Home"&&n.key!=="End"||n.metaKey||n.ctrlKey||n.altKey||n.shiftKey||/INPUT|TEXTAREA|SELECT/.test(n.target.tagName)||(n.preventDefault(),scrollTo(0,n.key==="Home"?0:bs.scrollHeight),Xd(!1))}),addEventListener("popstate",n=>{clearTimeout(Aa.t),scrollTo(0,n.state?.y??document.getElementById(location.hash.slice(1)||"top")?.offsetTop??0),Xd(!1)}));Vm.forEach(n=>n.addEventListener("click",()=>{sl=!0;try{localStorage.setItem("keystone-structure",n.dataset.pick)}catch{}n.dataset.pick===on&&!wa?il.hidden=bi.matches:Ca(n.dataset.pick)}));il?.addEventListener("click",()=>{sl=!1,il.hidden=!0,document.querySelector(".pause").focus()});Ia||Kd(on);if(!Ia){let n=document.getElementById(location.hash.slice(1)),t=history.state?.y;t!=null?scrollTo(0,t):n&&scrollTo(0,n.offsetTop)}try{nl=Qy(),Ia&&(window.keystoneTwin=nl,dispatchEvent(new Event("keystone-twin")))}catch(n){console.warn("3D is not available, showing a still instead.",n),bs.classList.add("still")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
