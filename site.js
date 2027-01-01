(()=>{var kp=0,Cd=1,Wp=2;var vr=1,Kp=2,wa=3,tr=0,zi=1,pi=2,Rr=0,Ca=1,Id=2,Nd=3,Ld=4,Xp=5;var Pr=100,$p=101,Yp=102,tm=103,em=104,im=200,nm=201,sm=202,rm=203,Jd=204,Od=205,am=206,om=207,lm=208,cm=209,hm=210,um=211,dm=212,fm=213,pm=214,wc=0,Cc=1,Ic=2,ha=3,Nc=4,Lc=5,Jc=6,Oc=7,oh=0,mm=1,gm=2,Ln=0,Ud=1,Fd=2,zd=3,Hd=4,Dd=5,Bd=6,Zd=7;var Vd=300,Ns=301,er=302,il=303,nl=304,Sr=1e3,ns=1001,ua=1002,hi=1003,lh=1004;var Gd=1005;var nn=1006,Sm=1007;var Tr=1008;var dn=1009,jd=1010,Qd=1011,Ia=1012,ch=1013,Gn=1014,rn=1015,jn=1016,hh=1017,uh=1018,br=1020,qd=35902,kd=35899,Wd=1021,Kd=1022,Qn=1023,rs=1026,hs=1027,dh=1028,fh=1029,ir=1030,ph=1031;var mh=1033,sl=33776,rl=33777,al=33778,ol=33779,gh=35840,Sh=35841,Mh=35842,xh=35843,_h=36196,yh=37492,Eh=37496,vh=37488,Rh=37489,ll=37490,Ph=37491,Th=37808,bh=37809,Ah=37810,wh=37811,Ch=37812,Ih=37813,Nh=37814,Lh=37815,Jh=37816,Oh=37817,Uh=37818,Fh=37819,zh=37820,Hh=37821,Dh=36492,Bh=36494,Zh=36495,Vh=36283,Gh=36284,cl=36285,jh=36286;var vo=2300,Uc=2301,Tc=2302,xd=2303,_d=2400,yd=2401,Ed=2402;var Mm=3200;var hl=0,xm=1,Ls="",Ri="srgb",Ro="srgb-linear",Po="linear",je="srgb";var bc=7680;var _m=519,ym=512,Em=513,vm=514,Xd=515,Rm=516,Pm=517,$d=518,Yd=519,tf=35044;var ef="300 es",An=2e3,da=2001;function xg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var _g={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_g.Float16Array=Float16Array);function yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tm(){let n=fa("canvas");return n.style.display="block",n}var op={},pa=null;function To(...n){let t="THREE."+n.shift();pa?pa("log",t,...n):console.log(t,...n)}function bm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function re(...n){n=bm(n);let t="THREE."+n.shift();if(pa)pa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function se(...n){n=bm(n);let t="THREE."+n.shift();if(pa)pa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ss(...n){let t=n.join(" ");t in op||(op[t]=!0,re(...n))}function Am(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var wm={[wc]:wc,[Ic]:Jc,[Nc]:Nc,[ha]:Lc,[Cc]:Cc,[Jc]:Ic,[Oc]:Oc,[Lc]:ha},as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lp=1234567,xo=Math.PI/180,ma=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qi[n&255]+Qi[n>>8&255]+Qi[n>>16&255]+Qi[n>>24&255]+"-"+Qi[t&255]+Qi[t>>8&255]+"-"+Qi[t>>16&15|64]+Qi[t>>24&255]+"-"+Qi[e&63|128]+Qi[e>>8&255]+"-"+Qi[e>>16&255]+Qi[e>>24&255]+Qi[i&255]+Qi[i>>8&255]+Qi[i>>16&255]+Qi[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function nf(n,t){return(n%t+t)%t}function Eg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vg(n,t,e){return n!==t?(e-n)/(t-n):0}function _o(n,t,e){return(1-e)*n+e*t}function Rg(n,t,e,i){return _o(n,t,1-Math.exp(-e*i))}function Pg(n,t=1){return t-Math.abs(nf(n,t*2)-t)}function Tg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function bg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ag(n,t){return n+Math.floor(Math.random()*(t-n+1))}function wg(n,t){return n+Math.random()*(t-n)}function Cg(n){return n*(.5-Math.random())}function Ig(n){n!==void 0&&(lp=n);let t=lp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ng(n){return n*xo}function Lg(n){return n*ma}function Jg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Og(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ul(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ug(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function rf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var qh={DEG2RAD:xo,RAD2DEG:ma,generateUUID:Js,clamp:de,euclideanModulo:nf,mapLinear:Eg,inverseLerp:vg,lerp:_o,damp:Rg,pingpong:Pg,smoothstep:Tg,smootherstep:bg,randInt:Ag,randFloat:wg,randFloatSpread:Cg,seededRandom:Ig,degToRad:Ng,radToDeg:Lg,isPowerOfTwo:Jg,ceilPowerOfTwo:Og,floorPowerOfTwo:ul,setQuaternionFromProperEuler:Ug,normalize:rf,denormalize:sf},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qu.copy(this).projectOnVector(t),this.sub(Qu)}reflect(t){return this.sub(Qu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qu=new N,cp=new Mn,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],v=s[1],A=s[4],R=s[7],b=s[2],T=s[5],S=s[8];return r[0]=a*_+o*v+l*b,r[3]=a*p+o*A+l*T,r[6]=a*m+o*R+l*S,r[1]=c*_+h*v+u*b,r[4]=c*p+h*A+u*T,r[7]=c*m+h*R+u*S,r[2]=d*_+f*v+g*b,r[5]=d*p+f*A+g*T,r[8]=d*m+f*R+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qu=new fe,hp=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),up=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){let n={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ro]:{primaries:t,whitePoint:i,transfer:Po,toXYZ:hp,fromXYZ:up,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:t,whitePoint:i,transfer:je,toXYZ:hp,fromXYZ:up,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),n}var Ae=Fg();function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zr,Fc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zr===void 0&&(Zr=fa("canvas")),Zr.width=t.width,Zr.height=t.height;let s=Zr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Zr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=As(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(As(e[i]/255)*255):e[i]=As(e[i]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zg=0,ga=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ku(s[a].image)):r.push(ku(s[a]))}else r=ku(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var Hg=0,Wu=new N,Wi=class n extends as{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ns,s=ns,r=nn,a=Tr,o=Qn,l=dn,c=n.DEFAULT_ANISOTROPY,h=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Js(),this.name="",this.source=new ga(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wi.DEFAULT_IMAGE=null;Wi.DEFAULT_MAPPING=Vd;Wi.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,R=(f+1)/2,b=(m+1)/2,T=(h+d)/4,S=(u+_)/4,P=(g+p)/4;return A>R&&A>b?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=S/i):R>b?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=T/s,r=P/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=S/r,s=P/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends as{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Wi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ga(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends zc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},bo=class extends Wi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends Wi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ce=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,_,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),a=1/Vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dg,t,Bg)}lookAt(t,e,i){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Zs.crossVectors(i,gn),Zs.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Zs.crossVectors(i,gn)),Zs.normalize(),kl.crossVectors(gn,Zs),s[0]=Zs.x,s[4]=kl.x,s[8]=gn.x,s[1]=Zs.y,s[5]=kl.y,s[9]=gn.y,s[2]=Zs.z,s[6]=kl.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],v=i[3],A=i[7],R=i[11],b=i[15],T=s[0],S=s[4],P=s[8],O=s[12],L=s[1],B=s[5],$=s[9],F=s[13],j=s[2],W=s[6],it=s[10],K=s[14],at=s[3],Y=s[7],ut=s[11],Pt=s[15];return r[0]=a*T+o*L+l*j+c*at,r[4]=a*S+o*B+l*W+c*Y,r[8]=a*P+o*$+l*it+c*ut,r[12]=a*O+o*F+l*K+c*Pt,r[1]=h*T+u*L+d*j+f*at,r[5]=h*S+u*B+d*W+f*Y,r[9]=h*P+u*$+d*it+f*ut,r[13]=h*O+u*F+d*K+f*Pt,r[2]=g*T+_*L+p*j+m*at,r[6]=g*S+_*B+p*W+m*Y,r[10]=g*P+_*$+p*it+m*ut,r[14]=g*O+_*F+p*K+m*Pt,r[3]=v*T+A*L+R*j+b*at,r[7]=v*S+A*B+R*W+b*Y,r[11]=v*P+A*$+R*it+b*ut,r[15]=v*O+A*F+R*K+b*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],v=l*f-c*d,A=o*f-c*u,R=o*d-l*u,b=a*f-c*h,T=a*d-l*h,S=a*u-o*h;return e*(_*v-p*A+m*R)-i*(g*v-p*b+m*T)+s*(g*A-_*b+m*S)-r*(g*R-_*T+p*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=e*o-i*a,A=e*l-s*a,R=e*c-r*a,b=i*l-s*o,T=i*c-r*o,S=s*c-r*l,P=h*_-u*g,O=h*p-d*g,L=h*m-f*g,B=u*p-d*_,$=u*m-f*_,F=d*m-f*p,j=v*F-A*$+R*B+b*L-T*O+S*P;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/j;return t[0]=(o*F-l*$+c*B)*W,t[1]=(s*$-i*F-r*B)*W,t[2]=(_*S-p*T+m*b)*W,t[3]=(d*T-u*S-f*b)*W,t[4]=(l*L-a*F-c*O)*W,t[5]=(e*F-s*L+r*O)*W,t[6]=(p*R-g*S-m*A)*W,t[7]=(h*S-d*R+f*A)*W,t[8]=(a*$-o*L+c*P)*W,t[9]=(i*L-e*$-r*P)*W,t[10]=(g*T-_*R+m*v)*W,t[11]=(u*R-h*T-f*v)*W,t[12]=(o*O-a*B-l*P)*W,t[13]=(e*B-i*O+s*P)*W,t[14]=(_*A-g*b-p*v)*W,t[15]=(h*b-u*A+d*v)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,p=a*u,m=o*u,v=l*c,A=l*h,R=l*u,b=i.x,T=i.y,S=i.z;return s[0]=(1-(_+m))*b,s[1]=(f+R)*b,s[2]=(g-A)*b,s[3]=0,s[4]=(f-R)*T,s[5]=(1-(d+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+A)*S,s[9]=(p-v)*S,s[10]=(1-(d+_))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let c=1/a,h=1/o,u=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=An,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===An)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===da)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=An,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===An)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===da)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Vr=new N,Dn=new Ce,Dg=new N(0,0,0),Bg=new N(1,1,1),Zs=new N,kl=new N,gn=new N,dp=new Ce,fp=new Mn,os=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fp.setFromEuler(this),this.setFromQuaternion(fp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zg=0,pp=new N,Gr=new Mn,vs=new Ce,Wl=new N,lo=new N,Vg=new N,Gg=new Mn,mp=new N(1,0,0),gp=new N(0,1,0),Sp=new N(0,0,1),Mp={type:"added"},jg={type:"removed"},jr={type:"childadded",child:null},Ku={type:"childremoved",child:null},Xu=!0,$u=!0,Fi=class n extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new os,i=new Mn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new fe}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Xu,this.matrixWorldAutoUpdate=$u,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gr.setFromAxisAngle(t,e),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(t,e){return Gr.setFromAxisAngle(t,e),this.quaternion.premultiply(Gr),this}rotateX(t){return this.rotateOnAxis(mp,t)}rotateY(t){return this.rotateOnAxis(gp,t)}rotateZ(t){return this.rotateOnAxis(Sp,t)}translateOnAxis(t,e){return pp.copy(t).applyQuaternion(this.quaternion),this.position.add(pp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mp,t)}translateY(t){return this.translateOnAxis(gp,t)}translateZ(t){return this.translateOnAxis(Sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wl.copy(t):Wl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(lo,Wl,this.up):vs.lookAt(Wl,lo,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(vs),this.quaternion.premultiply(Gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mp),jr.child=t,this.dispatchEvent(jr),jr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jg),Ku.child=t,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mp),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,Vg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Gg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$u}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$u=t}};Fi.DEFAULT_UP=new N(0,1,0);var we=class extends Fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new we;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Yu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=nf(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yu(a,r,t+1/3),this.g=Yu(a,r,t),this.b=Yu(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ri){function i(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ri){let i=Cm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}copyLinearToSRGB(t){return this.r=ca(t.r),this.g=ca(t.g),this.b=ca(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ri){return Ae.workingToColorSpace(qi.copy(this),t),Math.round(de(qi.r*255,0,255))*65536+Math.round(de(qi.g*255,0,255))*256+Math.round(de(qi.b*255,0,255))}getHexString(t=Ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(qi.copy(this),e);let i=qi.r,s=qi.g,r=qi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(qi.copy(this),e),t.r=qi.r,t.g=qi.g,t.b=qi.b,t}getStyle(t=Ri){Ae.workingToColorSpace(qi.copy(this),t);let e=qi.r,i=qi.g,s=qi.b;return t!==Ri?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(ur),Bn.s===0&&(Bn.h=ur.h),ur.s===0&&(ur.h=Bn.h);let i=_o(Bn.h,ur.h,e),s=_o(Bn.s,ur.s,e),r=_o(Bn.l,ur.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qi=new he;he.NAMES=Cm;var wo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mr=class extends Fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new N,Rs=new N,td=new N,Ps=new N,Qr=new N,qr=new N,xp=new N,ed=new N,id=new N,nd=new N,sd=new Ue,rd=new Ue,ad=new Ue,Ma=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),Rs.subVectors(i,e),td.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Rs),l=Zn.dot(td),c=Rs.dot(Rs),h=Rs.dot(td),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ps.x),l.addScaledVector(a,Ps.y),l.addScaledVector(o,Ps.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return sd.setScalar(0),rd.setScalar(0),ad.setScalar(0),sd.fromBufferAttribute(t,e),rd.fromBufferAttribute(t,i),ad.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sd,r.x),a.addScaledVector(rd,r.y),a.addScaledVector(ad,r.z),a}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),Rs.subVectors(t,e),Zn.cross(Rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),Zn.cross(Rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Qr.subVectors(s,i),qr.subVectors(r,i),ed.subVectors(t,i);let l=Qr.dot(ed),c=qr.dot(ed);if(l<=0&&c<=0)return e.copy(i);id.subVectors(t,s);let h=Qr.dot(id),u=qr.dot(id);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Qr,a);nd.subVectors(t,r);let f=Qr.dot(nd),g=qr.dot(nd);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(qr,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return xp.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(xp,o);let m=1/(p+_+d);return a=_*m,o=d*m,e.copy(i).addScaledVector(Qr,a).addScaledVector(qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kl.copy(i.boundingBox)),Kl.applyMatrix4(t.matrixWorld),this.union(Kl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(co),Xl.subVectors(this.max,co),kr.subVectors(t.a,co),Wr.subVectors(t.b,co),Kr.subVectors(t.c,co),!od(qg,kr,Wr,Kr,Xl)))return!1;Vs.subVectors(Wr,kr),Gs.subVectors(Kr,Wr),dr.subVectors(kr,Kr);let e=[0,-Vs.z,Vs.y,0,-Gs.z,Gs.y,0,-dr.z,dr.y,Vs.z,0,-Vs.x,Gs.z,0,-Gs.x,dr.z,0,-dr.x,-Vs.y,Vs.x,0,-Gs.y,Gs.x,0,-dr.y,dr.x,0];return od(e,kr,Wr,Kr,Xl)?($l.crossVectors(Vs,Gs),e=[$l.x,$l.y,$l.z],od(e,kr,Wr,Kr,Xl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new N,new N,new N,new N,new N,new N,new N,new N],Vn=new N,Kl=new sn,kr=new N,Wr=new N,Kr=new N,Vs=new N,Gs=new N,dr=new N,co=new N,Xl=new N,$l=new N,fr=new N,qg=[1,0,0,0,1,0,0,0,1];function od(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fr.fromArray(n,r);let o=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),l=t.dot(fr),c=e.dot(fr),h=i.dot(fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vi=new N,Yl=new Et,kg=0,Li=class extends as{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tf,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yl.fromBufferAttribute(this,e),Yl.applyMatrix3(t),this.setXY(e,Yl.x,Yl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyMatrix3(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyMatrix4(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyNormalMatrix(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.transformDirection(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rf(t,this.array)}};var xa=class extends Li{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _a=class extends Li{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ee=class extends Li{constructor(t,e,i){super(new Float32Array(t),e,i)}},Wg=new sn,ho=new N,ld=new N,wn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ld.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(ld)),this.expandByPoint(ho.copy(t.center).sub(ld))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kg=0,bn=new Ce,cd=new Fi,Xr=new N,Sn=new sn,uo=new sn,es=new N,tc=new N,ec=new N,ui=class n extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xg(t)?_a:xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,i){return bn.makeTranslation(t,e,i),this.applyMatrix4(bn),this}scale(t,e,i){return bn.makeScale(t,e,i),this.applyMatrix4(bn),this}lookAt(t){return cd.lookAt(t),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(tc.addVectors(this.boundingBox.min,Sn.min),ec.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(tc),this.boundingBox.expandByPoint(ec)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];uo.setFromBufferAttribute(o),this.morphTargetsRelative?(tc.addVectors(Sn.min,uo.min),ec.addVectors(Sn.max,uo.max),Sn.expandByPoint(tc),Sn.expandByPoint(ec)):(Sn.expandByPoint(uo.min),Sn.expandByPoint(uo.max))}Sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)es.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(es));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)es.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(t,c),es.add(Xr)),s=Math.max(s,i.distanceToSquared(es))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Li(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new N,l[O]=new N;let h=new N,u=new N,d=new N,f=new Et,g=new Et,_=new Et,p=new N,m=new N;function v(O,L,B){c[O]=c[L]=c[B]=1,h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,B),f.fromBufferAttribute(r,O),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,B),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let $=1/(g.x*_.y-_.x*g.y);isFinite($)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar($),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar($),o[O].add(p),o[L].add(p),o[B].add(p),l[O].add(m),l[L].add(m),l[B].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,L=A.length;O<L;++O){let B=A[O],$=B.start,F=B.count;for(let j=$,W=Math.min(t.count,$+F);j<W;j+=3)v(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let R=new N,b=new N,T=new N,S=new N;function P(O){T.fromBufferAttribute(s,O),S.copy(T);let L=o[O];R.copy(L),R.sub(T.multiplyScalar(T.dot(L))).normalize(),R.lengthSq()===0&&(Math.abs(S.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(S,R).normalize()),b.crossVectors(S,L);let $=b.dot(l[O])<0?-1:1;a.setXYZW(O,R.x,R.y,R.z,$)}for(let O=0,L=i.count;O<L;++O)c[O]&&P(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Li(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)es.fromBufferAttribute(t,e),es.normalize(),t.setXYZ(e,es.x,es.y,es.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Li(d,h,u)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tf,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function _p(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var en=new N,un=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Qh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){To("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Li(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){To("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rf(t,this.data.array)}},hd=new N,Xg=new N,$g=new fe,si=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hd.subVectors(i,e).cross(Xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$g.getNormalMatrix(t),s=this.coplanarPoint(hd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yg=0,ls=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Ca,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=Od,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bc,this.stencilZFail=bc,this.stencilZPass=bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new si().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ea=class extends ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$r,fo=new N,Yr=new N,ta=new N,ea=new Et,po=new Et,Im=new Ce,ic=new N,mo=new N,nc=new N,yp=new Et,ud=new Et,Ep=new Et,Co=class extends Fi{constructor(t=new Ea){if(super(),this.isSprite=!0,this.type="Sprite",$r===void 0){$r=new ui;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ya(e,5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute("position",new un(i,3,0,!1)),$r.setAttribute("uv",new un(i,2,3,!1))}this.geometry=$r,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Im.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-ta.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;sc(ic.set(-.5,-.5,0),ta,a,Yr,s,r),sc(mo.set(.5,-.5,0),ta,a,Yr,s,r),sc(nc.set(.5,.5,0),ta,a,Yr,s,r),yp.set(0,0),ud.set(1,0),Ep.set(1,1);let o=t.ray.intersectTriangle(ic,mo,nc,!1,fo);if(o===null&&(sc(mo.set(-.5,.5,0),ta,a,Yr,s,r),ud.set(0,1),o=t.ray.intersectTriangle(ic,nc,mo,!1,fo),o===null))return;let l=t.ray.origin.distanceTo(fo);l<t.near||l>t.far||e.push({distance:l,point:fo.clone(),uv:Ma.getInterpolation(fo,ic,mo,nc,yp,ud,Ep,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function sc(n,t,e,i,s,r){ea.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(po.x=r*ea.x-s*ea.y,po.y=s*ea.x+r*ea.y):po.copy(ea),n.copy(t),n.x+=po.x,n.y+=po.y,n.applyMatrix4(Im)}var bs=new N,dd=new N,rc=new N,ac=new N,Dc=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dd.copy(t).add(e).multiplyScalar(.5),rc.copy(e).sub(t).normalize(),ac.copy(this.origin).sub(dd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(rc),o=ac.dot(this.direction),l=-ac.dot(rc),c=ac.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dd).addScaledVector(rc,d),f}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);let i=bs.dot(this.direction),s=bs.dot(bs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,A=i.z-a.z,R=Math.abs(l),b=Math.abs(c),T=Math.abs(h),S,P,O,L,B,$,F,j,W,it,K,at;if(R>=b&&R>=T?(O=l,$=u,W=g,at=m,l>=0?(S=c,P=h,L=d,B=f,F=_,j=p,it=v,K=A):(S=h,P=c,L=f,B=d,F=p,j=_,it=A,K=v)):b>=T?(O=c,$=d,W=_,at=v,c>=0?(S=h,P=l,L=f,B=u,F=p,j=g,it=A,K=m):(S=l,P=h,L=u,B=f,F=g,j=p,it=m,K=A)):(O=h,$=f,W=p,at=A,h>=0?(S=l,P=c,L=u,B=d,F=g,j=_,it=m,K=v):(S=c,P=l,L=d,B=u,F=_,j=g,it=v,K=m)),O===0)return null;let Y=S/O,ut=P/O,Pt=1/O,Tt=L-Y*$,zt=B-ut*$,ct=F-Y*W,Ct=j-ut*W,Ht=it-Y*at,Gt=K-ut*at,dt=Ht*Ct-Gt*ct,Bt=Tt*Gt-zt*Ht,Fe=ct*zt-Ct*Tt;if(s){if(dt<0||Bt<0||Fe<0)return null}else if((dt<0||Bt<0||Fe<0)&&(dt>0||Bt>0||Fe>0))return null;let kt=dt+Bt+Fe;if(kt===0)return null;let ce=Pt*(dt*$+Bt*W+Fe*at);return(kt>0?ce<0:ce>0)?null:this.at(ce/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vp=new Ce,pr=new Dc,oc=new wn,Rp=new N,lc=new N,cc=new N,hc=new N,Pp=new N,Tp=new N,bp=new N,uc=new Et,dc=new Et,fc=new Et,fd=new Ue,pc=new Ue,Ap=new N,mc=new N,ri=class extends Fi{constructor(t=new ui,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){pc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(fd.fromBufferAttribute(a[c],e),o?pc.addScaledVector(fd,u):pc.addScaledVector(fd.sub(i),u))}i.add(pc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),pr.copy(t.ray).recast(t.near),!(oc.containsPoint(pr.origin)===!1&&(pr.intersectSphere(oc,Rp)===null||pr.origin.distanceToSquared(Rp)>(t.far-t.near)**2))&&(vp.copy(r).invert(),pr.copy(t.ray).applyMatrix4(vp),!(i.boundingBox!==null&&pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,pr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let R=v,b=A;R<b;R+=3){let T=o.getX(R),S=o.getX(R+1),P=o.getX(R+2);s=gc(this,m,t,i,c,h,u,T,S,P),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),A=o.getX(p+1),R=o.getX(p+2);s=gc(this,a,t,i,c,h,u,v,A,R),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let R=v,b=A;R<b;R+=3){let T=R,S=R+1,P=R+2;s=gc(this,m,t,i,c,h,u,T,S,P),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=p,A=p+1,R=p+2;s=gc(this,a,t,i,c,h,u,v,A,R),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function tS(n,t,e,i,s,r,a,o){let l;if(t.side===zi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===tr,o),l===null)return null;mc.copy(o),mc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(mc);return c<e.near||c>e.far?null:{distance:c,point:mc.clone(),object:n}}function gc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,lc),n.getVertexAttribute("position",l,cc),n.getVertexAttribute("position",c,hc);let h=tS(n,t,e,i,lc,cc,hc,Ap);if(h){let u=new N;Ma.getBarycoord(Ap,lc,cc,hc,u),s&&(n.getVertexAttribute("uv",o,uc),n.getVertexAttribute("uv",l,dc),n.getVertexAttribute("uv",c,fc),h.uv=new Et().addScaledVector(uc,u.x).addScaledVector(dc,u.y).addScaledVector(fc,u.z)),r&&(n.getVertexAttribute("uv1",o,uc),n.getVertexAttribute("uv1",l,dc),n.getVertexAttribute("uv1",c,fc),h.uv1=new Et().addScaledVector(uc,u.x).addScaledVector(dc,u.y).addScaledVector(fc,u.z)),a&&(n.getVertexAttribute("normal",o,Pp),n.getVertexAttribute("normal",l,Tp),n.getVertexAttribute("normal",c,bp),h.normal=new N().addScaledVector(Pp,u.x).addScaledVector(Tp,u.y).addScaledVector(bp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Ma.getNormal(lc,cc,hc,d.normal),h.face=d,h.barycoord=u}return h}var Io=class extends Wi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=hi,h=hi,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends Li{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ia=new Ce,wp=new Ce,Sc=[],Cp=new sn,eS=new Ce,go=new ri,So=new wn,No=class extends ri{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,eS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ia),Cp.copy(t.boundingBox).applyMatrix4(ia),this.boundingBox.union(Cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ia),So.copy(t.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ia),wp.multiplyMatrices(i,ia),go.matrixWorld=wp,go.raycast(t,Sc);for(let a=0,o=Sc.length;a<o;a++){let l=Sc[a];l.instanceId=r,l.object=this,e.push(l)}Sc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(s*this.count),s,this.count,dh,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mr=new wn,iS=new Et(.5,.5),Mc=new N,Qs=class{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,a=new si){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=An,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],A=r[13],R=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-g,b-v).normalize(),s[1].setComponents(c+a,f+h,m+g,b+v).normalize(),s[2].setComponents(c+o,f+u,m+_,b+A).normalize(),s[3].setComponents(c-o,f-u,m-_,b-A).normalize(),i)s[4].setComponents(l,d,p,R).normalize(),s[5].setComponents(c-l,f-d,m-p,b-R).normalize();else if(s[4].setComponents(c-l,f-d,m-p,b-R).normalize(),e===An)s[5].setComponents(c+l,f+d,m+p,b+R).normalize();else if(e===da)s[5].setComponents(l,d,p,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){mr.center.set(0,0,0);let e=iS.distanceTo(t.center);return mr.radius=.7071067811865476+e,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Mc.x=s.normal.x>0?t.max.x:t.min.x,Mc.y=s.normal.y>0?t.max.y:t.min.y,Mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ip=new Ce,Bc=class n{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ip.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qs),i[s].setFromProjectionMatrix(Ip,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Lo=class extends Wi{constructor(t=[],e=Ns,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cn=class extends Wi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends Wi{constructor(t,e,i=Gn,s,r,a,o=hi,l=hi,c,h=rs,u=1){if(h!==rs&&h!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ga(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jo=class extends ws{constructor(t,e=Gn,i=Ns,s,r,a=hi,o=hi,l,c=rs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oo=class extends Wi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ti=class n extends ui{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(_,p,m,v,A,R,b,T,S,P,O){let L=R/S,B=b/P,$=R/2,F=b/2,j=T/2,W=S+1,it=P+1,K=0,at=0,Y=new N;for(let ut=0;ut<it;ut++){let Pt=ut*B-F;for(let Tt=0;Tt<W;Tt++){let zt=Tt*L-$;Y[_]=zt*v,Y[p]=Pt*A,Y[m]=j,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[m]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Tt/S),u.push(1-ut/P),K+=1}}for(let ut=0;ut<P;ut++)for(let Pt=0;Pt<S;Pt++){let Tt=d+Pt+W*ut,zt=d+Pt+W*(ut+1),ct=d+(Pt+1)+W*(ut+1),Ct=d+(Pt+1)+W*ut;l.push(Tt,zt,Ct),l.push(zt,ct,Ct),at+=6}o.addGroup(f,at,O),f+=at,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qs=class n extends ui{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ji=class n extends ui{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=i/2,m=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(f,2));function v(){let R=new N,b=new N,T=0,S=(e-t)/i;for(let P=0;P<=r;P++){let O=[],L=P/r,B=L*(e-t)+t;for(let $=0;$<=s;$++){let F=$/s,j=F*l+o,W=Math.sin(j),it=Math.cos(j);b.x=B*W,b.y=-L*i+p,b.z=B*it,u.push(b.x,b.y,b.z),R.set(W,S,it).normalize(),d.push(R.x,R.y,R.z),f.push(F,1-L),O.push(g++)}_.push(O)}for(let P=0;P<s;P++)for(let O=0;O<r;O++){let L=_[O][P],B=_[O+1][P],$=_[O+1][P+1],F=_[O][P+1];(t>0||O!==0)&&(h.push(L,B,F),T+=3),(e>0||O!==r-1)&&(h.push(B,$,F),T+=3)}c.addGroup(m,T,0),m+=T}function A(R){let b=g,T=new Et,S=new N,P=0,O=R===!0?t:e,L=R===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,p*L,0),d.push(0,L,0),f.push(.5,.5),g++;let B=g;for(let $=0;$<=s;$++){let j=$/s*l+o,W=Math.cos(j),it=Math.sin(j);S.x=O*it,S.y=p*L,S.z=O*W,u.push(S.x,S.y,S.z),d.push(0,L,0),T.x=W*.5+.5,T.y=it*.5*L+.5,f.push(T.x,T.y),g++}for(let $=0;$<s;$++){let F=b+$,j=B+$;R===!0?h.push(j,j+1,F):h.push(j+1,j,F),P+=3}c.addGroup(m,P,R===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Et:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new Ce;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ra=class extends yn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zc=class extends Ra{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Np=new N,Lp=new N,pd=new af,md=new af,gd=new af,xr=class extends yn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lp.subVectors(s[0],s[1]).add(s[0]),c=Lp);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Np.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Np),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),pd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),md.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),gd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(pd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),md.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(pd.calc(l),md.calc(l),gd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function nS(n,t){let e=1-n;return e*e*t}function sS(n,t){return 2*(1-n)*n*t}function rS(n,t){return n*n*t}function yo(n,t,e,i){return nS(n,t)+sS(n,e)+rS(n,i)}function aS(n,t){let e=1-n;return e*e*e*t}function oS(n,t){let e=1-n;return 3*e*e*n*t}function lS(n,t){return 3*(1-n)*n*n*t}function cS(n,t){return n*n*n*t}function Eo(n,t,e,i,s){return aS(n,t)+oS(n,e)+lS(n,i)+cS(n,s)}var Uo=class extends yn{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Eo(t,s.x,r.x,a.x,o.x),Eo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vc=class extends yn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Eo(t,s.x,r.x,a.x,o.x),Eo(t,s.y,r.y,a.y,o.y),Eo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends yn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gc=class extends yn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends yn{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(yo(t,s.x,r.x,a.x),yo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cs=class extends yn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(yo(t,s.x,r.x,a.x),yo(t,s.y,r.y,a.y),yo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Jp(o,l.x,c.x,h.x,u.x),Jp(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:xr,CubicBezierCurve:Uo,CubicBezierCurve3:Vc,EllipseCurve:Ra,LineCurve:Fo,LineCurve3:Gc,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Cs,SplineCurve:Ho}),Qc=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Do=class extends Qc{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Fo(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new zo(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Uo(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ho(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ra(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},cs=class extends Do{constructor(t){super(t),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Do().fromJSON(s))}return this}};function hS(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Nm(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=mS(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Bo(r,a,e,o,l,c,0),a}function Nm(n,t,e,i,s){let r;if(s===TS(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Op(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Op(a/i|0,n[a],n[a+1],r);return r&&Pa(r,r.next)&&(Vo(r),r=r.next),r}function _r(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Pa(e,e.next)||ci(e.prev,e,e.next)===0)){if(Vo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Bo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&_S(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?dS(n,i,s,r):uS(n)){t.push(l.i,n.i,c.i),Vo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=fS(_r(n),t),Bo(n,t,e,i,s,r,2)):a===2&&pS(n,t,e,i,s,r):Bo(_r(n),t,e,i,s,r,1);break}}}function uS(n){let t=n.prev,e=n,i=n.next;if(ci(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Mo(s,o,r,l,a,c,g.x,g.y)&&ci(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dS(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ci(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),p=Math.max(h,u,d),m=vd(f,g,t,e,i),v=vd(_,p,t,e,i),A=n.prevZ,R=n.nextZ;for(;A&&A.z>=m&&R&&R.z<=v;){if(A.x>=f&&A.x<=_&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&Mo(o,h,l,u,c,d,A.x,A.y)&&ci(A.prev,A,A.next)>=0||(A=A.prevZ,R.x>=f&&R.x<=_&&R.y>=g&&R.y<=p&&R!==s&&R!==a&&Mo(o,h,l,u,c,d,R.x,R.y)&&ci(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=_&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&Mo(o,h,l,u,c,d,A.x,A.y)&&ci(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;R&&R.z<=v;){if(R.x>=f&&R.x<=_&&R.y>=g&&R.y<=p&&R!==s&&R!==a&&Mo(o,h,l,u,c,d,R.x,R.y)&&ci(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function fS(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Pa(i,s)&&Jm(i,e,e.next,s)&&Zo(i,s)&&Zo(s,i)&&(t.push(i.i,e.i,s.i),Vo(e),Vo(e.next),e=n=s),e=e.next}while(e!==n);return _r(e)}function pS(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vS(a,o)){let l=Om(a,o);a=_r(a,a.next),l=_r(l,l.next),Bo(a,t,e,i,s,r,0),Bo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function mS(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Nm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ES(c))}s.sort(gS);for(let r=0;r<s.length;r++)e=SS(s[r],e);return e}function gS(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function SS(n,t){let e=MS(n,t);if(!e)return t;let i=Om(e,n);return _r(i,i.next),_r(e,e.next)}function MS(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Pa(n,e))return e;do{if(Pa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Lm(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Zo(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&xS(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function xS(n,t){return ci(n.prev,n,t.prev)<0&&ci(t.next,n,n.next)<0}function _S(n,t,e,i){let s=n;do s.z===0&&(s.z=vd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yS(s)}function yS(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function vd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ES(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Lm(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Mo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Lm(n,t,e,i,s,r,a,o)}function vS(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!RS(n,t)&&(Zo(n,t)&&Zo(t,n)&&PS(n,t)&&(ci(n.prev,n,t.prev)||ci(n,t.prev,t))||Pa(n,t)&&ci(n.prev,n,n.next)>0&&ci(t.prev,t,t.next)>0)}function ci(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Pa(n,t){return n.x===t.x&&n.y===t.y}function Jm(n,t,e,i){let s=_c(ci(n,t,e)),r=_c(ci(n,t,i)),a=_c(ci(e,i,n)),o=_c(ci(e,i,t));return!!(s!==r&&a!==o||s===0&&xc(n,e,t)||r===0&&xc(n,i,t)||a===0&&xc(e,n,i)||o===0&&xc(e,t,i))}function xc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function _c(n){return n>0?1:n<0?-1:0}function RS(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Zo(n,t){return ci(n.prev,n,n.next)<0?ci(n,t,n.next)>=0&&ci(n,n.prev,t)>=0:ci(n,t,n.prev)<0||ci(n,n.next,t)<0}function PS(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Om(n,t){let e=Rd(n.i,n.x,n.y),i=Rd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Op(n,t,e,i){let s=Rd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function TS(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Pd=class{static triangulate(t,e,i=2){return hS(t,e,i)}},gr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Up(t),Fp(i,t);let a=t.length;e.forEach(Up);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Fp(i,e[l]);let o=Pd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Up(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Fp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Is=class n extends ui{constructor(t=new cs([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:bS,A,R=!1,b,T,S,P;if(m){A=m.getSpacedPoints(h),R=!0,d=!1;let gt=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,gt),T=new N,S=new N,P=new N}d||(p=0,f=0,g=0,_=0);let O=o.extractPoints(c),L=O.shape,B=O.holes;!gr.isClockWise(L)&&(L=L.reverse());for(let gt=0,vt=B.length;gt<vt;gt++){let Rt=B[gt];gr.isClockWise(Rt)&&(B[gt]=Rt.reverse())}function F(gt){let Rt=10000000000000001e-36,Ft=gt[0];for(let It=1;It<=gt.length;It++){let ie=It%gt.length,Xt=gt[ie],Me=Xt.x-Ft.x,ae=Xt.y-Ft.y,Re=Me*Me+ae*ae,z=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Ft.x),Math.abs(Ft.y)),Qe=Rt*z*z;if(Re<=Qe){gt.splice(ie,1),It--;continue}Ft=Xt}}F(L),B.forEach(F);let j=B.length,W=L;for(let gt=0;gt<j;gt++){let vt=B[gt];L=L.concat(vt)}function it(gt,vt,Rt){return vt||se("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(vt,Rt)}let K=L.length;function at(gt,vt,Rt){let Ft,It,ie,Xt=gt.x-vt.x,Me=gt.y-vt.y,ae=Rt.x-gt.x,Re=Rt.y-gt.y,z=Xt*Xt+Me*Me,Qe=Xt*Re-Me*ae;if(Math.abs(Qe)>Number.EPSILON){let pe=Math.sqrt(z),ze=Math.sqrt(ae*ae+Re*Re),_t=vt.x-Me/pe,qe=vt.y+Xt/pe,Yt=Rt.x-Re/ze,Z=Rt.y+ae/ze,E=((Yt-_t)*Re-(Z-qe)*ae)/(Xt*Re-Me*ae);Ft=_t+Xt*E-gt.x,It=qe+Me*E-gt.y;let M=Ft*Ft+It*It;if(M<=2)return new Et(Ft,It);ie=Math.sqrt(M/2)}else{let pe=!1;Xt>Number.EPSILON?ae>Number.EPSILON&&(pe=!0):Xt<-Number.EPSILON?ae<-Number.EPSILON&&(pe=!0):Math.sign(Me)===Math.sign(Re)&&(pe=!0),pe?(Ft=-Me,It=Xt,ie=Math.sqrt(z)):(Ft=Xt,It=Me,ie=Math.sqrt(z/2))}return new Et(Ft/ie,It/ie)}let Y=[];for(let gt=0,vt=W.length,Rt=vt-1,Ft=gt+1;gt<vt;gt++,Rt++,Ft++)Rt===vt&&(Rt=0),Ft===vt&&(Ft=0),Y[gt]=at(W[gt],W[Rt],W[Ft]);let ut=[],Pt,Tt=Y.concat();for(let gt=0,vt=j;gt<vt;gt++){let Rt=B[gt];Pt=[];for(let Ft=0,It=Rt.length,ie=It-1,Xt=Ft+1;Ft<It;Ft++,ie++,Xt++)ie===It&&(ie=0),Xt===It&&(Xt=0),Pt[Ft]=at(Rt[Ft],Rt[ie],Rt[Xt]);ut.push(Pt),Tt=Tt.concat(Pt)}let zt;if(p===0)zt=gr.triangulateShape(W,B);else{let gt=[],vt=[];for(let Rt=0;Rt<p;Rt++){let Ft=Rt/p,It=f*Math.cos(Ft*Math.PI/2),ie=g*Math.sin(Ft*Math.PI/2)+_;for(let Xt=0,Me=W.length;Xt<Me;Xt++){let ae=it(W[Xt],Y[Xt],ie);Bt(ae.x,ae.y,-It),Ft===0&&gt.push(ae)}for(let Xt=0,Me=j;Xt<Me;Xt++){let ae=B[Xt];Pt=ut[Xt];let Re=[];for(let z=0,Qe=ae.length;z<Qe;z++){let pe=it(ae[z],Pt[z],ie);Bt(pe.x,pe.y,-It),Ft===0&&Re.push(pe)}Ft===0&&vt.push(Re)}}zt=gr.triangulateShape(gt,vt)}let ct=zt.length,Ct=g+_;for(let gt=0;gt<K;gt++){let vt=d?it(L[gt],Tt[gt],Ct):L[gt];R?(S.copy(b.normals[0]).multiplyScalar(vt.x),T.copy(b.binormals[0]).multiplyScalar(vt.y),P.copy(A[0]).add(S).add(T),Bt(P.x,P.y,P.z)):Bt(vt.x,vt.y,0)}for(let gt=1;gt<=h;gt++)for(let vt=0;vt<K;vt++){let Rt=d?it(L[vt],Tt[vt],Ct):L[vt];R?(S.copy(b.normals[gt]).multiplyScalar(Rt.x),T.copy(b.binormals[gt]).multiplyScalar(Rt.y),P.copy(A[gt]).add(S).add(T),Bt(P.x,P.y,P.z)):Bt(Rt.x,Rt.y,u/h*gt)}for(let gt=p-1;gt>=0;gt--){let vt=gt/p,Rt=f*Math.cos(vt*Math.PI/2),Ft=g*Math.sin(vt*Math.PI/2)+_;for(let It=0,ie=W.length;It<ie;It++){let Xt=it(W[It],Y[It],Ft);Bt(Xt.x,Xt.y,u+Rt)}for(let It=0,ie=B.length;It<ie;It++){let Xt=B[It];Pt=ut[It];for(let Me=0,ae=Xt.length;Me<ae;Me++){let Re=it(Xt[Me],Pt[Me],Ft);R?Bt(Re.x,Re.y+A[h-1].y,A[h-1].x+Rt):Bt(Re.x,Re.y,u+Rt)}}}Ht(),Gt();function Ht(){let gt=s.length/3;if(d){let vt=0,Rt=K*vt;for(let Ft=0;Ft<ct;Ft++){let It=zt[Ft];Fe(It[2]+Rt,It[1]+Rt,It[0]+Rt)}vt=h+p*2,Rt=K*vt;for(let Ft=0;Ft<ct;Ft++){let It=zt[Ft];Fe(It[0]+Rt,It[1]+Rt,It[2]+Rt)}}else{for(let vt=0;vt<ct;vt++){let Rt=zt[vt];Fe(Rt[2],Rt[1],Rt[0])}for(let vt=0;vt<ct;vt++){let Rt=zt[vt];Fe(Rt[0]+K*h,Rt[1]+K*h,Rt[2]+K*h)}}i.addGroup(gt,s.length/3-gt,0)}function Gt(){let gt=s.length/3,vt=0;dt(W,vt),vt+=W.length;for(let Rt=0,Ft=B.length;Rt<Ft;Rt++){let It=B[Rt];dt(It,vt),vt+=It.length}i.addGroup(gt,s.length/3-gt,1)}function dt(gt,vt){let Rt=gt.length;for(;--Rt>=0;){let Ft=Rt,It=Rt-1;It<0&&(It=gt.length-1);for(let ie=0,Xt=h+p*2;ie<Xt;ie++){let Me=K*ie,ae=K*(ie+1),Re=vt+Ft+Me,z=vt+It+Me,Qe=vt+It+ae,pe=vt+Ft+ae;kt(Re,z,Qe,pe)}}}function Bt(gt,vt,Rt){l.push(gt),l.push(vt),l.push(Rt)}function Fe(gt,vt,Rt){ce(gt),ce(vt),ce(Rt);let Ft=s.length/3,It=v.generateTopUV(i,s,Ft-3,Ft-2,Ft-1);Se(It[0]),Se(It[1]),Se(It[2])}function kt(gt,vt,Rt,Ft){ce(gt),ce(vt),ce(Ft),ce(vt),ce(Rt),ce(Ft);let It=s.length/3,ie=v.generateSideWallUV(i,s,It-6,It-3,It-2,It-1);Se(ie[0]),Se(ie[1]),Se(ie[3]),Se(ie[1]),Se(ie[2]),Se(ie[3])}function ce(gt){s.push(l[gt*3+0]),s.push(l[gt*3+1]),s.push(l[gt*3+2])}function Se(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return AS(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jc[s.type]().fromJSON(s)),new n(i,t.options)}},bS={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,a),new Et(o,l),new Et(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Et(a,1-l),new Et(c,1-u),new Et(d,1-g),new Et(_,1-m)]:[new Et(o,1-l),new Et(h,1-u),new Et(f,1-g),new Et(p,1-m)]}};function AS(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yr=class n extends ui{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new Et,f=new N,g=new N,_=new N,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){let A=i+v*h*s,R=Math.sin(A),b=Math.cos(A);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*R,u.y=t[T].y,u.z=t[T].x*b,a.push(u.x,u.y,u.z),d.x=v/e,d.y=T/(t.length-1),o.push(d.x,d.y);let S=l[3*T+0]*R,P=l[3*T+1],O=l[3*T+0]*b;c.push(S,P,O)}}for(let v=0;v<e;v++)for(let A=0;A<t.length-1;A++){let R=A+v*t.length,b=R,T=R+t.length,S=R+t.length+1,P=R+1;r.push(b,T,P),r.push(S,P,T)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class n extends ui{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let A=0;A<c;A++){let R=A*u-r;g.push(R,-v,0),_.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let A=v+c*m,R=v+c*(m+1),b=v+1+c*(m+1),T=v+1+c*m;f.push(A,R,T),f.push(R,b,T)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ks=class n extends ui{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let v=[],A=m/i,R=a+A*o,b=t*Math.cos(R),T=Math.sqrt(t*t-b*b),S=0;m===0&&a===0?S=.5/e:m===i&&l===Math.PI&&(S=-.5/e);for(let P=0;P<=e;P++){let O=P/e,L=s+O*r;u.x=-T*Math.cos(L),u.y=b,u.z=T*Math.sin(L),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(O+S,1-A),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let A=h[m][v+1],R=h[m][v],b=h[m+1][v],T=h[m+1][v+1];(m!==0||a>0)&&f.push(A,R,T),(m!==i-1||l<Math.PI)&&f.push(R,b,T)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class n extends ui{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,f=new N,g=new N;for(let _=0;_<=i;_++){let p=a+_/i*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,A=(s+1)*(_-1)+p,R=(s+1)*_+p;l.push(m,v,R),l.push(v,A,R)}this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Er=class n extends ui{constructor(t=new Cs(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Et,h=new N,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(f,2));function _(){for(let A=0;A<e;A++)p(A);p(r===!1?e:0),v(),m()}function p(A){h=t.getPointAt(A/e,h);let R=a.normals[A],b=a.binormals[A];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,P=Math.sin(S),O=-Math.cos(S);l.x=O*R.x+P*b.x,l.y=O*R.y+P*b.y,l.z=O*R.z+P*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let R=1;R<=s;R++){let b=(s+1)*(A-1)+(R-1),T=(s+1)*A+(R-1),S=(s+1)*A+R,P=(s+1)*(A-1)+R;g.push(b,T,P),g.push(T,S,P)}}function v(){for(let A=0;A<=e;A++)for(let R=0;R<=s;R++)c.x=A/e,c.y=R/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new jc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Go=class extends ui{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,s=new N,r=new N;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let g=d,_=Math.min(o.count,d+f);g<_;g+=3)for(let p=0;p<3;p++){let m=o.getX(g+p),v=o.getX(g+(p+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,v),zp(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),zp(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ee(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function zp(n,t,e){let i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Hp(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Hp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ki(n){let t={};for(let e=0;e<n.length;e++){let i=Ar(n[e]);for(let s in i)t[s]=i[s]}return t}function Hp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wS(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function of(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var dl={clone:Ar,merge:Ki},CS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CS,this.fragmentShader=IS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=wS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(s.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qc=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ei=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jo=class extends ls{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=oh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kc=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wc=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function na(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_d,endingEnd:_d}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yd:r=t,o=2*e-i;break;case Ed:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:a=t,l=2*i-e;break;case Ed:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,A=(-1-f)*p+(1.5+f)*_+.5*g,R=f*p-f*_;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+v*a[c+b]+A*a[l+b]+R*a[u+b];return r}},Xc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},$c=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yc=class extends Ks{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*d+g*2,v=u[m],A=u[m+1],R=t*d+g*2,b=h[R],T=h[R+1],S=LS(i,e,v,b,s);r[g]=Um(S,_,A,T,p)}return r}};function Um(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function NS(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function LS(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Um(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=NS(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=na(e,this.TimeBufferType),this.values=na(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:na(t.times,Array),values:na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),yc(t.settings)&&(i.settings={inTangents:na(t.settings.inTangents,Array),outTangents:na(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case Uc:e=this.InterpolantFactoryMethodLinear;break;case Tc:e=this.InterpolantFactoryMethodSmooth;break;case xd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return re("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return xd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;yc(this.settings)&&(Dp(this.settings.inTangents,t),Dp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;yc(this.settings)&&(Bp(this.settings.inTangents,t),Bp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,yc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Bp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Uc;var Xs=class extends En{constructor(t,e,i){super(t,e,i)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=vo;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};th.prototype.ValueTypeName="color";var eh=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};eh.prototype.ValueTypeName="number";var ih=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qo=class extends En{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends En{constructor(t,e,i){super(t,e,i)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=vo;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};nh.prototype.ValueTypeName="vector";var Ac={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Zp(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Zp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Zp(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var sh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fm=new sh,Ta=class{constructor(t){this.manager=t!==void 0?t:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=new WeakMap,rh=class extends Ta{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ac.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=sa.get(a);u===void 0&&(u=[],sa.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=fa("img");function l(){h(),e&&e(this);let u=sa.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}sa.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ac.remove(`image:${t}`);let d=sa.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}sa.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ac.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var qo=class extends Ta{constructor(t){super(t)}load(t,e,i,s){let r=new Wi,a=new rh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},ba=class extends Fi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ko=class extends ba{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sd=new Ce,Vp=new N,Gp=new N,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vp),Gp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Sd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===da||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Sd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ec=new N,vc=new Mn,is=new N,Ko=class extends Fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ec,vc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,vc,is.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ec,vc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,vc,is.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},js=new N,jp=new Et,Qp=new Et,ki=class extends Ko{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(js.x,js.y).multiplyScalar(-t/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(js.x,js.y).multiplyScalar(-t/js.z)}getViewSize(t,e){return this.getViewBounds(t,jp,Qp),e.subVectors(Qp,jp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Td=class extends Wo{constructor(){super(new ki(90,1,.5,500)),this.isPointLightShadow=!0}},Xo=class extends ba{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$o=class extends Ko{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bd=class extends Wo{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yo=class extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fi.DEFAULT_UP),this.updateMatrix(),this.target=new Fi,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tl=class extends ui{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ys=class extends ya{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ra=-90,aa=1,Aa=class extends Fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ki(ra,aa,t,e);s.layers=this.layers,this.add(s);let r=new ki(ra,aa,t,e);r.layers=this.layers,this.add(r);let a=new ki(ra,aa,t,e);a.layers=this.layers,this.add(a);let o=new ki(ra,aa,t,e);o.layers=this.layers,this.add(o);let l=new ki(ra,aa,t,e);l.layers=this.layers,this.add(l);let c=new ki(ra,aa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ah=class extends ki{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lf="\\[\\]\\.:\\/",JS=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",OS="[^"+lf.replace("\\.","")+"]",US=/((?:WC+[\/:])*)/.source.replace("WC",cf),FS=/(WCOD+)?/.source.replace("WCOD",OS),zS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),HS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),DS=new RegExp("^"+US+FS+zS+HS+"$"),BS=["material","materials","bones","map"],Rc=["__proto__","constructor","prototype"],Ad=class{constructor(t,e,i){let s=i||ni.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ni=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(JS,"")}static parseTrackName(t){let e=DS.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);BS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rc.includes(i)||Rc.includes(e.objectIndex)||Rc.includes(s)||Rc.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ni.Composite=Ad;ni.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ni.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ni.prototype.GetterByBindingType=[ni.prototype._getValue_direct,ni.prototype._getValue_array,ni.prototype._getValue_arrayElement,ni.prototype._getValue_toArray];ni.prototype.SetterByBindingTypeAndVersioning=[[ni.prototype._setValue_direct,ni.prototype._setValue_direct_setNeedsUpdate,ni.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ni.prototype._setValue_array,ni.prototype._setValue_array_setNeedsUpdate,ni.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ni.prototype._setValue_arrayElement,ni.prototype._setValue_arrayElement_setNeedsUpdate,ni.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ni.prototype._setValue_fromArray,ni.prototype._setValue_fromArray_setNeedsUpdate,ni.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var wd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var qp=new N,Pc=new N,oa=new N,la=new N,Md=new N,ZS=new N,VS=new N,el=class{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){qp.subVectors(t,this.start),Pc.subVectors(this.end,this.start);let i=Pc.dot(Pc);if(i===0)return 0;let r=Pc.dot(qp)/i;return e&&(r=de(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=ZS,i=VS){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;oa.subVectors(c,o),la.subVectors(h,l),Md.subVectors(o,l);let u=oa.dot(oa),d=la.dot(la),f=la.dot(Md);if(u<=s&&d<=s)return e.copy(o),i.copy(l),e.distanceToSquared(i);if(u<=s)r=0,a=f/d,a=de(a,0,1);else{let g=oa.dot(Md);if(d<=s)a=0,r=de(-g/u,0,1);else{let _=oa.dot(la),p=u*d-_*_;p!==0?r=de((_*f-g*d)/p,0,1):r=0,a=(_*r+f)/d,a<0?(a=0,r=de(-g/u,0,1)):a>1&&(a=1,r=de((_-g)/u,0,1))}}return e.copy(o).addScaledVector(oa,r),i.copy(l).addScaledVector(la,a),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function hf(n,t,e,i){let s=GS(i);switch(e){case Wd:return n*t;case dh:return n*t/s.components*s.byteLength;case fh:return n*t/s.components*s.byteLength;case ir:return n*t*2/s.components*s.byteLength;case ph:return n*t*2/s.components*s.byteLength;case Kd:return n*t*3/s.components*s.byteLength;case Qn:return n*t*4/s.components*s.byteLength;case mh:return n*t*4/s.components*s.byteLength;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case al:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sh:case xh:return Math.max(n,16)*Math.max(t,8)/4;case gh:case Mh:return Math.max(n,8)*Math.max(t,8)/2;case _h:case yh:case vh:case Rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Eh:case ll:case Ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dh:case Bh:case Zh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vh:case Gh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cl:case jh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function GS(n){switch(n){case dn:case jd:return{byteLength:1,components:1};case Ia:case Qd:case jn:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case Gn:case ch:case rn:return{byteLength:4,components:1};case qd:case kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function r0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function WS(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var KS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,XS=`#ifdef USE_ALPHAHASH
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
#endif`,$S=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,YS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iM=`#ifdef USE_AOMAP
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
#endif`,nM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sM=`#ifdef USE_BATCHING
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
#endif`,rM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cM=`#ifdef USE_IRIDESCENCE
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
#endif`,hM=`#ifdef USE_BUMPMAP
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
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,SM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,MM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xM=`#define PI 3.141592653589793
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
} // validated`,_M=`vec3 transformedNormal = objectNormal;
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
#endif`,yM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,EM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PM="gl_FragColor = linearToOutputTexel( gl_FragColor );",TM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wM=`#ifdef USE_ENVMAP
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
#endif`,CM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IM=`#ifdef USE_ENVMAP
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
#endif`,NM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UM=`#ifdef USE_GRADIENTMAP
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
}`,FM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,DM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,BM=`#ifdef USE_ANISOTROPY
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
#endif`,ZM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,QM=`PhysicalMaterial material;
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
#endif`,qM=`uniform sampler2D dfgLUT;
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
}`,kM=`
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
#endif`,WM=`#if defined( RE_IndirectDiffuse )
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
#endif`,KM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,XM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$M=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,YM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,s_=`#define DISTANCE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#define LAMBERT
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
}`,d_=`#define LAMBERT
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
}`,f_=`#define MATCAP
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
}`,p_=`#define MATCAP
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
}`,m_=`#define NORMAL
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
}`,g_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,x_=`#define STANDARD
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
}`,__=`#define STANDARD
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
}`,y_=`#define TOON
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
}`,E_=`#define TOON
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
}`,v_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,T_=`uniform vec3 color;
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
}`,b_=`uniform float rotation;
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
}`,A_=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:KS,alphahash_pars_fragment:XS,alphamap_fragment:$S,alphamap_pars_fragment:YS,alphatest_fragment:tM,alphatest_pars_fragment:eM,aomap_fragment:iM,aomap_pars_fragment:nM,batching_pars_vertex:sM,batching_vertex:rM,begin_vertex:aM,beginnormal_vertex:oM,bsdfs:lM,iridescence_fragment:cM,bumpmap_pars_fragment:hM,clipping_planes_fragment:uM,clipping_planes_pars_fragment:dM,clipping_planes_pars_vertex:fM,clipping_planes_vertex:pM,color_fragment:mM,color_pars_fragment:gM,color_pars_vertex:SM,color_vertex:MM,common:xM,defaultnormal_vertex:_M,displacementmap_pars_vertex:yM,displacementmap_vertex:EM,emissivemap_fragment:vM,emissivemap_pars_fragment:RM,colorspace_fragment:PM,colorspace_pars_fragment:TM,envmap_fragment:bM,envmap_common_pars_fragment:AM,envmap_pars_fragment:wM,envmap_pars_vertex:CM,envmap_physical_pars_fragment:BM,envmap_vertex:IM,fog_vertex:NM,fog_pars_vertex:LM,fog_fragment:JM,fog_pars_fragment:OM,gradientmap_pars_fragment:UM,lightmap_pars_fragment:FM,lights_lambert_fragment:zM,lights_lambert_pars_fragment:HM,lights_pars_begin:DM,lights_toon_fragment:ZM,lights_toon_pars_fragment:VM,lights_phong_fragment:GM,lights_phong_pars_fragment:jM,lights_physical_fragment:QM,lights_physical_pars_fragment:qM,lights_fragment_begin:kM,lights_fragment_maps:WM,lights_fragment_end:KM,lightprobes_pars_fragment:XM,logdepthbuf_fragment:$M,logdepthbuf_pars_fragment:YM,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:ex,map_fragment:ix,map_pars_fragment:nx,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ax,metalnessmap_pars_fragment:ox,morphinstance_vertex:lx,morphcolor_vertex:cx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:dx,normal_fragment_begin:fx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:Sx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:yx,iridescence_pars_fragment:Ex,opaque_fragment:vx,packing:Rx,premultiplied_alpha_fragment:Px,project_vertex:Tx,dithering_fragment:bx,dithering_pars_fragment:Ax,roughnessmap_fragment:wx,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Nx,shadowmap_vertex:Lx,shadowmask_pars_fragment:Jx,skinbase_vertex:Ox,skinning_pars_vertex:Ux,skinning_vertex:Fx,skinnormal_vertex:zx,specularmap_fragment:Hx,specularmap_pars_fragment:Dx,tonemapping_fragment:Bx,tonemapping_pars_fragment:Zx,transmission_fragment:Vx,transmission_pars_fragment:Gx,uv_pars_fragment:jx,uv_pars_vertex:Qx,uv_vertex:qx,worldpos_vertex:kx,background_vert:Wx,background_frag:Kx,backgroundCube_vert:Xx,backgroundCube_frag:$x,cube_vert:Yx,cube_frag:t_,depth_vert:e_,depth_frag:i_,distance_vert:n_,distance_frag:s_,equirect_vert:r_,equirect_frag:a_,linedashed_vert:o_,linedashed_frag:l_,meshbasic_vert:c_,meshbasic_frag:h_,meshlambert_vert:u_,meshlambert_frag:d_,meshmatcap_vert:f_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:S_,meshphong_frag:M_,meshphysical_vert:x_,meshphysical_frag:__,meshtoon_vert:y_,meshtoon_frag:E_,points_vert:v_,points_frag:R_,shadow_vert:P_,shadow_frag:T_,sprite_vert:b_,sprite_frag:A_},ml=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zi,blending:Rr});r.uniforms.tEquirect.value=e;let a=new ri(s,r),o=e.minFilter;return e.minFilter===Tr&&(e.minFilter=nn),new Aa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Kh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Aa(1,10,null),this._boxMesh=new ri(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ns||t.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xh(n,t,e){return new ml(n,{minFilter:Tr,generateMipmaps:t,type:jn,colorSpace:Ro,depthBuffer:e})}function Ja(n,t,e){return new Nn({name:n,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:zi,blending:Rr,depthTest:!1,depthWrite:!1})}function zm(n){return Ja(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hm(n){return Ja(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w_=256,Dm=256,C_=512,ff=class{constructor(t){this._cubeMapGenerator=new Kh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ul(6/r),16),w_),o=Math.min(2*a,Dm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Xh(a,!1,!1),i.texture.minFilter=nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=I_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ns||t.mapping===er?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ul(s),Dm),C_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function I_(){return Ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},an={basic:{uniforms:Ki([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Ki([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Ki([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Ki([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Ki([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new he(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Ki([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Ki([Ot.points,Ot.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Ki([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Ki([Ot.common,Ot.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Ki([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Ki([Ot.sprite,Ot.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Ki([Ot.common,Ot.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Ki([Ot.lights,Ot.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};an.physical={uniforms:Ki([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var kh={r:0,b:0,g:0},N_=new Ce,a0=new fe;a0.set(-1,0,0,0,1,0,0,0,1);function L_(n,t,e,i,s,r){let a=new he(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let S=T.mapping;(S===Ns||S===er||S===il||S===nl)&&b.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(b):T=t.get(T)}return T}function p(b){let T=b.background,S=f.get(b);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},f.set(b,S));let P=b.backgroundBlurriness;if(S.texture!==T||S.version!==T.pmremVersion||S.blurriness!==P){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;g===null&&(g=new ff(n)),S.renderTarget=g.fromTexture(T,P,S.renderTarget),S.texture!==T&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),T.addEventListener("dispose",S.onTextureDispose),S.texture=T),S.version=T.pmremVersion,S.blurriness=P}return S.renderTarget.texture}function m(b){let T=!1,S=_(b);S===null?A(a,o):S&&S.isColor&&(A(S,1),T=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,T){let S=_(T);S&&S.isCubeTexture?(c===void 0&&(c=new ri(new ti(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ar(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,O,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a0),c.material.toneMapped=Ae.getTransfer(S.colorSpace)!==je,(h!==S||u!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ri(new In(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ar(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(S.colorSpace)!==je,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function A(b,T){b.getRGB(kh,of(n)),e.buffers.color.setClear(kh.r,kh.g,kh.b,T,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,A(a,o)},render:m,addToRenderList:v,dispose:R}}function J_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(B,$,F,j,W){let it=!1,K=u(B,j,F,$);r!==K&&(r=K,c(r.object)),it=f(B,j,F,W),it&&g(B,j,F,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,R(B,$,F,j),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function u(B,$,F,j){let W=j.wireframe===!0,it=i[$.id];it===void 0&&(it={},i[$.id]=it);let K=B.isInstancedMesh===!0?B.id:0,at=it[K];at===void 0&&(at={},it[K]=at);let Y=at[F.id];Y===void 0&&(Y={},at[F.id]=Y);let ut=Y[W];return ut===void 0&&(ut=d(l()),Y[W]=ut),ut}function d(B){let $=[],F=[],j=[];for(let W=0;W<e;W++)$[W]=0,F[W]=0,j[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:F,attributeDivisors:j,object:B,attributes:{},index:null}}function f(B,$,F,j){let W=r.attributes,it=$.attributes,K=0,at=F.getAttributes();for(let Y in at)if(at[Y].location>=0){let Pt=W[Y],Tt=it[Y];if(Tt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(Tt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(Tt=B.instanceColor)),Pt===void 0||Pt.attribute!==Tt||Tt&&Pt.data!==Tt.data)return!0;K++}return r.attributesNum!==K||r.index!==j}function g(B,$,F,j){let W={},it=$.attributes,K=0,at=F.getAttributes();for(let Y in at)if(at[Y].location>=0){let Pt=it[Y];Pt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(Pt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(Pt=B.instanceColor));let Tt={};Tt.attribute=Pt,Pt&&Pt.data&&(Tt.data=Pt.data),W[Y]=Tt,K++}r.attributes=W,r.attributesNum=K,r.index=j}function _(){let B=r.newAttributes;for(let $=0,F=B.length;$<F;$++)B[$]=0}function p(B){m(B,0)}function m(B,$){let F=r.newAttributes,j=r.enabledAttributes,W=r.attributeDivisors;F[B]=1,j[B]===0&&(n.enableVertexAttribArray(B),j[B]=1),W[B]!==$&&(n.vertexAttribDivisor(B,$),W[B]=$)}function v(){let B=r.newAttributes,$=r.enabledAttributes;for(let F=0,j=$.length;F<j;F++)$[F]!==B[F]&&(n.disableVertexAttribArray(F),$[F]=0)}function A(B,$,F,j,W,it,K){K===!0?n.vertexAttribIPointer(B,$,F,W,it):n.vertexAttribPointer(B,$,F,j,W,it)}function R(B,$,F,j){_();let W=j.attributes,it=F.getAttributes(),K=$.defaultAttributeValues;for(let at in it){let Y=it[at];if(Y.location>=0){let ut=W[at];if(ut===void 0&&(at==="instanceMatrix"&&B.instanceMatrix&&(ut=B.instanceMatrix),at==="instanceColor"&&B.instanceColor&&(ut=B.instanceColor)),ut!==void 0){let Pt=ut.normalized,Tt=ut.itemSize,zt=t.get(ut);if(zt===void 0)continue;let ct=zt.buffer,Ct=zt.type,Ht=zt.bytesPerElement,Gt=Ct===n.INT||Ct===n.UNSIGNED_INT||ut.gpuType===ch;if(ut.isInterleavedBufferAttribute){let dt=ut.data,Bt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Fe=ut.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let kt=0;kt<Y.locationSize;kt++)m(Y.location+kt,dt.meshPerAttribute);B.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let kt=0;kt<Y.locationSize;kt++)p(Y.location+kt);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let kt=0;kt<Y.locationSize;kt++)A(Y.location+kt,Tt/Y.locationSize,Ct,Pt,Bt*Ht,(Fe+Tt/Y.locationSize*kt)*Ht,Gt)}else{if(ut.isInstancedBufferAttribute){for(let dt=0;dt<Y.locationSize;dt++)m(Y.location+dt,ut.meshPerAttribute);B.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let dt=0;dt<Y.locationSize;dt++)p(Y.location+dt);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let dt=0;dt<Y.locationSize;dt++)A(Y.location+dt,Tt/Y.locationSize,Ct,Pt,Tt*Ht,Tt/Y.locationSize*dt*Ht,Gt)}}else if(K!==void 0){let Pt=K[at];if(Pt!==void 0)switch(Pt.length){case 2:n.vertexAttrib2fv(Y.location,Pt);break;case 3:n.vertexAttrib3fv(Y.location,Pt);break;case 4:n.vertexAttrib4fv(Y.location,Pt);break;default:n.vertexAttrib1fv(Y.location,Pt)}}}}v()}function b(){O();for(let B in i){let $=i[B];for(let F in $){let j=$[F];for(let W in j){let it=j[W];for(let K in it)h(it[K].object),delete it[K];delete j[W]}}delete i[B]}}function T(B){if(i[B.id]===void 0)return;let $=i[B.id];for(let F in $){let j=$[F];for(let W in j){let it=j[W];for(let K in it)h(it[K].object),delete it[K];delete j[W]}}delete i[B.id]}function S(B){for(let $ in i){let F=i[$];for(let j in F){let W=F[j];if(W[B.id]===void 0)continue;let it=W[B.id];for(let K in it)h(it[K].object),delete it[K];delete W[B.id]}}}function P(B){for(let $ in i){let F=i[$],j=B.isInstancedMesh===!0?B.id:0,W=F[j];if(W!==void 0){for(let it in W){let K=W[it];for(let at in K)h(K[at].object),delete K[at];delete W[it]}delete F[j],Object.keys(F).length===0&&delete i[$]}}}function O(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:P,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function O_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Qn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let P=S===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==dn&&S!==rn&&!P&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:R,maxSamples:b,samples:T}}function F_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new si,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,A=v*4,R=m.clippingState||null;l.value=R,R=h(g,d,A,f);for(let b=0;b!==A;++b)R[b]=e[b];m.clippingState=R,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,R=f;A!==_;++A,R+=4)a.copy(u[A]).applyMatrix4(v,o),a.normal.toArray(p,R),p[R+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Bm=256,z_=3,H_=20,o0=256,l0=16,D_=3,B_=new N,Z_=new he,La=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=B_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Z_));let p=new Aa(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bm,ul(t))}_fromTexture(t,e){t.mapping===Ns||t.mapping===er?this._setSize(t.image.length===0?Bm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Xh(t,!1,!1),i=Math.log2(t)-z_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=G_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/l0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-D_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(o0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=j_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function V_(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function G_(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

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
	`)}function j_(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H_}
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
	`)}function Q_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===il||f===nl)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new ml(g.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===il||f===nl,_=f===Ns||f===er;if(g||_){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new La(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new La(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===il?d.mapping=Ns:f===nl&&(d.mapping=er),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function q_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ss("WebGLRenderer: "+i+" extension not supported."),s}}}function k_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,A=p.count>=65535?_a:xa,R=new A(Math.ceil(v/3)*6,1),b=R.array;if(_!==null){let S=_.array;m=_.version;for(let P=0,O=0;P<v;P+=3){let L=S[P+0],B=S[P+1],$=S[P+2];b[O++]=L,b[O++]=B,b[O++]=B,b[O++]=$,b[O++]=$,b[O++]=L}}else{m=p.version;for(let S=0,P=0;S<v;S+=3){let O=S+0,L=S+1,B=S+2;b[P++]=O,b[P++]=L,b[P++]=L,b[P++]=B,b[P++]=B,b[P++]=O}}R.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,R)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function W_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function K_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function X_(n,t,e){let i=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let O=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let R=o.attributes.position.count*A,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let T=new Float32Array(R*b*4*u),S=new bo(T,R,b,u);S.type=rn,S.needsUpdate=!0;let P=A*4;for(let L=0;L<u;L++){let B=p[L],$=m[L],F=v[L],j=R*b*4*L;for(let W=0;W<B.count;W++){let it=W*P;f===!0&&(s.fromBufferAttribute(B,W),T[j+it+0]=s.x,T[j+it+1]=s.y,T[j+it+2]=s.z,T[j+it+3]=0),g===!0&&(s.fromBufferAttribute($,W),T[j+it+4]=s.x,T[j+it+5]=s.y,T[j+it+6]=s.z,T[j+it+7]=0),_===!0&&(s.fromBufferAttribute(F,W),T[j+it+8]=s.x,T[j+it+9]=s.y,T[j+it+10]=s.z,T[j+it+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new Et(R,b)},i.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function $_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Y_={[Ud]:"LINEAR_TONE_MAPPING",[Fd]:"REINHARD_TONE_MAPPING",[zd]:"CINEON_TONE_MAPPING",[Hd]:"ACES_FILMIC_TONE_MAPPING",[Bd]:"AGX_TONE_MAPPING",[Zd]:"NEUTRAL_TONE_MAPPING",[Dd]:"CUSTOM_TONE_MAPPING"};function ty(n,t,e,i,s,r){let a=new xn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ui;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let u=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ri(h,u),f=new $o(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,A=[],R=!1,b=performance.now();this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),l!==null&&l.setSize(T,S);for(let P=0;P<A.length;P++){let O=A[P];O.setSize&&O.setSize(T,S)}},this.setEffects=function(T){A=T,R=A.length>0&&A[0].isRenderPass===!0;let S=a.width,P=a.height;A.length>0&&o===null&&(o=new xn(S,P,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(S,P,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&A.some(L=>L.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new ws(S,P),r===!0&&(c.format=hs,c.type=br)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let L=0;L<A.length;L++){let B=A[L];B.setSize&&B.setSize(S,P),O&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(T,S){if(p||T.toneMapping===Ln&&A.length===0)return!1;if(v=S,S!==null){let P=S.width,O=S.height;(a.width!==P||a.height!==O)&&this.setSize(P,O)}return R===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Ln,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=m,p=!0;let S=performance.now(),P=(S-b)/1e3;b=S;let O=a,L=o;for(let B=0;B<A.length;B++){let $=A[B];$.enabled!==!1&&($.render(T,L,O,P),$.needsSwap!==!1&&(O=L,L=L===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,u.defines={},Ae.getTransfer(g)===je&&(u.defines.SRGB_TRANSFER="");let B=Y_[_];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(v),T.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var c0=new Wi,h0=new ws(1,1),u0=new Jo(1),d0=new bo,f0=new Hc,p0=new Lo,Zm=[],Vm=[],Gm=new Float32Array(16),jm=new Float32Array(9),Qm=new Float32Array(4);function Oa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Zm[s];if(r===void 0&&(r=new Float32Array(s),Zm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Pi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ti(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Yh(n,t){let e=Vm[t];e===void 0&&(e=new Int32Array(t),Vm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ey(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;n.uniform2fv(this.addr,t),Ti(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pi(e,t))return;n.uniform3fv(this.addr,t),Ti(e,t)}}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;n.uniform4fv(this.addr,t),Ti(e,t)}}function ry(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ti(e,t)}else{if(Pi(e,i))return;Qm.set(i),n.uniformMatrix2fv(this.addr,!1,Qm),Ti(e,i)}}function ay(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ti(e,t)}else{if(Pi(e,i))return;jm.set(i),n.uniformMatrix3fv(this.addr,!1,jm),Ti(e,i)}}function oy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ti(e,t)}else{if(Pi(e,i))return;Gm.set(i),n.uniformMatrix4fv(this.addr,!1,Gm),Ti(e,i)}}function ly(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;n.uniform2iv(this.addr,t),Ti(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pi(e,t))return;n.uniform3iv(this.addr,t),Ti(e,t)}}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;n.uniform4iv(this.addr,t),Ti(e,t)}}function dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;n.uniform2uiv(this.addr,t),Ti(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pi(e,t))return;n.uniform3uiv(this.addr,t),Ti(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;n.uniform4uiv(this.addr,t),Ti(e,t)}}function tu(n){return n.version===0&&(n.compareFunction=Yd,n.needsUpdate=!0),n}function gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tu(h0):r=c0,e.setTexture2D(t||r,s)}function Sy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||f0,s)}function My(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tu(u0):r=p0,e.setTextureCube(t||r,s)}function xy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||d0,s)}function _y(n){switch(n){case 5126:return ey;case 35664:return iy;case 35665:return ny;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return xy}}function yy(n,t){n.uniform1fv(this.addr,t)}function Ey(n,t){let e=Oa(t,this.size,2);n.uniform2fv(this.addr,e)}function vy(n,t){let e=Oa(t,this.size,3);n.uniform3fv(this.addr,e)}function Ry(n,t){let e=Oa(t,this.size,4);n.uniform4fv(this.addr,e)}function Py(n,t){let e=Oa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ty(n,t){let e=Oa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function by(n,t){let e=Oa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ay(n,t){n.uniform1iv(this.addr,t)}function wy(n,t){n.uniform2iv(this.addr,t)}function Cy(n,t){n.uniform3iv(this.addr,t)}function Iy(n,t){n.uniform4iv(this.addr,t)}function Ny(n,t){n.uniform1uiv(this.addr,t)}function Ly(n,t){n.uniform2uiv(this.addr,t)}function Jy(n,t){n.uniform3uiv(this.addr,t)}function Oy(n,t){n.uniform4uiv(this.addr,t)}function Uy(n,t,e){let i=this.cache,s=t.length,r=Yh(e,s);Pi(i,r)||(n.uniform1iv(this.addr,r),Ti(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=tu(h0):a=c0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fy(n,t,e){let i=this.cache,s=t.length,r=Yh(e,s);Pi(i,r)||(n.uniform1iv(this.addr,r),Ti(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||f0,r[a])}function zy(n,t,e){let i=this.cache,s=t.length,r=Yh(e,s);Pi(i,r)||(n.uniform1iv(this.addr,r),Ti(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=tu(u0):a=p0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Hy(n,t,e){let i=this.cache,s=t.length,r=Yh(e,s);Pi(i,r)||(n.uniform1iv(this.addr,r),Ti(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||d0,r[a])}function Dy(n){switch(n){case 5126:return yy;case 35664:return Ey;case 35665:return vy;case 35666:return Ry;case 35674:return Py;case 35675:return Ty;case 35676:return by;case 5124:case 35670:return Ay;case 35667:case 35671:return wy;case 35668:case 35672:return Cy;case 35669:case 35673:return Iy;case 5125:return Ny;case 36294:return Ly;case 36295:return Jy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Hy}}var pf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},mf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}},gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},uf=/(\w+)(\])?(\[|\.)?/g;function qm(n,t){n.seq.push(t),n.map[t.id]=t}function By(n,t,e){let i=n.name,s=i.length;for(uf.lastIndex=0;;){let r=uf.exec(i),a=uf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qm(e,c===void 0?new pf(o,n,t):new mf(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new gf(o),qm(e,u)),e=u}}}var Na=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);By(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function km(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Zy=37297,Vy=0;function Gy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Wm=new fe;function jy(n){Ae._getMatrix(Wm,Ae.workingColorSpace,n);let t=`mat3( ${Wm.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case Po:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Km(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gy(n.getShaderSource(t),o)}else return r}function Qy(n,t){let e=jy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qy={[Ud]:"Linear",[Fd]:"Reinhard",[zd]:"Cineon",[Hd]:"ACESFilmic",[Bd]:"AgX",[Zd]:"Neutral",[Dd]:"Custom"};function ky(n,t){let e=qy[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wh=new N;function Wy(){Ae.getLuminanceCoefficients(Wh);let n=Wh.x.toFixed(4),t=Wh.y.toFixed(4),e=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function Xy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $y(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function pl(n){return n!==""}function Xm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $m(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sf(n){return n.replace(Yy,tE)}function tE(n,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sf(e)}var eE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ym(n){return n.replace(eE,iE)}function iE(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var nE={[vr]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function sE(n){return nE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rE={[er]:"ENVMAP_MODE_REFRACTION"};function aE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oE={[oh]:"ENVMAP_BLENDING_MULTIPLY",[mm]:"ENVMAP_BLENDING_MIX",[gm]:"ENVMAP_BLENDING_ADD"};function lE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oE[n.combine]||"ENVMAP_BLENDING_NONE"}function cE(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=aE(e),u=lE(e),d=Ky(e),f=Xy(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(pl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(pl).join(`
`),p.length>0&&(p+=`
`)):(_=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),p=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?ve.tonemapping_pars_fragment:"",e.toneMapping!==Ln?ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Qy("linearToOutputTexel",e.outputColorSpace),Wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pl).join(`
`)),a=Sf(a),a=Xm(a,e),a=$m(a,e),o=Sf(o),o=Xm(o,e),o=$m(o,e),a=Ym(a),o=Ym(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,A=m+p+o,R=km(s,s.VERTEX_SHADER,v),b=km(s,s.FRAGMENT_SHADER,A);s.attachShader(g,R),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(L){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",$=s.getShaderInfoLog(R)||"",F=s.getShaderInfoLog(b)||"",j=B.trim(),W=$.trim(),it=F.trim(),K=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,R,b);else{let Y=Km(s,R,"vertex"),ut=Km(s,b,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+j+`
`+Y+`
`+ut)}else j!==""?re("WebGLProgram: Program Info Log:",j):(W===""||it==="")&&(at=!1);at&&(L.diagnostics={runnable:K,programLog:j,vertexShader:{log:W,prefix:_},fragmentShader:{log:it,prefix:p}})}s.deleteShader(R),s.deleteShader(b),S=new Na(s,g),P=$y(s,g)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let P;this.getAttributes=function(){return P===void 0&&T(this),P};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,Zy)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=b,this}var hE=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xf(t),e.set(t,i)),i}},xf=class{constructor(t){this.id=hE++,this.code=t,this.usedTimes=0}};function uE(n){return n===ir||n===ll||n===cl}function dE(n,t,e,i,s,r){let a=new Ao,o=new Mf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,P,O,L,B,$){let F=L.fog,j=B.geometry,W=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,it=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,K=t.get(S.envMap||W,it),at=d[S.type],Y=i.precision;S.precision!==null&&(Y=i.getMaxPrecision(S.precision),Y!==S.precision&&re("WebGLProgram.getParameters:",S.precision,"not supported, using",Y,"instead."));let ut=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pt=ut!==void 0?ut.length:0,Tt=0;j.morphAttributes.position!==void 0&&(Tt=1),j.morphAttributes.normal!==void 0&&(Tt=2),j.morphAttributes.color!==void 0&&(Tt=3);let zt,ct,Ct,Ht;if(at){let xt=an[at];zt=xt.vertexShader,ct=xt.fragmentShader}else{zt=S.vertexShader,ct=S.fragmentShader;let xt=o.getVertexShaderStage(S),ot=o.getFragmentShaderStage(S);o.update(S,xt,ot),Ct=xt.id,Ht=ot.id}let Gt=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Bt=B.isInstancedMesh===!0,Fe=B.isBatchedMesh===!0,kt=!!S.map,ce=!!S.matcap,Se=!!K,gt=Se&&K.isPMREMTexture===!0,vt=!!S.aoMap,Rt=!!S.lightMap,Ft=!!S.bumpMap&&S.wireframe===!1,It=!!S.normalMap,ie=!!S.displacementMap,Xt=!!S.emissiveMap,Me=!!S.metalnessMap,ae=!!S.roughnessMap,Re=S.anisotropy>0,z=S.clearcoat>0,Qe=S.diffuseRoughness>0,pe=S.dispersion>0,ze=S.retroreflectivity>0,_t=S.iridescence>0,qe=S.sheen>0,Yt=S.transmission>0,Z=Re&&!!S.anisotropyMap,E=z&&!!S.clearcoatMap,M=z&&!!S.clearcoatNormalMap,J=z&&!!S.clearcoatRoughnessMap,rt=Qe&&!!S.diffuseRoughnessMap,V=_t&&!!S.iridescenceMap,q=_t&&!!S.iridescenceThicknessMap,ht=qe&&!!S.sheenColorMap,k=qe&&!!S.sheenRoughnessMap,nt=!!S.specularMap,G=!!S.specularColorMap,bt=!!S.specularIntensityMap,I=Yt&&!!S.transmissionMap,st=Yt&&!!S.thicknessMap,ft=!!S.gradientMap,St=!!S.alphaMap,yt=S.alphaTest>0,Mt=!!S.alphaHash,Vt=!!S.extensions,mt=Ln;S.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(mt=n.toneMapping);let te=gt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Ut={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:zt,fragmentShader:ct,defines:S.defines,customVertexShaderID:Ct,customFragmentShaderID:Ht,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:Y,batching:Fe,batchingColor:Fe&&B._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&B.instanceColor!==null,instancingMorph:Bt&&B.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:kt,matcap:ce,envMap:Se,envMapMode:Se&&K.mapping,envMapPMREM:gt,envMapMaxLod:gt?te.length-1:null,envMapSize:gt?te[0].width:null,aoMap:vt,lightMap:Rt,bumpMap:Ft,normalMap:It,displacementMap:ie,emissiveMap:Xt,normalMapObjectSpace:It&&S.normalMapType===xm,normalMapTangentSpace:It&&S.normalMapType===hl,packedNormalMap:It&&S.normalMapType===hl&&uE(S.normalMap.format),metalnessMap:Me,roughnessMap:ae,anisotropy:Re,anisotropyMap:Z,clearcoat:z,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:J,diffuseRoughness:Qe,diffuseRoughnessMap:rt,dispersion:pe,retroreflection:ze,iridescence:_t,iridescenceMap:V,iridescenceThicknessMap:q,sheen:qe,sheenColorMap:ht,sheenRoughnessMap:k,specularMap:nt,specularColorMap:G,specularIntensityMap:bt,transmission:Yt,transmissionMap:I,thicknessMap:st,gradientMap:ft,opaque:S.transparent===!1&&S.blending===Ca&&S.alphaToCoverage===!1,alphaMap:St,alphaTest:yt,alphaHash:Mt,combine:S.combine,mapUv:kt&&f(S.map.channel),aoMapUv:vt&&f(S.aoMap.channel),lightMapUv:Rt&&f(S.lightMap.channel),bumpMapUv:Ft&&f(S.bumpMap.channel),normalMapUv:It&&f(S.normalMap.channel),displacementMapUv:ie&&f(S.displacementMap.channel),emissiveMapUv:Xt&&f(S.emissiveMap.channel),metalnessMapUv:Me&&f(S.metalnessMap.channel),roughnessMapUv:ae&&f(S.roughnessMap.channel),anisotropyMapUv:Z&&f(S.anisotropyMap.channel),clearcoatMapUv:E&&f(S.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(S.diffuseRoughnessMap.channel),iridescenceMapUv:V&&f(S.iridescenceMap.channel),iridescenceThicknessMapUv:q&&f(S.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(S.sheenColorMap.channel),sheenRoughnessMapUv:k&&f(S.sheenRoughnessMap.channel),specularMapUv:nt&&f(S.specularMap.channel),specularColorMapUv:G&&f(S.specularColorMap.channel),specularIntensityMapUv:bt&&f(S.specularIntensityMap.channel),transmissionMapUv:I&&f(S.transmissionMap.channel),thicknessMapUv:st&&f(S.thicknessMap.channel),alphaMapUv:St&&f(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(It||Re),vertexNormals:!!j.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(kt||St),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||j.attributes.normal===void 0&&It===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Tt,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:kt&&S.map.isVideoTexture===!0&&Ae.getTransfer(S.map.colorSpace)===je,decodeVideoTextureEmissive:Xt&&S.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(S.emissiveMap.colorSpace)===je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pi,flipSided:S.side===zi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function _(S){let P=[];if(S.shaderID?P.push(S.shaderID):(P.push(S.customVertexShaderID),P.push(S.customFragmentShaderID)),S.defines!==void 0)for(let O in S.defines)P.push(O),P.push(S.defines[O]);return S.isRawShaderMaterial===!1&&(p(P,S),m(P,S)),P.push(S.customProgramCacheKey),P.join()}function p(S,P){S.push(P.precision),S.push(P.outputColorSpace),S.push(P.envMapMode),S.push(P.envMapPMREM),S.push(P.envMapMaxLod),S.push(P.envMapSize),S.push(P.mapUv),S.push(P.alphaMapUv),S.push(P.lightMapUv),S.push(P.aoMapUv),S.push(P.bumpMapUv),S.push(P.normalMapUv),S.push(P.displacementMapUv),S.push(P.emissiveMapUv),S.push(P.metalnessMapUv),S.push(P.roughnessMapUv),S.push(P.anisotropyMapUv),S.push(P.clearcoatMapUv),S.push(P.clearcoatNormalMapUv),S.push(P.clearcoatRoughnessMapUv),S.push(P.diffuseRoughnessMapUv),S.push(P.iridescenceMapUv),S.push(P.iridescenceThicknessMapUv),S.push(P.sheenColorMapUv),S.push(P.sheenRoughnessMapUv),S.push(P.specularMapUv),S.push(P.specularColorMapUv),S.push(P.specularIntensityMapUv),S.push(P.transmissionMapUv),S.push(P.thicknessMapUv),S.push(P.combine),S.push(P.fogExp2),S.push(P.sizeAttenuation),S.push(P.morphTargetsCount),S.push(P.numSunLights),S.push(P.numDirLights),S.push(P.numPointLights),S.push(P.numSpotLights),S.push(P.numSpotLightMaps),S.push(P.numHemiLights),S.push(P.numRectAreaLights),S.push(P.numSunLightShadows),S.push(P.numDirLightShadows),S.push(P.numPointLightShadows),S.push(P.numSpotLightShadows),S.push(P.numSpotLightShadowsWithMaps),S.push(P.numLightProbeGrids),S.push(P.shadowMapType),S.push(P.toneMapping),S.push(P.numClippingPlanes),S.push(P.numClipIntersection),S.push(P.depthPacking)}function m(S,P){a.disableAll(),P.instancing&&a.enable(0),P.instancingColor&&a.enable(1),P.instancingMorph&&a.enable(2),P.matcap&&a.enable(3),P.envMap&&a.enable(4),P.normalMapObjectSpace&&a.enable(5),P.normalMapTangentSpace&&a.enable(6),P.clearcoat&&a.enable(7),P.iridescence&&a.enable(8),P.alphaTest&&a.enable(9),P.vertexColors&&a.enable(10),P.vertexAlphas&&a.enable(11),P.vertexUv1s&&a.enable(12),P.vertexUv2s&&a.enable(13),P.vertexUv3s&&a.enable(14),P.vertexTangents&&a.enable(15),P.anisotropy&&a.enable(16),P.alphaHash&&a.enable(17),P.batching&&a.enable(18),P.dispersion&&a.enable(19),P.retroreflection&&a.enable(24),P.diffuseRoughness&&a.enable(25),P.batchingColor&&a.enable(20),P.gradientMap&&a.enable(21),P.packedNormalMap&&a.enable(22),P.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),P.numLightProbeGrids>0&&a.enable(22),P.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function v(S){let P=d[S.type],O;if(P){let L=an[P];O=dl.clone(L.uniforms)}else O=S.uniforms;return O}function A(S,P){let O=h.get(P);return O!==void 0?++O.usedTimes:(O=new cE(n,P,S,s),c.push(O),h.set(P,O)),O}function R(S){if(--S.usedTimes===0){let P=c.indexOf(S);c[P]=c[c.length-1],c.pop(),h.delete(S.cacheKey),S.destroy()}}function b(S){o.remove(S)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:A,releaseProgram:R,releaseShaderCache:b,programs:c,dispose:T}}function fE(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function pE(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function e0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function i0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,p,m){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let A=o(d,f,g,_,p,m);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(d,f,g,_,p,m){let v=o(d,f,g,_,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||pE),i.length>1&&i.sort(f||e0),s.length>1&&s.sort(f||e0)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function mE(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new i0,n.set(i,[a])):s>=r.length?(a=new i0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function gE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new he};break;case"SpotLight":e={position:new N,direction:new N,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function SE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ME=0;function xE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _E(n){let t=new gE,e=SE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ce,a=new Ce;function o(c){let h=0,u=0,d=0,f=0,g=0,_=0,p=0,m=0,v=0,A=0,R=0,b=0,T=0,S=0,P=0,O=0;c.sort(xE);for(let B=0,$=c.length;B<$;B++){let F=c[B],j=F.color,W=F.intensity,it=F.distance,K=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ir?K=F.shadow.map.texture:K=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=j.r*W,u+=j.g*W,d+=j.b*W;else if(F.isSunLight){let at=t.get(F);if(at.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,ut=e.get(F);ut.shadowIntensity=Y.intensity,ut.shadowBias=Y.bias,ut.shadowNormalBias=Y.normalBias,ut.shadowRadius=Y.radius,ut.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=ut,i.sunShadowMap[g]=K;let Pt=Y.getViewportCount();for(let Tt=0;Tt<Pt;Tt++)i.sunShadowMatrix[_+Tt]=Y.getMatrix(Tt),i.sunShadowCascade[_+Tt]=Y._cascadeData[Tt];_+=Pt,g++}i.sun[f]=at,f++}else if(F.isDirectionalLight){let at=t.get(F);if(at.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,ut=e.get(F);ut.shadowIntensity=Y.intensity,ut.shadowBias=Y.bias,ut.shadowNormalBias=Y.normalBias,ut.shadowRadius=Y.radius,ut.shadowMapSize=Y.mapSize,i.directionalShadow[p]=ut,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=F.shadow.matrix,b++}i.directional[p]=at,p++}else if(F.isSpotLight){let at=t.get(F);at.position.setFromMatrixPosition(F.matrixWorld),at.color.copy(j).multiplyScalar(W),at.distance=it,at.coneCos=Math.cos(F.angle),at.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),at.decay=F.decay,i.spot[v]=at;let Y=F.shadow;if(F.map&&(i.spotLightMap[P]=F.map,P++,Y.updateMatrices(F),F.castShadow&&O++),i.spotLightMatrix[v]=Y.matrix,F.castShadow){let ut=e.get(F);ut.shadowIntensity=Y.intensity,ut.shadowBias=Y.bias,ut.shadowNormalBias=Y.normalBias,ut.shadowRadius=Y.radius,ut.shadowMapSize=Y.mapSize,i.spotShadow[v]=ut,i.spotShadowMap[v]=K,S++}v++}else if(F.isRectAreaLight){let at=t.get(F);at.color.copy(j).multiplyScalar(W),at.halfWidth.set(F.width*.5,0,0),at.halfHeight.set(0,F.height*.5,0),i.rectArea[A]=at,A++}else if(F.isPointLight){let at=t.get(F);if(at.color.copy(F.color).multiplyScalar(F.intensity),at.distance=F.distance,at.decay=F.decay,F.castShadow){let Y=F.shadow,ut=e.get(F);ut.shadowIntensity=Y.intensity,ut.shadowBias=Y.bias,ut.shadowNormalBias=Y.normalBias,ut.shadowRadius=Y.radius,ut.shadowMapSize=Y.mapSize,ut.shadowCameraNear=Y.camera.near,ut.shadowCameraFar=Y.camera.far,i.pointShadow[m]=ut,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=F.shadow.matrix,T++}i.point[m]=at,m++}else if(F.isHemisphereLight){let at=t.get(F);at.skyColor.copy(F.color).multiplyScalar(W),at.groundColor.copy(F.groundColor).multiplyScalar(W),i.hemi[R]=at,R++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==A||L.hemiLength!==R||L.numSunShadows!==g||L.numDirectionalShadows!==b||L.numPointShadows!==T||L.numSpotShadows!==S||L.numSpotMaps!==P)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=A,i.point.length=m,i.hemi.length=R,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+P-O,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=O,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=v,L.rectAreaLength=A,L.hemiLength=R,L.numSunShadows=g,L.numDirectionalShadows=b,L.numPointShadows=T,L.numSpotShadows=S,L.numSpotMaps=P,i.version=ME++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let R=c[v];if(R.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(m),u++}else if(R.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(R.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(R.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(R.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(R.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),f++}else if(R.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function n0(n){let t=new _E(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yE(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new n0(n),t.set(s,[o])):r>=a.length?(o=new n0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var EE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vE=`uniform sampler2D shadow_pass;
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
}`,RE=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],PE=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],s0=new Ce,fl=new N,df=new N;function TE(n,t,e){let i=new Qs,s=new Et,r=new Et,a=new Ue,o=new kc,l=new Wc,c={},h=e.maxTextureSize,u={[tr]:zi,[zi]:tr,[pi]:pi},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:EE,fragmentShader:vE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ui;g.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ri(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let m=this.type;this.render=function(T,S,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Kp&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let O=n.getRenderTarget(),L=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),$=n.state;$.setBlending(Rr),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let F=m!==this.type;F&&S.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(W=>W.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,W=T.length;j<W;j++){let it=T[j],K=it.shadow;if(K===void 0){re("WebGLShadowMap:",it,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let at=K.getFrameExtents();s.multiply(at),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,K.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=Y,K.map===null||F===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===wa){if(it.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new xn(s.x,s.y,{format:ir,type:jn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),K.map.texture.name=it.name+".shadowMap",K.map.depthTexture=new ws(s.x,s.y,rn),K.map.depthTexture.name=it.name+".shadowMapDepth",K.map.depthTexture.format=rs,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=hi,K.map.depthTexture.magFilter=hi}else it.isPointLight?(K.map=new ml(s.x),K.map.depthTexture=new Jo(s.x,Gn)):(K.map=new xn(s.x,s.y),K.map.depthTexture=new ws(s.x,s.y,Gn)),K.map.depthTexture.name=it.name+".shadowMap",K.map.depthTexture.format=rs,this.type===vr?(K.map.depthTexture.compareFunction=Y?$d:Xd,K.map.depthTexture.minFilter=nn,K.map.depthTexture.magFilter=nn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=hi,K.map.depthTexture.magFilter=hi);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let ut=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();it.isPointLight!==!0&&K.updateMatrices(it,P);let Pt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:P.layers;for(let Tt=0;Tt<ut;Tt++){let zt=K.getCamera(Tt);if(it.isPointLight){let ct=K.camera,Ct=K.matrix,Ht=it.distance||ct.far;Ht!==ct.far&&(ct.far=Ht,ct.updateProjectionMatrix()),fl.setFromMatrixPosition(it.matrixWorld),ct.position.copy(fl),df.copy(ct.position),df.add(RE[Tt]),ct.up.copy(PE[Tt]),ct.lookAt(df),ct.updateMatrixWorld(),Ct.makeTranslation(-fl.x,-fl.y,-fl.z),s0.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),K._frustum.setFromProjectionMatrix(s0,ct.coordinateSystem,ct.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,Tt),n.clear();else{Tt===0&&(n.setRenderTarget(K.map),n.clear());let ct=K.getViewport(Tt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),$.viewport(a)}i=K.getFrustum(Tt),R(S,P,zt,it,Pt,this.type)}K.isPointLightShadow!==!0&&this.type===wa&&v(K,P),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(O,L,B)};function v(T,S){let P=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new xn(s.x,s.y,{format:ir,type:jn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,P,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,P,f,_,null)}function A(T,S,P,O){let L=null,B=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)L=B;else if(L=P.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let $=L.uuid,F=S.uuid,j=c[$];j===void 0&&(j={},c[$]=j);let W=j[F];W===void 0&&(W=L.clone(),j[F]=W,S.addEventListener("dispose",b)),L=W}if(L.visible=S.visible,L.wireframe=S.wireframe,O===wa?L.side=S.shadowSide!==null?S.shadowSide:S.side:L.side=S.shadowSide!==null?S.shadowSide:u[S.side],L.alphaMap=S.alphaMap,L.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,L.map=S.map,L.clipShadows=S.clipShadows,L.clippingPlanes=S.clippingPlanes,L.clipIntersection=S.clipIntersection,L.displacementMap=S.displacementMap,L.displacementScale=S.displacementScale,L.displacementBias=S.displacementBias,L.wireframeLinewidth=S.wireframeLinewidth,L.linewidth=S.linewidth,P.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let $=n.properties.get(L);$.light=P}return L}function R(T,S,P,O,L,B){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===wa)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let j=t.update(T),W=T.material;if(Array.isArray(W)){let it=j.groups;for(let K=0,at=it.length;K<at;K++){let Y=it[K],ut=W[Y.materialIndex];if(ut&&ut.visible){let Pt=A(T,ut,O,B);T.onBeforeShadow(n,T,S,P,j,Pt,Y),n.renderBufferDirect(P,null,j,Pt,T,Y),T.onAfterShadow(n,T,S,P,j,Pt,Y)}}}else if(W.visible){let it=A(T,W,O,B);T.onBeforeShadow(n,T,S,P,j,it,null),n.renderBufferDirect(P,null,j,it,T,null),T.onAfterShadow(n,T,S,P,j,it,null)}}let F=T.children;for(let j=0,W=F.length;j<W;j++)R(F[j],S,P,O,L,B)}function b(T){T.target.removeEventListener("dispose",b);for(let P in c){let O=c[P],L=T.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function bE(n,t){function e(){let I=!1,st=new Ue,ft=null,St=new Ue(0,0,0,0);return{setMask:function(yt){ft!==yt&&!I&&(n.colorMask(yt,yt,yt,yt),ft=yt)},setLocked:function(yt){I=yt},setClear:function(yt,Mt,Vt,mt,te){te===!0&&(yt*=mt,Mt*=mt,Vt*=mt),st.set(yt,Mt,Vt,mt),St.equals(st)===!1&&(n.clearColor(yt,Mt,Vt,mt),St.copy(st))},reset:function(){I=!1,ft=null,St.set(-1,0,0,0)}}}function i(){let I=!1,st=!1,ft=null,St=null,yt=null;return{setReversed:function(Mt){if(st!==Mt){let Vt=t.get("EXT_clip_control");Mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),st=Mt;let mt=yt;yt=null,this.setClear(mt)}},getReversed:function(){return st},setTest:function(Mt){Mt?dt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(Mt){ft!==Mt&&!I&&(n.depthMask(Mt),ft=Mt)},setFunc:function(Mt){if(st&&(Mt=wm[Mt]),St!==Mt){switch(Mt){case wc:n.depthFunc(n.NEVER);break;case Cc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case ha:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case Lc:n.depthFunc(n.GEQUAL);break;case Jc:n.depthFunc(n.GREATER);break;case Oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Mt}},setLocked:function(Mt){I=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,st&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){I=!1,ft=null,St=null,yt=null,st=!1}}}function s(){let I=!1,st=null,ft=null,St=null,yt=null,Mt=null,Vt=null,mt=null,te=null;return{setTest:function(Ut){I||(Ut?dt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(Ut){st!==Ut&&!I&&(n.stencilMask(Ut),st=Ut)},setFunc:function(Ut,xt,ot){(ft!==Ut||St!==xt||yt!==ot)&&(n.stencilFunc(Ut,xt,ot),ft=Ut,St=xt,yt=ot)},setOp:function(Ut,xt,ot){(Mt!==Ut||Vt!==xt||mt!==ot)&&(n.stencilOp(Ut,xt,ot),Mt=Ut,Vt=xt,mt=ot)},setLocked:function(Ut){I=Ut},setClear:function(Ut){te!==Ut&&(n.clearStencil(Ut),te=Ut)},reset:function(){I=!1,st=null,ft=null,St=null,yt=null,Mt=null,Vt=null,mt=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,A=null,R=null,b=null,T=null,S=null,P=new he(0,0,0),O=0,L=!1,B=null,$=null,F=null,j=null,W=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,at=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=at>=1):Y.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=at>=2);let ut=null,Pt={},Tt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),ct=new Ue().fromArray(Tt),Ct=new Ue().fromArray(zt);function Ht(I,st,ft,St){let yt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(I,Mt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<ft;Vt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(st+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return Mt}let Gt={};Gt[n.TEXTURE_2D]=Ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(n.DEPTH_TEST),a.setFunc(ha),It(!1),ie(Cd),dt(n.CULL_FACE),Rt(Rr);function dt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Bt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Fe(I,st){return I===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===st&&d[n.READ_FRAMEBUFFER]===st?!1:(n.bindFramebuffer(n.FRAMEBUFFER,st),d[n.DRAW_FRAMEBUFFER]=st,d[n.READ_FRAMEBUFFER]=st,!0):d[I]===st?!1:(n.bindFramebuffer(I,st),d[I]=st,!0)}function kt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),d[I]||null}function ce(I,st){let ft=g,St=!1;if(I){ft=f.get(st),ft===void 0&&(ft=[],f.set(st,ft));let yt=I.textures;if(ft.length!==yt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Vt=yt.length;Mt<Vt;Mt++)ft[Mt]=n.COLOR_ATTACHMENT0+Mt;ft.length=yt.length,St=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,St=!0);St&&n.drawBuffers(ft)}function Se(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let gt={[Pr]:n.FUNC_ADD,[$p]:n.FUNC_SUBTRACT,[Yp]:n.FUNC_REVERSE_SUBTRACT};gt[tm]=n.MIN,gt[em]=n.MAX;let vt={[im]:n.ZERO,[nm]:n.ONE,[sm]:n.SRC_COLOR,[Jd]:n.SRC_ALPHA,[hm]:n.SRC_ALPHA_SATURATE,[lm]:n.DST_COLOR,[am]:n.DST_ALPHA,[rm]:n.ONE_MINUS_SRC_COLOR,[Od]:n.ONE_MINUS_SRC_ALPHA,[cm]:n.ONE_MINUS_DST_COLOR,[om]:n.ONE_MINUS_DST_ALPHA,[um]:n.CONSTANT_COLOR,[dm]:n.ONE_MINUS_CONSTANT_COLOR,[fm]:n.CONSTANT_ALPHA,[pm]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(I,st,ft,St,yt,Mt,Vt,mt,te,Ut){if(I===Rr){p===!0&&(Bt(n.BLEND),p=!1);return}if(p===!1&&(dt(n.BLEND),p=!0),I!==Xp){if(I!==m||Ut!==L){if((v!==Pr||b!==Pr)&&(n.blendEquation(n.FUNC_ADD),v=Pr,b=Pr),Ut)switch(I){case Ca:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Id:n.blendFunc(n.ONE,n.ONE);break;case Nd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ld:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:se("WebGLState: Invalid blending: ",I);break}else switch(I){case Ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Id:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nd:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ld:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",I);break}A=null,R=null,T=null,S=null,P.set(0,0,0),O=0,m=I,L=Ut}return}yt=yt||st,Mt=Mt||ft,Vt=Vt||St,(st!==v||yt!==b)&&(n.blendEquationSeparate(gt[st],gt[yt]),v=st,b=yt),(ft!==A||St!==R||Mt!==T||Vt!==S)&&(n.blendFuncSeparate(vt[ft],vt[St],vt[Mt],vt[Vt]),A=ft,R=St,T=Mt,S=Vt),(mt.equals(P)===!1||te!==O)&&(n.blendColor(mt.r,mt.g,mt.b,te),P.copy(mt),O=te),m=I,L=!1}function Ft(I,st){I.side===pi?Bt(n.CULL_FACE):dt(n.CULL_FACE);let ft=I.side===zi;st&&(ft=!ft),It(ft),I.blending===Ca&&I.transparent===!1?Rt(Rr):Rt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let St=I.stencilWrite;o.setTest(St),St&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Me(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(I){B!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),B=I)}function ie(I){I!==kp?(dt(n.CULL_FACE),I!==$&&(I===Cd?n.cullFace(n.BACK):I===Wp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),$=I}function Xt(I){I!==F&&(K&&n.lineWidth(I),F=I)}function Me(I,st,ft){I?(dt(n.POLYGON_OFFSET_FILL),(j!==st||W!==ft)&&(j=st,W=ft,a.getReversed()&&(st=-st,ft=-ft),n.polygonOffset(st,ft))):Bt(n.POLYGON_OFFSET_FILL)}function ae(I){I?dt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function Re(I){I===void 0&&(I=n.TEXTURE0+it-1),ut!==I&&(n.activeTexture(I),ut=I)}function z(I,st,ft){ft===void 0&&(ut===null?ft=n.TEXTURE0+it-1:ft=ut);let St=Pt[ft];St===void 0&&(St={type:void 0,texture:void 0},Pt[ft]=St),(St.type!==I||St.texture!==st)&&(ut!==ft&&(n.activeTexture(ft),ut=ft),n.bindTexture(I,st||Gt[I]),St.type=I,St.texture=st)}function Qe(){let I=Pt[ut];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function pe(){try{n.compressedTexImage2D(...arguments)}catch(I){se("WebGLState:",I)}}function ze(){try{n.compressedTexImage3D(...arguments)}catch(I){se("WebGLState:",I)}}function _t(){try{n.texSubImage2D(...arguments)}catch(I){se("WebGLState:",I)}}function qe(){try{n.texSubImage3D(...arguments)}catch(I){se("WebGLState:",I)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){se("WebGLState:",I)}}function Z(){try{n.compressedTexSubImage3D(...arguments)}catch(I){se("WebGLState:",I)}}function E(){try{n.texStorage2D(...arguments)}catch(I){se("WebGLState:",I)}}function M(){try{n.texStorage3D(...arguments)}catch(I){se("WebGLState:",I)}}function J(){try{n.texImage2D(...arguments)}catch(I){se("WebGLState:",I)}}function rt(){try{n.texImage3D(...arguments)}catch(I){se("WebGLState:",I)}}function V(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function q(I,st){u[I]!==st&&(n.pixelStorei(I,st),u[I]=st)}function ht(I){ct.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ct.copy(I))}function k(I){Ct.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Ct.copy(I))}function nt(I,st){let ft=c.get(st);ft===void 0&&(ft=new WeakMap,c.set(st,ft));let St=ft.get(I);St===void 0&&(St=n.getUniformBlockIndex(st,I.name),n.uniformBlockBinding(st,St,St),ft.set(I,St))}function G(I,st,ft){let yt=c.get(st).get(I);l[yt]!==ft&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,ft),l[yt]=ft)}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ut=null,Pt={},d={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,A=null,R=null,b=null,T=null,S=null,P=new he(0,0,0),O=0,L=!1,B=null,$=null,F=null,j=null,W=null,ct.set(0,0,n.canvas.width,n.canvas.height),Ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Bt,bindFramebuffer:Fe,getBoundFramebuffer:kt,drawBuffers:ce,useProgram:Se,setBlending:Rt,setMaterial:Ft,setFlipSided:It,setCullFace:ie,setLineWidth:Xt,setPolygonOffset:Me,setScissorTest:ae,activeTexture:Re,bindTexture:z,unbindTexture:Qe,compressedTexImage2D:pe,compressedTexImage3D:ze,texImage2D:J,texImage3D:rt,pixelStorei:q,getParameter:V,updateUBOMapping:nt,uniformBlockBinding:G,texStorage2D:E,texStorage3D:M,texSubImage2D:_t,texSubImage3D:qe,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Z,scissor:ht,viewport:k,reset:bt}}function AE(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return p?new OffscreenCanvas(E,M):fa("canvas")}function v(E,M,J){let rt=1,V=Z(E);if((V.width>J||V.height>J)&&(rt=J/Math.max(V.width,V.height)),rt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(rt*V.width),ht=Math.floor(rt*V.height);d===void 0&&(d=m(q,ht));let k=M?m(q,ht):d;return k.width=q,k.height=ht,k.getContext("2d").drawImage(E,0,0,q,ht),re("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+q+"x"+ht+")."),k}else return"data"in E&&re("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),E;return E}function A(E){return E.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function R(E){n.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,M,J,rt,V,q=!1){if(E!==null){if(n[E]!==void 0)return n[E];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ht;rt&&(ht=t.get("EXT_texture_norm16"),ht||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=M;if(M===n.RED&&(J===n.FLOAT&&(k=n.R32F),J===n.HALF_FLOAT&&(k=n.R16F),J===n.UNSIGNED_BYTE&&(k=n.R8),J===n.UNSIGNED_SHORT&&ht&&(k=ht.R16_EXT),J===n.SHORT&&ht&&(k=ht.R16_SNORM_EXT)),M===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(k=n.R8UI),J===n.UNSIGNED_SHORT&&(k=n.R16UI),J===n.UNSIGNED_INT&&(k=n.R32UI),J===n.BYTE&&(k=n.R8I),J===n.SHORT&&(k=n.R16I),J===n.INT&&(k=n.R32I)),M===n.RG&&(J===n.FLOAT&&(k=n.RG32F),J===n.HALF_FLOAT&&(k=n.RG16F),J===n.UNSIGNED_BYTE&&(k=n.RG8),J===n.UNSIGNED_SHORT&&ht&&(k=ht.RG16_EXT),J===n.SHORT&&ht&&(k=ht.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(k=n.RG8UI),J===n.UNSIGNED_SHORT&&(k=n.RG16UI),J===n.UNSIGNED_INT&&(k=n.RG32UI),J===n.BYTE&&(k=n.RG8I),J===n.SHORT&&(k=n.RG16I),J===n.INT&&(k=n.RG32I)),M===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(k=n.RGB8UI),J===n.UNSIGNED_SHORT&&(k=n.RGB16UI),J===n.UNSIGNED_INT&&(k=n.RGB32UI),J===n.BYTE&&(k=n.RGB8I),J===n.SHORT&&(k=n.RGB16I),J===n.INT&&(k=n.RGB32I)),M===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),J===n.UNSIGNED_INT&&(k=n.RGBA32UI),J===n.BYTE&&(k=n.RGBA8I),J===n.SHORT&&(k=n.RGBA16I),J===n.INT&&(k=n.RGBA32I)),M===n.RGB&&(J===n.UNSIGNED_SHORT&&ht&&(k=ht.RGB16_EXT),J===n.SHORT&&ht&&(k=ht.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),M===n.RGBA){let nt=q?Po:Ae.getTransfer(V);J===n.FLOAT&&(k=n.RGBA32F),J===n.HALF_FLOAT&&(k=n.RGBA16F),J===n.UNSIGNED_BYTE&&(k=nt===je?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&ht&&(k=ht.RGBA16_EXT),J===n.SHORT&&ht&&(k=ht.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function S(E,M){let J;return E?M===null||M===Gn||M===br?J=n.DEPTH24_STENCIL8:M===rn?J=n.DEPTH32F_STENCIL8:M===Ia&&(J=n.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gn||M===br?J=n.DEPTH_COMPONENT24:M===rn?J=n.DEPTH_COMPONENT32F:M===Ia&&(J=n.DEPTH_COMPONENT16),J}function P(E,M){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==hi&&E.minFilter!==nn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function O(E){let M=new WeakRef(E);i.get(E).__ref=M,g.add(M),_.register(E,M,M)}function L(E){let M=i.get(E).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function B(E){F(E.target)}function $(E){j(E.target)}function F(E){E.removeEventListener("dispose",B),L(E),it(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function j(E){E.removeEventListener("dispose",$),L(E),at(E)}function W(){for(let E of g){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?j(M):F(M))}g.clear(),u.clear()}function it(E){let M=i.get(E);if(M.__webglInit===void 0)return;let J=E.source,rt=f.get(J);if(rt){let V=rt[M.__cacheKey];V.usedTimes--,V.usedTimes===0&&K(E),Object.keys(rt).length===0&&f.delete(J)}i.remove(E)}function K(E){let M=i.get(E);n.deleteTexture(M.__webglTexture);let J=E.source,rt=f.get(J);delete rt[M.__cacheKey],a.memory.textures--}function at(E){let M=i.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let J=E.depthTexture;if(J&&J.renderTarget===E&&F(J),E.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(M.__webglFramebuffer[V]))for(let q=0;q<M.__webglFramebuffer[V].length;q++)n.deleteFramebuffer(M.__webglFramebuffer[V][q]);else n.deleteFramebuffer(M.__webglFramebuffer[V]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[V])}else{if(Array.isArray(M.__webglFramebuffer))for(let V=0;V<M.__webglFramebuffer.length;V++)n.deleteFramebuffer(M.__webglFramebuffer[V]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let V=0;V<M.__webglColorRenderbuffer.length;V++)M.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[V]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let rt=E.textures;for(let V=0,q=rt.length;V<q;V++){let ht=i.get(rt[V]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(rt[V])}i.remove(E)}let Y=0;function ut(){Y=0}function Pt(){return Y}function Tt(E){Y=E}function zt(){let E=Y;return E>=s.maxTextures&&re("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function ct(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Ct(E,M){let J=i.get(E);if(E.isVideoTexture&&qe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&J.__version!==E.version){let rt=E.image;if(rt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(J,E,M);return}}else E.isExternalTexture&&(J.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+M)}function Ht(E,M){let J=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&J.__version!==E.version){Rt(J,E,M);return}else E.isExternalTexture&&(J.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+M)}function Gt(E,M){let J=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&J.__version!==E.version){Rt(J,E,M);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+M)}function dt(E,M){let J=i.get(E);if(E.version>0&&J.__version!==E.version){Ft(J,E,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+M)}let Bt={[Sr]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},Fe={[hi]:n.NEAREST,[lh]:n.NEAREST_MIPMAP_NEAREST,[Gd]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[Sm]:n.LINEAR_MIPMAP_NEAREST,[Tr]:n.LINEAR_MIPMAP_LINEAR},kt={[ym]:n.NEVER,[Yd]:n.ALWAYS,[Em]:n.LESS,[Xd]:n.LEQUAL,[vm]:n.EQUAL,[$d]:n.GEQUAL,[Rm]:n.GREATER,[Pm]:n.NOTEQUAL};function ce(E,M){let J=M.magFilter,rt=M.minFilter;if(M.type===rn&&M.format!==rs&&M.format!==hs&&t.has("OES_texture_float_linear")===!1&&((J!==hi||rt!==hi&&rt!==lh)&&ss("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=hi,rt=rt!==hi&&rt!==nn&&M.mipmaps.length>0?lh:hi),n.texParameteri(E,n.TEXTURE_WRAP_S,Bt[M.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Bt[M.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Bt[M.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Fe[J]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Fe[rt]),M.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hi||M.minFilter!==Gd&&M.minFilter!==Tr||M.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Se(E,M){let J=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",B),O(M));let rt=M.source,V=f.get(rt);V===void 0&&(V={},f.set(rt,V));let q=ct(M);if(q!==E.__cacheKey){V[q]===void 0&&(V[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),V[q].usedTimes++;let ht=V[E.__cacheKey];ht!==void 0&&(V[E.__cacheKey].usedTimes--,ht.usedTimes===0&&K(M)),E.__cacheKey=q,E.__webglTexture=V[q].texture}return J}function gt(E,M,J){return Math.floor(Math.floor(E/J)/M)}function vt(E,M,J,rt){let q=E.updateRanges;if(q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,J,rt,M.data);else{q.sort((bt,I)=>bt.start-I.start);let ht=0;for(let bt=1;bt<q.length;bt++){let I=q[ht],st=q[bt],ft=I.start+I.count,St=gt(st.start,M.width,4),yt=gt(I.start,M.width,4);st.start<=ft+1&&St===yt&&gt(st.start+st.count-1,M.width,4)===St?I.count=Math.max(I.count,st.start+st.count-I.start):(++ht,q[ht]=st)}q.length=ht+1;let k=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),G=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let bt=0,I=q.length;bt<I;bt++){let st=q[bt],ft=Math.floor(st.start/4),St=Math.ceil(st.count/4),yt=ft%M.width,Mt=Math.floor(ft/M.width),Vt=St,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,yt,Mt,Vt,mt,J,rt,M.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,k),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function Rt(E,M,J){let rt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=n.TEXTURE_3D);let V=Se(E,M),q=M.source;e.bindTexture(rt,E.__webglTexture,n.TEXTURE0+J);let ht=i.get(q);if(q.version!==ht.__version||V===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let mt=Ae.getPrimaries(Ae.workingColorSpace),te=M.colorSpace===Ls?null:Ae.getPrimaries(M.colorSpace),Ut=M.colorSpace===Ls||mt===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let nt=v(M.image,!1,s.maxTextureSize);nt=Yt(M,nt);let G=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),I=T(M.internalFormat,G,bt,M.normalized,M.colorSpace,M.isVideoTexture);ce(rt,M);let st,ft=M.mipmaps,St=M.isVideoTexture!==!0,yt=ht.__version===void 0||V===!0,Mt=q.dataReady,Vt=P(M,nt);if(M.isDepthTexture)I=S(M.format===hs,M.type),yt&&(St?e.texStorage2D(n.TEXTURE_2D,1,I,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,I,nt.width,nt.height,0,G,bt,null));else if(M.isDataTexture)if(ft.length>0){St&&yt&&e.texStorage2D(n.TEXTURE_2D,Vt,I,ft[0].width,ft[0].height);for(let mt=0,te=ft.length;mt<te;mt++)st=ft[mt],St?Mt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,st.width,st.height,G,bt,st.data):e.texImage2D(n.TEXTURE_2D,mt,I,st.width,st.height,0,G,bt,st.data);M.generateMipmaps=!1}else St?(yt&&e.texStorage2D(n.TEXTURE_2D,Vt,I,nt.width,nt.height),Mt&&vt(M,nt,G,bt)):e.texImage2D(n.TEXTURE_2D,0,I,nt.width,nt.height,0,G,bt,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){St&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,I,ft[0].width,ft[0].height,nt.depth);for(let mt=0,te=ft.length;mt<te;mt++)if(st=ft[mt],M.format!==Qn)if(G!==null)if(St){if(Mt)if(M.layerUpdates.size>0){let Ut=hf(st.width,st.height,M.format,M.type);for(let xt of M.layerUpdates){let ot=st.data.subarray(xt*Ut/st.data.BYTES_PER_ELEMENT,(xt+1)*Ut/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,xt,st.width,st.height,1,G,ot)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,st.width,st.height,nt.depth,G,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,I,st.width,st.height,nt.depth,0,st.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,st.width,st.height,nt.depth,G,bt,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,I,st.width,st.height,nt.depth,0,G,bt,st.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{St&&yt&&e.texStorage2D(n.TEXTURE_2D,Vt,I,ft[0].width,ft[0].height);for(let mt=0,te=ft.length;mt<te;mt++)st=ft[mt],M.format!==Qn?G!==null?St?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,st.width,st.height,G,st.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,I,st.width,st.height,0,st.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Mt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,st.width,st.height,G,bt,st.data):e.texImage2D(n.TEXTURE_2D,mt,I,st.width,st.height,0,G,bt,st.data)}else if(M.isDataArrayTexture)if(St){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,I,nt.width,nt.height,nt.depth),Mt)if(M.layerUpdates.size>0){let mt=hf(nt.width,nt.height,M.format,M.type);for(let te of M.layerUpdates){let Ut=nt.data.subarray(te*mt/nt.data.BYTES_PER_ELEMENT,(te+1)*mt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,nt.width,nt.height,1,G,bt,Ut)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,G,bt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,nt.width,nt.height,nt.depth,0,G,bt,nt.data);else if(M.isData3DTexture)St?(yt&&e.texStorage3D(n.TEXTURE_3D,Vt,I,nt.width,nt.height,nt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,G,bt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,I,nt.width,nt.height,nt.depth,0,G,bt,nt.data);else if(M.isFramebufferTexture){if(yt)if(St)e.texStorage2D(n.TEXTURE_2D,Vt,I,nt.width,nt.height);else{let mt=nt.width,te=nt.height;for(let Ut=0;Ut<Vt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,I,mt,te,0,G,bt,null),mt>>=1,te>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let mt=n.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==mt){mt.appendChild(nt),u.add(M),mt.onpaint=ot=>{let At=ot.changedElements;for(let jt of u)At.includes(jt.image)&&(jt.needsUpdate=!0)},mt.requestPaint();return}let te;try{te=mt.getElementImageDefaultSize(nt)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;mt.requestPaint();return}let Ut=Math.ceil(te.width),xt=Math.ceil(te.height);if(Ut===0||xt===0)return;(yt||E.__width!==Ut||E.__height!==xt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,xt,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Ut,E.__height=xt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:Ut,height:xt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ft.length>0){if(St&&yt){let mt=Z(ft[0]);e.texStorage2D(n.TEXTURE_2D,Vt,I,mt.width,mt.height)}for(let mt=0,te=ft.length;mt<te;mt++)st=ft[mt],St?Mt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,G,bt,st):e.texImage2D(n.TEXTURE_2D,mt,I,G,bt,st);M.generateMipmaps=!1}else if(St){if(yt){let mt=Z(nt);e.texStorage2D(n.TEXTURE_2D,Vt,I,mt.width,mt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,G,bt,nt)}else e.texImage2D(n.TEXTURE_2D,0,I,G,bt,nt);A(M)&&M.mipmapsAutoUpdate===!0&&R(rt),ht.__version=q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Ft(E,M,J){if(M.image.length!==6)return;let rt=Se(E,M),V=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+J);let q=i.get(V);if(V.version!==q.__version||rt===!0){e.activeTexture(n.TEXTURE0+J);let ht=Ae.getPrimaries(Ae.workingColorSpace),k=M.colorSpace===Ls?null:Ae.getPrimaries(M.colorSpace),nt=M.colorSpace===Ls||ht===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let G=M.isCompressedTexture||M.image[0].isCompressedTexture,bt=M.image[0]&&M.image[0].isDataTexture,I=[];for(let xt=0;xt<6;xt++)!G&&!bt?I[xt]=v(M.image[xt],!0,s.maxCubemapSize):I[xt]=bt?M.image[xt].image:M.image[xt],I[xt]=Yt(M,I[xt]);let st=I[0],ft=r.convert(M.format,M.colorSpace),St=r.convert(M.type),yt=T(M.internalFormat,ft,St,M.normalized,M.colorSpace),Mt=M.isVideoTexture!==!0,Vt=q.__version===void 0||rt===!0,mt=V.dataReady,te=P(M,st);ce(n.TEXTURE_CUBE_MAP,M);let Ut;if(M.isDepthTexture){if(yt=S(M.format===hs,M.type),Vt)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,st.width,st.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,yt,st.width,st.height,0,ft,St,null)}else if(G){Mt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,yt,st.width,st.height);for(let xt=0;xt<6;xt++){Ut=I[xt].mipmaps;for(let ot=0;ot<Ut.length;ot++){let At=Ut[ot];M.format!==Qn?ft!==null?Mt?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ot,0,0,At.width,At.height,ft,At.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ot,yt,At.width,At.height,0,At.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ot,0,0,At.width,At.height,ft,St,At.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ot,yt,At.width,At.height,0,ft,St,At.data)}}}else{if(Ut=M.mipmaps,Mt&&Vt){Ut.length>0&&te++;let xt=Z(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,yt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){Mt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,I[xt].width,I[xt].height,ft,St,I[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,yt,I[xt].width,I[xt].height,0,ft,St,I[xt].data);for(let ot=0;ot<Ut.length;ot++){let jt=Ut[ot].image[xt].image;Mt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ot+1,0,0,jt.width,jt.height,ft,St,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ot+1,yt,jt.width,jt.height,0,ft,St,jt.data)}}else{Mt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ft,St,I[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,yt,ft,St,I[xt]);for(let ot=0;ot<Ut.length;ot++){let At=Ut[ot];Mt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ot+1,0,0,ft,St,At.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ot+1,yt,ft,St,At.image[xt])}}}A(M)&&M.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),q.__version=V.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function It(E,M,J,rt,V,q){let ht=r.convert(J.format,J.colorSpace),k=r.convert(J.type),nt=T(J.internalFormat,ht,k,J.normalized,J.colorSpace),G=i.get(M),bt=i.get(J);if(bt.__renderTarget=M,!G.__hasExternalTextures){let I=Math.max(1,M.width>>q),st=Math.max(1,M.height>>q);V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?e.texImage3D(V,q,nt,I,st,M.depth,0,ht,k,null):e.texImage2D(V,q,nt,I,st,0,ht,k,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),_t(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,V,bt.__webglTexture,0,ze(M)):(V===n.TEXTURE_2D||V>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,V,bt.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(E,M,J){if(n.bindRenderbuffer(n.RENDERBUFFER,E),M.depthBuffer){let rt=M.depthTexture,V=rt&&rt.isDepthTexture?rt.type:null,q=S(M.stencilBuffer,V),ht=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(M),q,M.width,M.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(M),q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,E)}else{let rt=M.textures;for(let V=0;V<rt.length;V++){let q=rt[V],ht=r.convert(q.format,q.colorSpace),k=r.convert(q.type),nt=T(q.internalFormat,ht,k,q.normalized,q.colorSpace);_t(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(M),nt,M.width,M.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(M),nt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,nt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(E,M,J){let rt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let V=i.get(M.depthTexture);V.__renderTarget=M;let q=rt?M.depthTexture.image[0]:M.depthTexture.image;(!V.__webglTexture||q.width!==M.width||q.height!==M.height)&&(q.width=M.width,q.height=M.height,M.depthTexture.needsUpdate=!0),rt?dt(M.depthTexture,0):Ct(M.depthTexture,0);let ht=V.__webglTexture,k=ze(M),nt=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,G=M.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===rs)_t(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,nt,ht,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,G,nt,ht,0);else if(M.depthTexture.format===hs)_t(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,nt,ht,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,G,nt,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(E){let M=i.get(E),J=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let rt=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let V=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",V)};rt.addEventListener("dispose",V),M.__depthDisposeCallback=V}M.__boundDepthTexture=rt}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(J)for(let rt=0;rt<6;rt++)Xt(M.__webglFramebuffer[rt],E,rt);else E.texture.mipmaps.length>0?Xt(M.__webglFramebuffer[0],E,0):Xt(M.__webglFramebuffer,E,0);else if(J){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=n.createRenderbuffer(),ie(M.__webglDepthbuffer[rt],E,!1);else{let V=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,q)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ie(M.__webglDepthbuffer,E,!1);else{let V=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(E,M,J){let rt=i.get(E);M!==void 0&&It(rt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Me(E)}function Re(E){let M=E.texture,J=i.get(E),rt=i.get(M);E.addEventListener("dispose",$),O(E);let V=E.textures,q=E.isWebGLCubeRenderTarget===!0,ht=V.length>1;if(ht||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=M.version,a.memory.textures++),q){J.__webglFramebuffer=[];for(let k=0;k<6;k++)if(M.mipmaps.length>0){J.__webglFramebuffer[k]=[];for(let nt=0;nt<M.mipmaps.length;nt++)J.__webglFramebuffer[k][nt]=n.createFramebuffer()}else J.__webglFramebuffer[k]=n.createFramebuffer()}else{if(M.mipmaps.length>0){J.__webglFramebuffer=[];for(let k=0;k<M.mipmaps.length;k++)J.__webglFramebuffer[k]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(ht)for(let k=0,nt=V.length;k<nt;k++){let G=i.get(V[k]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&_t(E)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let k=0;k<V.length;k++){let nt=V[k];J.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[k]);let G=r.convert(nt.format,nt.colorSpace),bt=r.convert(nt.type),I=T(nt.internalFormat,G,bt,nt.normalized,nt.colorSpace,E.isXRRenderTarget===!0),st=ze(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,I,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,J.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(J.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),ce(n.TEXTURE_CUBE_MAP,M);for(let k=0;k<6;k++)if(M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)It(J.__webglFramebuffer[k][nt],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,nt);else It(J.__webglFramebuffer[k],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);A(M)?R(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let k=0,nt=V.length;k<nt;k++){let G=V[k],bt=i.get(G),I=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,bt.__webglTexture),ce(I,G),It(J.__webglFramebuffer,E,G,n.COLOR_ATTACHMENT0+k,I,0),A(G)&&R(I)}e.unbindTexture()}else{let k=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(k=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,rt.__webglTexture),ce(k,M),M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)It(J.__webglFramebuffer[nt],E,M,n.COLOR_ATTACHMENT0,k,nt);else It(J.__webglFramebuffer,E,M,n.COLOR_ATTACHMENT0,k,0);A(M)?R(k):M.mipmaps.length>0&&n.texParameteri(k,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Me(E)}function z(E){let M=E.textures;for(let J=0,rt=M.length;J<rt;J++){let V=M[J];if(A(V)&&V.mipmapsAutoUpdate===!0){let q=b(E),ht=i.get(V).__webglTexture;e.bindTexture(q,ht),R(q),e.unbindTexture()}}}let Qe=[];function pe(E){if(E.samples>0){if(_t(E)===!1){let M=E.textures,J=E.width,rt=E.height,V=n.COLOR_BUFFER_BIT,q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(E),k=M.length>1;if(k)for(let G=0;G<M.length;G++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let G=0;G<M.length;G++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(V|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(V|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[G]);let bt=i.get(M[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,J,rt,0,0,J,rt,V,n.NEAREST),l===!0&&(Qe.length=0,Qe.push(n.COLOR_ATTACHMENT0+G),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Qe.push(q),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let G=0;G<M.length;G++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,ht.__webglColorRenderbuffer[G]);let bt=i.get(M[G]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ze(E){return Math.min(s.maxSamples,E.samples)}function _t(E){let M=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qe(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Yt(E,M){let J=E.colorSpace,rt=E.format,V=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||J!==Ro&&J!==Ls&&(Ae.getTransfer(J)===je?(rt!==Qn||V!==dn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",J)),M}function Z(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=ut,this.getTextureUnits=Pt,this.setTextureUnits=Tt,this.setTexture2D=Ct,this.setTexture2DArray=Ht,this.setTexture3D=Gt,this.setTextureCube=dt,this.rebindTextures=ae,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=It,this.useMultisampledRTT=_t,this.dispose=W}function wE(n,t){function e(i,s=Ls){let r,a=Ae.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jd)return n.BYTE;if(i===Qd)return n.SHORT;if(i===Ia)return n.UNSIGNED_SHORT;if(i===ch)return n.INT;if(i===Gn)return n.UNSIGNED_INT;if(i===rn)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===Wd)return n.ALPHA;if(i===Kd)return n.RGB;if(i===Qn)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===ir)return n.RG;if(i===ph)return n.RG_INTEGER;if(i===mh)return n.RGBA_INTEGER;if(i===sl||i===rl||i===al||i===ol)if(a===je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gh||i===Sh||i===Mh||i===xh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_h||i===yh||i===Eh||i===vh||i===Rh||i===ll||i===Ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_h||i===yh)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vh)return r.COMPRESSED_R11_EAC;if(i===Rh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ll)return r.COMPRESSED_RG11_EAC;if(i===Ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Th||i===bh||i===Ah||i===wh||i===Ch||i===Ih||i===Nh||i===Lh||i===Jh||i===Oh||i===Uh||i===Fh||i===zh||i===Hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Th)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ah)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ch)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dh||i===Bh||i===Zh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Dh)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===Gh||i===cl||i===jh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var CE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IE=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Nn({vertexShader:CE,fragmentShader:IE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ri(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends as{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new _f,m={},v=e.getContextAttributes(),A=null,R=null,b=[],T=[],S=new Et,P=null,O=null,L=new ki;L.viewport=new Ue;let B=new ki;B.viewport=new Ue;let $=[L,B],F=new ah,j=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Ct=b[ct];return Ct===void 0&&(Ct=new Sa,b[ct]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(ct){let Ct=b[ct];return Ct===void 0&&(Ct=new Sa,b[ct]=Ct),Ct.getGripSpace()},this.getHand=function(ct){let Ct=b[ct];return Ct===void 0&&(Ct=new Sa,b[ct]=Ct),Ct.getHandSpace()};function it(ct){let Ct=T.indexOf(ct.inputSource);if(Ct===-1)return;let Ht=b[Ct];Ht!==void 0&&(Ht.update(ct.inputSource,ct.frame,c||a),Ht.dispatchEvent({type:ct.type,data:ct.inputSource}))}function K(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",at);for(let ct=0;ct<b.length;ct++){let Ct=T[ct];Ct!==null&&(T[ct]=null,b[ct].disconnect(Ct))}j=null,W=null,p.reset();for(let ct in m)delete m[ct];if(t.setRenderTarget(A),f=null,d=null,u=null,s=null,R=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(S.width,S.height,!1),O!==null){let ct=O.camera;ct.fov=O.fov,ct.zoom=O.zoom,ct.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,i.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",K),s.addEventListener("inputsourceschange",at),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Gt=null,dt=null;v.depth&&(dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ht=v.stencil?hs:rs,Gt=v.stencil?br:Gn);let Bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new xn(d.textureWidth,d.textureHeight,{format:Qn,type:dn,depthTexture:new ws(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new xn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(ct){for(let Ct=0;Ct<ct.removed.length;Ct++){let Ht=ct.removed[Ct],Gt=T.indexOf(Ht);Gt>=0&&(T[Gt]=null,b[Gt].disconnect(Ht))}for(let Ct=0;Ct<ct.added.length;Ct++){let Ht=ct.added[Ct],Gt=T.indexOf(Ht);if(Gt===-1){for(let Bt=0;Bt<b.length;Bt++)if(Bt>=T.length){T.push(Ht),Gt=Bt;break}else if(T[Bt]===null){T[Bt]=Ht,Gt=Bt;break}if(Gt===-1)break}let dt=b[Gt];dt&&dt.connect(Ht)}}function Y(ct,Ct){Ct===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Ct.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Ct=ct.near,Ht=ct.far;p.texture!==null&&(p.depthNear>0&&(Ct=p.depthNear),p.depthFar>0&&(Ht=p.depthFar)),F.near=B.near=L.near=Ct,F.far=B.far=L.far=Ht,(j!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),j=F.near,W=F.far),F.layers.mask=ct.layers.mask|6,L.layers.mask=F.layers.mask&-5,B.layers.mask=F.layers.mask&-3;let Gt=ct.parent,dt=F.cameras;Y(F,Gt);for(let Bt=0;Bt<dt.length;Bt++)Y(dt[Bt],Gt);F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&ct.isPerspectiveCamera&&(O={camera:ct,fov:ct.fov,zoom:ct.zoom}),ut(ct,F,Gt)};function ut(ct,Ct,Ht){Ht===null?ct.matrix.copy(Ct.matrixWorld):(ct.matrix.copy(Ht.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Ct.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Ct.projectionMatrix),ct.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=ma*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ct){l=ct,d!==null&&(d.fixedFoveation=ct),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ct)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(ct){return m[ct]};let Pt=null;function Tt(ct,Ct){if(h=Ct.getViewerPose(c||a),g=Ct,h!==null){let Ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(R,f.framebuffer),t.setRenderTarget(R));let Gt=!1;Ht.length!==F.cameras.length&&(F.cameras.length=0,Gt=!0);for(let kt=0;kt<Ht.length;kt++){let ce=Ht[kt],Se=null;if(f!==null)Se=f.getViewport(ce);else{let vt=u.getViewSubImage(d,ce);Se=vt.viewport,kt===0&&(t.setRenderTargetTextures(R,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(R))}let gt=$[kt];gt===void 0&&(gt=new ki,gt.layers.enable(kt),gt.viewport=new Ue,$[kt]=gt),gt.matrix.fromArray(ce.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(ce.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Se.x,Se.y,Se.width,Se.height),kt===0&&(F.matrix.copy(gt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Gt===!0&&F.cameras.push(gt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let kt=u.getDepthInformation(Ht[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<Ht.length;kt++){let ce=Ht[kt].camera;if(ce){let Se=m[ce];Se||(Se=new Oo,m[ce]=Se);let gt=u.getCameraImage(ce);Se.sourceTexture=gt}}}}for(let Ht=0;Ht<b.length;Ht++){let Gt=T[Ht],dt=b[Ht];Gt!==null&&dt!==void 0&&dt.update(Gt,Ct,c||a)}Pt&&Pt(ct,Ct),Ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ct}),g=null}let zt=new r0;zt.setAnimationLoop(Tt),this.setAnimationLoop=function(ct){Pt=ct},this.dispose=function(){}}},NE=new Ce,m0=new fe;m0.set(-1,0,0,0,1,0,0,0,1);function LE(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,of(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,A,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,R)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===zi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===zi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),A=v.envMap,R=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(NE.makeRotationFromEuler(R)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(m0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function JE(n,t,e,i){let s={},r={};function a(v,A){let R=A.program;i.uniformBlockBinding(v,R,s[v.id])}function o(v,A){let R=s[v.id];R===void 0&&(g(v),R=l(v),s[v.id]=R,v.addEventListener("dispose",p));let b=A.program;i.updateUBOMapping(v,b);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=n.createBuffer(),R=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],R=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,S=R.length;T<S;T++){let P=R[T];if(Array.isArray(P))for(let O=0,L=P.length;O<L;O++)h(P[O],T,O,b);else h(P,T,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,A,R,b){if(d(v,A,R,b)===!0){let T=v.__offset,S=v.value;if(Array.isArray(S)){let P=0;for(let O=0;O<S.length;O++){let L=S[O],B=_(L,!0);u(L,v.__data,P),P+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(S,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function u(v,A,R){typeof v=="number"||typeof v=="boolean"?A[R]=v:v.isMatrix3?(A[R]=v.elements[0],A[R+1]=v.elements[1],A[R+2]=v.elements[2],A[R+3]=0,A[R+4]=v.elements[3],A[R+5]=v.elements[4],A[R+6]=v.elements[5],A[R+7]=0,A[R+8]=v.elements[6],A[R+9]=v.elements[7],A[R+10]=v.elements[8],A[R+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-R),R):v.toArray(A,R)}function d(v,A,R,b){let T=v.value,S=A+"_"+R;if(Array.isArray(T)){b[S]===void 0&&(b[S]=[]);let P=b[S],O=!1;for(let L=0;L<T.length;L++)f(T[L],P,L)===!0&&(O=!0);return O}return f(T,b,S)}function f(v,A,R){if(A[R]===void 0)return typeof v=="number"||typeof v=="boolean"?A[R]=v:ArrayBuffer.isView(v)?A[R]=v.slice():A[R]=v.clone(),!0;{let b=A[R];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return A[R]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let A=v.uniforms,R=0,b=16;for(let S=0,P=A.length;S<P;S++){let O=Array.isArray(A[S])?A[S]:[A[S]];for(let L=0,B=O.length;L<B;L++){let $=O[L],F=Array.isArray($.value)?$.value:[$.value],j=Array.isArray(A[S])||Array.isArray($.value),W=R;for(let K=0,at=F.length;K<at;K++){let Y=F[K],ut=_(Y,j),Pt=R%b,Tt=Pt%ut.boundary,zt=Pt+Tt;R+=Tt,zt!==0&&b-zt<ut.storage&&(R+=b-zt),K===0&&(W=R),R+=ut.storage}let it=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new it((R-W)/Float32Array.BYTES_PER_ELEMENT),$.__offset=W}}let T=R%b;return T>0&&(R+=b-T),v.__size=R,v.__cache={},this}function _(v,A){let R={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(R.boundary=4,R.storage=4):v.isVector2?(R.boundary=8,R.storage=8):v.isVector3||v.isColor?(R.boundary=16,R.storage=12):v.isVector4?(R.boundary=16,R.storage=16):v.isMatrix3?(R.boundary=16,R.storage=48):v.isMatrix4?(R.boundary=16,R.storage=64):v.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(R.boundary=16,R.storage=v.byteLength):re("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function p(v){let A=v.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var OE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function UE(){return us===null&&(us=new Io(OE,16,16,ir,jn),us.name="DFG_LUT",us.minFilter=nn,us.magFilter=nn,us.wrapS=ns,us.wrapT=ns,us.generateMipmaps=!1,us.needsUpdate=!0),us}var $h=class{constructor(t={}){let{canvas:e=Tm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,p=new Set([mh,ph,fh]),m=new Set([dn,Gn,Ia,br,hh,uh]),v=new Uint32Array(4),A=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,T=null,S=[],P=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,B=!1,$=null,F=null,j=null,W=null;this._outputColorSpace=Ri;let it=0,K=0,at=null,Y=-1,ut=null,Pt=new Ue,Tt=new Ue,zt=null,ct=new he(0),Ct=0,Ht=e.width,Gt=e.height,dt=1,Bt=null,Fe=null,kt=new Ue(0,0,Ht,Gt),ce=new Ue(0,0,Ht,Gt),Se=!1,gt=new Qs,vt=new Bc,Rt=!1,Ft=!1,It=new Ce,ie=new N,Xt=new Ue,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Re(){return at===null?dt:1}let z=i;function Qe(y,U){return e.getContext(y,U)}let pe,ze,_t,qe,Yt,Z,E,M,J,rt,V,q,ht,k,nt,G,bt,I,st,ft,St,yt,Mt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",xt,!1),z===null){let U="webgl2";if(z=Qe(U,y),z===null)throw Qe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(y){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),se("WebGLRenderer: "+y.message),y}function Vt(){pe=new q_(z),pe.init(),St=new wE(z,pe),ze=new U_(z,pe,t,St),_t=new bE(z,pe),ze.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),F=z.createFramebuffer(),j=z.createFramebuffer(),W=z.createFramebuffer(),qe=new K_(z),Yt=new fE,Z=new AE(z,pe,_t,Yt,ze,St,qe),E=new Q_(L),M=new WS(z),yt=new J_(z,M),J=new k_(z,M,qe,yt),rt=new $_(z,J,M,yt,qe),I=new X_(z,ze,Z),nt=new F_(Yt),V=new dE(L,E,pe,ze,yt,nt),q=new LE(L,Yt),ht=new mE,k=new yE(pe),bt=new L_(L,E,_t,rt,g,l),G=new TE(L,rt,ze),Mt=new JE(z,qe,ze,_t),st=new O_(z,pe,qe),ft=new W_(z,pe,qe),qe.programs=V.programs,L.capabilities=ze,L.extensions=pe,L.properties=Yt,L.renderLists=ht,L.shadowMap=G,L.state=_t,L.info=qe}_!==dn&&(O=new ty(_,e.width,e.height,o,s,r));let mt=new yf(L,z);this.xr=mt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let y=pe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=pe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(y){y===void 0||y===dt||(dt=y,this.setSize(Ht,Gt,!1))},this.getSize=function(y){return y.set(Ht,Gt)},this.setSize=function(y,U,tt=!0){if(mt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=y,Gt=U,e.width=Math.floor(y*dt),e.height=Math.floor(U*dt),tt===!0&&(e.style.width=y+"px",e.style.height=U+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Ht*dt,Gt*dt).floor()},this.setDrawingBufferSize=function(y,U,tt){Ht=y,Gt=U,dt=tt,e.width=Math.floor(y*tt),e.height=Math.floor(U*tt),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(_===dn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Pt)},this.getViewport=function(y){return y.copy(kt)},this.setViewport=function(y,U,tt,Q){y.isVector4?kt.set(y.x,y.y,y.z,y.w):kt.set(y,U,tt,Q),_t.viewport(Pt.copy(kt).multiplyScalar(Re()).round())},this.getScissor=function(y){return y.copy(ce)},this.setScissor=function(y,U,tt,Q){y.isVector4?ce.set(y.x,y.y,y.z,y.w):ce.set(y,U,tt,Q),_t.scissor(Tt.copy(ce).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(y){_t.setScissorTest(Se=y)},this.setOpaqueSort=function(y){Bt=y},this.setTransparentSort=function(y){Fe=y},this.getClearColor=function(y){return y.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,tt=!0){let Q=0;if(y){let X=!1;if(at!==null){let Lt=at.texture.format;X=p.has(Lt)}if(X){let Lt=at.texture.type,Zt=m.has(Lt),Jt=bt.getClearColor(),Dt=bt.getClearAlpha(),ee=Jt.r,ne=Jt.g,_e=Jt.b;Zt?(v[0]=ee,v[1]=ne,v[2]=_e,v[3]=Dt,z.clearBufferuiv(z.COLOR,0,v)):(A[0]=ee,A[1]=ne,A[2]=_e,A[3]=Dt,z.clearBufferiv(z.COLOR,0,A))}else Q|=z.COLOR_BUFFER_BIT}U&&(Q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),$=y},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),O!==null&&O.dispose(),bt.dispose(),ht.dispose(),k.dispose(),Z.dispose(),Yt.dispose(),E.dispose(),rt.dispose(),J.dispose(),yt.dispose(),Mt.dispose(),V.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ai),mt.removeEventListener("sessionend",De),xi.stop()};function te(y){y.preventDefault(),To("WebGLRenderer: Context Lost."),B=!0}function Ut(){To("WebGLRenderer: Context Restored."),B=!1;let y=qe.autoReset,U=G.enabled,tt=G.autoUpdate,Q=G.needsUpdate,X=G.type;Vt(),qe.autoReset=y,G.enabled=U,G.autoUpdate=tt,G.needsUpdate=Q,G.type=X}function xt(y){se("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ot(y){let U=y.target;U.removeEventListener("dispose",ot),At(U)}function At(y){jt(y),Yt.remove(y)}function jt(y){let U=Yt.get(y).programs;U!==void 0&&(U.forEach(function(tt){V.releaseProgram(tt)}),(y.isShaderMaterial||y.isNodeMaterial)&&V.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,tt,Q,X,Lt){U===null&&(U=Me);let Zt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Jt=Qt(y,U,tt,Q,X);_t.setMaterial(Q,Zt);let Dt=tt.index,ee=1;if(Q.wireframe===!0){if(Dt=J.getWireframeAttribute(tt),Dt===void 0)return;ee=2}let ne=tt.drawRange,_e=tt.attributes.position,Kt=ne.start*ee,ye=(ne.start+ne.count)*ee;Lt!==null&&(Kt=Math.max(Kt,Lt.start*ee),ye=Math.min(ye,(Lt.start+Lt.count)*ee)),Dt!==null?(Kt=Math.max(Kt,0),ye=Math.min(ye,Dt.count)):_e!=null&&(Kt=Math.max(Kt,0),ye=Math.min(ye,_e.count));let oi=ye-Kt;if(oi<0||oi===1/0)return;yt.setup(X,Q,Jt,tt,Dt);let Ze,Oe=st;if(Dt!==null&&(Ze=M.get(Dt),Oe=ft,Oe.setIndex(Ze)),X.isMesh)Q.wireframe===!0?(_t.setLineWidth(Q.wireframeLinewidth*Re()),Oe.setMode(z.LINES)):Oe.setMode(z.TRIANGLES);else if(X.isLine){let We=Q.linewidth;We===void 0&&(We=1),_t.setLineWidth(We*Re()),X.isLineSegments?Oe.setMode(z.LINES):X.isLineLoop?Oe.setMode(z.LINE_LOOP):Oe.setMode(z.LINE_STRIP)}else X.isPoints?Oe.setMode(z.POINTS):X.isSprite&&Oe.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Oe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let We=X._multiDrawStarts,qt=X._multiDrawCounts,_i=X._multiDrawCount,Ne=Dt?M.get(Dt).bytesPerElement:1,Un=Yt.get(Q).currentProgram.getUniforms();for(let Ci=0;Ci<_i;Ci++)Un.setValue(z,"_gl_DrawID",Ci),Oe.render(We[Ci]/Ne,qt[Ci])}else if(X.isInstancedMesh)Oe.renderInstances(Kt,oi,X.count);else if(tt.isInstancedBufferGeometry){let We=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,qt=Math.min(tt.instanceCount,We);Oe.renderInstances(Kt,oi,qt)}else Oe.render(Kt,oi)};function oe(y,U,tt,Q){$!==null&&y.isNodeMaterial&&$.setObject(Q,y),Rt===!0&&nt.setState(y,tt,!1),y.transparent===!0&&y.side===pi&&y.forceSinglePass===!1?(y.side=zi,y.needsUpdate=!0,ke(y,U,Q),y.side=tr,y.needsUpdate=!0,ke(y,U,Q),y.side=pi):ke(y,U,Q)}this.compile=function(y,U,tt=null){tt===null&&(tt=y),$!==null&&$.renderStart(y,U,tt),T=k.get(tt),T.init(U),P.push(T),tt.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),y!==tt&&y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),$!==null&&$.updateLights(T.state.lightsArray),Ft=this.localClippingEnabled,Rt=nt.init(this.clippingPlanes,Ft),Rt===!0&&nt.setGlobalState(this.clippingPlanes,U),$!==null&&G.render(T.state.shadowsArray,tt,U);let Q=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Lt=X.material;if(Lt)if(Array.isArray(Lt))for(let Zt=0;Zt<Lt.length;Zt++){let Jt=Lt[Zt];oe(Jt,tt,U,X),Q.add(Jt)}else oe(Lt,tt,U,X),Q.add(Lt)}),T=P.pop(),$!==null&&$.renderEnd(),Q},this.compileAsync=function(y,U,tt=null){let Q=this.compile(y,U,tt);return new Promise(X=>{function Lt(){if(Q.forEach(function(Zt){let Dt=Yt.get(Zt).currentProgram;(Dt===void 0||Dt.isReady())&&Q.delete(Zt)}),Q.size===0){X(y);return}setTimeout(Lt,10)}pe.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let $e=null;function di(y){$e&&$e(y)}function ai(){xi.stop()}function De(){xi.start()}let xi=new r0;xi.setAnimationLoop(di),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(y){$e=y,mt.setAnimationLoop(y),y===null?xi.stop():xi.start()},mt.addEventListener("sessionstart",ai),mt.addEventListener("sessionend",De),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;$!==null&&$.renderStart(y,U);let tt=mt.enabled===!0&&mt.isPresenting===!0,Q=O!==null&&(at===null||tt)&&O.begin(L,at);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(U),U=mt.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,U,at),T=k.get(y,P.length),T.init(U),T.state.textureUnits=Z.getTextureUnits(),P.push(T),It.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?vt.setFromArrayCamera(U):gt.setFromProjectionMatrix(It,An,U.reversedDepth),Ft=this.localClippingEnabled,Rt=nt.init(this.clippingPlanes,Ft),b=ht.get(y,S.length),b.init(),S.push(b),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Zt=L.xr.getDepthSensingMesh();Zt!==null&&Nt(Zt,U,-1/0,L.sortObjects)}Nt(y,U,0,L.sortObjects),b.finish(),$!==null&&$.updateLights(T.state.lightsArray),L.sortObjects===!0&&b.sort(Bt,Fe),ae=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ae&&bt.addToRenderList(b,y),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&nt.beginShadows();let X=T.state.shadowsArray;if(G.render(X,y,U),Rt===!0&&nt.endShadows(),(Q&&O.hasRenderPass())===!1){let Zt=b.opaque,Jt=b.transmissive;if(T.setupLights(),U.isArrayCamera){let Dt=U.cameras;if(Jt.length>0)for(let ee=0,ne=Dt.length;ee<ne;ee++){let _e=Dt[ee];He(Zt,Jt,y,_e)}ae&&bt.render(y);for(let ee=0,ne=Dt.length;ee<ne;ee++){let _e=Dt[ee];me(b,y,_e,_e.viewport)}}else Jt.length>0&&He(Zt,Jt,y,U),ae&&bt.render(y),me(b,y,U)}at!==null&&K===0&&(Z.updateMultisampleRenderTarget(at),Z.updateRenderTargetMipmap(at)),Q&&O.end(L),y.isScene===!0&&y.onAfterRender(L,y,U),yt.resetDefaultState(),Y=-1,ut=null,P.pop(),P.length>0?(T=P[P.length-1],Z.setTextureUnits(T.state.textureUnits),Rt===!0&&nt.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,S.pop(),S.length>0?b=S[S.length-1]:b=null,$!==null&&$.renderEnd()};function Nt(y,U,tt,Q){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)tt=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Zt=U.isArrayCamera?vt:gt;if(!y.frustumCulled||y.intersectsFrustum(Zt)){Q&&Xt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(It);let Jt=rt.update(y),Dt=y.material;Dt.visible&&b.push(y,Jt,Dt,tt,Xt.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Zt=U.isArrayCamera?vt:gt;if(!y.frustumCulled||y.intersectsFrustum(Zt)){let Jt=rt.update(y),Dt=y.material;if(Q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Xt.copy(y.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),Xt.copy(Jt.boundingSphere.center)),Xt.applyMatrix4(y.matrixWorld).applyMatrix4(It)),Array.isArray(Dt)){let ee=Jt.groups;for(let ne=0,_e=ee.length;ne<_e;ne++){let Kt=ee[ne],ye=Dt[Kt.materialIndex];ye&&ye.visible&&b.push(y,Jt,ye,tt,Xt.z,Kt,U)}}else Dt.visible&&b.push(y,Jt,Dt,tt,Xt.z,null,U)}}}let Lt=y.children;for(let Zt=0,Jt=Lt.length;Zt<Jt;Zt++)Nt(Lt[Zt],U,tt,Q)}function me(y,U,tt,Q){let{opaque:X,transmissive:Lt,transparent:Zt}=y;T.setupLightsView(tt),Rt===!0&&nt.setGlobalState(L.clippingPlanes,tt),Q&&_t.viewport(Pt.copy(Q)),X.length>0&&Pe(X,U,tt),Lt.length>0&&Pe(Lt,U,tt),Zt.length>0&&Pe(Zt,U,tt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function He(y,U,tt,Q){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){let Kt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new xn(1,1,{generateMipmaps:!0,type:Kt?jn:dn,minFilter:Tr,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Lt=T.state.transmissionRenderTarget[Q.id],Zt=Q.viewport||Pt;Lt.setSize(Zt.z*L.transmissionResolutionScale,Zt.w*L.transmissionResolutionScale);let Jt=L.getRenderTarget(),Dt=L.getActiveCubeFace(),ee=L.getActiveMipmapLevel();L.setRenderTarget(Lt),L.getClearColor(ct),Ct=L.getClearAlpha(),Ct<1&&L.setClearColor(16777215,.5),L.clear(),ae&&bt.render(tt);let ne=L.toneMapping;L.toneMapping=Ln;let _e=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),Rt===!0&&nt.setGlobalState(L.clippingPlanes,Q),Pe(y,tt,Q),Z.updateMultisampleRenderTarget(Lt),Z.updateRenderTargetMipmap(Lt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ye=0,oi=U.length;ye<oi;ye++){let Ze=U[ye],{object:Oe,geometry:We,material:qt,group:_i}=Ze;if(qt.side===pi&&Oe.layers.test(Q.layers)){let Ne=qt.side;qt.side=zi,qt.needsUpdate=!0,Be(Oe,tt,Q,We,qt,_i),qt.side=Ne,qt.needsUpdate=!0,Kt=!0}}Kt===!0&&(Z.updateMultisampleRenderTarget(Lt),Z.updateRenderTargetMipmap(Lt))}L.setRenderTarget(Jt,Dt,ee),L.setClearColor(ct,Ct),_e!==void 0&&(Q.viewport=_e),L.toneMapping=ne}function Pe(y,U,tt){let Q=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Lt=y.length;X<Lt;X++){let Zt=y[X],{object:Jt,geometry:Dt,group:ee}=Zt,ne=Zt.material;ne.allowOverride===!0&&Q!==null&&(ne=Q),Jt.layers.test(tt.layers)&&Be(Jt,U,tt,Dt,ne,ee)}}function Be(y,U,tt,Q,X,Lt){$!==null&&X.isNodeMaterial&&$.setObject(y,X),y.onBeforeRender(L,U,tt,Q,X,Lt),y.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(L,U,tt,Q,y,Lt),X.transparent===!0&&X.side===pi&&X.forceSinglePass===!1?(X.side=zi,X.needsUpdate=!0,L.renderBufferDirect(tt,U,Q,X,y,Lt),X.side=tr,X.needsUpdate=!0,L.renderBufferDirect(tt,U,Q,X,y,Lt),X.side=pi):L.renderBufferDirect(tt,U,Q,X,y,Lt),y.onAfterRender(L,U,tt,Q,X,Lt)}function mi(y){let U=0;for(let tt of y)tt.texture!==null&&U++;return U}function ke(y,U,tt){U.isScene!==!0&&(U=Me);let Q=Yt.get(y),X=T.state.lights,Lt=T.state.shadowsArray,Zt=X.state.version,Jt=V.getParameters(y,X.state,Lt,U,tt,T.state.lightProbeGridArray),Dt=V.getProgramCacheKey(Jt),ee=Q.programs;Q.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,Q.fog=U.fog;let ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Q.envMap=E.get(y.envMap||Q.environment,ne),Q.envMapRotation=Q.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,ee===void 0&&(y.addEventListener("dispose",ot),ee=new Map,Q.programs=ee,Q.programVariants=new Map);let _e=ee.get(Dt);if(_e!==void 0){if(Q.currentProgram===_e&&Q.lightsStateVersion===Zt)return Xn(y,Jt),_e}else Jt.uniforms=V.getUniforms(y),$!==null&&y.isNodeMaterial&&$.build(y,tt,Jt),y.onBeforeCompile(Jt,L),_e=V.acquireProgram(Jt,Dt),ee.set(Dt,_e),Q.uniforms=Jt.uniforms;let Kt=Q.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Kt.clippingPlanes=nt.uniform),Xn(y,Jt),Q.needsLights=xe(y),Q.lightsStateVersion=Zt,Q.needsLights&&(Kt.ambientLightColor.value=X.state.ambient,Kt.sunLights.value=X.state.sun,Kt.sunLightShadows.value=X.state.sunShadow,Kt.directionalLights.value=X.state.directional,Kt.directionalLightShadows.value=X.state.directionalShadow,Kt.spotLights.value=X.state.spot,Kt.spotLightShadows.value=X.state.spotShadow,Kt.rectAreaLights.value=X.state.rectArea,Kt.ltc_1.value=X.state.rectAreaLTC1,Kt.ltc_2.value=X.state.rectAreaLTC2,Kt.pointLights.value=X.state.point,Kt.pointLightShadows.value=X.state.pointShadow,Kt.hemisphereLights.value=X.state.hemi,Kt.sunShadowMatrix.value=X.state.sunShadowMatrix,Kt.sunShadowCascade.value=X.state.sunShadowCascade,Kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Kt.spotLightMatrix.value=X.state.spotLightMatrix,Kt.spotLightMap.value=X.state.spotLightMap,Kt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.numLightProbeGrids=mi(T.state.lightProbeGridArray),Q.currentProgram=_e,Q.uniformsList=null,_e}function gi(y,U,tt,Q,X){let Lt=Yt.get(y),Zt=Lt.currentProgram.id+","+Q+","+X,Jt=Lt.programVariants.get(Zt);return Jt===void 0?(Jt=ke(y,U,tt),Lt.programVariants.set(Zt,Jt)):(Lt.currentProgram=Jt,Lt.uniformsList=null,Lt.outputColorSpace=Q,Lt.toneMapping=X),Jt}function Vi(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=Na.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Xn(y,U){let tt=Yt.get(y);tt.outputColorSpace=U.outputColorSpace,tt.batching=U.batching,tt.batchingColor=U.batchingColor,tt.instancing=U.instancing,tt.instancingColor=U.instancingColor,tt.instancingMorph=U.instancingMorph,tt.skinning=U.skinning,tt.morphTargets=U.morphTargets,tt.morphNormals=U.morphNormals,tt.morphColors=U.morphColors,tt.morphTargetsCount=U.morphTargetsCount,tt.numClippingPlanes=U.numClippingPlanes,tt.numIntersection=U.numClipIntersection,tt.vertexAlphas=U.vertexAlphas,tt.vertexTangents=U.vertexTangents,tt.toneMapping=U.toneMapping}function Qt(y,U,tt,Q,X){U.isScene!==!0&&(U=Me),Z.resetTextureUnits();let Lt=U.fog,Zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?U.environment:null,Jt=at===null?L.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ae.workingColorSpace,Dt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ee=E.get(Q.envMap||Zt,Dt),ne=Q.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,_e=!!tt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Kt=!!tt.morphAttributes.position,ye=!!tt.morphAttributes.normal,oi=!!tt.morphAttributes.color,Ze=Ln;Q.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Ze=L.toneMapping);let Oe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,We=Oe!==void 0?Oe.length:0,qt=Yt.get(Q),_i=T.state.lights;if(Rt===!0&&(Ft===!0||y!==ut)){let Ke=y===ut&&Q.id===Y;nt.setState(Q,y,Ke)}let Ne=!1,Un=!1;Q.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==_i.state.version||X.isBatchedMesh&&qt.batching===!1||!X.isBatchedMesh&&qt.batching===!0||X.isBatchedMesh&&qt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&qt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&qt.instancing===!1||!X.isInstancedMesh&&qt.instancing===!0||X.isSkinnedMesh&&qt.skinning===!1||!X.isSkinnedMesh&&qt.skinning===!0||X.isInstancedMesh&&qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qt.instancingMorph===!1&&X.morphTexture!==null||qt.envMap!==ee||Q.fog===!0&&qt.fog!==Lt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==nt.numPlanes||qt.numIntersection!==nt.numIntersection)||qt.vertexAlphas!==ne||qt.vertexTangents!==_e||qt.morphTargets!==Kt||qt.morphNormals!==ye||qt.morphColors!==oi||qt.morphTargetsCount!==We||qt.numLightProbeGrids!==mi(T.state.lightProbeGridArray)?Ne=!0:(qt.outputColorSpace!==Jt||qt.toneMapping!==Ze)&&(Un=!0):(Ne=!0,qt.__version=Q.version);let Ci=qt.currentProgram;(Ne===!0||Un===!0)&&(Ci=Un===!0?gi(Q,U,X,Jt,Ze):ke(Q,U,X),$&&Q.isNodeMaterial&&$.onUpdateProgram(Q,Ci,qt));let Ss=!1,yi=!1,Ms=!1,ge=Ci.getUniforms(),Ve=qt.uniforms;if(_t.useProgram(Ci.program)&&(Ss=!0,yi=!0,Ms=!0),Q.id!==Y&&(Y=Q.id,yi=!0),Ss||ut!==y){_t.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ge.setValue(z,"projectionMatrix",y.projectionMatrix),ge.setValue(z,"viewMatrix",y.matrixWorldInverse);let fi=ge.map.cameraPosition;fi!==void 0&&fi.setValue(z,ie.setFromMatrixPosition(y.matrixWorld)),ze.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ge.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),ut!==y&&(ut=y,yi=!0,Ms=!0)}if(qt.needsLights&&(_i.state.sunShadowMap.length>0&&ge.setValue(z,"sunShadowMap",_i.state.sunShadowMap,Z),_i.state.directionalShadowMap.length>0&&ge.setValue(z,"directionalShadowMap",_i.state.directionalShadowMap,Z),_i.state.spotShadowMap.length>0&&ge.setValue(z,"spotShadowMap",_i.state.spotShadowMap,Z),_i.state.pointShadowMap.length>0&&ge.setValue(z,"pointShadowMap",_i.state.pointShadowMap,Z)),X.isSkinnedMesh){ge.setOptional(z,X,"bindMatrix"),ge.setOptional(z,X,"bindMatrixInverse");let Ke=X.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ge.setValue(z,"boneTexture",Ke.boneTexture,Z))}X.isBatchedMesh&&(ge.setOptional(z,X,"batchingTexture"),ge.setValue(z,"batchingTexture",X._matricesTexture,Z),ge.setOptional(z,X,"batchingIdTexture"),ge.setValue(z,"batchingIdTexture",X._indirectTexture,Z),ge.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ge.setValue(z,"batchingColorTexture",X._colorsTexture,Z));let Xi=tt.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&I.update(X,tt,Ci),(yi||qt.receiveShadow!==X.receiveShadow)&&(qt.receiveShadow=X.receiveShadow,ge.setValue(z,"receiveShadow",X.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&U.environment!==null&&(Ve.envMapIntensity.value=U.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=UE()),yi){if(ge.setValue(z,"toneMappingExposure",L.toneMappingExposure),qt.needsLights&&Ie(Ve,Ms),Lt&&Q.fog===!0&&q.refreshFogUniforms(Ve,Lt),q.refreshMaterialUniforms(Ve,Q,dt,Gt,T.state.transmissionRenderTarget[y.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ke=R,fi=0;for(let Ii of T.state.lightProbeGridArray)Ii.texture!==null&&(Ke.textures[fi]=Ii.texture,Ke.min[fi]=Ii.boundingBox.min,Ke.max[fi]=Ii.boundingBox.max,Ke.resolution[fi]=Ii.resolution,Ke.intensity[fi]=Ii.intensity,fi++);for(let Ii in Ke)Ke[Ii].length=fi;Ve.probesSH.value=Ke.textures,Ve.probesMin.value=Ke.min,Ve.probesMax.value=Ke.max,Ve.probesResolution.value=Ke.resolution,Ve.probesIntensity.value=Ke.intensity}Na.upload(z,Vi(qt),Ve,Z)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Na.upload(z,Vi(qt),Ve,Z),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ge.setValue(z,"center",X.center),ge.setValue(z,"modelViewMatrix",X.modelViewMatrix),ge.setValue(z,"normalMatrix",X.normalMatrix),ge.setValue(z,"modelMatrix",X.matrixWorld),Q.uniformsGroups!==void 0){let Ke=Q.uniformsGroups;for(let fi=0,Ii=Ke.length;fi<Ii;fi++){let ln=Ke[fi];Mt.update(ln,Ci),Mt.bind(ln,Ci)}}return Ci}function Ie(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function xe(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(y,U,tt){let Q=Yt.get(y);Q.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Yt.get(y.texture).__webglTexture=U,Yt.get(y.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:tt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let tt=Yt.get(y);tt.__webglFramebuffer=U,tt.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,tt=0){at=y,it=U,K=tt;let Q=null,X=!1,Lt=!1;if(y){let Jt=Yt.get(y);if(Jt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(z.FRAMEBUFFER,Jt.__webglFramebuffer),Pt.copy(y.viewport),Tt.copy(y.scissor),zt=y.scissorTest,_t.viewport(Pt),_t.scissor(Tt),_t.setScissorTest(zt),Y=-1;return}else if(Jt.__webglFramebuffer===void 0)Z.setupRenderTarget(y);else if(Jt.__hasExternalTextures)Z.rebindTextures(y,Yt.get(y.texture).__webglTexture,Yt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ne=y.depthTexture;if(Jt.__boundDepthTexture!==ne){if(ne!==null&&Yt.has(ne)&&(y.width!==ne.image.width||y.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(y)}}let Dt=y.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Lt=!0);let ee=Yt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(ee[U])?Q=ee[U][tt]:Q=ee[U],X=!0):y.samples>0&&Z.useMultisampledRTT(y)===!1?Q=Yt.get(y).__webglMultisampledFramebuffer:Array.isArray(ee)?Q=ee[tt]:Q=ee,Pt.copy(y.viewport),Tt.copy(y.scissor),zt=y.scissorTest}else Pt.copy(kt).multiplyScalar(dt).round(),Tt.copy(ce).multiplyScalar(dt).round(),zt=Se;if(tt!==0&&(Q=F),_t.bindFramebuffer(z.FRAMEBUFFER,Q)&&_t.drawBuffers(y,Q),_t.viewport(Pt),_t.scissor(Tt),_t.setScissorTest(zt),X){let Jt=Yt.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,Jt.__webglTexture,tt)}else if(Lt){let Jt=U;for(let Dt=0;Dt<y.textures.length;Dt++){let ee=Yt.get(y.textures[Dt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Dt,ee.__webglTexture,tt,Jt)}}else if(y!==null&&tt!==0){let Jt=Yt.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Jt.__webglTexture,tt)}Y=-1};function le(y){let U=Yt.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=ze.textureFormatReadable(y.format),U.__typeReadable=ze.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,tt,Q,X,Lt,Zt,Jt=0){if(!(y&&y.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Zt!==void 0&&(Dt=Dt[Zt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let ee=_t.getBoundFramebuffer(z.READ_FRAMEBUFFER);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);try{let ne=y.textures[Jt],_e=ne.format,Kt=ne.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Jt);let ye=le(ne);if(ye.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-Q&&tt>=0&&tt<=y.height-X&&z.readPixels(U,tt,Q,X,St.convert(_e),St.convert(Kt),Lt)}finally{_t.bindFramebuffer(z.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(y,U,tt,Q,X,Lt,Zt,Jt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Zt!==void 0&&(Dt=Dt[Zt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(U>=0&&U<=y.width-Q&&tt>=0&&tt<=y.height-X){let ee=_t.getBoundFramebuffer(z.READ_FRAMEBUFFER);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);let ne=y.textures[Jt],_e=ne.format,Kt=ne.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Jt);let ye=le(ne);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oi=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,oi),z.bufferData(z.PIXEL_PACK_BUFFER,Lt.byteLength,z.STREAM_READ),z.readPixels(U,tt,Q,X,St.convert(_e),St.convert(Kt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(z.READ_FRAMEBUFFER,ee);let Ze=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Am(z,Ze,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,oi),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Lt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(oi),z.deleteSync(Ze),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,tt=0){let Q=Math.pow(2,-tt),X=Math.floor(y.image.width*Q),Lt=Math.floor(y.image.height*Q),Zt=U!==null?U.x:0,Jt=U!==null?U.y:0;Z.setTexture2D(y,0),_t.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,tt,0,0,Zt,Jt,X,Lt),_t.unbindTexture()},this.copyTextureToTexture=function(y,U,tt=null,Q=null,X=0,Lt=0){let Zt,Jt,Dt,ee,ne,_e,Kt,ye,oi,Ze=y.isCompressedTexture?y.mipmaps[Lt]:y.image;if(tt!==null)Zt=tt.max.x-tt.min.x,Jt=tt.max.y-tt.min.y,Dt=tt.isBox3?tt.max.z-tt.min.z:1,ee=tt.min.x,ne=tt.min.y,_e=tt.isBox3?tt.min.z:0;else{let ge=Math.pow(2,-X);Zt=Math.floor(y.width*ge),Jt=Math.floor(y.height*ge),y.isDataArrayTexture?Dt=Ze.depth:y.isData3DTexture?Dt=Math.floor(Ze.depth*ge):Dt=1,ee=0,ne=0,_e=0}Q!==null?(Kt=Q.x,ye=Q.y,oi=Q.z):(Kt=0,ye=0,oi=0);let Oe=St.convert(U.format),We=St.convert(U.type),qt;U.isData3DTexture?(Z.setTexture3D(U,0),qt=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Z.setTexture2DArray(U,0),qt=z.TEXTURE_2D_ARRAY):(Z.setTexture2D(U,0),qt=z.TEXTURE_2D),_t.activeTexture(z.TEXTURE0),_t.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),_t.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_t.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let _i=_t.getParameter(z.UNPACK_ROW_LENGTH),Ne=_t.getParameter(z.UNPACK_IMAGE_HEIGHT),Un=_t.getParameter(z.UNPACK_SKIP_PIXELS),Ci=_t.getParameter(z.UNPACK_SKIP_ROWS),Ss=_t.getParameter(z.UNPACK_SKIP_IMAGES);_t.pixelStorei(z.UNPACK_ROW_LENGTH,Ze.width),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ze.height),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,ee),_t.pixelStorei(z.UNPACK_SKIP_ROWS,ne),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,_e);let yi=y.isDataArrayTexture||y.isData3DTexture,Ms=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let ge=Yt.get(y),Ve=Yt.get(U),Xi=Yt.get(ge.__renderTarget),Ke=Yt.get(Ve.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Xi.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let fi=0;fi<Dt;fi++)yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(y).__webglTexture,X,_e+fi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(U).__webglTexture,Lt,oi+fi)),z.blitFramebuffer(ee,ne,ee+Zt,ne+Jt,Kt,ye,Kt+Zt,ye+Jt,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Yt.has(y)){let ge=Yt.get(y),Ve=Yt.get(U);_t.bindFramebuffer(z.READ_FRAMEBUFFER,j),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let Xi=0;Xi<Dt;Xi++)yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ge.__webglTexture,X,_e+Xi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ge.__webglTexture,X),Ms?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ve.__webglTexture,Lt,oi+Xi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ve.__webglTexture,Lt),X!==0?z.blitFramebuffer(ee,ne,ee+Zt,ne+Jt,Kt,ye,Kt+Zt,ye+Jt,z.COLOR_BUFFER_BIT,z.NEAREST):Ms?z.copyTexSubImage3D(qt,Lt,Kt,ye,oi+Xi,ee,ne,Zt,Jt):z.copyTexSubImage2D(qt,Lt,Kt,ye,ee,ne,Zt,Jt);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ms?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(qt,Lt,Kt,ye,oi,Zt,Jt,Dt,Oe,We,Ze.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(qt,Lt,Kt,ye,oi,Ze.width,Ze.height,Dt,Oe,Ze.data):z.texSubImage3D(qt,Lt,Kt,ye,oi,Zt,Jt,Dt,Oe,We,Ze):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Lt,Kt,ye,Zt,Jt,Oe,We,Ze.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Lt,Kt,ye,Ze.width,Ze.height,Oe,Ze.data):z.texSubImage2D(z.TEXTURE_2D,Lt,Kt,ye,Zt,Jt,Oe,We,Ze);_t.pixelStorei(z.UNPACK_ROW_LENGTH,_i),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ne),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Un),_t.pixelStorei(z.UNPACK_SKIP_ROWS,Ci),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,Ss),Lt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(qt),_t.unbindTexture()},this.initRenderTarget=function(y){Yt.get(y).__webglFramebuffer===void 0&&Z.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Z.setTextureCube(y,0):y.isData3DTexture?Z.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Z.setTexture2DArray(y,0):Z.setTexture2D(y,0),_t.unbindTexture()},this.resetState=function(){it=0,K=0,at=null,_t.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var S0=new sn,eu=new N,Ua=class extends tl{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ee(t,3)),this.setAttribute("uv",new Ee(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new Ys(e,6,1);this.setAttribute("instanceStart",new un(s,3,0)),this.setAttribute("instanceEnd",new un(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceColorStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new Ys(e,6,1);this.setAttribute("instanceColorStart",new un(s,3,0)),this.setAttribute("instanceColorEnd",new un(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Go(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),S0.setFromBufferAttribute(e),this.boundingBox.union(S0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)eu.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(eu)),eu.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(eu));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Ot.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Et},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};an.line={uniforms:dl.merge([Ot.common,Ot.fog,Ot.line]),vertexShader:`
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
		`};var Fa=class extends Nn{constructor(t){super({type:"LineMaterial",uniforms:dl.clone(an.line.uniforms),vertexShader:an.line.vertexShader,fragmentShader:an.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Ef=new Ue,M0=new N,x0=new N,Hi=new Ue,Di=new Ue,ds=new Ue,vf=new N,Rf=new Ce,Bi=new el,_0=new N,iu=new sn,nu=new wn,fs=new Ue,ps,wr;function y0(n,t,e){return fs.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),fs.multiplyScalar(1/fs.w),fs.x=wr/e.width,fs.y=wr/e.height,fs.applyMatrix4(n.projectionMatrixInverse),fs.multiplyScalar(1/fs.w),Math.abs(Math.max(fs.x,fs.y))}function FE(n,t){let e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,a=Math.min(i.instanceCount,s.count);for(let o=0,l=a;o<l;o++){Bi.start.fromBufferAttribute(s,o),Bi.end.fromBufferAttribute(r,o),Bi.applyMatrix4(e);let c=new N,h=new N;ps.distanceSqToSegment(Bi.start,Bi.end,h,c),h.distanceTo(c)<wr*.5&&t.push({point:h,pointOnLine:c,distance:ps.origin.distanceTo(h),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function zE(n,t,e){let i=t.projectionMatrix,r=n.material.resolution,a=n.matrixWorld,o=n.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-t.near;ps.at(1,ds),ds.w=1,ds.applyMatrix4(t.matrixWorldInverse),ds.applyMatrix4(i),ds.multiplyScalar(1/ds.w),ds.x*=r.x/2,ds.y*=r.y/2,ds.z=0,vf.copy(ds),Rf.multiplyMatrices(t.matrixWorldInverse,a);for(let d=0,f=h;d<f;d++){if(Hi.fromBufferAttribute(l,d),Di.fromBufferAttribute(c,d),Hi.w=1,Di.w=1,Hi.applyMatrix4(Rf),Di.applyMatrix4(Rf),Hi.z>u&&Di.z>u)continue;if(Hi.z>u){let A=Hi.z-Di.z,R=(Hi.z-u)/A;Hi.lerp(Di,R)}else if(Di.z>u){let A=Di.z-Hi.z,R=(Di.z-u)/A;Di.lerp(Hi,R)}Hi.applyMatrix4(i),Di.applyMatrix4(i),Hi.multiplyScalar(1/Hi.w),Di.multiplyScalar(1/Di.w),Hi.x*=r.x/2,Hi.y*=r.y/2,Di.x*=r.x/2,Di.y*=r.y/2,Bi.start.copy(Hi),Bi.start.z=0,Bi.end.copy(Di),Bi.end.z=0;let _=Bi.closestPointToPointParameter(vf,!0);Bi.at(_,_0);let p=qh.lerp(Hi.z,Di.z,_),m=p>=-1&&p<=1,v=vf.distanceTo(_0)<wr*.5;if(m&&v){Bi.start.fromBufferAttribute(l,d),Bi.end.fromBufferAttribute(c,d),Bi.start.applyMatrix4(a),Bi.end.applyMatrix4(a);let A=new N,R=new N;ps.distanceSqToSegment(Bi.start,Bi.end,R,A),e.push({point:R,pointOnLine:A,distance:ps.origin.distanceTo(R),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}var su=class extends ri{constructor(t=new Ua,e=new Fa({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)M0.fromBufferAttribute(e,a),x0.fromBufferAttribute(i,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+M0.distanceTo(x0);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new Ys(s,2,1);t.setAttribute("instanceDistanceStart",new un(a,1,0)),t.setAttribute("instanceDistanceEnd",new un(a,1,1))}return this}raycast(t,e){let i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ps=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;wr=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),nu.copy(o.boundingSphere).applyMatrix4(a);let c;if(i)c=wr*.5;else{let u=Math.max(s.near,nu.distanceToPoint(ps.origin));c=y0(s,u,l.resolution)}if(nu.radius+=c,ps.intersectsSphere(nu)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),iu.copy(o.boundingBox).applyMatrix4(a);let h;if(i)h=wr*.5;else{let u=Math.max(s.near,iu.distanceToPoint(ps.origin));h=y0(s,u,l.resolution)}iu.expandByScalar(h),ps.intersectsBox(iu)!==!1&&(i?FE(this,e):zE(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Ef),this.material.uniforms.resolution.value.set(Ef.z,Ef.w))}};var gl=new N;function Jn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;gl.copy(t),gl[i]=0,gl.normalize();let c=.5*a/(a+o),h=1-gl.angleTo(n)/l;return Math.sign(gl[e])===1?h*c:o/(a+o)+c+c*(1-h)}var li=class n extends ti{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,h=new N(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new N,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[v+0]=Jn(_,c,"z","y",r,i),f[v+1]=1-Jn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-Jn(_,c,"z","y",r,i),f[v+1]=1-Jn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-Jn(_,c,"x","z",r,t),f[v+1]=Jn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[v+0]=1-Jn(_,c,"x","z",r,t),f[v+1]=1-Jn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[v+0]=1-Jn(_,c,"x","y",r,t),f[v+1]=1-Jn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=Jn(_,c,"x","y",r,t),f[v+1]=1-Jn(_,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var ru=class extends Mr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ti;t.deleteAttribute("uv");let e=new ei({side:zi}),i=new ei,s=new Xo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ri(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new No(t,i,6),o=new Fi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ri(t,za(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ri(t,za(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ri(t,za(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ri(t,za(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ri(t,za(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ri(t,za(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function za(n){return new jo({color:0,emissive:16777215,emissiveIntensity:n})}function Ha(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ui;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=E0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let g=E0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function E0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?rn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Li(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var HE=new Float64Array(1),fP=new Int32Array(HE.buffer);function v0(n){let{scene:t,add:e,slab:i,lines:s,rod:r,concrete:a,text:o,label:l,place:c,screen:h,aim:u,beamMat:d,station:f,size:g,clamp:_,lerp:p,ease:m,keys:v,during:A,rnd:R,NAVY:b,RUST:T,BLUE:S,flexible:P,mats:{shell:O,trim:L,metal:B,steel:$,glass:F,water:j,tar:W}}=n,it=(...Z)=>new N(...Z),K=it(0,1,0),at=new si(it(0,-1,0),0),Y=new si(it(0,1,0),0),ut=new si(it(0,-1,0),0),Pt=new si(it(0,-1,0),0),Tt={clippingPlanes:[at],clipShadows:!0},zt={clippingPlanes:[Y,ut],clipping:!0},ct=a({vertexColors:!0,side:pi}),Ct=new he(T).multiplyScalar(1.5),Ht=new he(b).multiplyScalar(2),Gt=(Z,E=1,M=1)=>{Z=Z.index?Z.toNonIndexed():Z;let J=Z.attributes.position.count,rt=Z.attributes.uv;if(E!==1||M!==1)for(let V=0;V<J;V++)rt.setXY(V,rt.getX(V)*E,rt.getY(V)*M);return Z.attributes.color||Z.setAttribute("color",new Li(new Float32Array(J*3).fill(.96),3)),Z},dt=Z=>Ha(Z.map(E=>Gt(E))),Bt=(Z,E,M,J,rt,V,q,ht)=>{Z.push(i(M,J,rt,V,q,ht)),E?.push(...n.boxEdges(V-M/2,V+M/2,q-J/2,q+J/2,ht-rt/2,ht+rt/2))},Fe=(Z,E,M,J,rt,V)=>{let q=it(...M),ht=it(...J),k=q.distanceTo(ht),nt=new Ce().compose(q.clone().lerp(ht,.5),new Mn().setFromUnitVectors(K,ht.clone().sub(q).normalize()),it(1,1,1));Z.push(i(rt,k,V,0,0,0).applyMatrix4(nt)),E?.push(...n.boxEdges(-rt/2,rt/2,-k/2,k/2,-V/2,V/2).map(G=>G.map(bt=>it(...bt).applyMatrix4(nt).toArray())))},kt=(Z,E,M=48)=>Array.from({length:M},(J,rt)=>[rt,rt+1].map(V=>E(Math.cos(V/M*Math.PI*2)*Z,Math.sin(V/M*Math.PI*2)*Z))),ce=(Z,E,M,J,rt)=>{let V=new cs;return V.absarc(0,0,E,M,J,!1),V.absarc(0,0,Z,J,M,!0),V.closePath(),new Is(V,{depth:rt,bevelEnabled:!1,curveSegments:14})},Se=(Z,E=.012)=>{let M=e(Z,new Ji(E,E,1,8),d);return M.castShadow=M.receiveShadow=!1,M},gt=(Z,E)=>{let M=f.clone();return M.visible=!0,M.scale.setScalar(E),Z.add(M),M},vt=(Z,[E,M,J],rt,V,q)=>V.map((ht,k)=>{let nt=s(ht,k?T:b,k?2.2:2.6);return nt.position.set(E+(k-1)*rt,M,J),Z.add(nt),{l:nt,el:l(q[k],k>0),home:[E+(k-1)*rt,M,J],mid:E}}),Rt=(Z,E,M)=>{let J=new we;Z.add(J),J.add(s(E,b,1));for(let[rt,V,q,ht,k=.55]of M){let nt=o(rt,k);nt.position.set(V,q,ht),J.add(nt)}return J},Ft=(Z,E,M)=>{let J=(rt,V)=>rt.map((q,ht)=>q+M[ht]*V);return[[Z,E],[J(Z,-1),J(Z,1)],[J(E,-1),J(E,1)]]},Me={bridge:Z=>{let E=[],M=[],J=[],rt=[],V=[],q=[];Bt(E,M,26,.34,3.6,0,2.8,0);for(let Qt of[-1.3,1.3])Bt(E,null,26,.26,.3,0,2.8-.28,Qt);for(let Qt of[-1,1]){Fe(E,M,[0,.5,Qt*2.5],[0,8,Qt*.32],.62,.5),Bt(E,M,.7,2.3,2.6,Qt*13,1.3,0),Bt(J,rt,34,.34,3.6,Qt*30,2.8,0);for(let Ie of[20,27,34,41])Bt(J,rt,.6,2.5,2.4,Qt*Ie,1.35,0)}Bt(E,M,.72,4.1,.86,0,9.85,0),Bt(E,M,.55,.4,3.9,0,2.35,0),Bt(E,M,2,.55,6.4,0,.27,0);let k=(Qt,Ie,xe)=>[[Ie*(1.6+Qt*1.4),2.8+.2,xe*1.62],[Ie*.3,7.9+Qt*.42,xe*.24]],nt=(Qt,Ie,xe)=>{let le=it(...Qt),y=it(...Ie);return new Ji(xe,xe,le.distanceTo(y),8).applyMatrix4(new Ce().compose(le.clone().lerp(y,.5),new Mn().setFromUnitVectors(K,y.clone().sub(le).normalize()),it(1,1,1)))};for(let Qt of[-1,1])for(let Ie of[-1,1])for(let xe=1;xe<=8;xe++)if(!(Qt>0&&Ie>0&&xe===7)){let[le,y]=k(xe,Qt,Ie);q.push(nt(le,y,.038)),V.push([le,y])}let[G,bt]=k(7,1,1),I=new ei({color:"#f1ece1",roughness:.45,...Tt}),st=dt(E),ft=dt(q);e(Z,st,a({vertexColors:!0,side:pi,...Tt})),e(Z,dt(J),a({vertexColors:!0,...Tt})),e(Z,ft,I);let St=new we;St.position.set(...bt),St.quaternion.setFromUnitVectors(K,it(...G).sub(it(...bt)).normalize()),Z.add(St);let yt=it(...G).distanceTo(it(...bt)),Mt=new ei({color:"#f1ece1",roughness:.45,...Tt}),Vt=new Ji(.06,.06,yt,12);Vt.translate(0,yt/2,0);let mt=e(St,Vt,Mt),te=Qt=>{let Ie=s(Array.from({length:40},(xe,le)=>[le,le+1].map(y=>[0,y/40*yt,Math.sin(y/40*Math.PI)*.62])),S,Qt);return St.add(Ie),Ie},Ut=te(2.4),xt=te(1),ot=te(1);ot.scale.z=-1;let At=Qt=>it(...G).lerp(it(...bt),Qt).toArray(),jt=At(.3),oe=new we;Z.add(oe),e(oe,new li(.95,.66,.3,4,.08),O),h(oe,.66,.44,"294","tonnes").position.set(0,0,.156);let $e=e(oe,new Ws(.17,.045,12,28),B,0,0,-.24);$e.rotation.y=.6;let di=Object.assign(document.createElement("canvas"),{width:4,height:128}),ai=di.getContext("2d"),De=ai.createLinearGradient(0,0,0,128);De.addColorStop(0,"#000"),De.addColorStop(.25,"#fff"),De.addColorStop(.75,"#fff"),De.addColorStop(1,"#000"),ai.fillStyle=De,ai.fillRect(0,0,4,128);let xi=j.clone();xi.alphaMap=new Cn(di),xi.depthWrite=!1;let Nt=new In(18,110);Nt.rotateX(-Math.PI/2);let me=e(Z,Nt,xi,0,.025,0);me.castShadow=!1;let He=new ei({color:"#8d8474",roughness:.95,...Tt});e(Z,new ti(94,.03,3),He,0,2.8+.18,0);let Pe=[[0,.7,1.35,.5,O],[9,.7,.55,.26,L],[15,-.7,.55,.26,B],[24,-.7,1.35,.5,L],[31,.7,.55,.26,O],[40,-.7,.55,.26,L]].map(([Qt,Ie,xe,le,y])=>{let U=new we;return e(U,new li(xe,le,.42,3,.07),y,0,le/2+.05),e(U,new li(xe*.86,le*.34,.43,2,.03),F,0,le*.72+.05),U.userData={x:Qt,z:Ie},Z.add(U),U}),Be=Array.from({length:6},(Qt,Ie)=>{let xe=new we;return e(xe,new li(1.05,.62,.5,3,.04),Ie%2?O:L,0,.42),e(xe,new li(.34,.5,.48,3,.05),Ie%2?L:O,-.72,.36),xe.position.set(0,2.8+.18,Ie%2?.55:-.55),Z.add(xe),xe}),mi=gt(Z,1.7),ke=Se(Z),gi=[6.4,2.8-.12,1.82],Vi=s([[[1,gi[1],1.9],[12,gi[1],1.9]],...Array.from({length:23},(Qt,Ie)=>[[1+Ie/2,gi[1],1.9],[1+Ie/2,gi[1]-(Ie%5?.12:.3),1.9]])],S,1.6);Z.add(Vi);let Xn=Qt=>{let Ie=kt(1.42,(xe,le)=>[xe,le,0],40);for(let xe=-3;xe<=3;xe++)for(let le=-3;le<=3;le++){let y=-xe-le,U=Math.max(Math.abs(xe),Math.abs(le),Math.abs(y));U>3||Qt===31&&U===3&&[xe,le,y].includes(0)||Ie.push(...kt(.165,(tt,Q)=>[tt+(xe+le/2)*.37,Q+le*.32,0],12))}return Ie};return{top:12,seg:[...M,...rt,...V],fault:[[G,bt]],bad:Mt,good:new he("#f1ece1"),twinAt:[-6.4,11.4,0],bend:([Qt,Ie,xe])=>[Qt,Ie<3.3&&Math.abs(Qt)<13?Ie-1.1*Math.sin(Math.abs(Qt)/13*Math.PI)*(Qt>0?1:-.25):Ie,xe],me:"Cable 7",tint:1,tag:"Cable 7 does not match",tagAt:[7.6,9.2,1.6],tagUp:.9,versions:vt(Z,[2.6,6.2,6],3.5,[Xn(37),Xn(31),Xn(31)],["Design sheet, 37 strands","Model, 31","Quantities, 31"]),under:1.95,sheet:Rt(Z,[...Ft([.4,12.7,0],[13,12.7,0],[0,.25,0]),...Ft([-13,12.7,0],[-.4,12.7,0],[0,.25,0])],[["104 m",6.7,13.25,0,.8],["104 m",-6.7,13.25,0,.8]]),copy:{geo:st,more:[[ft,I]],extra:[[Nt,xi]],top:11.5},cam:[[13,3.6,25],[4,6.4,34],[18,5,34],[16,8,56],[11,6,56],[16,5,52],[11,5.2,20],[18,4.2,37],[15,7,54]],aim:[[5.6,6.6,0],[2.6,5.9,0],[4.6,5.8,0],[2.6,5.8,0],[2.6,5.8,0],[1.5,5.6,0],[7.4,5.6,0],[7,3.9,3],[.5,5.4,0]],box:(Qt=>[[-.4,2.3,-1,12.4,11.3,1.7],[-2.6,3.9,5.8,7.8,7.9,6.2],[-2.5,0,-2,13.2,12.2,2],Qt,[-13.4,0,-2,13.4,13.9,2],Qt,[3,2.2,0,13,9.2,2],[-.5,0,0,15.4,9,12],Qt,Qt,Qt])([-13.4,0,-2,13.4,13.6,2]),near:[-2.6,0,-2,13.6,12.3,2],shots:[[17,8,58],[10,6,56],[11,5.6,33],[9,5.8,32]],shotAim:[[2.6,5.8,0],[2.6,5.8,0],[5,6,0],[5,6,0]],labels:[l("294 tonnes"),l("12 mm lower")],set(Qt,Ie){mt.scale.y=1-.72*Qt.lost;let xe=_(Qt.a*5)*(1-_(Qt.a*5-4))*Qt.inA;for(let le of[Ut,xt,ot])le.visible=xe>.01,le.material.opacity=xe*(le===Ut?1:.45);Ut.scale.z=Math.cos(Qt.a*42)||.01,oe.visible=Qt.inA>.01,oe.position.set(jt[0]+(1-Qt.inA)*3,jt[1]+(1-Qt.inA)*1.5,jt[2]+.3+(1-Qt.inA)*5),oe.rotation.y=.35-(1-Qt.inA),c(this.labels[0],jt[0]-1.2,jt[1]-.75,jt[2]+.3,_(Qt.a*5-4)*Qt.inA),Pe.forEach(le=>{let{x:y,z:U}=le.userData,tt=U>0?1:-1;le.position.set(((y+Ie*1.5*tt)%46+69)%46-23,2.8+.18,U),le.visible=Qt.solid>.97&&Qt.what<.4&&le.position.x<Qt.cx}),Be.forEach((le,y)=>{let U=m(_(Qt.what*2-.4-y*.05));le.visible=U>.01,le.position.x=2+y*1.75+(1-U)*7,le.scale.setScalar(Math.max(.01,U))}),mi.visible=Qt.inB>.01,mi.position.set(13.5+(1-Qt.inB)*4,0,11+(1-Qt.inB)*3),mi.children.forEach(le=>{le.isGroup&&(le.rotation.y=Math.atan2(gi[0]-13.5,gi[2]-11))}),u(ke,[13.5,2.6,11],gi,_(Qt.b*2)*Qt.inB),Vi.material.opacity=_(Qt.b*3-1.6)*Qt.inB,Vi.visible=Vi.material.opacity>.01,c(this.labels[1],gi[0],gi[1]-.85,1.9,Vi.material.opacity),xi.opacity=.9*Qt.life}}},tank:Z=>{let E=[],M=[],V=(ot,At,jt)=>kt(ot,(oe,$e)=>[oe,At,$e],jt),q=(ot,At,jt)=>[Math.cos((ot+.5)/8*Math.PI*2)*At,jt,Math.sin((ot+.5)/8*Math.PI*2)*At];for(let ot=0;ot<8;ot++){Fe(E,M,q(ot,1.9,0),q(ot,1.9,6.1),.3,.3);for(let At of[2,4,5.95])Fe(E,M,q(ot,1.9,At),q(ot+1,1.9,At),.2,.26)}let ht=ot=>Gt(new yr(ot.map(At=>new Et(...At)),64),8,1.6);E.push(ht([[0,6.3],[1.2,6.18],[1.95,6.05],[2.05,6.05],[2.66,6.62],[3.05,6.66],[3.05,6.76],[2.5,6.76]]),ht([[2.62,9.1],[2.72,9.12],[2.72,9.24],[2.6,9.28],[2.1,9.62],[1.4,9.88],[.7,10],[0,10.04]]),ht([[0,10.3],[.42,10.3],[.42,10.38],[0,10.44]]),ht([[.3,9.9],[.3,10.3]])),M.push(...V(2.05,6.05),...V(3.05,6.7),...V(2.5+.1,9.1),...V(2.1,9.62),...V(1.2,9.93));for(let ot=0;ot<16;ot++){let At=ot/16*Math.PI*2,jt=(oe,$e)=>[Math.cos(At)*oe,$e,Math.sin(At)*oe];M.push([jt(2.05,6.05),jt(2.66,6.62)],[jt(2.5+.1,9.1),jt(2.1,9.62)],[jt(2.1,9.62),jt(1.2,9.93)])}Bt(E,null,4.9,.14,4.9,0,.07,0);let k=dt(E),nt=a({vertexColors:!0,side:pi,...Tt});e(Z,k,nt);let G=new we;Z.add(G);let bt=B.clone();bt.clippingPlanes=[at];for(let ot=0;ot<32;ot++){let At=ot/32*Math.PI*2,jt=(ot+1)/32*Math.PI*2,oe=($e,di)=>[Math.cos($e)*3,di,Math.sin($e)*3];r(G,oe(At,6.76),oe(At,7.2),.012,bt),r(G,oe(At,7.2),oe(jt,7.2),.014,bt)}for(let ot of[-.14,.14])r(G,[ot,.1,2.35],[ot,7.2,3.05],.022,bt);for(let ot=.3;ot<7;ot+=.22){let At=2.35+(ot-.1)/7.1*.7;r(G,[-.14,ot,At],[.14,ot,At],.012,bt)}r(G,[0,.1,0],[0,6.2,0],.13,bt);let I=a({vertexColors:!0,side:pi,...Tt}),st=Array.from({length:12},(ot,At)=>{let jt=At/12*Math.PI*2,oe=Gt(ce(2.5,2.5+.12,jt,jt+Math.PI/6,2.4),.6,.6);oe.rotateX(-Math.PI/2),oe.translate(0,6.72,0);let $e=e(Z,oe,I);return $e.userData.a=-(jt+Math.PI/12)+0,$e}),ft=e(Z,new Ji(2.5-.03,2.5-.03,2.2,64),new ei({color:"#5f93b5",roughness:.12,transparent:!0,opacity:.82}),0,6.8,0);ft.geometry.translate(0,1.1,0),ft.castShadow=!1;let St=s([[[-2.9,6.8,1.2],[-2.9,9.05,1.2]],...Array.from({length:12},(ot,At)=>[[-2.9,6.8+At*.2,1.2],[-3.05-(At%5?0:.14),6.8+At*.2,1.2]]),...V(2.5+.14,9)],S,2);Z.add(St);let yt=gt(Z,1),Mt=[4.6,0,6.4],Vt=Se(Z,.009),mt=Se(Z,.009),te=s([[[2.75,0,.6],[2.75,9.1,.6]],...Array.from({length:24},(ot,At)=>[[2.75,At*.38,.6],[2.75+(At%5?.1:.22),At*.38,.6]])],S,2);Z.add(te);let Ut=ot=>{let At=n.boxEdges(-ot/2,ot/2,-1.7,1.7,0,.01);for(let jt of[-ot/2+.16,ot/2-.16])At.push([[jt,-1.7,0],[jt,1.95,0]]);for(let jt=-1.45;jt<1.7;jt+=.32)At.push([[-ot/2+.16,jt,0],[ot/2-.16,jt,0]]);return At},xt=[...V(2.5+.12,6.75,72),...V(2.5+.12,9.08,72),...V(2.5-.02,9.08,72)];for(let ot=0;ot<16;ot++){let At=ot/16*Math.PI*2;xt.push([6.75,9.08].map(jt=>[Math.cos(At)*(2.5+.12),jt,Math.sin(At)*(2.5+.12)]))}return{top:10.6,seg:M,fault:xt,bad:I,good:I.color.clone(),twinAt:[4.3,9.7,0],bend:([ot,At,jt])=>[ot+.0125*At*At,At,jt],me:"My wall",tint:0,tag:"The wall does not match",tagAt:[0,12.5,0],tagUp:0,versions:vt(Z,[.4,5,4],2.3,[Ut(1.36),Ut(1.02),Ut(1.02)],["Design sheet, 200 mm","Model, 150","Quantities, 150"]),under:2.3,sheet:Rt(Z,[...Ft([-4.2,0,0],[-4.2,9.1,0],[.18,0,0]),...Ft([-2.6,11,0],[2.6,11,0],[0,.18,0])],[["18.2 m",-5.2,4.6,0],["10 m inside",0,11.45,0]]),copy:{geo:k,more:[[dt(st.map(ot=>ot.geometry.clone())),ct]],top:10.4},cam:[[6,2.2,21],[2,5.4,22],[8,5.6,21],[11,7,34],[7,6,33],[12,4,33],[10,3.4,30],[6,11.5,19],[9,6,34]],aim:[[0,6.2,0],[.4,4.7,0],[0,6.6,0],[0,5.3,0],[0,5.3,0],[0,5.2,0],[1.6,4.7,0],[0,7.4,0],[0,5.2,0]],box:(ot=>[ot,[-2.9,2.35,3.9,3.7,7.2,4.1],[-3.8,3.4,-3,3.8,10.7,3],ot,[-5.7,0,-2,4,12.9,2],ot,[-3,0,-2.4,5.3,10.5,7],[-4.4,5.2,-3,3.1,10.5,3],ot,[-3.2,0,-2.6,4.5,11.8,2.6],[-3.2,0,-2.6,4.5,11.8,2.6]])([-3.2,0,-2.6,3.2,11.8,2.6]),near:[-3,0,-2.4,5.3,10.5,7],shots:[[12,7,35],[7,6,34],[10,4,32],[8.4,4,32]],shotAim:[[0,5.4,0],[0,5.4,0],[1.4,4.9,0],[1.4,4.9,0]],labels:[l("Lean 4 mm"),l("6 mm in 7 days")],set(ot){G.visible=ot.solid>.02;let At=ot.inB;I.transparent=At>0,I.opacity=1-.78*At,I.depthWrite=At<.05,st.forEach((oe,$e)=>{let di=oe.userData.a,ai=ot.lost*(.7+$e%3*.3);oe.position.set(Math.cos(di)*ai,-.5*ai*ai,Math.sin(di)*ai),oe.visible=ot.solid>0}),ft.visible=At>.01,ft.scale.y=Math.max(.01,_(ot.b*1.3)),St.material.opacity=_(ot.b*4-2.8)*At,St.visible=St.material.opacity>.01,c(this.labels[1],-3.4,9.55,1.2,St.material.opacity),yt.visible=ot.inA>.01,yt.position.set(Mt[0]+(1-ot.inA)*3,0,Mt[2]+(1-ot.inA)*2),yt.children.forEach(oe=>{oe.isGroup&&(oe.rotation.y=Math.atan2(-Mt[0],-Mt[2]))});let jt=[Mt[0],1.52,Mt[2]];u(Vt,jt,[2.6,.15,.6],_(ot.a*3)*ot.inA),u(mt,jt,[2.6,9.1,.6],_(ot.a*3-1)*ot.inA),te.material.opacity=_(ot.a*4-2.6)*ot.inA,te.visible=te.material.opacity>.01,c(this.labels[0],4.7,7.6,.6,te.material.opacity)}}},tunnel:Z=>{let ht=[],k=Nt=>2-(Nt+1)*1.4,nt=[],G=(Nt,me,He=60)=>kt(Nt,(Pe,Be)=>[Pe,Be+3.45,me],He),bt=Nt=>Array.from({length:6},(me,He)=>{let Pe=He*Math.PI/3+Nt%2*.35+.012,Be=Gt(ce(2.9,3.2,Pe,Pe+Math.PI/3-.024,1.4-.05),.5,.5);return Be.translate(0,3.45,k(Nt)),Be.userData={a:Pe+Math.PI/6},Be});for(let Nt=0;Nt<12;Nt++){Nt!==2&&nt.push(...bt(Nt)),ht.push(...G(3.2,k(Nt)),...G(2.9,k(Nt),40)),Nt||ht.push(...G(3.2,2),...G(2.9,2));for(let me=0;me<6;me++){let He=me*Math.PI/3+Nt%2*.35,Pe=Be=>[Math.cos(He)*Be,3.45+Math.sin(He)*Be];ht.push([[...Pe(3.2),k(Nt)],[...Pe(3.2),k(Nt)+1.4]]),Nt||ht.push([[...Pe(2.9),2],[...Pe(3.2),2]])}}let I=12*1.4,st=2-I/2;Bt(nt,ht,3.6,.62,I,0,.92,st),Bt(nt,ht,4.6,.5,I+.4,0,.25,st);let ft=dt(nt),St=a({vertexColors:!0,side:pi,...Tt});e(Z,ft,St);let yt=B.clone();yt.clippingPlanes=[at];for(let Nt of[-.72,.72])e(Z,new ti(.07,.14,I),yt,Nt,1.3,st);for(let Nt=1.6;Nt>2-I;Nt-=.6)e(Z,new ti(2.2,.06,.24),Object.assign(W.clone(),{transparent:!1,clippingPlanes:[at]}),0,1.25,Nt);let Mt=a({vertexColors:!0,side:pi,...Tt}),Vt=bt(2).map(Nt=>{let me=e(Z,Nt,Mt);return me.userData=Nt.userData,me}),mt=new we;Z.add(mt),e(mt,new li(2.7,3.1,9,6,.45),L,0,3.05,-4.5),e(mt,new li(2.1,1.15,.12,4,.05),F,0,3.65,-.02),e(mt,new ti(2.72,.34,8),O,0,2.35,-4.6),e(mt,new li(2.2,.16,.1,2,.03),O,0,2.55,0);let te=new _n({color:"#fff6da"});for(let Nt of[-.85,.85]){let me=e(mt,new qs(.13,20),te,Nt,2.15,.012);me.castShadow=!1}let Ut=gt(Z,1.35),xt=[0,1.25+1.52*1.35,1.2],ot=Math.sqrt(2.9*2.9-(xt[1]-3.45)**2),At=Se(Z),jt=Se(Z),oe=s([...Ft([-ot,xt[1]+.55,1.4],[ot,xt[1]+.55,1.4],[0,.18,0])],S,2.4);Z.add(oe);let $e=Array.from({length:12},(Nt,me)=>{let He=s([...G(3.23,k(me)+.7,60),...G(3.23,k(me)+.27999999999999997,60),...G(3.23,k(me)+1.1199999999999999,60)],me===2?T:S,me===2?3:1.7);return Z.add(He),He}),di=Nt=>{let me=[],He=Math.PI*.408,Pe=Math.PI*.592,Be=4,mi=(ke,gi)=>{let Vi=p(He,Pe,gi);return[Math.cos(Vi)*ke,Math.sin(Vi)*ke-3.9,0]};for(let ke of[Be,Be+Nt])for(let gi=0;gi<16;gi++)me.push([mi(ke,gi/16),mi(ke,(gi+1)/16)]);for(let ke of[0,1])me.push([mi(Be,ke),mi(Be+Nt,ke)]);for(let ke=1;ke<16;ke++)me.push([mi(Be+.14,ke/16),mi(Be+Nt-.14,ke/16)]);return me},ai=Nt=>{let me=di(Nt);for(let He=0;He<16;He++){let Pe=Be=>{let mi=p(Math.PI*.408,Math.PI*.592,Be/16);return[Math.cos(mi)*5.5,Math.sin(mi)*5.5-3.9,0]};He%2&&me.push([Pe(He),Pe(He+1)])}return me},De=k(2),xi=[...G(3.2+.02,De+.02,72),...G(3.2+.02,De+1.4-.05,72),...G(2.9,De+1.4-.05,60)];for(let Nt=0;Nt<24;Nt++){let me=Nt/24*Math.PI*2;xi.push([[Math.cos(me)*(3.2+.02),3.45+Math.sin(me)*(3.2+.02),De],[Math.cos(me)*(3.2+.02),3.45+Math.sin(me)*(3.2+.02),De+1.4-.05]])}return{top:7,seg:ht,fault:xi,bad:Mt,good:Mt.color.clone(),twinAt:[-3.2,7.4,1],bend:([Nt,me,He])=>me>.8?[Nt*1.12,3.45+(me-3.45)*.87,He]:[Nt,me,He],me:"Ring 214",tint:.55,tag:"Ring 214 does not match",tagAt:[.9,3.45+3.2,De+.6],tagUp:.75,versions:vt(Z,[1.2,3.7,6],3.5,[di(1.5),ai(1.22),ai(1.22)],["Design sheet, 300 mm","Model, 275","Quantities, 275"]),under:1.1,sheet:Rt(Z,[...Ft([4.6,.02,2],[4.6,.02,2-I],[.2,0,0])],[["12 rings",5.9,.4,-6,.5]]),copy:{geo:ft,more:[[dt(Vt.map(Nt=>Nt.geometry.clone())),ct]],top:6.7},cam:[[14,5.4,17],[2,4.6,32],[16,7,19],[17,8.5,27],[14,7,27],[10,4.4,27],[3.5,4,24],[19,9.5,21],[15,7.5,27]],aim:[[.6,3.5,-2.4],[.8,3.6,0],[.6,3.6,-2.2],[.4,3.7,-4],[.4,3.7,-4],[0,3.5,-3],[0,3.6,0],[0,3.4,-4.4],[0,3.5,-4]],box:(Nt=>[[-3.4,0,-8,3.4,7.4,2],[-4.2,2.3,5.9,6.6,5.7,6.1],[-4.3,0,-6,4.3,7.8,2],Nt,[-3.4,0,-14.8,6.3,7.6,2],Nt,[-3.4,0,-4,3.4,7.5,2],[-3.4,0,-14.8,3.4,7.8,2],Nt,Nt,Nt])([-3.6,0,-14.8,3.6,8,2]),near:[-3.4,0,-4,3.4,7.5,2],shots:[[18,9,28],[13,7,28],[6,4.6,26],[4.6,4.4,25]],shotAim:[[.4,3.8,-4],[.4,3.8,-4],[0,3.6,0],[0,3.6,0]],labels:[l("5,791 mm"),l("Ring 214, check again",!0)],set(Nt){let me=m(_(Nt.solid*4-3));mt.visible=me>.001&&Nt.cx>3.9,mt.position.z=p(-26,-3.4,me)-4*Nt.lost,Vt.forEach(Pe=>{let Be=Pe.userData.a;Pe.position.set(Math.cos(Be)*Nt.lost*1.15,Math.max(-.25,Math.sin(Be)*Nt.lost*1.15),0),Pe.visible=Nt.solid>0}),Ut.visible=Math.max(Nt.inA,Nt.inB)>.01;let He=Math.max(Nt.inA,Nt.inB);Ut.position.set(0,1.25,xt[2]+(1-He)*7),Ut.children.forEach(Pe=>{Pe.isGroup&&(Pe.rotation.y=Math.PI/2+Nt.b*12)}),u(At,xt,[ot,xt[1],xt[2]],_(Nt.a*2.5)*Nt.inA),u(jt,xt,[-ot,xt[1],xt[2]],_(Nt.a*2.5)*Nt.inA),oe.material.opacity=_(Nt.a*4-2)*Nt.inA,oe.visible=oe.material.opacity>.01,c(this.labels[0],0,3.45+3.2+.6,1.4,oe.material.opacity),$e.forEach((Pe,Be)=>{Pe.material.opacity=_(Nt.b*14-Be)*Nt.inB,Pe.visible=Pe.material.opacity>.01}),c(this.labels[1],1.5,3.45+3.2+.8,De+.6,_(Nt.b*14-12)*Nt.inB)}}}},ae={},Re=[[-26,-20,.5],[-6,-46,-.4],[26,-34,.9],[46,-4,-.7],[30,25,.25],[-32,14,-.35],[2,36,1.2]],z=new _n({color:b}),Qe=Z=>{if(ae[Z])return ae[Z];let E=new we,M=new we;E.add(M),t.add(E),E.visible=!1;let J=Me[Z](M);return J.all=E,J.g=M,J.drawn=s(J.seg,b,1.25,zt),J.faulty=s(J.fault,T,4,zt),J.scanner=s(n.boxEdges(-6,6,0,.001,Z==="tunnel"?-15.5:-4,Z==="tunnel"?3:4),b,2),J.twin=s([...J.seg,...J.fault],S,1.7,{clippingPlanes:[Pt],clipping:!0,depthTest:!1}),J.bent=P([...J.seg,...J.fault],J.bend,2),J.years=[.33,.66].map(rt=>{let V=P([...J.seg,...J.fault],J.bend,1);return V.bend(rt),M.add(V),V}),J.twin.renderOrder=5,J.realEl=l("The real one"),J.laterEl=l("In 2030, at this pace"),J.laterEl.className="live",J.beamer=s(n.boxEdges(-6,6,0,.001,Z==="tunnel"?-15.5:-4,Z==="tunnel"?3:4),S,2.4),M.add(J.drawn,J.faulty,J.scanner,J.twin,J.bent,J.beamer),J.tagEl=l(J.tag,!0),J.meEl=l(J.me),J.twinEl=l("Digital twin"),J.twinEl.className="live",J.others=Re.map(([rt,V,q])=>{let ht=new we;ht.position.set(rt,0,V),ht.rotation.y=q;let k=Z==="bridge"?.62:.85;ht.scale.setScalar(k),E.add(ht),e(ht,J.copy.geo,ct);for(let[yt,Mt]of J.copy.more)e(ht,yt,Mt);let nt=(J.copy.extra??[]).map(([yt,Mt])=>{let Vt=e(ht,yt,Mt,0,.03);return Vt.castShadow=!1,Vt.scale.z=.5,Vt}),G=it(0,J.copy.top,0),bt=it(rt,J.copy.top*k,V),I=Math.hypot(rt,V),st=new Cs(G,it(rt/2,J.copy.top+I*.3,V/2),bt),ft=e(E,new Er(st,60,.08,6),z);ft.castShadow=ft.receiveShadow=!1;let St=e(E,new ks(.5,20,14),z,...bt.toArray());return St.castShadow=!1,{o:ht,k,t:ft,end:St,flat:nt,n:ft.geometry.index.count}}),ae[Z]=J},pe=Z=>({scan:v(Z,[[.1,0],[2.4,1],[17.2,1],[17.3,0]]),pass:v(Z,[[.1,0],[2.4,1]]),solid:v(Z,[[5.2,0],[7,1],[16.2,1],[17.2,0]]),me:0,bad:v(Z,[[2.1,0],[2.7,1],[4.4,1],[4.9,0]]),tag:v(Z,[[2.4,0],[2.8,1],[4.2,1],[4.6,0]]),sheet:v(Z,[[1.9,0],[2.6,1],[5,1],[5.6,0]]),apart:0,lost:0,inA:v(Z,[[6.4,0],[7.2,1],[10.3,1],[10.9,0]]),a:v(Z,[[7.2,0],[9.2,1]]),inB:0,b:0,split:9,meet:0,ahead:0,crowd:v(Z,[[11,0],[13.2,1],[16.1,1],[17.2,0]]),sync:0,sweep:0,what:0,thread:v(Z,[[12.4,0],[14.6,1],[16,1],[16.6,0]]),end:0}),ze=Z=>({scan:1,pass:1,split:Z>2.88&&Z<4?p(1.05,-1.05,v(Z,[[2.9,0],[3.2,.5],[3.56,.5],[3.92,1]])):9,meet:A(Z,2.84,4.14,.14),solid:v(Z,[[.45,1],[.95,0],[1.55,0],[1.95,1],[3.99,1],[4,0],[4.72,0],[5.3,1]]),me:1-v(Z,[[.4,0],[.62,1]]),bad:v(Z,[[.6,0],[.95,1],[2.5,1],[2.8,0],[3.8,0],[4,1],[4.45,1],[4.7,0]]),tag:A(Z,3.85,4.62,.14),sheet:v(Z,[[3.6,0],[3.95,1],[4.72,1],[5.1,0]]),apart:v(Z,[[.66,0],[1.02,1],[1.45,1],[1.72,0]]),lost:v(Z,[[2.02,0],[2.36,1],[2.5,1],[2.78,0]]),inA:A(Z,5.68,6.72),a:v(Z,[[5.95,0],[6.4,1]]),inB:A(Z,6.7,7.72),b:v(Z,[[6.95,0],[7.4,1]]),sync:A(Z,7.78,8.72),sweep:v(Z,[[7.95,0],[8.42,1]]),what:A(Z,8.95,9.66,.2),ahead:A(Z,9.92,10.66,.2),crowd:v(Z,[[10.42,0],[11,1],[11.45,1],[11.75,0]]),thread:v(Z,[[10.85,0],[11.35,1],[11.5,1],[11.65,0]]),end:v(Z,[[11.5,0],[11.95,1]])}),_t=[-21,0,-16,21,10,20],qe=[-17,0,25,11,9.6,28],Yt={fog:[...Array(11).fill([50,150]),[95,200],[75,175]],sun:[[.58,.42,.7],[.55,.6,.62],[.58,.42,.7],[.5,.7,.6],[.5,.7,.6],[.55,.6,.62],[.5,.55,.7],[.55,.55,.66],[.5,.6,.62],[.5,.6,.62],[.5,.6,.62],[.62,.5,.45],[.6,.34,.66]],reach:[16,16,16,18,18,18,16,18,18,18,18,78,62]};return{make:Qe,hide(){for(let Z in ae)ae[Z].all.visible=!1},beats:Z=>{let E=Qe(Z);return[[...E.cam,E.cam[5],E.cam[5],[52,46,84],[4,6.5,74]],[...E.aim,E.aim[5],E.aim[5],[0,0,-2],[-3,5.2,27]],[...E.box,_t,qe],Yt.fog,Yt.sun,Yt.reach]},shots:Z=>{let E=Qe(Z),M=(rt,V,q)=>[rt,E.shots[V],E.shotAim[V],V>1?E.near:E.box[V?3:4],[50,150],q,18],J=[[50,42,88],[0,1,-2],_t,[105,215],[.62,.46,.5],78];return[M(0,0,[.5,.7,.6]),M(5.2,1,[.55,.55,.65]),M(7.6,2,[.6,.5,.66]),M(10,3,[.6,.48,.66]),[14.2,...J],[16,[46,40,90],...J.slice(1)],M(19,0,[.5,.7,.6])]},draw(Z,E,M,J,rt,V){let q=Qe(Z),ht=E<0?pe(M):null,k=ze(Math.max(0,E)),nt=m(J),G=ht?Object.fromEntries(Object.keys(k).map(ot=>[ot,p(ht[ot],k[ot],nt)])):k;V&&Object.assign(G,V),G.life=1-G.end,q.all.visible=G.end<.999,q.g.scale.y=Math.max(.001,1-G.end);let bt=G.solid*(q.top+.5)-.05,I=G.split<5,st=Z==="bridge"?48:4,ft=I?Math.abs(G.split)>.9?G.split*st:G.split*(Z==="bridge"?13:4):1e3;G.cx=ft,at.normal.set(I?-1:0,I?0:-1,0),at.constant=I?ft:bt,Y.constant=I?1e3:-bt,ut.constant=G.scan*(q.top+.4);let St=G.solid<.995;q.drawn.visible=St&&G.scan>0,q.drawn.material.opacity=(1-.82*G.apart)*(I?0:1),q.faulty.material.opacity=G.bad*(1-G.apart),q.faulty.visible=St&&q.faulty.material.opacity>.01,q.scanner.visible=G.pass>.001&&G.pass<.999&&G.solid<.02,q.scanner.position.y=G.pass*q.top,G.meet>.001?(Pt.normal.set(1,0,0),Pt.constant=I?-ft:1e3):(Pt.normal.set(0,-1,0),Pt.constant=G.sweep*(q.top+.4)),q.twin.material.opacity=.9*Math.max(G.sync,G.meet),q.twin.visible=q.twin.material.opacity>.01,q.beamer.visible=G.sync>.3&&G.sweep>.001&&G.sweep<.999,q.beamer.position.y=G.sweep*q.top;let yt=G.ahead>.001,Mt=I&&Math.abs(G.split)<(V?.8:.12)?G.meet:0,[Vt,mt,te]=q.twinAt,Ut=Z==="tank"?5:Math.max(3,Math.abs(Vt)*.85);q.bent.bend(G.flex??(yt?1:G.what)),q.bent.material.color.set(G.past?T:S),q.bent.material.opacity=.95*(G.show??Math.max(G.what,G.ahead)),q.bent.visible=q.bent.material.opacity>.01,q.years.forEach((ot,At)=>{G.flex!==void 0&&ot.bend(G.flex*(At+1)/3),ot.material.opacity=.42*_(G.ahead*2-At*.5),ot.visible=yt});let xt=q.top+(Z==="bridge"?1.3:Z==="tank"?.9:.7);return c(q.twinEl,Mt?Ut:0,Mt?mt:xt,Mt?te:0,Math.max(G.sync*_(G.sweep*4-3),G.what,Mt)),c(q.realEl,-Ut,mt,te,Mt),G.caption&&q.laterEl.textContent!==G.caption&&(q.laterEl.textContent=G.caption,q.laterEl.wide=void 0),c(q.laterEl,0,xt,0,G.ahead),q.bad.color.copy(q.good).lerp(Ht,G.me*q.tint).lerp(Ct,G.bad),q.versions.forEach(({l:ot,el:At,home:jt,mid:oe},$e)=>{ot.visible=G.apart>.01,ot.material.opacity=G.apart;let di=1;ot.position.x=p(oe,oe+(jt[0]-oe)*di,G.apart),c(At,ot.position.x,jt[1]-q.under-(g.w<560?$e*.45:0),jt[2],_(G.apart*2-1))}),q.sheet.visible=G.sheet>.01,q.sheet.children.forEach(ot=>{ot.material.opacity=G.sheet}),c(q.tagEl,q.tagAt[0],q.tagAt[1]+q.tagUp,q.tagAt[2],G.tag*(1-nt*(ht?1:0))),c(q.meEl,q.tagAt[0],q.tagAt[1]+q.tagUp,q.tagAt[2],_(G.me*2-1)),q.others.forEach(({o:ot,k:At,t:jt,end:oe,n:$e},di)=>{let ai=m(_(G.crowd*1.7-di*.1)),De=_(G.thread*2-di*.14);ot.visible=ai>.001,ot.scale.set(At,Math.max(.001,At*ai),At),jt.visible=De>0,jt.geometry.setDrawRange(0,Math.floor($e*De/18)*18),oe.visible=De>.97}),q.set(G,rt),G}}}var Os=(n,t)=>`<svg viewBox="0 0 352 ${n}" aria-hidden="true">${t}</svg>`,Cr=(n,t,e,i,s="",r=0)=>`<rect x="${n.toFixed(1)}" y="${t.toFixed(1)}" width="${e.toFixed(1)}" height="${i.toFixed(1)}"${r?` rx="${r}"`:""}${s?` class="${s}"`:""}/>`,fn=(n,t="")=>`<path d="${n}"${t?` class="${t}"`:""}/>`,R0={cards(...n){let t=Math.min(7,58/Math.max(...n)),e=96,i=Math.max(24,Math.round(Math.max(...n)*t)+8),s=i-3;return Os(i,fn(`M0 ${s}H352`,"thin")+n.map((r,a)=>{let o=Math.round(r/.76),l=.76*t,c=n.length<2?8:8+a*176;return Array.from({length:o},(h,u)=>Cr(c+Math.sin(u*2.4+a)*2.2,s-1-(u+1)*l,e,Math.max(.7,l-Math.min(.9,l*.3)),a||n.length<2?"blue":"ink",l>3?1:0)).join("")+`<text x="${c+e+10}" y="${s-5}">${o}</text>`}).join(""))},elephants(n,t){let e=(i,s,r)=>`<path class="${r}" transform="translate(${i} ${s})" d="M1 12V6q0-4 4-4h4q3-2 4 2 .5 3 .3 6H12L11.600 6.500 10 8v4H8V9H4v3z"/>`;return Os(68,Array.from({length:n},(i,s)=>{let r=s%25*14,a=4+Math.floor(s/25)*21;return t>=s+1?e(r,a,"ink"):e(r,a,"miss")+(t>s?`<clipPath id="half"><rect x="${r}" y="${a}" width="7" height="16"/></clipPath><g clip-path="url(#half)">${e(r,a,"ink")}</g>`:"")}).join(""))},cans:n=>Os(72,Array.from({length:n},(t,e)=>{let i=4+e%12*29,s=3+Math.floor(e/12)*35;return fn(`M${i+7} ${s}h7v4q6 1 6 6v16q0 3-3 3h-13q-3 0-3-3V${s+10}q0-5 6-6z`,"water")+fn(`M${i+1} ${s+15}h19`,"thin")}).join("")),rings:(n,t)=>Os(40,Array.from({length:n},(e,i)=>`<circle cx="${14+i*29}" cy="20" r="11" class="${i===t?"rust":"line"}"/>`).join("")),taps:n=>{let t=n.reduce((e,i)=>e+i)/n.length;return Os(62,fn(`M0 ${60-t*1.35}H352`,"dash")+n.map((e,i)=>Cr(8+i*39,60-e*1.35,22,e*1.35,"blue",2)).join(""))},steps:n=>{let t="M0 66",e="",i=330/n,s=50/n;for(let r=0;r<n;r++){let a=4+r*i,o=66-r*s;t+=`L${a.toFixed(1)} ${o.toFixed(1)}V${(o-s).toFixed(1)}`,e+=`M${(a-i/2).toFixed(1)} ${(o-2).toFixed(1)}q${(i/2).toFixed(1)} -17 ${i.toFixed(1)} ${(-s).toFixed(1)}`}return Os(68,fn(t+"H352","line")+fn(e,"hop"))},paper:()=>Os(92,fn("M0 89H352","thin")+fn("M8 89V30H92V89","line")+Cr(104,30,84,59,"sheet")+fn("M210 89V5H268V89","rust")+Cr(280,5,59,84,"sheet")+'<text x="50" y="65" text-anchor="middle">15</text><text x="239" y="52" text-anchor="middle" class="bad">21</text>'),ball:()=>Os(72,Cr(60,2,292,68,"stone")+fn("M60 2V70","line")+'<circle cx="88" cy="36" r="28" class="sheet"/><circle cx="126" cy="36" r="9" class="ink"/>'+fn("M60 66H116","blueline")+fn("M150 36H352","dash")),floors:()=>Os(72,[0,1,2].map(n=>fn(`M110 ${70-n*17}v-13M176 ${70-n*17}v-13M242 ${70-n*17}v-13`,"line")+Cr(98,54-n*17,156,4,"ink")).join("")+fn("M110 19V7M176 19V7M242 19V7","blueline")+Cr(98,3,156,4,"blue"))},Sl=([n,t],e)=>`  <figure class="fact">${n}<figcaption>${t}</figcaption></figure>
  <dl class="reading">${e.map(([i,s])=>`<div><dt>${i}</dt><dd>${s}</dd></div>`).join("")}</dl>
  <p class="note">Demo data</p>`,{cards:qn,elephants:DE,cans:BE,rings:ZE,taps:VE,steps:GE,ball:jE,floors:QE}=R0,au={bridge:{whatif:[qn(12,38),"In bank cards: today I dip by a stack of 16. With forty trucks, 50."],ahead:[qn(12,21),"From 16 bank cards to 28. Too slow to see, and easy to plan for."],tools:[DE(75,73.5),"Picture 75 elephants in a tug of war. Today it feels like 73 and a half."],tool2:[qn(12),"Lower by 16 bank cards, up where the road is higher than a cricket pitch is long."]},building:{whatif:[QE(),"One more family upstairs. The same legs underneath."],ahead:[qn(3,7),"From 4 bank cards to 9, if nothing changes."],tools:[qn(2),"A whole floor up, and out by less than three bank cards."],tool2:[jE(),"The steel needs a blanket of concrete. This one is as thick as a table tennis ball."],tool3:[VE([36,37,35,38,36,33,37,36,36]),"Nine taps, nearly the same note. Nobody sings out of tune."],tool4:[GE(20),"Tallest and shortest are four bank cards apart. Your feet will call that equal."]},tank:{whatif:[qn(9,21),"In bank cards: empty, I sway by a stack of 12. Full, 28."],ahead:[qn(4,10),"From 5 bank cards to 13. A small lean with a clear direction."],tools:[qn(4),"Nearly as tall as a cricket pitch is long, and off by five bank cards."],tool2:[BE(24),"Six millimetres sounds like nothing. In a tank this wide it is about 24 water cans. Sun or leak? An engineer finds out."]},tunnel:{whatif:[qn(4),"A whole tower overhead would move my sides by five bank cards."],ahead:[qn(9,17),"From 12 bank cards to 22. The trains would never notice. My twin does."],tools:[qn(9),"Twelve bank cards narrower than planned. Your eye would never catch it."],tool2:[ZE(12,8),"Eleven rings pass quietly. One asks for a second look."]}};var Ir=[["bridge","Cable bridge",'<path d="M2 21h44M24 21V3M24 5 6 21M24 5l18 16M24 9l-11 12M24 9l11 12"/>'],["building","Building",'<path d="M11 23V3h26v20M11 10h26M11 16.500h26M24 3v20M4 23h40"/>'],["tank","Water tank",'<path d="M13 13V6q11-5 22 0v7l-4 3H17zM18 16v7M30 16v7M24 16v7M4 23h40"/>'],["tunnel","Metro tunnel",'<path d="M12 23a12 11 0 1 1 24 0M16 23a8 8 0 1 1 16 0M4 23h40"/>']],P0={bridge:["A living copy that caught a mistake in cable 7.","Feel how hard each cable pulls.","Pass on what this bridge taught."],building:["A living copy that caught the step everyone would trip on.","Check that every step feels the same.","Pass on what this staircase taught."],tank:["A living copy that caught a mistake in the wall.","Check that it stands straight.","Pass on what this tank taught."],tunnel:["A living copy that caught a mistake in ring 214.","Measure the ring from wall to wall.","Pass on what this tunnel taught."]},qE={bridge:{whatif:["What if forty loaded trucks stop on me?","Nobody has to find out the hard way. Engineers send the trucks across my twin first, and see where I bend and which cable works hardest.",[["Sag today","12 mm"],["With forty trucks","38 mm"],["Works hardest","Cable 7"]]],start:["I am cable 7.","Every bus that crosses this bridge pulls on me. Three files describe me, and they don\u2019t agree."],problem:["Six strands are missing.","I am a bundle of steel strands. The design sheet gives me 37. The model and the quantities say 31. Each file looks fine on its own."],cost:["Up there, a mistake closes the bridge.","Found after I am hung, I have to come down and be replaced. Traffic stops, and the steel is bought twice."],twin:["Meet my digital twin.","Half of what you see is me. The blue half is my digital twin, a living copy of me on a screen. It knows every cable, keeps up with every visit, and answers questions before anyone touches me."],ahead:["Where will I be in four years?","One reading is a fact. A few readings show a direction. My twin draws the line ahead, so a repair is planned and never a surprise.",[["Lower today","12 mm"],["In four years","21 mm"],["Look again by","June 2028"]]],check:["First, it checks what it was told.","A twin built on wrong drawings is a wrong twin. Keystone lays the model, the design sheet and the quantities over each other, cable by cable.",{name:"cable 7",cols:["Strands","Length"],rows:[["37","111 m"],["31","111 m"],["31","108 m"]]}],decide:"Only then do the cables go up.",tools:["Pluck a cable, and it tells you its pull.","A small sensor feels me sway, about once a second. A tighter cable sways faster, so the timing gives the pull.",[["Planned pull","300 tonnes"],["Measured","294 tonnes"],["Difference","\u22126 tonnes"]]],tool2:["Is the road still level?","A total station sights the same point on the deck, visit after visit. A slow drop is a reason to look at the cables.",[["Planned height","22.400 m"],["Measured","22.388 m"],["Difference","\u221212 mm"]]],record:["37 strands, from the design sheet","The model said 31","37 strands, by a named engineer","Pull 294 tonnes, by cable sensor"],community:["What one bridge learned can reach the next.","Bridge engineers ask, answer and share what went wrong and how it was solved. Firm and project names stay private."]},tank:{whatif:["What if the ground shakes?","My twin can stand through an earthquake a hundred times in one afternoon. Engineers see how far I sway, full and empty, before it ever happens.",[["Sway when empty","9 mm"],["Sway when full","21 mm"],["Works hardest","The columns"]]],start:["I hold a town\u2019s water.","Full, I carry about 400 tonnes, as heavy as 100 elephants. Three files describe my wall, and they don\u2019t agree."],problem:["My wall is too thin in two of them.","The design sheet makes it 200 mm thick. The model and the quantities say 150. Each file looks fine on its own."],cost:["Full of water, a mistake is hard to reach.","Found after I am built, I am emptied, broken open and cast again. The town waits for its water."],twin:["Meet my digital twin.","Half of what you see is me. The blue half is my digital twin, a living copy of me on a screen. It knows every column, keeps up with every visit, and lets engineers test a bad day before it comes."],ahead:["Which way am I leaning?","A few millimetres mean little. The same few every year mean a lot. My twin draws the line ahead, so someone looks at the ground in time.",[["Lean today","4 mm"],["In four years","10 mm"],["Look again by","June 2028"]]],check:["First, it checks what it was told.","A twin built on wrong drawings is a wrong twin. Keystone lays the model, the design sheet and the quantities over each other, from the ground to the dome.",{name:"the tank wall",cols:["Thickness","Concrete"],rows:[["200 mm","M30"],["150 mm","M30"],["150 mm","M25"]]}],decide:"Only then is the tank built.",tools:["Am I standing straight?","A total station sights my foot and my rim from the same spot, then works out how far I lean.",[["Height sighted","18.2 m"],["Lean","4 mm"]]],tool2:["Fill me, wait, and watch the level.","Before a town depends on me, I am filled and left to stand. A falling level means water is finding a way out.",[["Level on day 1","5,000 mm"],["Level on day 7","4,994 mm"],["Drop","6 mm"]]],record:["200 mm wall, from the design sheet","The model said 150 mm","200 mm, by a named engineer","Lean 4 mm, by total station"],community:["What one town learned can reach the next.","Engineers ask, answer and share what went wrong and how it was solved. Firm and project names stay private."]},tunnel:{whatif:["What if a tower is built above me?","Its weight would press the ground, and the ground would press me. Engineers put the tower on my twin first, and see which ring feels it most.",[["Width today","5,791 mm"],["With the tower","5,795 mm"],["Feels it most","Ring 214"]]],start:["I am ring 214.","Hundreds of rings like me hold up the city above the metro. Three files describe me, and they don\u2019t agree."],problem:["25 millimetres are missing.","The design sheet makes me 300 mm thick. The model and the quantities say 275. Each file looks fine on its own."],cost:["Underground, there is no easy second try.","Found after I am in place, I have to be strengthened from inside. The trains wait, and so does the city."],twin:["Meet my digital twin.","Half of what you see is me. The blue half is my digital twin, a living copy of me on a screen. It knows every ring, keeps up with every visit, and notices a small change long before a passenger could."],ahead:["How round will I stay?","The ground pushes a little every year. My twin draws the line ahead, so a ring is strengthened on a quiet night and not in a hurry.",[["Narrower today","9 mm"],["In four years","17 mm"],["Look again by","June 2028"]]],check:["First, it checks what it was told.","A twin built on wrong drawings is a wrong twin. Keystone lays the model, the design sheet and the quantities over each other, ring by ring.",{name:"ring 214",cols:["Thickness","Concrete"],rows:[["300 mm","M50"],["275 mm","M50"],["275 mm","M45"]]}],decide:"Only then does the first train come through.",tools:["Am I still round?","A laser measures me from wall to wall. If the ground squeezes me, one side gets shorter before anyone can see it.",[["Planned width","5,800 mm"],["Measured","5,791 mm"],["Difference","\u22129 mm"]]],tool2:["Scan every ring, not just one.","A laser scanner turns on its stand and draws the whole tunnel as it was built. Then each ring is compared with the drawing.",[["Rings scanned","12"],["Within the limit","11"],["To check again","1"]]],record:["300 mm thick, from the design sheet","The model said 275 mm","300 mm, by a named engineer","Width 5,791 mm, by laser"],community:["What one ring taught can reach the next city.","Tunnel engineers ask, answer and share what went wrong and how it was solved. Firm and project names stay private."]}},On=(n,t)=>`<section class="beat" data-part="${n}"><div class="words">
${t}
</div></section>`,ms=([n,t])=>`  <h2>${n}</h2>
  <p>${t}</p>`,kE=({name:n,cols:t,rows:e,by:i=0})=>{let s=e.map(o=>parseFloat(o[i])),r=Math.max(...s),a=o=>(o/r*100).toFixed(1);return`  <table class="facts"><caption>Who is right about ${n}? <span>Demo data</span></caption>
    <thead><tr><td></td>${t.map(o=>`<th scope="col">${o}</th>`).join("")}</tr></thead>
    <tbody>${e.map((o,l)=>`<tr${l?' class="wrong"':""}><th scope="row">${["Design sheet","Model","Quantities"][l]}<i aria-hidden="true" style="--a:${a(Math.min(s[l],s[0]))}%;--b:${a(Math.abs(s[l]-s[0]))}%"${s[l]<s[0]?' class="gap"':""}></i></th>${o.map(c=>`<td${l&&c!==e[0][o.indexOf(c)]?' class="bad"':""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`},Pf=n=>`  <p class="phase">${["Phase 1: Digital Twin","Phase 2: Tools on site","Phase 3: Community"][n]}</p>
`,Ml=n=>`  <ol class="alive" aria-label="What a digital twin does">${["Is born","Checks","Learns","Answers","Warns"].map((t,e)=>`<li${e===n?' aria-current="step"':""}>${t}</li>`).join("")}</ol>
`,WE=(n,t)=>[On("whatif",Ml(3)+ms(n.whatif)+`
`+Sl(t.whatif,n.whatif[2])),On("ahead",Ml(4)+ms(n.ahead)+`
`+Sl(t.ahead,n.ahead[2]))].join(`
`);var _P=Object.entries(qE).map(([n,t])=>`<div class="story" data-example="${n}"${n==="bridge"?"":" hidden"}>
${[On("start",ms(t.start)),On("problem",ms(t.problem)+`
  <p class="note">Example structure, demo data</p>`),On("cost",ms(t.cost)),On("twin",Pf(0)+Ml(0)+ms(t.twin)+`
  <p><a class="ask" href="digital-twin/what-is-it/index.html">What is a digital twin?</a></p>`),On("check",Ml(1)+ms(t.check)+`
`+kE(t.check[2])),On("decide",`  <h2>Keystone flags. An engineer decides.</h2>
  <p>A named engineer marks each mismatch as fixed or accepted, and says why. The reason stays with me for life.</p>
  <p>${t.decide}</p>`),On("tools",Pf(1)+ms(t.tools)+`
`+Sl(au[n].tools,t.tools[2])),On("tool2",ms(t.tool2)+`
`+Sl(au[n].tool2,t.tool2[2])),On("record",Ml(2)+`  <h2>Every visit keeps my twin alive.</h2>
  <p>Each reading goes back to the twin, so it shows me as I am today and not as I was drawn. It also remembers who measured, when and with what.</p>
  <ol class="life">${t.record.map((e,i)=>`<li><b>${["Planned","Questioned","Decided","Built"][i]}</b> ${e}</li>`).join("")}</ol>
  <p class="note">Demo data</p>`),WE(t,au[n]),On("community",Pf(2)+ms(t.community))].join(`
`)}
</div>`).join(`
`),yP=`<div class="pick" role="group" aria-label="Choose a structure">${Ir.map(([n,t,e],i)=>`<button type="button" data-pick="${n}" aria-pressed="${!i}"><svg viewBox="0 0 48 26" aria-hidden="true">${e}</svg>${t}</button>`).join("")}</div>`;var T0="./concrete-color.jpg";var b0="./concrete-height.jpg";var A0="#ddd0ba",pn="#152a4a",nr="#a0461f",kn="#2f6fd6",gs=.6,Mi=.3,bi=3,Wn=document.getElementById("scene"),$E=document.currentScript?.src??location.href,Va=document.querySelector("[data-lab]"),ue=null,Kn=[],xl=document.getElementById("labels"),wi=matchMedia("(prefers-reduced-motion: reduce)"),Te=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Zi=n=>n*n*n*(n*(6*n-15)+10),Oi=(n,t,e)=>n+(t-n)*e,be=(n,t)=>{if(n<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(n<t[e][0]){let[i,s]=t[e-1],[r,a]=t[e];return Oi(s,a,Zi((n-i)/(r-i)))}return t[t.length-1][1]},ou=(n,t)=>{let e=Te(Math.floor(n),0,t.length-1),i=Math.min(e+1,t.length-1),s=Zi(Te((n-e-.4)/.6));return Array.isArray(t[e])?t[e].map((r,a)=>Oi(r,t[i][a],s)):Oi(t[e],t[i],s)},sr=(n,t,e,i=.3)=>Zi(Te((n-t)/i))*Zi(Te((e-n)/i)),lu=4,Ai=(n=0,t=1)=>(lu=lu*16807%2147483647,n+(t-n)*(lu/2147483647));function YE(){Wn.addEventListener("webglcontextlost",()=>Us.classList.add("still"));let n=new $h({canvas:Wn,antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=vr,n.toneMapping=Ln,n.localClippingEnabled=!0;let t=new Mr;t.background=new he(A0),t.fog=new wo(A0,20,60);let e=new La(n);t.environment=e.fromScene(new ru,.04).texture,t.environmentIntensity=.28;let i=new ki(25.4,1,.1,400),s=new Yo("#fff7ec",2.2);s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.radius=5,s.shadow.normalBias=.02,t.add(s,s.target);let r=new ko("#e9eefb","#cfc3ac",1);t.add(r);let a=new qo,o=[],l=(x,C)=>{let w;return o.push(new Promise(D=>{w=a.load(new URL(x,$E).href,D,void 0,D)})),w.wrapS=w.wrapT=ua,w.anisotropy=8,C&&(w.colorSpace=Ri),w},c=l(T0,!0),h=l(b0),u=({lift:x=1.32,...C}={})=>{let w=new ei({map:c,bumpMap:h,bumpScale:2.6,roughness:.86,...C});return w.color.setRGB(x,x*.985,x*.95),w},d=Object.assign(document.createElement("canvas"),{width:64,height:64}),f=d.getContext("2d");f.fillStyle="#444",f.fillRect(0,0,64,64),f.strokeStyle="#fff",f.lineWidth=15;for(let x of[-32,32,96])f.beginPath(),f.moveTo(-4,x+20),f.lineTo(68,x-12),f.stroke();let g=new Cn(d);g.wrapS=g.wrapT=Sr,g.anisotropy=4;let _=new ei({color:"#6a6056",metalness:.6,roughness:.52,bumpMap:g,bumpScale:1.6}),p=new ei({color:"#23344f",roughness:.42,metalness:.05}),m=new ei({color:"#e8e2d6",roughness:.5}),v=new ei({color:"#c9ccd0",metalness:.95,roughness:.24}),A=new ei({color:"#0f1a2c",roughness:.08,metalness:.2}),R=new ei({color:"#dccfb9",roughness:1}),b=(x,C,w,D=0,H=0,et=0)=>{let lt=new ri(C,w);return lt.position.set(D,H,et),lt.castShadow=lt.receiveShadow=!0,x.add(lt),lt},T=(x,C,w,D,H,et,lt=0)=>{let pt=C>x&&C>w,wt=Ai(.2,5),$t=Ai(.2,5),Wt=lt?new li(x,C,w,3,lt):new ti(x,C,w,x>1?24:1,pt?24:1,w>1?24:1);if(!lt){let Je=Wt.attributes.position,Ni=Wt.attributes.normal,Ye=new Float32Array(Je.count*3);for(let Ei=0;Ei<Je.count;Ei++){let zn=Ni.getY(Ei)<-.5?.74:1;pt?zn*=1-.42*Math.exp(-(C/2-Math.abs(Je.getY(Ei)))/.2):C>.2&&Math.abs(Ni.getY(Ei))<.5&&(zn*=1-.3*Math.exp(-(Math.max(x,w)/2-Math.abs(x>w?Je.getX(Ei):Je.getZ(Ei)))/.22)-(Je.getY(Ei)>0?.12:0)),Ye.fill(zn,Ei*3,Ei*3+3)}Wt.setAttribute("color",new Li(Ye,3))}Wt.translate(D,H,et);let Ge=Wt.attributes.position,ii=Wt.attributes.normal,Si=Wt.attributes.uv,Pn=C>=x&&C>=w;for(let Je=0;Je<Ge.count;Je++){let Ni=Math.abs(ii.getX(Je)),Ye=Math.abs(ii.getY(Je)),Ei=Math.abs(ii.getZ(Je)),zn=Ge.getX(Je),Tn=Ge.getY(Je),Hn=Ge.getZ(Je),tn,Ui;Ye>Ni&&Ye>Ei?(tn=zn,Ui=Hn):(tn=Ei>Ni?zn:Hn,Ui=Tn),Pn||([tn,Ui]=[Ui,tn]),Si.setXY(Je,tn/1.5+wt,Ui/1.5+$t)}return Wt},S=(x,C,w)=>{let D=O(x,kn,w,{depthTest:!1}),H=Float32Array.from(x.flat(2)),et=Float32Array.from(x.flatMap(wt=>wt.flatMap(C))),lt=D.geometry.attributes.instanceStart.data,pt=0;return D.bend=wt=>{if(wt!==pt){pt=wt;for(let $t=0;$t<H.length;$t++)lt.array[$t]=H[$t]+(et[$t]-H[$t])*wt;lt.needsUpdate=!0}},D.renderOrder=5,D},P=[],O=(x,C,w,D={})=>{let H=new Ua;H.setPositions(x.flat(2));let et=new Fa({color:C,linewidth:w,transparent:!0,...D});P.push(et);let lt=new su(H,et);return lt.frustumCulled=!1,lt},L=(x,C,w,D,H,et)=>{let lt=(wt,$t,Wt)=>[wt,$t,Wt],pt=[];for(let wt of[w,D])pt.push([lt(x,wt,H),lt(C,wt,H)],[lt(x,wt,et),lt(C,wt,et)],[lt(x,wt,H),lt(x,wt,et)],[lt(C,wt,H),lt(C,wt,et)]);for(let wt of[x,C])for(let $t of[H,et])pt.push([lt(wt,w,$t),lt(wt,D,$t)]);return pt},B=(x,C,w,D,H)=>{let et=new N(...C),lt=new N(...w),pt=et.distanceTo(lt),wt=new Ji(D,D,pt,12),$t=wt.attributes.uv;for(let Ge=0;Ge<$t.count;Ge++)$t.setY(Ge,$t.getY(Ge)*pt/.024);let Wt=b(x,wt,H);return Wt.position.copy(et).lerp(lt,.5),Wt.quaternion.setFromUnitVectors(new N(0,1,0),lt.sub(et).normalize()),Wt},$=b(t,new In(600,600),R);$.rotation.x=-Math.PI/2,$.castShadow=!1;let F=new we;t.add(F);let j=b(F,new ti(60,12,.3),R,0,6,-3.15);j.castShadow=!1;let W=new si(new N(0,1,0),0),it=new si(new N(0,-1,0),0),K=20,at=bi+.14,Y=at/K,ut=.27,Pt=-3.2,Tt=.46,zt=1.6,ct=.2,Ct=.06,Ht=-.27,Gt=10*Y-ct,dt=x=>Pt+(x-1)*ut+(x>10?1-ut:0),Bt=3.5,Fe={clippingPlanes:[W],clipShadows:!0},kt=u(Fe),ce=u(Fe),Se=(x,C,w,D=Tt,H=zt)=>{let et=new cs(x.map(wt=>new Et(...wt))),lt=new Is(et,{depth:H-D-.012,bevelEnabled:!0,bevelSize:.006,bevelOffset:-.006,bevelThickness:.006,bevelSegments:1});lt.translate(0,0,D+.006);let pt=lt.attributes.uv;for(let wt=0;wt<pt.count;wt++)pt.setXY(wt,pt.getX(wt)/1.5+.3,pt.getY(wt)/1.5+.2);return b(w,lt,C)},gt=(x,C)=>{let w=[];for(let D=x;D<=C;D++)w.push([dt(D),(D-1)*Y],[dt(D),D*Y]);return w},vt=x=>10*Y+(x-dt(11))/ut*Y-ct,Rt=[...gt(1,10),[dt(11),10*Y],[dt(11),Gt],[Pt+10*ut,Gt],[Pt+ct/Y*ut,0]],Ft=[...gt(11,19),[dt(20),19*Y],[dt(20),vt(dt(20))],[dt(11),Gt]],It=x=>[[dt(20),vt(dt(20))],[dt(20),at+x],[Bt,at+x],[Bt,at-.2],[dt(20)+.3,at-.2]],ie=new we;F.add(ie),Se(Rt,kt,ie);let Xt=Se(Ft,kt,ie),Me=Se(It(0),kt,ie);for(let x of[zt-Mi/2,Tt+Mi/2])b(ie,T(gs,Gt,Mi,Ht,Gt/2,x,.008),ce);let ae=new we;ie.add(ae),b(ae,T(Bt-dt(20)+.3,.2,Tt+.3,(dt(20)+Bt+.3)/2,at-.1,(Tt-.3)/2),kt),b(ae,T(gs,at-.2,Mi,3.2,at/2-.1,0,.008),kt);let Re=_.clone();Re.clippingPlanes=[W],Re.clipShadows=!0;let z=new we;F.add(z);let Qe=[],pe=[];for(let x of[-.25,0,.25])for(let C of[-.1,.1])Qe.push([x,C]);for(let x=0;x<6;x++){let C=Tt+.07+x*(zt-Tt-.14)/5;for(let w of[[[dt(11)-.5,Gt+.045,C],[dt(11)+.02,Gt+.045,C]],[[dt(11),Gt+.045,C],[dt(20)+.25,vt(dt(20)+.25)+.045,C]]])B(z,...w,.008,Re),pe.push(w);pe.push([[Pt+.45,.05,C],[dt(10)+.27,Gt+.045,C]])}for(let x=11.5;x<20;x+=.75){let C=dt(11)+(x-11)*ut,w=[[C,vt(C)+.058,Tt+.04],[C,vt(C)+.058,zt-.04]];B(z,...w,.005,Re),pe.push(w)}let ze=Object.assign(document.createElement("canvas"),{width:1280,height:512}),_t=ze.getContext("2d"),qe=x=>[(x-1)%10,Math.floor((x-1)/10)],Yt=()=>{_t.clearRect(0,0,1280,512),_t.fillStyle=_t.strokeStyle="#fff",_t.textAlign="center",_t.textBaseline="middle",_t.font='600 104px "Bricolage Grotesque", system-ui',_t.lineWidth=9;for(let w=1;w<=K;w++){let[D,H]=qe(w);_t.save(),_t.translate(D*128+64,H*256+128),_t.rotate(Math.sin(w*7)*.09),_t.fillText(w,0,0,112),_t.restore()}let x=_t.getImageData(0,0,1280,512),C=7;for(let w=3;w<x.data.length;w+=4)x.data[w]&&(C=C*16807%2147483647,x.data[w]*=C%100<26?.25:.95);_t.putImageData(x,0,0)};Yt();let Z=new Cn(ze);Z.anisotropy=8,Z.colorSpace=Ri,document.fonts?.ready.then(()=>{Yt(),Z.needsUpdate=!0});let E=new ei({map:Z,transparent:!0,roughness:1,color:"#f6f1e6",clippingPlanes:[W],polygonOffset:!0,polygonOffsetFactor:-2}),M=b(F,Ha(Array.from({length:K},(x,C)=>{let w=C+1,[D,H]=qe(w),et=new In(.14,.28),lt=et.attributes.uv;for(let pt=0;pt<4;pt++)lt.setXY(pt,(D+lt.getX(pt))/10,1-(H+1-lt.getY(pt))/2);return et.translate(dt(w)+ut/2,w*Y-.1,zt+.003),et})),E);M.castShadow=!1;let J=new si(new N(-1,0,0),0),rt=[[Pt-ut*.6,0],...Array.from({length:10},(x,C)=>[dt(C+1)+ut/2,(C+1)*Y]),[dt(11)-ut/2,10*Y],...Array.from({length:9},(x,C)=>[dt(C+11)+ut/2,(C+11)*Y]),[dt(20)+ut*.7,at+Ct]],V=(x,C,w=.17)=>{let[D,H]=rt[x],[et,lt]=rt[x+1];return[Oi(D,et,C),Oi(H,lt,C)+4*w*C*(1-C)+.03,zt-.12]},q=(x,C)=>Array.from({length:12},(w,D)=>[V(x,D/12,C),V(x,(D+1)/12,C)]),ht=rt.length-1,k={clippingPlanes:[J],clipping:!0},nt=O(Array.from({length:ht-1},(x,C)=>q(C)).flat(),pn,2.4,k),G=O(q(ht-1,.3),nr,4.5,k);F.add(nt,G);let bt=new ei({color:pn,roughness:.5,transparent:!0}),I=b(F,new ks(.055,24,16),bt),st=x=>{let C=(D,H)=>D.flatMap((et,lt)=>lt||!H?[Tt,zt].map(pt=>[[...D.at(lt-1),pt],[...et,pt]]):[]),w=D=>D.map(H=>[[...H,Tt],[...H,zt]]);return[...C(Rt),...w(Rt),...C(Ft,!0),...w(Ft),...C(It(x)),...w(It(x)),...[zt-Mi,Tt].flatMap(D=>L(Ht-gs/2,Ht+gs/2,0,Gt,D,D+Mi))]},ft=L(dt(20),Bt,19*Y,at+Ct,Tt,zt),St={clippingPlanes:[it],clipping:!0},yt=O(st(0),pn,1.9,St),Mt=O(st(Ct),nr,1.3,St),Vt=O(st(Ct),nr,1.3,St),mt=O(ft,nr,3.4,St),te=[Mt,Vt].map(x=>{let C=O(ft,nr,4,St);return x.add(C),C}),Ut=O(pe,"#7d786c",.9,St);F.add(yt,Mt,Vt,mt,Ut);let xt=new we;F.add(xt);{let C=Array.from({length:10},()=>Array.from({length:5},(w,D)=>Oi(Tt,zt,D/4)+(D%4?Ai(-.07,.07):0)));for(let w=0;w<9;w++)for(let D=0;D<4;D++){let H=dt(11+w),et=dt(12+w),lt=(11+w)*Y,pt=[C[w][D],C[w+1][D],C[w][D+1],C[w+1][D+1]],wt=[[H,vt(H),pt[0]],[et,vt(et),pt[1]],[et,lt,pt[1]],[H,lt,pt[0]],[H,vt(H),pt[2]],[et,vt(et),pt[3]],[et,lt,pt[3]],[H,lt,pt[2]]],$t=wt.reduce((Pn,Je)=>Pn.map((Ni,Ye)=>Ni+Je[Ye]/8),[0,0,0]),Wt=[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]],Ge=[],ii=[];Wt.forEach((Pn,Je)=>[0,1,2,0,2,3].forEach(Ni=>{let Ye=wt[Pn[Ni]];Ge.push(Ye[0]-$t[0],Ye[1]-$t[1],Ye[2]-$t[2]),ii.push((Je===2||Je===3?Ye[2]:Ye[0])/1.5+.3,(Je>3?Ye[2]:Ye[1])/1.5+.2)}));let Si=new ui;Si.setAttribute("position",new Ee(Ge,3)),Si.setAttribute("uv",new Ee(ii,2)),Si.computeVertexNormals(),b(xt,Si,kt).userData={c:$t,v:[Ai(-.5,.35),Ai(0,.5),Ai(.05,.9)],spin:[Ai(-3,3),Ai(-2,2),Ai(-3,3)],wait:Ai(0,.1)+w*.022,rest:Ai(.09,.15)+D%3*.07}}}let ot=x=>{for(let C of xt.children){let{c:w,v:D,spin:H,wait:et,rest:lt}=C.userData,pt=Math.max(0,x*1.25-et)*1.25,wt=w[1]-lt,$t=(D[1]+Math.sqrt(D[1]*D[1]+4*4.9*wt))/9.8,Wt=Math.min(pt,$t),Ge=1-Math.exp(-3*Math.max(0,pt-$t));C.position.set(w[0]+D[0]*(Wt+Ge*.12),w[1]+D[1]*Wt-4.9*Wt*Wt,w[2]+D[2]*(Wt+Ge*.12)),C.rotation.set(H[0]*Wt,H[1]*Wt,H[2]*Wt)}},At=[-3.2,0,3.2],jt=[0,-3.6],oe=3,$e=[],di=[],ai=(x,C,w,D,H,et)=>{$e.push(T(x,C,w,D,H,et)),di.push(...L(D-x/2,D+x/2,H-C/2,H+C/2,et-w/2,et+w/2))};for(let x=0;x<oe;x++){for(let w of At)for(let D of jt)ai(gs,bi-.4,Mi,w,x*bi+1.3,D);let C=(x+1)*bi-.2;for(let w of jt)for(let D of[-1.6,1.6])ai(2.6,.4,Mi,D,C,w);for(let w of At)ai(Mi,.4,3.3,w,C,-1.8),ai(gs,.4,Mi,w,C,0),ai(gs,.4,Mi,w,C,-3.6);ai(7.6,.14,4.5,0,C+.27,-1.8)}di.push(...st(0)),lu=1233575754;let De=new si(new N(0,-1,0),0),xi=new si(new N(0,1,0),0),Nt=new si(new N(0,-1,0),0),me=b(F,Ha($e),u({clippingPlanes:[De],clipShadows:!0,side:pi,vertexColors:!0})),He=O(di,pn,1.25,{clippingPlanes:[xi,Nt],clipping:!0});F.add(He);let Pe=new si(new N(0,-1,0),0),Be=di,mi=O(Be,kn,1.6,{clippingPlanes:[Pe],clipping:!0,depthTest:!1}),ke=S(Be,([x,C,w])=>[x,C-.75*(x+3.5)/7,w],2),gi=[];{let x=oe*bi,C=(w,D,H,et,lt,pt)=>gi.push(...L(et-w/2,et+w/2,lt-D/2,lt+D/2,pt-H/2,pt+H/2));for(let w of At)for(let D of jt)C(gs,bi-.4,Mi,w,x+1.3,D);C(7.6,.14,4.5,0,x+bi+.07,-1.8);for(let w of jt)C(7,.4,Mi,0,x+bi-.2,w)}let Vi=O(gi,kn,2.4,{depthTest:!1}),Xn=O(jt.flatMap(x=>L(-gs/2,gs/2,0,bi-.4,x-Mi/2,x+Mi/2)),kn,4.5,{depthTest:!1});for(let x of[mi,ke,Vi,Xn])x.renderOrder=5,F.add(x);let Qt=O(L(-4.3,4.3,0,.001,-4.6,1),pn,2);F.add(Qt);let Ie={clippingPlanes:[xi,Nt],clipping:!0},xe=[];for(let x=0;x<oe;x++){let C=x*bi;for(let D of At)for(let H of jt){for(let[et,lt]of Qe)xe.push([[D+et,C,H+lt],[D+et,C+bi,H+lt]]);for(let et=C+.1;et<C+bi-.4;et+=.2)xe.push([[D-.26,et,H+.11],[D+.26,et,H+.11]],[[D+.26,et,H+.11],[D+.26,et,H-.11]])}let w=C+bi-.2;for(let D of jt){for(let H of[-.15,.15])for(let et of[-.1,.1])xe.push([[-3.45,w+H,D+et],[3.45,w+H,D+et]]);for(let H=-2.8;H<=2.8;H+=.2)xe.push([[H,w-.16,D+.11],[H,w+.16,D+.11]])}for(let D of At)for(let H of[-.15,.15])xe.push([[D,w+H,.1],[D,w+H,-3.7]])}let le=O(xe,"#5f6f86",.7,Ie);le.material.opacity=.62,F.add(le);let y=(x,C,{ring:w=!1,colour:D=pn}={})=>{let H=Object.assign(document.createElement("canvas"),{width:w?128:40+x.length*34,height:128}),et=H.getContext("2d");et.fillStyle=et.strokeStyle=D,et.textAlign="center",et.textBaseline="middle",et.font='600 62px "Bricolage Grotesque", system-ui',w&&(et.lineWidth=5,et.beginPath(),et.arc(64,64,58,0,7),et.stroke()),et.fillText(x,H.width/2,68);let lt=new Cn(H);lt.colorSpace=Ri;let pt=new Co(new Ea({map:lt,transparent:!0,depthWrite:!1,toneMapped:!1}));return pt.scale.set(C*H.width/128,C,1),pt},U=new we;F.add(U);let tt=[],Q=(x,C,w,D=.13)=>tt.push([[x-D,C-D,w],[x+D,C+D,w]]),X=(x,C,w,D,H,et)=>{let lt=y(x,C,et);lt.position.set(w,D,H),lt.userData.ring=!!et?.ring,U.add(lt)},Lt=(x,C,w=.42,D=.16)=>{let H=new N(...x),et=new N(...C),lt=H.distanceTo(et);for(let pt=0;pt<lt;pt+=w+D)tt.push([H.clone().lerp(et,pt/lt).toArray(),H.clone().lerp(et,Math.min(1,(pt+w)/lt)).toArray()])};At.forEach((x,C)=>{Lt([x,.01,3.3],[x,.01,-5]),X("ABC"[C],.62,x,.34,3.7,{ring:!0})}),jt.forEach((x,C)=>{Lt([-4.6,.01,x],[4.4,.01,x]),X("12"[C],.62,-5,.34,x,{ring:!0})});let Zt=oe*bi;tt.push([[-3.2,Zt+1,0],[3.2,Zt+1,0]]);for(let x of At)Q(x,Zt+1,0),tt.push([[x,Zt+.35,0],[x,Zt+1.2,0]]);X("3,200",.42,-1.6,Zt+1.32,0),X("3,200",.42,1.6,Zt+1.32,0),tt.push([[4.9,0,0],[4.9,Zt,0]]);for(let x=0;x<=oe;x++)Q(4.9,x*bi,0),tt.push([[3.9,x*bi,0],[5.1,x*bi,0]]),x&&X("3,000",.42,5.55,x*bi-1.5,0);let Jt=O(tt,pn,1);U.add(Jt);let Dt=x=>{U.visible=x>.01,U.children.forEach(C=>{C.material.opacity=x,C.userData.ring&&(C.visible=!0)})},ee=Object.assign(document.createElement("canvas"),{width:128,height:128}),ne=ee.getContext("2d"),_e=ne.createRadialGradient(64,64,8,64,64,62);_e.addColorStop(0,"rgba(58,46,30,.62)"),_e.addColorStop(.45,"rgba(58,46,30,.24)"),_e.addColorStop(1,"rgba(58,46,30,0)"),ne.fillStyle=_e,ne.fillRect(0,0,128,128);let Kt=new Cn(ee),ye=(x,C)=>{let w=new ri(new In(1.25,.9),new _n({map:Kt,transparent:!0,depthWrite:!1}));return w.rotation.x=-Math.PI/2,w.position.set(x,.006,C),F.add(w),w},oi=ye(Ht,zt-Mi/2),Ze=[];for(let x of At)for(let C of jt)Ze.push(ye(x,C));let Oe=new _n({colorWrite:!1,depthWrite:!1}),We=new we;F.add(We);for(let x of[-2.1,2.1])b(We,new ti(.22,5.35,.22),Oe,x,2.675,0);b(We,new ti(.22,1.8,.22),Oe,0,4.45,0),b(We,new ti(4.42,.24,.22),Oe,0,5.35,0),b(We,new ti(1.8,.24,.22),Oe,-1.2,2.88,0),b(We,new ti(1.35,.24,.22),Oe,1.42,2.88,0);let qt=(x,C)=>{let w=Object.assign(document.createElement("canvas"),{width:256,height:192}),D=w.getContext("2d");D.fillStyle="#cdd6c6",D.fillRect(0,0,256,192),D.fillStyle="#17233a",D.textAlign="right",D.font="600 76px system-ui",D.fillText(x,238,122),D.font="500 30px system-ui",D.fillText(C,238,168);let H=new Cn(w);return H.colorSpace=Ri,H.anisotropy=8,H},_i=(x,C,w,D,H)=>b(x,new In(C,w),new ei({map:qt(D,H),roughness:.25})),Ne=new _n({color:"#2f6fd0",transparent:!0,opacity:.85,toneMapped:!1}),Un=(x=.004)=>{let C=b(F,new Ji(x,x,1,8),Ne);return C.castShadow=C.receiveShadow=!1,C},Ci=new N(0,1,0),Ss=(x,C,w,D=1)=>{let H=new N(...C),et=new N(...w).sub(H).multiplyScalar(D);x.visible=D>.002,x.scale.y=Math.max(et.length(),1e-4),x.position.copy(H).addScaledVector(et,.5),x.quaternion.setFromUnitVectors(Ci,et.normalize())},yi=new we;F.add(yi),b(yi,new li(.3,.13,.07,4,.02),p),b(yi,new li(.02,.134,.074,3,.008),m,-.145),_i(yi,.115,.086,"3002","mm").position.set(.07,0,.0365);for(let[x,C]of[[-.03,.03],[-.03,-.03],[-.08,.03],[-.08,-.03]]){let w=b(yi,new Ji(.014,.014,.012,24),m,x,C,.036);w.rotation.x=Math.PI/2}let Ms=b(yi,new Ji(.02,.02,.012,24),A,.152);Ms.rotation.z=Math.PI/2;for(let x of[-.066,.066])b(yi,new li(.2,.008,.05,2,.003),m,.02,x,0);for(let x=0;x<9;x++)for(let C of[-.067,.067])b(yi,new ti(.004,.007,.052),p,-.06+x*.02,C,0);let ge=Bt+.2,Ve=1.15,Xi=O([[[ge-.2,.01,Ve],[ge+.2,.01,Ve]],[[Bt,at,Ve],[ge+.3,at,Ve]],...Array.from({length:31},(x,C)=>[[ge+.1,C*at/30,Ve],[ge+.1+(C%5?.05:.11),C*at/30,Ve]])],kn,1.7);F.add(Xi);let Ke=Un(.006),fi=b(F,new li(.34,.016,.16,2,.006),m,ge-.03,at+.008,Ve),Ii=new we;Ii.position.set(Ht,0,zt-Mi/2),F.add(Ii);let ln=new we;Ii.add(ln),b(ln,new li(.2,.3,.075,4,.025),p,0,0,.05),_i(ln,.14,.105,"41","mm cover").position.set(0,.065,.0885),b(ln,new Ws(.062,.013,12,32,Math.PI),m,0,-.07,.085).rotation.set(-Math.PI/2,0,0);for(let x of[-.085,.085])for(let C of[-.11,.11]){let w=b(ln,new Ji(.02,.02,.022,20),_,x*1.25,C,.02);w.rotation.z=Math.PI/2}let cu=O(Qe.filter(x=>x[1]>0).map(([x,C])=>[[x,.05,C+.012],[x,Gt-.05,C+.012]]),"#2f6fd0",5);Ii.add(cu);let Cf=[];for(let x of[-1,1])for(let C=1;C<=6;C++){let w;for(let D=0;D<=28;D++){let H=Math.PI*2*D/28,et=[x*C*.03*(1-Math.cos(H))/1,0,-.01-C*.027*(1-Math.cos(H))*.5-Math.sin(H)*C*.022];w&&et[2]<.03&&Cf.push([w,et]),w=et}}let vl=O(Cf,kn,1.2);vl.rotation.x=.55,ln.add(vl),b(ln,new li(.05,.02,.012,2,.004),m,-.035,-.005,.088),b(ln,new li(.05,.02,.012,2,.004),m,.035,-.005,.088);let vn=new we;Ii.add(vn);let hu=x=>{let C=new yr(x.map(w=>new Et(...w)),48);return C.rotateX(Math.PI/2),C};b(vn,hu([[0,0],[.018,0],[.026,.02],[.03,.05],[.03,.23],[.034,.235],[.034,.27],[.028,.285],[0,.29]]),v,0,0,.075),b(vn,new li(.012,.012,.13,2,.003),m,0,.029,.21);let N0=O(Array.from({length:21},(x,C)=>[[-.005,.0355,.155+C*.0055],[C%5?0:.005,.0355,.155+C*.0055]]),pn,1);vn.add(N0);for(let x=0;x<14;x++)b(vn,new Ws(.0302,9e-4,6,40),_,0,0,.1+x*.0032);let Ga=O([.4,.7,1].flatMap(x=>Array.from({length:40},(C,w)=>[w,w+1].map(D=>[Math.cos(D*Math.PI/20)*x,Math.sin(D*Math.PI/20)*x,0]))),kn,1.6);Ii.add(Ga);let L0=b(vn,new ti(.014,.014,.006),p,0,.031,.17),J0=b(vn,hu([[0,0],[.008,.003],[.0085,.09],[0,.09]]),v),Nr=new we;Ii.add(Nr);let If=new _n({color:pn,transparent:!0});for(let x=0;x<9;x++){let C=b(Nr,new qs(.011,20),If,-.09+x%3*.09,.86-Math.floor(x/3)*.09,Mi/2+.003);C.castShadow=!1}let xs=new we;F.add(xs);let ja=2.9,Lr=4.3,_s=1.5;for(let x of[.5,2.6,4.7])B(xs,[Math.cos(x)*.06,_s-.2,Math.sin(x)*.06],[Math.cos(x)*.55,0,Math.sin(x)*.55],.018,m);b(xs,new Ji(.1,.1,.035,32),_,0,_s-.19),b(xs,new Ji(.075,.085,.05,32),p,0,_s-.15);let Fn=new we;Fn.position.y=_s,xs.add(Fn),b(Fn,new li(.22,.07,.13,3,.02),p,0,-.09);for(let x of[-.09,.09])b(Fn,new li(.045,.23,.11,3,.018),m,x,.02);b(Fn,new li(.22,.03,.05,3,.012),p,0,.15);let Qa=new we;Qa.position.y=.02,Fn.add(Qa),b(Qa,hu([[0,-.1],[.024,-.1],[.024,-.05],[.04,-.03],[.04,.11],[.034,.115],[.034,.1],[0,.1]]),p),_i(Fn,.09,.05,"15.0","cm").position.set(0,-.09,-.066),Fn.children[Fn.children.length-1].rotation.y=Math.PI;for(let x of[-.118,.118]){let C=b(Fn,new Ji(.02,.02,.024,28),v,x,.02);C.rotation.z=Math.PI/2}let O0=b(Qa,new qs(.033,32),A,0,0,.101);O0.castShadow=!1;for(let x of[.4,2.5,4.6])b(xs,new Ji(.014,.014,.03,20),v,Math.cos(x)*.07,_s-.17,Math.sin(x)*.07);let uu=[],U0=new N(dt(1),Y,zt),F0=new N(dt(20),at,zt),du=new N(ja,_s+.02,Lr);{let x=U0.clone().sub(du).normalize(),C=F0.clone().sub(du).normalize(),w=(D,H)=>x.clone().lerp(C,D).normalize().multiplyScalar(H).add(du).toArray();for(let D=0;D<30;D++)uu.push([w(D/30,1.1),w((D+1)/30,1.1)]),D%3===0&&uu.push([w(D/30,1.1),w(D/30,D%15?1.04:.98)])}let Rl=O(uu,kn,1.6);F.add(Rl);let qa=[],Pl=(x,C,w,D)=>{qa.push([x,C]);for(let H=0;H<=w;H++){let et=x.map((pt,wt)=>pt+(C[wt]-pt)*H/w),lt=H%5?.09:.2;qa.push([et,et.map((pt,wt)=>pt+D[wt]*lt)])}};Pl([-3.62,0,.2],[-3.62,9,.2],45,[-1,0,0]),Pl([-2.9,2.45,.17],[-.3,2.45,.17],13,[0,-1,0]),Pl([.3,2.45,.17],[2.9,2.45,.17],13,[0,-1,0]),Pl([-3.5,.03,1.95],[3.5,.03,1.95],35,[0,0,1]);for(let x of At)for(let C=1;C<=3;C++){let w=[x,C*bi-.2,.17];qa.push([[w[0]-.13,w[1],w[2]],[w[0]+.13,w[1],w[2]]],[[w[0],w[1]-.13,w[2]],[w[0],w[1]+.13,w[2]]]);for(let D=0;D<20;D++)qa.push([D,D+1].map(H=>[w[0]+Math.cos(H*Math.PI/10)*.085,w[1]+Math.sin(H*Math.PI/10)*.085,w[2]]))}let Nf=new si(new N(0,-1,0),0),Tl=O(qa,kn,1.5,{clippingPlanes:[Nf],clipping:!0});F.add(Tl);let z0=Un(.0035),H0=Un(.0035),ka=O(Array.from({length:K},(x,C)=>[[[dt(C+1),C*Y+.012,zt+.012],[dt(C+1),(C+1)*Y,zt+.012]],[[dt(C+1),(C+1)*Y,zt+.012],[dt(C+1)+.1,(C+1)*Y,zt+.012]]]).flat(),"#2f6fd0",4,{clippingPlanes:[J],clipping:!0});F.add(ka);let Wa=new we;t.add(Wa);let Lf=new xr([[-130,0,-46],[-62,0,-22],[-30,0,6],[-4,0,27],[8,0,60],[6,0,130]].map(x=>new N(...x))),Jf=(x,C,w,D,H=90)=>{let et=[],lt=[];for(let $t=0;$t<=H;$t++){let Wt=x.getPoint($t/H),Ge=x.getTangent($t/H),ii=[Ge.z*C/2,-Ge.x*C/2];if(et.push(Wt.x+ii[0],w,Wt.z+ii[1],Wt.x-ii[0],w,Wt.z-ii[1]),$t<H){let Si=$t*2;lt.push(Si,Si+2,Si+1,Si+1,Si+2,Si+3)}}let pt=new ui;pt.setAttribute("position",new Ee(et,3)),pt.setIndex(lt),pt.computeVertexNormals();let wt=b(Wa,pt,D);return wt.castShadow=!1,wt},fu=new ei({color:"#7f95a3",roughness:.18,metalness:.1,transparent:!0,side:pi}),pu=new ei({color:"#8d8474",roughness:.95,transparent:!0,side:pi});Jf(Lf,21,.03,fu);let mu=(...x)=>Jf(new xr(x.map(C=>new N(C[0],0,C[1]))),5,.05,pu,40),Jr=27,gu=-3;mu([gu+33,Jr],[50,Jr],[90,20],[150,26]),mu([gu-33,Jr],[-60,29],[-140,40]),mu([42,Jr],[30,14],[12,9],[-6,8],[-14,-6],[-10,-40],[-16,-110]);let Of=Object.assign(document.createElement("canvas"),{width:128,height:128}),Or=Of.getContext("2d");Or.fillStyle="#e6dcc9",Or.fillRect(0,0,128,128),Or.fillStyle="#a99c86",Or.fillRect(34,34,60,62),Or.fillStyle="#c9bca5",Or.fillRect(0,122,128,6);let Ka=new Cn(Of);Ka.wrapS=Ka.wrapT=Sr,Ka.colorSpace=Ri,Ka.anisotropy=8;let bl=new ei({map:Ka,roughness:.95}),D0=Lf.getPoints(80),Uf=[],Su=[[],[],[],[]],B0=[[42,27],[30,14],[12,9],[-6,8],[-14,-6],[-10,-40],[21,11.5],[36,20],[3,8.5],[-10,1],[-13,-23]];for(let x=-8;x<=9;x++)for(let C=-9;C<=5;C++){let w=x*9+Ai(-1.6,1.6),D=C*9+Ai(-1.6,1.6),H=Ai(4.5,7),et=Ai(4.5,7);if(Math.hypot(w,D+1.8)<9.5||Ai()<.24||Math.abs(D-Jr)<7||D0.some(Wt=>Math.hypot(Wt.x-w,Wt.z-D)<16)||B0.some(Wt=>Math.hypot(Wt[0]-w,Wt[1]-D)<7))continue;let lt=3*Math.round(Ai(1,4.4)),pt=new ti(H,lt,et);pt.translate(w,lt/2,D);let wt=pt.attributes.uv,$t=pt.attributes.normal;for(let Wt=0;Wt<wt.count;Wt++){let Ge=Math.abs($t.getX(Wt))>.5?et:H;Math.abs($t.getY(Wt))>.5?wt.setXY(Wt,.05,.1):wt.setXY(Wt,Math.round(wt.getX(Wt)*Math.round(Ge/2.2)),wt.getY(Wt)*lt/3)}Su[Math.floor(Ai(0,4))%4].push(pt),Uf.push([w,lt,D])}let Z0=Su.map(x=>b(Wa,Ha(x),bl));bl.polygonOffset=!0,bl.polygonOffsetFactor=1,bl.polygonOffsetUnits=1;let V0=Su.map(x=>{let C=[];for(let D of x){D.computeBoundingBox();let{min:H,max:et}=D.boundingBox;C.push(...L(H.x,et.x,0,et.y,H.z,et.z));for(let lt=3;lt<et.y;lt+=3)C.push([[H.x,lt,et.z],[et.x,lt,et.z]],[[et.x,lt,H.z],[et.x,lt,et.z]])}let w=O(C,"#6f6a5f",.8);return w.material.opacity=.55,Wa.add(w),w}),Ff=[];for(let[x,C,w,D]of[[46,-62,7,9],[-66,34,6,8],[78,30,5,7]])for(let H=0;H<D;H++){let et=lt=>{let pt=lt*Math.PI/36,wt=(w+H*6.5)*(1+.13*Math.sin(pt*2+x)+.07*Math.sin(pt*3+H*.35));return[x+Math.cos(pt)*wt*1.25,.02,C+Math.sin(pt)*wt]};for(let lt=0;lt<72;lt++)Ff.push([et(lt),et(lt+1)])}let rr=O(Ff,"#9b8a6b",.9);rr.material.opacity=.55,t.add(rr);let zf=new _n({color:pn}),G0=Uf.filter(x=>Math.hypot(x[0],x[2])<46&&x[2]<20).sort((x,C)=>Math.atan2(x[2],x[0])-Math.atan2(C[2],C[0])).filter((x,C,w)=>C%Math.max(1,Math.floor(w.length/9))===0).slice(0,9).map(x=>{let w=Math.hypot(x[0],x[2]),D=new Cs(new N(0,9.2,0),new N(x[0]/2,Math.max(9.2,x[1])+w*.26,x[2]/2),new N(...x)),H=b(F,new Er(D,60,.06,6),zf);H.castShadow=H.receiveShadow=!1;let et=b(F,new ks(.42,20,14),zf,...x);return et.castShadow=!1,{m:H,end:et,n:H.geometry.index.count}}),ar=new we;ar.position.set(gu,0,Jr),t.add(ar);let Xa=13,Al=6.2,or=(Xa*Xa+Al*Al)/(2*Al),Mu=Al-or,wl=Math.asin(Xa/or),Fs=new cs;Fs.moveTo(-34,.02),Fs.lineTo(-Xa,.02);for(let x=0;x<=48;x++){let C=-wl+2*wl*x/48;Fs.lineTo(Math.sin(C)*or,Mu+Math.cos(C)*or)}Fs.lineTo(Xa,.02),Fs.lineTo(34,.02),Fs.bezierCurveTo(24,3.4,17,8.2,0,8.4),Fs.bezierCurveTo(-17,8.2,-24,3.4,-34,.02);let xu=new Is(Fs,{depth:5,bevelEnabled:!1,curveSegments:40});xu.translate(0,0,-2.5);let Cl=xu.attributes.uv;for(let x=0;x<Cl.count;x++)Cl.setXY(x,Cl.getX(x)/6,Cl.getY(x)/6);b(ar,xu,u({side:pi,bumpScale:1}));let j0=u({lift:1.5}),Q0=new ei({color:pn,roughness:.7,bumpMap:h,bumpScale:2}),_u,yu=17,Il=2*wl/yu;for(let x=0;x<yu;x++){let C=x-(yu>>1),w=C===0,D=C*Il-Il/2+.003,H=C*Il+Il/2-.003,et=or-(w?.35:.1),lt=or+(w?1.65:1.15),pt=new cs,wt=(ii,Si)=>[Math.sin(Si)*ii,Mu+Math.cos(Si)*ii];pt.moveTo(...wt(et,D)),pt.lineTo(...wt(lt,D)),pt.lineTo(...wt(lt,H)),pt.lineTo(...wt(et,H)),pt.closePath();let $t=new Is(pt,{depth:w?5.6:5.4,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});$t.translate(0,0,w?-2.8:-2.7);let Wt=$t.attributes.uv;for(let ii=0;ii<Wt.count;ii++)Wt.setXY(ii,Wt.getX(ii)/3+x*.37,Wt.getY(ii)/3);let Ge=b(ar,$t,w?Q0:j0);w&&(_u=Ge)}let Eu=[];for(let x of[-1,1])for(let C=1;C<=9;C++){let w=x*C*wl/9.6,D=or+.52,H=Math.cos(w)*x,et=-Math.sin(w)*x,lt=Math.sin(w)*D,pt=Mu+Math.cos(w)*D,wt=2.86,$t=.36;Eu.push([[lt-H*$t,pt-et*$t,wt],[lt+H*$t,pt+et*$t,wt]]);for(let Wt of[-1,1])Eu.push([[lt+H*$t,pt+et*$t,wt],[lt+H*$t*.3-et*.2*Wt,pt+et*$t*.3+H*.2*Wt,wt]])}let vu=O(Eu,pn,2.2);ar.add(vu);let Rn=(x,C)=>{let w=document.createElement("span");return w.textContent=x,C&&(w.className="bad"),xl.append(w),w},Hf=[[Rn("Design: 15 cm"),yt],[Rn("Model: 21 cm",!0),Mt],[Rn("Quantities: 21 cm",!0),Vt]],q0=Rn("The last step does not match",!0),Df=Rn("Digital twin"),k0=Rn("The real one"),Bf=Rn("The new floor"),$a=Rn("In 2030, at this pace"),W0=Rn("300.2 cm"),K0=Rn("15 cm, nineteen times"),X0=Rn("21 cm",!0),Nl=new N,$n=(x,C,w,D,H)=>{if(H<.01){x.style.opacity=0;return}Nl.set(C,w,D).project(i),x.style.opacity=H;let et=(x.wide??=x.offsetWidth)/2+4,[lt,pt,wt,$t]=Le.room,Wt=Te((Nl.x+1)/2*Le.w,lt+et,Math.max(lt+et,wt-et)),Ge=Te((1-Nl.y)/2*Le.h,pt+10,$t-8);x.style.transform=`translate(${Wt}px,${Ge}px) translate(-50%,-50%)`},Le={w:1,h:1,room:[0,0,1,1]},cn={x:0,y:0,tx:0,ty:0},Yn=v0({flexible:S,scene:t,add:b,slab:T,lines:O,boxEdges:L,rod:B,concrete:u,text:y,label:Rn,place:$n,screen:_i,aim:Ss,beamMat:Ne,station:xs,size:Le,clamp:Te,lerp:Oi,ease:Zi,keys:be,during:sr,rnd:Ai,NAVY:pn,RUST:nr,BLUE:kn,mats:{shell:p,trim:m,metal:v,steel:_,glass:A,water:fu,tar:pu}}),Ru=[-3.9,0,-4,3.9,9.2,1.7],Zf=[-3.9,0,-4,3.9,10.3,1.7],$0=[-3.65,0,.4,3.7,4.1,1.7],Pu=[-21,0,-16,21,10,20],Y0=[-17,0,25,11,9.6,28],Ll=[-6.1,-1.2,-3.8,7.2,11,3.6],tg=[[-3.4,3.7,11],[-2.6,4.4,13],[-3.4,2.9,11],[15,7.5,27],[15,8,27],[11,5.5,29],[6.2,2.2,11],[-1.8,1.05,6.45],[1.63,1,4.35],[-3,3.3,15],[13,7,28],[13,8,28],[11,6.4,29],[52,46,84],[4,6.5,74]],eg=[[0,1.7,1],[-.9,2.4,1],[0,1.5,1],[0,4.4,-1.8],[0,4.4,-1.8],[0,4.4,-1.8],[2.6,1.6,1],[Ht,.74,1.55],[Ht,.72,1.65],[0,1.6,2],[0,4.4,-1.8],[0,5,-1.8],[0,4.4,-1.8],[0,0,-2],[-3,5.2,27]],ig=[$0,[-6.3,0,.4,3.7,6.1,1.7],[-3.65,0,.4,3.7,3.7,2.4],Zf,Ll,Ru,[.9,0,.4,4.5,3.5,1.7],[-1.27,0,1.5,.73,1.55,1.8],[-1.02,.15,1.5,.48,1.35,1.9],[-3.65,0,.4,3.9,3.5,4.6],Zf,[-3.9,0,-4,3.9,13.3,1.7],[-4.1,-.7,-4,4.1,10.3,1.7],Pu,Y0],ng=[[20,70],[20,70],[20,70],[40,130],[40,130],[40,130],[22,70],[20,60],[20,60],[22,70],[40,130],[40,130],[40,130],[95,200],[75,175]],sg=[[.58,.3,.76],[.58,.32,.76],[.58,.36,.76],[.5,.6,.7],[.5,.7,.6],[.55,.6,.62],[.42,.62,.74],[-.3,.6,.8],[.5,.6,.7],[.55,.55,.66],[.6,.5,.66],[.6,.5,.66],[.6,.5,.66],[.62,.5,.45],[.6,.34,.66]],rg=[7,7,7,13,13,13,7,5,4,8,13,15,13,78,62],Ya=[0,5.6,10.8],Jl=[5.3,9.6,15.3],Ol=[[0,3.62],[2.1,4.14],[2.9,4.42],[3.4,4.7],[5.2,5.36],[5.6,5.4],[5.6,8.6],[7.2,9.02],[8.6,9.46],[9.9,9.5],[10.8,9.9],[10.8,10.35],[13,11],[14.4,11.46],[16,11.46],[17.3,10.36],[17.3,5.35],[19,3.62]],ag=x=>{for(let C=1;C<Ol.length;C++)if(x<Ol[C][0]){let[w,D]=Ol[C-1],[H,et]=Ol[C];return Oi(D,et,(x-w)/(H-w))}return 3.62},og=[[0,[15,6,27],[0,4.6,-1.8],Ll,[45,140],[.5,.7,.6],13],[5.4,[10,4.4,28],[0,4.6,-1.8],Ll,[45,140],[.55,.55,.65],13],[7.6,[8.4,2.8,27],[.3,4.4,0],Ru,[40,130],[.6,.5,.66],13],[9.9,[6.8,3.1,27],[.3,4.4,0],Ru,[40,130],[.6,.48,.66],13],[14.2,[50,42,88],[0,1,-2],Pu,[105,215],[.62,.46,.5],78],[16,[46,40,90],[0,1,-2],Pu,[105,215],[.62,.46,.5],78],[19,[15,6,27],[0,4.6,-1.8],Ll,[45,140],[.5,.7,.6],13]],Ul=(x,C,w)=>Array.isArray(x)?x.map((D,H)=>Oi(D,C[H],w)):Oi(x,C,w),Vf=(x,C=og)=>{let w=1;for(;w<C.length-1&&x>=C[w][0];)w++;let D=C[w-1],H=C[w],et=Zi(Te((x-D[0])/(H[0]-D[0])));return D.slice(1).map((lt,pt)=>Ul(lt,H[pt+1],et))},Tu=x=>[tg,eg,ig,ng,sg,rg].map(C=>ou(x,C)),zs=!0,Gi=0,$i=-1,ts=0,Gf=matchMedia("(max-width:820px),(max-aspect-ratio:1/1)"),Ur=[[0,0,1,1]],lg=()=>{let x=document.querySelector(".pick").getBoundingClientRect(),C=document.querySelector("header").getBoundingClientRect().height,{w,h:D}=Le;Ur=Nu.map(H=>{let et=H.getBoundingClientRect(),lt=Math.min(...[...H.children].map(pt=>pt.getBoundingClientRect().top))-et.top;return Gf.matches?[16,x.bottom+14,w-16,Math.max(x.bottom+150,lt-18)]:[et.right+14,C+4,w-Math.max(20,w*.028),Math.max(C+180,D-x.height-30)]})},cg=Math.tan(25.4/2*Math.PI/180),to=new N,Fl=new N,bu=new N,Yi=new N,eo=new N,Au=new N,hg=new Ce,jf=Array.from({length:8},()=>new N);function io(x,C,w,D,H,et,lt,pt,wt,$t){let Wt=Le.room=C?Ul(Ur[0],Ur[1]??Ur[0],Zi(w)):ou(x+1,Ur),[Ge,ii,Si,Pn]=Wt,Je=Le.h/2/cg,Ni=Math.round(Gf.matches?Pn:Ge);!Va&&Ni!==io.edge&&(io.edge=Ni,Us.style.setProperty("--cut",Ni+"px")),Yi.set(D[0]-H[0],D[1]-H[1],D[2]-H[2]);let Ye=Yi.length();Yi.divideScalar(Ye),Yi.addScaledVector(eo.set(Yi.z,0,-Yi.x),cn.x*.03),Yi.y+=cn.y*.015,Yi.normalize();let Ei=Math.asin(Yi.y),zn=Zi(Te((Math.abs(Ei)*180/Math.PI-16)/12)),Tn=Ei*zn,Hn=Math.hypot(Yi.x,Yi.z);to.set(Yi.x/Hn*Math.cos(Tn),Math.sin(Tn),Yi.z/Hn*Math.cos(Tn)),Fl.set(0,1,0).cross(to).normalize(),bu.copy(to).cross(Fl),Au.set((et[0]+et[3])/2,(et[1]+et[4])/2,(et[2]+et[5])/2),jf.forEach((Es,Ds)=>Es.set(et[Ds&1?3:0],et[Ds&2?4:1],et[Ds&4?5:2]).sub(Au));let tn=Ye,Ui,ys,lr,Hs;for(let Es=0;Es<7;Es++){Ui=lr=1e9,ys=Hs=-1e9;for(let Ds of jf){eo.copy(Ds).addScaledVector(Yi,-tn);let cr=Math.max(.2,-eo.dot(to)),ro=eo.dot(Fl)/cr,ao=eo.dot(bu)/cr;Ui=Math.min(Ui,ro),ys=Math.max(ys,ro),lr=Math.min(lr,ao),Hs=Math.max(Hs,ao)}Es<6&&(tn*=Math.max(Je*(ys-Ui)/(Si-Ge),Je*(Hs-lr)/(Pn-ii)))}i.position.copy(Au).addScaledVector(Yi,tn),i.quaternion.setFromRotationMatrix(hg.makeBasis(Fl,bu,to)),i.setViewOffset(Le.w,Le.h,Le.w/2+Je*(Ui+ys)/2-(Ge+Si)/2,Le.h/2-Je*(lr+Hs)/2-(ii+Pn)/2,Le.w,Le.h),i.updateProjectionMatrix(),i.updateMatrixWorld();let Dr=tn/Ye;t.fog.near=lt[0]*Dr,t.fog.far=lt[1]*Dr,s.target.position.set(H[0],0,Math.min(H[2],27)-$t),s.position.copy(s.target.position).add(Nl.set(...pt).normalize().multiplyScalar(wt*2+14));let mn=s.shadow.camera;mn.left=mn.bottom=-wt,mn.right=mn.top=wt,mn.near=.5,mn.far=wt*4+40,mn.updateProjectionMatrix(),s.shadow.normalBias=wt/350}function wu(x,C,w,D){Wa.visible=ar.visible=x>0,ar.scale.y=Math.max(.001,Zi(Te(x*1.4-.4))),fu.opacity=pu.opacity=x,Z0.forEach((H,et)=>{H.scale.y=Math.max(.001,Zi(Te(x*1.6-et*.2))),V0[et].scale.y=H.scale.y}),_u.position.set(0,1.2*C,15*C),_u.visible=D,vu.material.opacity=w,vu.visible=w>.01}function ug(x,C){let w=x<0,D=w?Te((x+.64)/.6):1,H=Yn.beats(on),et=$t=>H.map(Wt=>ou($t,Wt)),lt=w?Vf(C,Yn.shots(on)).map(($t,Wt)=>Ul($t,et(0)[Wt],Zi(D))):et(x);io(x,w,D,...lt,0);let pt=Yn.draw(on,x,C,D,Cu),wt=pt.end;rr.visible=Math.max(wt,pt.crowd)>.01,rr.material.opacity=.55*Math.max(wt,pt.crowd),wu(wt,1-be(x,[[11.75,0],[12.14,1]]),be(x,[[12.12,0],[12.34,1]]),x>11.6),n.render(t,i)}let Cu=0;function Iu(x,C){if(on!=="building")return ug(x,C);let w=x<0,D=w?Te((x+.64)/.6):1,H=w?ag(C):x<10.3?x:x<12.35?10.3:x-2,et=w?Zi(Te(D*1.8)):0,lt=w?Zi(Te(D*2-1)):1,pt=1-et,[wt,$t,Wt,Ge,ii,Si]=w?Vf(C).map((Xe,hn)=>Ul(Xe,Tu(0)[hn],Zi(D))):ue?Qf(Tu(10.2)):Tu(x);io(x,w,D,wt,$t,Wt,Ge,ii,Si,w?1.5*D:be(x,[[2.3,1.5],[3,0]]));let Pn=w?lt:1-be(x,[[2.62,0],[2.84,1]]);j.position.y=6-12.4*(1-Pn),j.visible=Pn>.001;let Je=be(H,[[4.6,0],[5.3,1]]),Ni=!w&&H<3.5,Ye=be(H,[[.4,-.1],[1,6.6],[1.45,6.6],[1.95,-.1],[2.86,-.1],[3.02,6.6]]);if(Ni)W.normal.y=1,W.constant=-Ye,it.normal.y=-1,it.constant=Ye;else{let Xe=Math.max(Je*9.8,w?Zi(Te(D*2.2))*4:0)-.05;W.normal.y=-1,W.constant=Xe,it.normal.y=1,it.constant=-Xe}let Ei=be(H,[[2.02,0],[2.42,1],[2.55,1],[2.86,0]]);xt.visible=Ei>.001,xt.visible&&ot(be(H,[[2.02,0],[2.42,1],[2.55,1],[2.86,0]])),ie.visible=Ni?Ye<3.3:Je>0||D>0&&w,Xt.visible=!xt.visible,ae.visible=w?pt<.5:H<3.5;let zn=(w?1-pt:x<2.5?1:0)*Ct;Me.position.y=zn,ae.children[0].position.y=zn,z.visible=Ni?Ye<3.6:Je>0||w&&D>0,oi.material.opacity=Te(Ni?1-Ye*2:w?Math.max(Je*9,D*5):Je*9);let Tn=sr(H,6.65,7.85,.3);ce.transparent=Tn>0,ce.opacity=1-.8*Tn,ce.depthWrite=Tn<.05,M.visible=!xt.visible&&ie.visible;let Hn=w||x<1?be(x,[[-.34,0],[.3,ht]]):0,tn=Math.min(ht-1,Math.floor(Hn)),Ui=Hn>0&&x<1?1-be(x,[[.42,0],[.62,1]]):0;if(nt.visible=G.visible=I.visible=Ui>.01,nt.material.opacity=G.material.opacity=bt.opacity=Ui,Ui>.01){let Xe=V(tn,Hn-tn,tn===ht-1?.3:.17);I.position.set(Xe[0],Xe[1]+.03,Xe[2]),J.constant=Xe[0],bt.color.set(tn===ht-1?nr:pn)}$n(K0,-1.9,2.25,zt,Ui*Te(Hn-11)),$n(X0,2.75,at+.62,zt,Ui*Te((Hn-ht+.4)*3));let ys=be(H,[[.62,0],[1.02,1],[2.9,1],[3.12,1],[3.6,0]]);Mt.position.set(0,ys*1.35,0),Vt.position.set(0,ys*2.7,0);let lr=be(H,[[4.42,0],[4.7,1]]),Hs=be(H,[[3.3,0],[3.6,1]])*(1-lr);Mt.material.opacity=Vt.material.opacity=1-be(H,[[3.35,0],[3.6,1]]),te.forEach(Xe=>{Xe.material.opacity=Mt.material.opacity}),mt.material.opacity=Hs*pt,mt.visible=Hs*pt>.01,mt.material.linewidth=Oi(3,4.5,be(H,[[3.6,0],[4,1]])),Mt.visible=Vt.visible=H>.4&&H<3.6,yt.visible=Ut.visible=H>.35&&H<3.5,Hf.forEach(([Xe,hn],ap)=>$n(Xe,-5.15,hn.position.y+.3,zt,Te(ys*2-1)*(Ye>5?1:0))),$n(q0,0,-1.1,.3,sr(H,3.95,4.6,.12)*pt);let Dr=w?be(H,[[3.5,-.1],[4.12,9.6]]):9.6,mn=Math.min(Je,pt)*9.8-.05;Nt.constant=Dr,xi.constant=-mn,De.constant=mn,He.visible=le.visible=(w||H>3.7)&&H<5.35&&pt>.02,me.visible=mn>0,He.material.opacity=pt,le.material.opacity=.62*pt,Dt(be(H,[[3.95,0],[4.16,1],[4.75,1],[5.2,0]])*pt),Ze.forEach(Xe=>{Xe.material.opacity=Te((mn+.05)*4)}),Qt.visible=w&&H>3.5&&H<4.13&&pt>.5,Qt.position.y=Dr,Qt.material.opacity=1-Te((Dr-8.6)/1),We.visible=x<3&&D>.35,We.scale.y=w?Math.max(.01,Zi(Te((D-.35)/.65))):1,We.rotation.z=-.07*Ei,We.position.y=-.35*Ei;let Es=ue?Oi(-4.2,4.2,ue.cut):Oi(4.2,-4.2,be(x,[[2.98,0],[3.22,.5],[3.56,.5],[3.92,1]])),Ds=ue?+(ue.cut<1):w?0:sr(x,2.95,4.12,.14),cr=ue?ue.cut<1:!w&&x>2.74&&x<3.96,ro=w||ue?0:sr(x,9.8,10.72),ao=be(x,[[9.95,0],[10.42,1]]),oo=ue?ue.load:w?0:sr(x,10.95,11.68,.2),Du=ue?ue.show:w?0:sr(x,11.92,12.68,.2);if(cr){let Xe=be(x,[[2.76,0],[2.96,1]]);me.visible=!0,x<2.97?(De.normal.set(0,-1,0),De.constant=Xe*9.8):(De.normal.set(-1,0,0),De.constant=Es),W.normal.copy(De.normal),W.constant=x<2.97?Math.max(3.2,De.constant):Es,ie.visible=z.visible=M.visible=Xt.visible=!0,ae.visible=!1,Me.position.y=0,yt.visible=Ut.visible=mt.visible=Mt.visible=Vt.visible=!1,Ze.forEach(hn=>{hn.material.opacity=Xe*.8}),xt.visible=!1,Hf.forEach(([hn])=>{hn.style.opacity=0})}else De.normal.set(0,-1,0),W.normal.x=W.normal.z=0;cr||Ds>.01?(Pe.normal.set(1,0,0),Pe.constant=-Es):(Pe.normal.set(0,-1,0),Pe.constant=ao*9.6),He.material.opacity*=cr?be(x,[[3.7,0],[3.95,1]]):1,le.material.opacity*=cr?0:w?1:be(x,[[3.96,0],[4.15,1]]),mi.material.opacity=Math.max(Ds,ro,oo*.55),mi.visible=mi.material.opacity>.01,Vi.material.opacity=Xn.material.opacity=oo,Vi.visible=Xn.visible=oo>.01,Vi.position.y=(1-oo)*1.6,ke.material.opacity=Du,ke.visible=Du>.01,ke.bend(ue?ue.flex:be(x,[[12,0],[12.4,1]])),ke.material.color.set(ue?.past?nr:kn),ue?.caption&&$a.textContent!==ue.caption&&($a.textContent=ue.caption,$a.wide=void 0);let ep=ue?+(ue.cut>.1&&ue.cut<.9):Te((x-3.12)*12)*Te((3.66-x)*12);$n(k0,-2.4,10,0,ep),$n(Df,2.4,10,0,ue||x<4.2?ep:ro*Te(ao*4-3)),$n(Bf,0,13,0,oo),$n($a,0,10,0,ue?ue.ahead:Du);for(let Xe of[Df,Bf,$a])Xe.className="live";let Bl=(Xe,hn)=>sr(H,Xe,hn,.28)*pt,Bs=Bl(5.72,6.78);yi.visible=Bs>.01,yi.position.set(ge+(1-Bs)*.9,.16+(1-Bs)*.5,Ve+(1-Bs)*1.6),yi.rotation.set(0,(1-Bs)*-1,Math.PI/2+(1-Bs)*.5);let Zl=be(H,[[6,0],[6.22,1],[6.5,1],[6.62,0]]);Ss(Ke,[ge,.32,Ve],[ge,at,Ve],Zl),fi.visible=Bs>.01,fi.position.x=ge-.03+(1-Bs)*.5,Xi.material.opacity=Zl,Xi.visible=Zl>.01,$n(W0,ge+.72,at/2,Ve,Te(Zl*6-5));let Vl=Bl(6.72,7.8),pg=be(H,[[6.9,.05],[7.35,1],[7.7,.35]]);ln.visible=Vl>.01,ln.position.set(-.1+(1-Vl)*-1.2,Oi(1.16,.5,pg),Mi/2+(1-Vl)*1.3),ln.rotation.y=(1-Vl)*.9,cu.material.opacity=Tn*.9,cu.visible=Tn>.01,vl.material.opacity=Tn*(.55+.45*Math.cos(H*60)),vl.scale.setScalar(.9+.1*Math.sin(H*60));let hr=Bl(7.72,8.8);vn.visible=hr>.01;let Br=Te((H-7.98)/.52)*9,Gl=Te(Math.floor(Br),0,8),Bu=Br>=9?1:Br%1,Zu=Math.sin(Math.PI*Te(Bu*1.4)),jl=Nr.children[Gl].position,ip=Nr.children[Math.min(8,Gl+1)].position,np=Zi(Te((Bu-.72)/.28));vn.position.set(Oi(jl.x,ip.x,np)+(1-hr)*.8,Oi(jl.y,ip.y,np)-(1-hr)*.3,Mi/2+.004+(1-hr)*1.2-0),vn.rotation.y=(1-hr)*.7,J0.position.z=0,vn.children[0].position.z=.075-Zu*.045,vn.children[1].position.z=.21-Zu*.045,L0.position.z=.17+Gl%3*.012-Zu*.045;let Ql=Te(Bu*1.6-.55);Ga.visible=hr>.95&&Br>0&&Br<9&&Ql>0&&Ql<1,Ga.position.set(jl.x,jl.y,Mi/2+.004),Ga.scale.setScalar(.02+Ql*.13),Ga.material.opacity=(1-Ql)*.9,Nr.visible=H>7.6&&H<8.95,If.opacity=hr,Nr.children.forEach((Xe,hn)=>Xe.scale.setScalar(hn<=Gl&&Br>hn+.3?1.35:.6));let Vu=Bl(8.62,9.85);xs.visible=Vu>.01,xs.position.set(ja+(1-Vu)*2.5,0,Lr+(1-Vu)*1.5);let sp=(be(H,[[9.02,-.42],[9.2,-.42],[9.42,.42]])+.42)/.84,mg=sp*(K-1),ql=Math.round(mg)+1,gg=Oi(dt(1),dt(20),sp);Fn.rotation.y=Math.atan2(gg-ja,zt-Lr),Qa.rotation.x=-Math.atan2(ql*Y-_s,Lr-zt),Ss(z0,[ja,_s+.02,Lr],[dt(1),Y,zt],be(H,[[8.95,0],[9.1,1],[9.6,1],[9.75,0]])*pt),Ss(H0,[ja,_s+.02,Lr],[dt(ql),ql*Y,zt],be(H,[[9.1,0],[9.2,1],[9.6,1],[9.75,0]])*pt),ka.material.opacity=be(H,[[9.14,0],[9.2,1],[9.66,1],[9.8,0]]),H>8.9&&(J.constant=dt(ql)+.11),ka.visible=ka.material.opacity*pt>.01,Rl.material.opacity=ka.material.opacity*pt,Rl.visible=Rl.material.opacity>.01;let rp=w?be(C,[[6.4,0],[8.8,1]]):0;Nf.constant=Math.min(rp*9.4,mn+.12),Tl.material.opacity=(w?1-be(C,[[9.9,0],[10.7,1]]):0)*pt,Tl.visible=rp>0&&Tl.material.opacity>.01;let Gu=be(H,[[10.35,0],[11,1]])*pt;rr.visible=Gu>0,rr.material.opacity=.55*Gu,G0.forEach(({m:Xe,end:hn,n:ap},Mg)=>{let ju=Te(be(H,[[10.85,0],[11.4,1]])*2.2-Mg*.13)*(1-be(H,[[11.6,0],[11.85,1]]))*(et>.02?0:1);Xe.visible=ju>0,Xe.geometry.setDrawRange(0,Math.floor(ap*ju/18)*18),hn.visible=ju>.97});let Sg=w?1-be(C,[[12.6,0],[14,1]]):1-be(H,[[11.7,0],[12.14,1]]);wu(Gu,Sg,w?0:be(H,[[12.12,0],[12.34,1]]),w?C>12.4&&C<17.3:H>11.55),n.render(t,i)}function Qf(x){let[C,w]=x,D=C[0]-w[0],H=C[2]-w[2],et=Math.cos(ue.turn),lt=Math.sin(ue.turn),pt=ue.name==="building"?[-3.9,0,-4,3.9,Oi(10.3,14.2,Math.min(1,ue.load*4)),1.7]:x[2];return[[w[0]+D*et+H*lt,C[1],w[2]+H*et-D*lt],w,pt,...x.slice(3)]}if(Va){ue={name:"",turn:0,cut:1,flex:0,show:0,load:0,ahead:0,past:!1,caption:""};let x=!1,C=!1,w=()=>{if(x=!1,!C)return;if(ue.name==="building")return Iu(5.36,0);let lt=5.36,pt=Yn.beats(ue.name);io(lt,!1,1,...Qf(pt.map(wt=>ou(8.2,wt))),0),rr.visible=!1,wu(0,0,0,!1),Yn.draw(ue.name,lt,0,1,0,{split:ue.cut<1?ue.cut*2-1:9,meet:+(ue.cut<1),what:ue.load,flex:ue.flex,show:ue.show,ahead:ue.ahead,past:ue.past,caption:ue.caption}),n.render(t,i)},D=()=>{x||(x=!0,requestAnimationFrame(w))},H=()=>{Le.w=Wn.clientWidth,Le.h=Wn.clientHeight,Le.w&&(n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setSize(Le.w,Le.h,!1),P.forEach(lt=>lt.resolution.set(Le.w,Le.h)),Ur=Array(18).fill([14,14,Le.w-14,Le.h-16]),D())},et=lt=>{let pt=lt.name&&lt.name!==ue.name;Object.assign(ue,lt),pt&&([...xl.children].forEach(wt=>{wt.style.opacity=0}),Yn.hide(),F.visible=ue.name==="building",ue.name!=="building"&&Yn.make(ue.name),P.forEach(wt=>wt.resolution.set(Le.w,Le.h))),D()};return new ResizeObserver(H).observe(Wn),H(),document.fonts?.ready.then(()=>{for(let lt of xl.children)lt.wide=void 0;D()}),Promise.race([Promise.all(o),new Promise(lt=>setTimeout(lt,4e3))]).then(()=>{C=!0,Wn.classList.add("ready"),D()}),{show:et,turn:lt=>{ue.turn+=lt,D()}}}let Nu=[],zl=0,Lu=()=>{for(let x=Kn.length-1;x>=0;x--){let C=Kn[x].getBoundingClientRect();if(C.top<=1){let w=x-1+Te(-C.top/C.height);return wi.matches?Math.min(zl,Math.round(w))+(w<-.5?0:.36):Math.min(w,zl+.4)}}return-1},Ju=()=>Nu.forEach((x,C)=>{let w=x.getBoundingClientRect(),D=Math.abs(w.top)/Le.h;if(D<1.1){let H=Te(1-(D-.04)/.34);x.style.opacity=H,x.style.visibility=H<.02?"hidden":"visible"}});function no(){Le.w=Wn.clientWidth,Le.h=Wn.clientHeight,n.setPixelRatio(Math.min(devicePixelRatio,Le.w<820?1.5:2)*Ou),n.setSize(Le.w,Le.h,!1);for(let x of xl.children)x.wide=void 0;P.forEach(x=>x.resolution.set(Le.w,Le.h)),lg(),Gi=Lu(),Ju(),zs=!0}let Ou=1,Fr=0,qf=null,kf=new URLSearchParams(location.search),zr=kf.get("t"),Hr=kf.get("sec"),ji=Hr!==null?+Hr:wi.matches?Jl[0]:0,Uu=Hr!==null,Wf=()=>{qf&&([...xl.children].forEach(x=>{x.style.opacity=0}),ji=wi.matches?Jl[0]:0),qf=on,Nu=Kn.map(x=>x.querySelector(".words")),zl=Kn.length-2,F.visible=on==="building",Yn.hide(),on!=="building"&&Yn.make(on),no(),$i=Gi,ts=0,so()};if(zr!==null){let x=Te(Math.floor(+zr)+1,0,zl+1);scrollTo(0,Kn[x].offsetTop+(+zr+1-x)*Kn[x].offsetHeight)}let Kf=[...document.querySelectorAll(".phases button")],Hl=document.querySelector(".pause"),so=()=>{let x=ji>=17.3?0:ji>=Ya[2]?2:ji>=Ya[1]?1:0;Kf.forEach((C,w)=>{C.getAttribute("aria-pressed")==="true"!=(w===x)&&C.setAttribute("aria-pressed",w===x),C.style.setProperty("--p",w===x&&ji<17.3?Te((ji-Ya[w])/([5.6,10.8,16][w]-Ya[w])).toFixed(3):0)})},Fu=x=>{Uu=x,Hl.textContent=x?"Play animation":"Pause animation"};Kf.forEach((x,C)=>x.addEventListener("click",()=>I0(()=>{ji=wi.matches?Jl[C]:Ya[C]+(C?.2:0),wi.matches||Fu(!1),so(),zs=!0}))),Hl.addEventListener("click",()=>Fu(!Uu)),Hl.hidden=wi.matches,addEventListener("scroll",()=>{let x=Lu();Math.abs(x-Gi)>.9&&($i=x,ts=0),Gi=x,Ju(),zs=!0},{passive:!0}),addEventListener("resize",no),wi.addEventListener("change",()=>{Hl.hidden=wi.matches,wi.matches&&(ji=Jl[0]),no()}),matchMedia("(hover: hover) and (pointer: fine)").matches&&addEventListener("pointermove",x=>{cn.tx=x.clientX/Le.w*2-1,cn.ty=1-x.clientY/Le.h*2},{passive:!0});let zu=performance.now(),Xf=!1,Dl=!1;Wf();let dg=document.querySelector(".ground");n.setAnimationLoop(x=>{let C=(x-zu)/1e3,w=Math.min(.05,C);if(zu=x,!Xf||dg.getBoundingClientRect().top<0)return;if(wi.matches||zr!==null)$i!==Gi&&(zs=!0),$i=Gi,ts=0;else{let pt=Dl?5.5:11;for(let wt=0;wt<4;wt++){let $t=w/4;ts+=(pt*pt*(Gi-$i)-2*pt*ts)*$t,$i+=ts*$t}Math.abs(Gi-$i)<2e-4&&Math.abs(ts)<.002&&($i=Gi,ts=0,Dl=!1)}let D=$i<-.64&&!wi.matches;$i>.4&&ji&&Hr===null&&!wi.matches&&(ji=0,so());let H=!1;D&&!Uu&&!Ba&&(ji+=w,H=!0,ji>=16&&(ji=16,Za(El?on:Ir[(Ir.findIndex(pt=>pt[0]===on)+1)%Ir.length][0]))),H?(so(),Cu+=w):Math.abs(Gi-$i)>.001&&(Cu+=w);let et=1-Math.exp(-w*3),lt=!1;if(wi.matches||(lt=Math.abs(cn.tx-cn.x)+Math.abs(cn.ty-cn.y)>.002,lt&&(cn.x+=(cn.tx-cn.x)*et,cn.y+=(cn.ty-cn.y)*et)),!zs&&!H&&!lt&&$i===Gi&&ts===0){Fr=0;return}zs=!1,Wn.at=[$i,ji],Iu($i,ji),Fr=C>.024&&C<.2?Fr+1:Math.max(0,Fr-.5),Fr>24&&Ou>.55&&zr===null&&(Ou-=.15,Fr=0,no())});let $f=[[-1,2.6],[-1,8.8],[-1,14.4],[.1,0],[1,0],[2.4,0],[6.3,0],[7.3,0],[9.9,0]],Yf=()=>{let x=Ir.map(C=>C[0]).find(C=>C!=="building"&&!tp.has(C));x&&(tp.add(x),Yn.make(x),n.compileAsync(t,i).then(()=>setTimeout(Yf,400)))},tp=new Set([on]),fg=()=>{Xf=!0,zs=!0,zu=performance.now(),Wn.classList.toggle("at-once",zr!==null||Hr!==null),Wn.classList.add("ready"),setTimeout(Yf,1500)},Hu=()=>{if(!$f.length)return fg();Iu(...$f.shift()),requestAnimationFrame(Hu)};return Promise.race([Promise.all([n.compileAsync(t,i),...o]),new Promise(x=>setTimeout(x,4e3))]).then(Hu,Hu),document.fonts?.ready.then(no),{stage:Wf,jump:x=>{Gi=Lu(),ts=0,Ju(),zs=!0,Dl=!!x&&Gi>0&&!wi.matches,$i=Dl?Gi-.4:Gi,Gi<-.64&&!wi.matches&&Hr===null&&(ji=0,Fu(!1),so())}}}var Us=document.documentElement,C0=[...document.querySelectorAll("[data-pick]")],_l=document.querySelector(".every"),Tf=new URLSearchParams(location.search).get("example"),bf=n=>Ir.some(t=>t[0]===n),w0=()=>{try{return localStorage.getItem("keystone-structure")}catch{return null}},on=bf(Tf)?Tf:bf(w0())?w0():"bridge",El=bf(Tf),Ba=!1,yl=null;function Af(n){let t=Kn.findIndex((s,r)=>r&&s.getBoundingClientRect().top<=1&&s.getBoundingClientRect().bottom>1),e=t>0?Kn[t]:null,i=e?-e.getBoundingClientRect().top/e.offsetHeight:0;on=n,Us.dataset.example=n;for(let s of document.querySelectorAll(".story")){s.hidden=s.dataset.example!==n;for(let r of s.querySelectorAll("[data-part]"))s.hidden?r.removeAttribute("id"):r.id=r.dataset.part}if(Kn=[...document.querySelectorAll(".beat")].filter(s=>!s.closest("[hidden]")),document.querySelectorAll(".phases span").forEach((s,r)=>{s.textContent=P0[n][r]}),C0.forEach(s=>s.setAttribute("aria-pressed",s.dataset.pick===n)),_l.hidden=!El||wi.matches,e){let s=e.dataset.part,r=Kn.find(a=>a.dataset.part===s)??Kn.find(a=>a.dataset.part==="record");scrollTo(0,r.offsetTop+i*r.offsetHeight)}}function Za(n){if(Ba){Za.next=n;return}if(_l.hidden=!El||wi.matches,!yl)return Af(n);I0(()=>{Af(n),yl.stage()})}function I0(n){Ba||(Ba=!0,Us.classList.add("changing"),setTimeout(()=>{n(),requestAnimationFrame(()=>{Us.classList.remove("changing"),Ba=!1;let t=Za.next;Za.next=null,t&&t!==on&&Za(t)})},wi.matches?0:380))}var Da=n=>history.replaceState({y:n},""),wf=n=>{Us.classList.add("cut"),yl?.jump(n),requestAnimationFrame(()=>requestAnimationFrame(()=>Us.classList.remove("cut")))},tv=n=>{let t=document.getElementById(n);t&&(Da(scrollY),history.pushState({y:t.offsetTop},"","#"+n),scrollTo(0,t.offsetTop),wf(!0),t.tabIndex=-1,t.focus({preventScroll:!0}))};Va||(history.scrollRestoration="manual",addEventListener("pagehide",()=>Da(scrollY)),document.addEventListener("click",n=>{let t=n.target.closest?.('a[href*="#"]');if(!t||t.pathname!==location.pathname||n.metaKey||n.ctrlKey||t.classList.contains("skip"))return;n.preventDefault();let e=t.closest("details");e&&(e.open=!1),tv(t.hash.slice(1))}),addEventListener("scroll",()=>{clearTimeout(Da.t),Da.t=setTimeout(()=>Da(scrollY),160)},{passive:!0}),addEventListener("keydown",n=>{n.key!=="Home"&&n.key!=="End"||n.metaKey||n.ctrlKey||n.altKey||n.shiftKey||/INPUT|TEXTAREA|SELECT/.test(n.target.tagName)||(n.preventDefault(),scrollTo(0,n.key==="Home"?0:Us.scrollHeight),wf(!1))}),addEventListener("popstate",n=>{clearTimeout(Da.t),scrollTo(0,n.state?.y??document.getElementById(location.hash.slice(1)||"top")?.offsetTop??0),wf(!1)}));C0.forEach(n=>n.addEventListener("click",()=>{El=!0;try{localStorage.setItem("keystone-structure",n.dataset.pick)}catch{}n.dataset.pick===on&&!Ba?_l.hidden=wi.matches:Za(n.dataset.pick)}));_l?.addEventListener("click",()=>{El=!1,_l.hidden=!0,document.querySelector(".pause").focus()});Va||Af(on);if(!Va){let n=document.getElementById(location.hash.slice(1)),t=history.state?.y;t!=null?scrollTo(0,t):n&&scrollTo(0,n.offsetTop)}try{yl=YE(),Va&&(window.keystoneTwin=yl,dispatchEvent(new Event("keystone-twin")))}catch(n){console.warn("3D is not available, showing a still instead.",n),Us.classList.add("still")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
